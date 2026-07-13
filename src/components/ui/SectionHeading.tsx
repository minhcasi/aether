"use client";

import { motion } from "framer-motion";
import { Badge } from "./Badge";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * SectionHeading — eyebrow + title + optional subtitle, staggered in on view.
 * Keeps every section's header rhythm identical.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <motion.div variants={fadeUp}>
          <Badge>{eyebrow}</Badge>
        </motion.div>
      )}
      <motion.h2
        variants={fadeUp}
        className="max-w-[20ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-[3.4rem]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "text-balance text-base leading-relaxed text-muted md:text-lg",
            align === "center" ? "max-w-[52ch]" : "max-w-[48ch]",
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
