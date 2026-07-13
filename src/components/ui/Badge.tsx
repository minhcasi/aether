import { cn } from "@/lib/utils";

/**
 * Eyebrow badge — a glass pill used above every section heading.
 * Pass a dot to add the pulsing accent indicator.
 */
export function Badge({
  children,
  className,
  dot = true,
}: {
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-pill)] glass px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted",
        className,
      )}
    >
      {dot && (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-[var(--accent)]" />
        </span>
      )}
      {children}
    </span>
  );
}
