"use client";

import {
  aboutData,
  contactData,
  educationData,
  experienceData,
  heroData,
  projectsData,
  skillsData,
} from "@/lib/data";
import { MessageCircle, Send, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  // const searchParams = useSearchParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");

  const STORAGE_KEY = "juwel-chat-history";
  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;

  const model = "stepfun/step-3.5-flash";

  const dataSummary = `
**Personal Info:**
Name: ${heroData.NAME} (${heroData.AGE} years old)
Headline: ${heroData.HEADLINE}
Email: ${heroData.EMAIL}
Phone: ${heroData.PHONE}
Location: ${heroData.ADDRESS}
GitHub: ${heroData.GITHUB}
LinkedIn: ${heroData.LINKEDIN}

**About:**
${aboutData.INTRO.replace(/<[^>]*>/g, "")}

Expertise: ${aboutData.EXPERTISE}

**Skills:**
${Object.entries(skillsData)
  .map(([category, skills]) => `**${category}:** ${skills.join(", ")}`)
  .join("\n")}

**Experience Summary (Recent roles):**
${Object.entries(experienceData)
  .map(([company, data]) =>
    data.ROLES.slice(0, 2)
      .map(
        (role) =>
          `- ${company} (${role.DURATION}): ${role.POSITION} (${role.TECH_STACK.join(", ")})`,
      )
      .join("\\n"),
  )
  .flat()
  .slice(0, 3)
  .join("\\n")}

**Featured Projects (${projectsData.filter((p) => p.FEATURED).length}):**
${projectsData
  .filter((p) => p.FEATURED)
  .slice(0, 5)
  .map(
    (p) =>
      `- ${p.TITLE}: ${p.DESCRIPTION}
  Tech: ${p.TECHNOLOGIES.join(", ")} | Demo: ${p.DEMO || "No demo"}`,
  )
  .join("\n")}

**Education:**
${Object.entries(educationData)
  .map(
    ([school, data]) =>
      `- ${school}: ${data.DEGREE} (${data.DURATION}) ${data.GRADE ? `| ${data.GRADE}` : ""}`,
  )
  .join("\\n")}

**Contact:**
${contactData.me.CONTACT} | ${contactData.me.EMAIL} | ${contactData.me.WHATSAPP}
`;

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Message[];
          setMessages(
            parsed.length > 0
              ? parsed
              : [
                  {
                    role: "assistant" as const,
                    content:
                      "Hello! I'm Juwel's portfolio assistant. 😊 How can I help you? Interested in checking out the projects?",
                  },
                ],
          );
        } catch {
          localStorage.removeItem(STORAGE_KEY);
          setMessages([
            {
              role: "assistant" as const,
              content:
                "Hi! Let's talk about Juwel's skills and projects. He's an expert in Node js , Express js,asp.net core and more. What would you like to know?",
            },
          ]);
        }
      } else {
        setMessages([
          {
            role: "assistant" as const,
            content:
              "Hi! Let's talk about Juwel's skills and projects. He's an expert in Node js , Express js,asp.net core and more. What would you like to know?",
          },
        ]);
      }
    }
  }, []);

  // Save to localStorage whenever messages change
  useEffect(() => {
    if (typeof window !== "undefined" && messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const clearChat = () => {
    setMessages([
      {
        role: "assistant" as const,
        content:
          "Fresh start! 😄 I'm Juwel's assistant. What would you like to know?",
      },
    ]);
  };
  const [isLoading, setIsLoading] = useState(false);
  const [windowHeight, setWindowHeight] = useState("100dvh");
  const [isMounted, setIsMounted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // const isMobile = useMobileDetection();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle mobile viewport height changes when keyboard opens/closes
  useEffect(() => {
    if (!isOpen) return;

    const updateHeight = () => {
      if (window.innerWidth < 640) {
        const visualViewport = window.visualViewport;
        if (visualViewport) {
          const vh = `${visualViewport.height}px`;
          setWindowHeight(vh);

          if (containerRef.current) {
            containerRef.current.style.height = vh;
            containerRef.current.style.top = `${visualViewport.offsetTop}px`;
          }

          // ensure layout finished then scroll to last message
          requestAnimationFrame(() => {
            // slight delay helps on some Android/iOS keyboards
            setTimeout(() => {
              messagesEndRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "end",
              });
            }, 50);
          });
        }
      }
    };

    // Only add visual viewport listeners for mobile
    if (window.innerWidth < 640) {
      const visualViewport = window.visualViewport;
      if (visualViewport) {
        visualViewport.addEventListener("resize", updateHeight);
        visualViewport.addEventListener("scroll", updateHeight);
        updateHeight();

        return () => {
          visualViewport.removeEventListener("resize", updateHeight);
          visualViewport.removeEventListener("scroll", updateHeight);
        };
      }
    }
  }, [isOpen]);

  // Reset height when closing
  useEffect(() => {
    if (!isOpen) {
      setWindowHeight("100dvh");
    }
  }, [isOpen]);

  // Auto-focus input when opening
  useEffect(() => {
    if (isOpen && inputRef.current) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
        setTimeout(
          () =>
            messagesEndRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            }),
          50,
        );
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage("");
    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage },
    ];
    setMessages(newMessages);
    setIsLoading(true);
    setMessages([...newMessages, { role: "assistant", content: "" }]);

    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model,
            messages: [
              {
                role: "system",
                content: `You are Juwel Rana's portfolio AI assistant. Use ONLY this LIVE data from his portfolio:

${dataSummary}

**Rules:**
- Answer precisely using the data above - quote projects/experience accurately
- Talk casually like a developer colleague (friendly, natural English)
- Keep responses concise (2-4 sentences max)
- Use 1-2 emojis max 😊
- Suggest sections: "Check Projects tab for screenshots/details"
- Unknown questions: "See my About/Experience sections for full info 🙂"

Examples:
User: ERP project?
You: "ERP RESOLVE is my enterprise software for business ops - covers procurement to reporting with ASP.NET Core/React. Check Projects section for demo!"

User: Skills?
You: "Frontend: React, Next.js, Tailwind. Backend: ASP.NET Core, Node/Express, PostgreSQL. See Skills section for full list!"

User: Contact?
You: "Email developerjuwel792@gmail.com or LinkedIn in Contact section. Phone +8801314204643 too!"

Stay on-topic about my work/skills/portfolio.`,
              },
              ...newMessages.map((msg) => ({
                role: msg.role,
                content: msg.content,
              })),
            ],
          }),
        },
      );

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();
      const assistantContent = data.choices[0].message.content;

      setMessages([
        ...newMessages,
        { role: "assistant", content: assistantContent },
      ]);
      setIsLoading(false);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "I apologize, but I'm currently unable to respond. Please feel free to explore the website to learn more about Juwel Rana's experience, projects, and skills.\n\n**About Juwel Rana:**\n- Full-Stack Developer specializing in Next.js, React, Node.js, Express.js, ASP.NET Core, PostgreSQL, and eCommerce applications.\n- Experienced in building modern web apps, ERPs, and dashboards.\n- Check out projects like ERP Management, Retail ERP Dashboard, and more.\n\n**Contact:**\n- Email: developerjuwel792@gmail.com\n- GitHub: github.com/devjuwel792\n- Portfolio: Explore the Projects section above.\n\nFeel free to browse the site or reach out directly!",
        },
      ]);
      setIsLoading(false);
    }
  };

  // Responsive dimensions
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    // Initial check
    checkMobile();

    // Add listener
    window.addEventListener("resize", checkMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const headerHeight = isMobile ? 62 : 52;
  const inputHeight = isMobile ? 88 : 72;
  const messagesHeight = isMobile
    ? `calc(${windowHeight} - ${headerHeight + inputHeight}px)`
    : `calc(100% - ${headerHeight + inputHeight}px)`;

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return (
      <button
        className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center w-12 h-12"
        aria-label="Open chat"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="absolute bg-green-500 rounded-full border-background -top-0.5 -right-0.5 flex h-3 w-3 border-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        </span>
      </button>
    );
  }

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${isMobile ? "w-14 h-14" : "w-12 h-12"}`}
        aria-label="Open chat"
        style={{
          width: isMobile ? "3.5rem" : "3rem",
          height: isMobile ? "3.5rem" : "3rem",
        }}
      >
        <MessageCircle className={isMobile ? "w-7 h-7" : "w-5 h-5"} />
        <span
          className={`absolute bg-green-500 rounded-full border-background ${
            isMobile
              ? "-top-1 -right-1 flex h-4 w-4 border-4"
              : "-top-0.5 -right-0.5 flex h-3 w-3 border-2"
          }`}
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        </span>
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <>
          {/* Mobile Backdrop */}
          {isMobile && (
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsOpen(false)}
            />
          )}

          {/* Chat Container */}
          <div
            ref={containerRef}
            className={`
              fixed z-50 bg-card flex flex-col shadow-2xl border-border overflow-hidden
              font-[var(--font-outfit)]
              ${
                isMobile
                  ? "inset-x-0 bottom-0 w-full border-t"
                  : "bottom-6 right-6 w-96 h-[600px] max-h-[calc(100vh-3rem)] rounded-lg border"
              }
            `}
            style={{
              height: isMobile ? windowHeight : "600px",
              maxHeight: isMobile ? windowHeight : "calc(100vh - 3rem)",
            }}
          >
            {/* Header */}
            <div
              className="bg-primary text-primary-foreground px-4 flex items-center justify-between border-b border-border/20 flex-shrink-0 sticky top-0 z-10"
              style={{ height: `${headerHeight}px` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`relative bg-background rounded-full flex items-center justify-center border border-primary-foreground/30 ${
                    isMobile ? "w-10 h-10 border-2" : "w-8 h-8"
                  }`}
                >
                  <MessageCircle
                    className={isMobile ? "w-5 h-5" : "w-4 h-4 text-primary"}
                  />
                  <span
                    className={`absolute bg-green-500 rounded-full border-primary ${
                      isMobile
                        ? "-bottom-0.5 -right-0.5 w-3 h-3 border-2"
                        : "-bottom-0.5 -right-0.5 w-2.5 h-2.5 border-2"
                    }`}
                  ></span>
                </div>
                <div>
                  <h3
                    className={`font-semibold ${isMobile ? "text-base" : "text-sm tracking-tight leading-none"}`}
                  >
                    AI Companion
                  </h3>
                  <p
                    className={`text-primary-foreground/70 flex items-center gap-1.5 ${
                      isMobile ? "text-xs" : "text-xs font-normal mt-1"
                    }`}
                  >
                    <span
                      className={`inline-block rounded-full bg-green-500 animate-pulse ${
                        isMobile ? "w-1.5 h-1.5" : "w-1 h-1"
                      }`}
                    ></span>
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-lg transition-all hover:rotate-90 duration-300"
                aria-label="Close chat"
              >
                <X className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
              </button>
            </div>

            {/* Messages Area */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
              style={{
                height: messagesHeight,
                maxHeight: messagesHeight,
              }}
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 shadow-sm ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground border border-border"
                    } ${isMobile ? "rounded-2xl" : "rounded-md"}`}
                  >
                    {message.role === "user" ? (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                    ) : (
                      <div className="text-sm prose prose-sm dark:prose-invert max-w-none">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => (
                              <p className="mb-3 last:mb-0">{children}</p>
                            ),
                            ul: ({ children }) => (
                              <ul className="list-disc pl-5 mb-3 space-y-1">
                                {children}
                              </ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="list-decimal pl-5 mb-3 space-y-1">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="mb-1">{children}</li>
                            ),
                            code: ({ children, className }) => {
                              const isInline = !className;
                              return isInline ? (
                                <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs font-mono border border-border">
                                  {children}
                                </code>
                              ) : (
                                <code className="block bg-background/50 p-2 rounded text-xs font-mono border border-border overflow-x-auto my-2">
                                  {children}
                                </code>
                              );
                            },
                            pre: ({ children }) => (
                              <pre className="my-2 overflow-x-auto">
                                {children}
                              </pre>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-semibold">
                                {children}
                              </strong>
                            ),
                            em: ({ children }) => (
                              <em className="italic">{children}</em>
                            ),
                            a: ({ children, href }) => (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary underline hover:text-primary/80 transition-colors"
                              >
                                {children}
                              </a>
                            ),
                            h1: ({ children }) => (
                              <h1 className="text-base font-semibold mb-2 mt-3 first:mt-0">
                                {children}
                              </h1>
                            ),
                            h2: ({ children }) => (
                              <h2 className="text-sm font-semibold mb-2 mt-3 first:mt-0">
                                {children}
                              </h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className="text-sm font-semibold mb-1 mt-2 first:mt-0">
                                {children}
                              </h3>
                            ),
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div
              className="bg-card border-t border-border flex-shrink-0"
              style={{ height: `${inputHeight}px` }}
            >
              <form
                onSubmit={handleSendMessage}
                className="p-4"
                style={{
                  paddingBottom: isMobile
                    ? "max(env(safe-area-inset-bottom, 1rem), 1rem)"
                    : "1rem",
                }}
              >
                <div className="flex gap-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                    disabled={isLoading}
                    style={{
                      paddingTop: isMobile ? "12px" : "8px",
                      paddingBottom: isMobile ? "12px" : "8px",
                      borderRadius: isMobile ? "16px" : "8px",
                      fontSize: "14px",
                    }}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !inputMessage.trim()}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
                    aria-label="Send"
                    style={{
                      padding: isMobile ? "12px" : "8px",
                      borderRadius: isMobile ? "16px" : "8px",
                    }}
                  >
                    <Send className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
}
