"use client";

import { motion } from "framer-motion";

interface ProgressRingProps {
  value: number; // 0..1
  size?: number;
  stroke?: number;
  className?: string;
  showLabel?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  trackClassName?: string;
}

export function ProgressRing({
  value,
  size = 56,
  stroke = 6,
  className,
  showLabel = true,
  gradientFrom = "#10b981",
  gradientTo = "#14b8a6",
  trackClassName = "text-muted-foreground/15",
}: ProgressRingProps) {
  const v = Math.max(0, Math.min(1, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - v);
  const gid = `pr-${gradientFrom}-${gradientTo}`.replace(/[^a-z0-9]/gi, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className || ""}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientFrom} />
            <stop offset="100%" stopColor={gradientTo} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className={trackClassName}
          stroke="currentColor"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          stroke={`url(#${gid})`}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      {showLabel && (
        <span className="absolute text-[11px] font-semibold tabular-nums">
          {Math.round(v * 100)}%
        </span>
      )}
    </div>
  );
}
