"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function getTimeLeft(targetMs: number): TimeLeft {
  const diff = Math.max(0, targetMs - Date.now());

  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, done: false };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Countdown() {
  const targetMs = new Date(siteConfig.launchDateIso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(targetMs));

    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(targetMs));
    }, 1000);

    return () => window.clearInterval(id);
  }, [targetMs]);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ];

  if (timeLeft?.done) {
    return (
      <p
        className="text-sm font-medium tracking-wide text-[#00D6C9]"
        role="status"
      >
        First prototype is live.
      </p>
    );
  }

  return (
    <div
      className="w-full max-w-lg"
      role="timer"
      aria-live="polite"
      aria-label={`Countdown to first prototype on ${siteConfig.launchDateLabel}`}
    >
      <p className="mb-3 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-[#9299A6]">
        First prototype · {siteConfig.launchDateLabel}
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-3 text-center backdrop-blur-sm sm:px-3 sm:py-4"
          >
            <div className="text-xl font-semibold tracking-tight text-[#F7F8FA] tabular-nums sm:text-3xl">
              {timeLeft ? pad(unit.value) : "--"}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#9299A6] sm:text-[11px]">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
