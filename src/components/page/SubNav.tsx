"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { spring } from "@/lib/motion";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * SubNav — glass top navigation for inner pages. Links resolve to the home
 * page's sections (e.g. /#features) so navigation stays coherent across routes.
 */
export function SubNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring.soft, delay: 0.1 }}
        className={cn(
          "flex w-full max-w-[var(--container)] items-center justify-between rounded-[var(--radius-pill)] transition-all duration-500",
          scrolled
            ? "glass-nav-scrolled px-3 py-2"
            : "glass-nav px-3.5 py-3",
        )}
      >
        <Link href="/" className="pl-2" aria-label="Aether home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 md:flex">
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={`/${link.href}`}
                className="block rounded-[var(--radius-pill)] px-3.5 py-2 text-sm text-[color:var(--ink-200)] transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-2 text-sm text-[color:var(--ink-200)] transition-colors hover:text-foreground sm:inline-flex"
          >
            <ArrowLeft className="size-4" />
            Home
          </Link>
          <Button href={nav.cta.href} size="sm" showArrow>
            {nav.cta.label}
          </Button>
        </div>
      </motion.nav>
    </header>
  );
}
