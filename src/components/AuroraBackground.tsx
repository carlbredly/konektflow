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

      {/* Soft base glow */}
      <div className="absolute left-1/2 top-[48%] h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(40,123,255,0.16)_0%,rgba(0,214,201,0.08)_40%,transparent_70%)] blur-3xl" />

      {/* Flowing light ribbons */}
      <motion.div
        className="absolute left-1/2 top-[36%] h-[220px] w-[min(120vw,980px)] -translate-x-1/2 rotate-[-8deg] opacity-70 blur-2xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(40,123,255,0.35) 28%, rgba(0,214,201,0.45) 52%, rgba(40,123,255,0.28) 72%, transparent 100%)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { x: ["-4%", "3%", "-4%"], opacity: [0.45, 0.75, 0.45] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute left-1/2 top-[52%] h-[160px] w-[min(110vw,860px)] -translate-x-1/2 rotate-[6deg] opacity-60 blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(0,214,201,0.28) 35%, rgba(40,123,255,0.4) 55%, transparent 95%)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { x: ["3%", "-5%", "3%"], opacity: [0.35, 0.65, 0.35] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }
        }
      />

      {/* Central halo */}
      <motion.div
        className="absolute left-1/2 top-[46%] h-[min(50vw,380px)] w-[min(50vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,214,201,0.1), transparent 65%)",
          boxShadow:
            "0 0 100px rgba(40,123,255,0.12), inset 0 0 80px rgba(0,214,201,0.06)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.05, 1], opacity: [0.65, 1, 0.65] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 12, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute left-[40%] top-[30%] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,214,201,0.4),transparent_70%)] blur-3xl md:h-64 md:w-64"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 40, -15, 0],
                y: [0, -25, 20, 0],
                opacity: [0.35, 0.7, 0.45, 0.35],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="absolute left-[58%] top-[55%] h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(40,123,255,0.42),transparent_70%)] blur-3xl md:h-60 md:w-60"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -30, 20, 0],
                y: [0, 22, -18, 0],
                opacity: [0.3, 0.6, 0.4, 0.3],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
        }
      />

      {!reduceMotion &&
        Array.from({ length: 10 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-0.5 w-0.5 rounded-full bg-white/50"
            style={{
              left: `${20 + ((index * 8) % 60)}%`,
              top: `${26 + ((index * 9) % 48)}%`,
            }}
            animate={{ opacity: [0, 0.8, 0], y: [0, -14, 0] }}
            transition={{
              duration: 5.5 + (index % 3),
              repeat: Infinity,
              delay: index * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,6,7,0.25)_50%,rgba(5,6,7,0.94)_100%)]" />
    </div>
  );
}
