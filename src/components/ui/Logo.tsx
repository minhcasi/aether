import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** Brand mark — an isometric stacked-cube glyph + wordmark. Pure CSS/SVG. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <path
          d="M13 1.5 24 7.75v10.5L13 24.5 2 18.25V7.75L13 1.5Z"
          stroke="url(#lg)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M13 1.5v23M2 7.75 13 14l11-6.25"
          stroke="url(#lg)"
          strokeWidth="1.4"
          strokeLinejoin="round"
          opacity="0.55"
        />
        <defs>
          <linearGradient id="lg" x1="2" y1="2" x2="24" y2="24">
            <stop stopColor="#2F80FF" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-[17px] font-semibold tracking-tight text-foreground">
        {site.name}
      </span>
    </span>
  );
}
