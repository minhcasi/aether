"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contact } from "@/lib/pages";
import { spring } from "@/lib/motion";

const field =
  "w-full rounded-[var(--radius-sm)] border border-border bg-[var(--surface-2)] px-4 py-3 text-sm text-foreground placeholder:text-dim transition-colors focus:border-[var(--accent)] focus-visible:outline-none";

export function ContactForm() {
  const [topic, setTopic] = useState(contact.topics[0]);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="card relative overflow-hidden p-6 md:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring.soft}
            className="flex flex-col items-center gap-4 py-12 text-center"
          >
            <span className="grid size-14 place-items-center rounded-full [background:var(--gradient-brand)] text-white shadow-[var(--shadow-glow)]">
              <Check className="size-6" />
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Message sent
            </h3>
            <p className="max-w-[36ch] text-sm leading-relaxed text-muted">
              Thanks for reaching out — we&apos;ll get back to you within one
              business day. Check your inbox for a confirmation.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-2 text-sm text-glow underline-offset-4 hover:underline"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={onSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-foreground">Name</span>
                <input className={field} placeholder="Jane Doe" required />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-foreground">
                  Work email
                </span>
                <input
                  type="email"
                  className={field}
                  placeholder="jane@company.com"
                  required
                />
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Topic</span>
              <div className="flex flex-wrap gap-2">
                {contact.topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                      topic === t
                        ? "[background:var(--gradient-brand)] text-white"
                        : "glass text-muted hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Message</span>
              <textarea
                className={`${field} min-h-[140px] resize-y`}
                placeholder="Tell us a little about what you're building…"
                required
              />
            </label>

            <Button type="submit" className="w-full sm:w-auto" showArrow>
              <Send className="size-4" />
              Send message
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
