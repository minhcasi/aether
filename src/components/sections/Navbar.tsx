"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { spring } from "@/lib/motion";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring.soft, delay: 0.2 }}
        className={cn(
          "relative flex w-full max-w-[var(--container)] items-center justify-between rounded-[var(--radius-pill)] transition-all duration-500",
          scrolled
            ? "glass-nav-scrolled px-3 py-2"
            : "glass-nav px-3.5 py-3",
        )}
      >
        <a
          href="#top"
          className="relative z-10 pl-2"
          aria-label={`${"Aether"} home`}
        >
          <Logo />
        </a>

        <ul
          className="relative z-10 hidden items-center gap-0.5 md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {nav.links.map((link) => (
            <li
              key={link.href}
              className="relative"
              onMouseEnter={() => setHovered(link.href)}
            >
              {hovered === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-[var(--radius-pill)] border border-white/10 bg-white/[0.06] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <a
                href={link.href}
                className={cn(
                  "block rounded-[var(--radius-pill)] px-3.5 py-2 text-sm transition-colors duration-200",
                  hovered === link.href
                    ? "text-foreground"
                    : "text-[color:var(--ink-200)] hover:text-foreground",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative z-10 hidden md:block">
          <Button href={nav.cta.href} size="sm" showArrow>
            {nav.cta.label}
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex size-10 items-center justify-center rounded-full text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        {/* Accent underline glow — fades in on scroll */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -bottom-px left-1/2 h-px -translate-x-1/2 [background:linear-gradient(90deg,transparent,var(--accent),transparent)] transition-all duration-500",
            scrolled ? "w-2/3 opacity-50" : "w-0 opacity-0",
          )}
        />
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={spring.menu}
            className="absolute inset-x-4 top-20 z-50 md:hidden"
          >
            <div className="glass-nav-scrolled flex flex-col gap-1 rounded-[var(--radius-lg)] p-3">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[var(--radius)] px-4 py-3 text-[15px] text-foreground transition-colors hover:bg-[var(--glass-bg)]"
                >
                  {link.label}
                </a>
              ))}
              <Button
                href={nav.cta.href}
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
                showArrow
              >
                {nav.cta.label}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
