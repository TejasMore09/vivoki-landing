import { cn } from "@/lib/cn";

interface ScoreRingProps {
  value: number;
  size?: number;
  stroke?: number;
  tone?: "light" | "dark";
  /** Optional ghost arc showing an earlier score. */
  baseline?: number;
  className?: string;
  label?: string;
}

/**
 * Static SVG ring drawn at its final value. Entrance animation is applied by
 * the parent with transform/opacity only (no stroke animation).
 */
export function ScoreRing({
  value,
  size = 64,
  stroke = 6,
  tone = "light",
  baseline,
  className,
  label = "/100",
}: ScoreRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (v: number) => `${(v / 100) * circumference} ${circumference}`;
  const dark = tone === "dark";

  return (
    <div
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className={dark ? "stroke-white/10" : "stroke-soft"}
        />
        {baseline !== undefined ? (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={dash(baseline)}
            className={dark ? "stroke-white/25" : "stroke-line-strong"}
          />
        ) : null}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={dash(value)}
          className="stroke-accent"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span
          className={cn("font-display font-bold tabular-nums", dark ? "text-white" : "text-navy")}
          style={{ fontSize: size * 0.3 }}
        >
          {value}
        </span>
        <span
          className={cn("mt-0.5 font-medium", dark ? "text-white/50" : "text-subtle")}
          style={{ fontSize: Math.max(10, size * 0.12) }}
        >
          {label}
        </span>
      </span>
    </div>
  );
}
