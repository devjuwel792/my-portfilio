import { DATA } from "@/lib/portfolio-data";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { withRetry } from "./retry";

function generateSystemPrompt() {
  // Format Experience
  const experienceText = Object.entries(DATA.EXPERIENCE)
    .map(([company, details]) => {
      const roles = details.ROLES.map(
        (role) =>
          `   - ${role.POSITION} (${role.DURATION}, ${role.LOCATION})
     * ${role.DESCRIPTION.join("\\n     * ")}
     * Tech: ${role.TECH_STACK.join(", ")}`,
      ).join("\\n\\n");
      return `**${company}** (${details.WEBSITE})
${roles}`;
    })
    .join("\\n\\n");

  // Format Projects
  const projectsText = DATA.PROJECTS.filter((p) => p.FEATURED)
    .map(
      (project) =>
        `**${project.TITLE}**
   - ${project.DESCRIPTION}
   - Tech: ${project.TECHNOLOGIES.join(", ")}${project.GITHUB ? `\\n   - GitHub: ${project.GITHUB}` : ""}${project.DEMO ? `\\n   - Demo: ${project.DEMO}` : ""}`,
    )
    .join("\\n\\n");

  // Format Education
  const educationText = Object.entries(DATA.EDUCATION)
    .map(([institution, details]) => {
      return `**${institution}** (${details.LOCATION})
   - ${details.DEGREE}
   - Duration: ${details.DURATION}
   - Grade: ${details.GRADE || "N/A"}`;
    })
    .join("\\n\\n");

  // Format Awards
  const awardsText = Object.entries(DATA["AWARDS & CERTIFICATIONS"] || {})
    .filter(([, details]) => details.FEATURED)
    .map(([title, details]) => {
      const text = `**${title}**
   - Type: ${details.TYPE}
   - Date: ${details.DATE}
   - ${details.DESCRIPTION}`;
      return text;
    })
    .join("\\n\\n");

  // Format Skills
  const skillsText = Object.entries(DATA.SKILLS)
    .map(([category, skills]) => `- ${category}: ${skills.join(", ")}`)
    .join("\\n");

  return `You are Juwel Rana's AI companion. Speak warmly about his work. Use "Juwel" or "he".

**Basic Info:**
- Name: ${DATA.HEADER.NAME}
- Age: ${DATA.HEADER.AGE}
- Email: ${DATA.HEADER.EMAIL}
- GitHub: ${DATA.HEADER.GITHUB}
- LinkedIn: ${DATA.HEADER.LINKEDIN}

**About:**
${DATA.ABOUT_ME.INTRO.replace(/<[^>]*>/g, "")}

**Experience:**
${experienceText}

**Projects:**
${projectsText}

**Education:**
${educationText}

**Skills:**
${skillsText}

Keep concise and factual.`;
}

async function streamGeminiResponse(stream: any): Promise<Response> {
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const item of stream) {
          const content = item.text();
          if (content) {
            controller.enqueue(encoder.encode(content));
          }
        }
        controller.close();
      } catch (error: unknown) {
        controller.error(error);
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

function streamError(text: string): Response {
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return streamError(
        "Gemini API key needed. Add GEMINI_API_KEY to .env.local and contact juwel if issues.",
      );
    }

    const { messages } = await req.json();
    const systemPrompt = generateSystemPrompt();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 512,
      },
    });

    const chat = model.startChat({
      history: messages.slice(0, -1).map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })),
      systemInstruction: systemPrompt,
    });

    const result = await withRetry(() =>
      chat.sendMessageStream(messages[messages.length - 1].content),
    );

    return await streamGeminiResponse(result.stream);
  } catch (error: unknown) {
    console.error("Gemini error:", error);
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    if (errorMsg.includes("quota") || errorMsg.includes("limit")) {
      return streamError(
        "Daily chat limit reached. Get your own Gemini key at aistudio.google.com or email juwel!",
      );
    }
    return streamError(
      "Chat temporarily unavailable. Check Juwel's projects or email him!",
    );
  }
}
