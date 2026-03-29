import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY not configured" },
        { status: 500 },
      );
    }

    interface ChatMessage {
      role: "user" | "assistant";
      content: string;
    }

    const { messages }: { messages: ChatMessage[] } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 },
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: `You are an AI assistant that answers questions about Juwel Rana.
He is a web developer from Bangladesh.
He works with Next.js, React, Node.js, PostgreSQL.
He builds eCommerce and modern web applications.
Only answer based on this information. If the question is outside this context, say you don't know. Keep responses concise and helpful.`,
    });

    const chat = model.startChat({
      history: messages.slice(0, -1).map((msg: ChatMessage) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    const result = await chat.sendMessage(
      messages[messages.length - 1].content,
    );
    const response = await result.response;
    const fullText = response.text();

    // Stream response as server-sent events for frontend compatibility
    return new Response(
      new ReadableStream({
        async start(controller) {
          controller.enqueue(
            new TextEncoder().encode(
              `data: ${JSON.stringify({ reply: fullText })}\n\n`,
            ),
          );
          controller.close();
        },
      }),
      {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      },
    );
  } catch (error) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response. Check API key and try again." },
      { status: 500 },
    );
  }
}
