import { cn } from "@/lib/utils";

/**
 * Marquee — seamless infinite scroller. Duplicates children once for the loop.
 * Speed is controlled via the --marquee-duration CSS var.
 */
export function Marquee({
  children,
  className,
  duration = "32s",
  fade = true,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: string;
  fade?: boolean;
}) {
  return (
    <div
      className={cn("relative flex w-full overflow-hidden", className)}
      style={
        fade
          ? {
              maskImage:
                "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
            }
          : undefined
      }
    >
      <div
        className="flex shrink-0 animate-marquee items-center"
        style={{ "--marquee-duration": duration } as React.CSSProperties}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
