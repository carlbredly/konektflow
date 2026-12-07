"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#050607]" />

      <div className="absolute left-1/2 top-[42%] h-[min(70vw,560px)] w-[min(70vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,214,201,0.18)_0%,rgba(40,123,255,0.10)_35%,transparent_70%)] blur-2xl" />

      <motion.div
        className="absolute left-1/2 top-[42%] h-[min(55vw,420px)] w-[min(55vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,214,201,0.08), transparent 62%)",
          boxShadow:
            "0 0 80px rgba(0,214,201,0.12), inset 0 0 60px rgba(40,123,255,0.08)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.04, 1],
                opacity: [0.7, 1, 0.7],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute left-1/2 top-[42%] h-[min(42vw,300px)] w-[min(42vw,300px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, transparent 0deg, rgba(0,214,201,0.35) 40deg, rgba(40,123,255,0.25) 90deg, transparent 140deg)",
          maskImage:
            "radial-gradient(circle, transparent 58%, black 62%, black 72%, transparent 76%)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 58%, black 62%, black 72%, transparent 76%)",
        }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 28, repeat: Infinity, ease: "linear" }
        }
      />

      <motion.div
        className="absolute left-[42%] top-[34%] h-40 w-40 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,214,201,0.45),transparent_70%)] blur-3xl md:h-56 md:w-56"
        animate={
          reduceMotion
            ? undefined
            : { x: [0, 30, -10, 0], y: [0, -20, 15, 0], opacity: [0.4, 0.7, 0.5, 0.4] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute left-[58%] top-[48%] h-36 w-36 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(40,123,255,0.4),transparent_70%)] blur-3xl md:h-52 md:w-52"
        animate={
          reduceMotion
            ? undefined
            : { x: [0, -25, 15, 0], y: [0, 18, -12, 0], opacity: [0.35, 0.65, 0.45, 0.35] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
        }
      />

      {!reduceMotion &&
        Array.from({ length: 12 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-0.5 w-0.5 rounded-full bg-white/40"
            style={{
              left: `${18 + ((index * 7) % 64)}%`,
              top: `${28 + ((index * 11) % 44)}%`,
            }}
            animate={{
              opacity: [0, 0.7, 0],
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5 + (index % 4),
              repeat: Infinity,
              delay: index * 0.45,
              ease: "easeInOut",
            }}
          />
        ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,6,7,0.35)_55%,rgba(5,6,7,0.92)_100%)]" />
    </div>
  );
}
