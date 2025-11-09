"use client";

import { ReactNode } from "react";
import styles from "./ProgressCircle.module.css";

type ProgressCircleProps = {
  label: ReactNode;
  value: number;
  max?: number;
  unit?: string;
  footer?: ReactNode;
  accentStops?: [string, string];
};

export function ProgressCircle({
  label,
  value,
  max = 100,
  unit,
  footer,
  accentStops = ["#ffd166", "#fbbf24"],
}: ProgressCircleProps) {
  const normalized = Math.max(0, Math.min(value / max, 1));
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - normalized);

  return (
    <section className={styles.card}>
      <span className={styles.badge}>{label}</span>
      <div className={styles.svgWrap}>
        <div className={styles.glow} aria-hidden />
        <svg width="140" height="140" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="progressGradient" x1="0%" x2="100%">
              <stop offset="0%" stopColor={accentStops[0]} />
              <stop offset="100%" stopColor={accentStops[1]} />
            </linearGradient>
          </defs>
          <circle
            className={styles.ringBg}
            cx="70"
            cy="70"
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
          />
          <circle
            className={styles.ringProgress}
            cx="70"
            cy="70"
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform="rotate(-90 70 70)"
          />
        </svg>
        <div className={styles.valueContainer}>
          <span>{Math.round(value)}</span>
          {unit ? <span className={styles.unit}>{unit}</span> : null}
        </div>
      </div>
      {footer ? <p className={styles.footer}>{footer}</p> : null}
    </section>
  );
}

