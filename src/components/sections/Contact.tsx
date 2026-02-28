"use client";

import { FileText, Github, Linkedin, Mail, User ,What } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
interface IContactData {
  CONTACT: string;
  EMAIL: string;
  LINKEDIN: string;
  GITHUB: string;
  RESUME: string;
  WHATSAPP?: string;

}

export function Contact({ data }: { data: Record<string, IContactData> }) {
  const entries = Object.entries(data || {});

  return (
    <section className="py-10">
      <div className="space-y-6 relative p-6 sm:p-8 rounded-lg border border-primary/10 bg-gradient-to-br from-muted/30 to-background backdrop-blur-sm overflow-hidden group shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/0 via-purple-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="space-y-4 text-center">
          <h2 className="font-bold text-3xl text-primary">
            Let&apos;s work together.
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-base">
            I&apos;m always interested in new opportunities and exciting
            projects. Whether you have a project or just want to chat about
            tech, I&apos;d love to hear from you.
          </p>
        </div>

        {entries.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-1">
            {entries.map(([label, contact]) => (
              <div
                key={label}
                className="relative p-4 rounded-lg border border-primary/10 bg-gradient-to-br from-muted/10 to-background backdrop-blur-sm overflow-hidden"
              >
                <h3 className="font-semibold text-lg text-primary/90 text-center flex items-center justify-center gap-1">
                  <User className="w-5 h-5" />
                  {label.charAt(0).toUpperCase() + label.slice(1)}
                </h3>
                <p className="text-muted-foreground text-sm text-center mt-1">
                  {contact.CONTACT}
                </p>

                <div className="mt-3 flex flex-1 flex-wrap justify-center gap-2">
                  <a
                    href={`mailto:${contact.EMAIL}`}
                    title={`Email ${label}`}
                    className="inline-flex items-center px-3 py-1 rounded bg-secondary text-xs font-medium hover:opacity-90"
                    aria-label={`Email ${label}`}
                  >
                    <Mail className="w-4 h-4 mr-1" />
                    Email
                  </a>

                  {contact.LINKEDIN && (
                    <a
                      href={contact.LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`LinkedIn ${label}`}
                      className="inline-flex items-center px-3 py-1 rounded bg-background/80 border text-xs font-medium hover:opacity-90"
                      aria-label={`LinkedIn ${label}`}
                    >
                      <Linkedin className="w-4 h-4 mr-1" />
                      LinkedIn
                    </a>
                  )}

                  {contact.GITHUB && (
                    <a
                      href={contact.GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`GitHub ${label}`}
                      className="inline-flex items-center px-3 py-1 rounded bg-background/80 border text-xs font-medium hover:opacity-90"
                      aria-label={`GitHub ${label}`}
                    >
                      <Github className="w-4 h-4 mr-1" />
                      GitHub
                    </a>
                  )}

                  {contact.RESUME && (
                    <a
                      href={contact.RESUME}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Resume ${label}`}
                      className="inline-flex items-center px-3 py-1 rounded bg-primary text-xs text-primary-foreground font-medium hover:opacity-90"
                      aria-label={`Resume ${label}`}
                    >
                      <FileText className="w-4 h-4 mr-1" />
                      Resume
                    </a>
                  )}
                  {
                    contact.WHATSAPP && (
                      <a
                        href={`https://wa.me/${contact.WHATSAPP}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`WhatsApp ${label}`}
                        className="inline-flex items-center px-3 py-1 rounded bg-background/80 border text-xs font-medium hover:opacity-90"
                        aria-label={`WhatsApp ${label}`}
                      >
                        <FaWhatsapp className="w-4 h-4 mr-1" />
                        WhatsApp
                      </a>
                    )
                  }
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
