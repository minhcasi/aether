import { cn } from "@/lib/utils";

/**
 * GlassCard — the default surface. `tone` switches between the layered
 * card gradient and a lighter glass treatment.
 */
export function GlassCard({
  children,
  className,
  tone = "card",
  glow = false,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "card" | "glass";
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-lg)]",
        tone === "card" ? "card" : "glass",
        glow && "accent-ring",
        className,
      )}
    >
      {children}
    </div>
  );
}
