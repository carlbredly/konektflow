"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";

function getDaysLeft(targetMs: number): number {
  return Math.max(0, Math.ceil((targetMs - Date.now()) / (1000 * 60 * 60 * 24)));
}

function RollingDigit({
  digit,
  reduceMotion,
}: {
  digit: number;
  reduceMotion: boolean | null;
}) {
  const prev = (digit + 9) % 10;
  const next = (digit + 1) % 10;

  return (
    <div className="odometer-cell">
      <div
        className="odometer-reel"
        style={
          reduceMotion
            ? undefined
            : { transform: `translateY(calc(-1 * var(--digit-h)))` }
        }
        key={digit}
      >
        <span className="odometer-num odometer-num--ghost" aria-hidden="true">
          {prev}
        </span>
        <span className="odometer-num">{digit}</span>
        <span className="odometer-num odometer-num--ghost" aria-hidden="true">
          {next}
        </span>
      </div>
    </div>
  );
}

export function Countdown() {
  const targetMs = new Date(siteConfig.launchDateIso).getTime();
  const reduceMotion = useReducedMotion();
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setDaysLeft(getDaysLeft(targetMs));
    update();

    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  if (daysLeft === 0) {
    return (
      <p className="text-sm font-medium tracking-wide text-[#00D6C9]" role="status">
        First prototype is live.
      </p>
    );
  }

  const digits = String(Math.min(daysLeft ?? 0, 999))
    .padStart(3, "0")
    .slice(-3)
    .split("")
    .map((d) => Number(d));

  return (
    <div
      className="flex flex-col items-center"
      role="timer"
      aria-live="polite"
      aria-label={`${daysLeft ?? "—"} days left until first prototype on ${siteConfig.launchDateLabel}`}
    >
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.35em] text-[#F7F8FA]/85 sm:text-xs">
        Days Left
      </p>

      <div className={`odometer ${daysLeft === null ? "odometer--loading" : ""}`}>
        <div className="odometer-glow" />
        {digits.map((digit, index) => (
          <div key={index} className="contents">
            {index > 0 ? <div className="odometer-divider" /> : null}
            {daysLeft === null ? (
              <div className="odometer-cell">
                <span className="odometer-num">–</span>
              </div>
            ) : (
              <RollingDigit digit={digit} reduceMotion={reduceMotion} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
