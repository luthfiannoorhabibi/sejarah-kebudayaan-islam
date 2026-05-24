"use client";

interface IslamicPatternProps {
  className?: string;
  opacity?: number;
  color?: string;
  size?: number;
}

export function IslamicPattern({
  className = "",
  opacity = 0.06,
  color = "#c9a84c",
  size = 80,
}: IslamicPatternProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ opacity }}
    >
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="islamicStar"
            x="0"
            y="0"
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            {/* 8-pointed star pattern */}
            <g fill="none" stroke={color} strokeWidth="0.5">
              <polygon
                points={`${size / 2},${size * 0.15} ${size * 0.6},${size * 0.4} ${size * 0.85},${size * 0.5} ${size * 0.6},${size * 0.6} ${size / 2},${size * 0.85} ${size * 0.4},${size * 0.6} ${size * 0.15},${size * 0.5} ${size * 0.4},${size * 0.4}`}
              />
              <circle cx={size / 2} cy={size / 2} r={size * 0.08} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamicStar)" />
      </svg>
    </div>
  );
}

export function IslamicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--gold)]" />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="var(--gold)"
          opacity="0.8"
        />
      </svg>
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--gold)]" />
    </div>
  );
}
