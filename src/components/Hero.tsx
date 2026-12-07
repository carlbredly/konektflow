"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { AuroraBackground } from "@/components/AuroraBackground";
import { WaitlistForm } from "@/components/WaitlistForm";
import {
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/SocialIcons";

const socialLinks = [
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    icon: InstagramIcon,
  },
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: LinkedInIcon,
  },
  {
    label: "X",
    href: siteConfig.social.x,
    icon: XIcon,
  },
].filter((link) => Boolean(link.href));

export function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20">
      <AuroraBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.span
          {...fadeUp(0.05)}
          className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#9299A6]"
        >
          SOMETHING NEW IS CONNECTING
        </motion.span>

        <motion.h1
          {...fadeUp(0.15)}
          className="max-w-[18ch] text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] text-[#F7F8FA] sm:max-w-none sm:text-5xl md:text-[3.5rem]"
        >
          The future of{" "}
          <span className="bg-gradient-to-r from-[#00D6C9] to-[#287BFF] bg-clip-text text-transparent">
            connected workflows
          </span>{" "}
          is coming.
        </motion.h1>

        <motion.p
          {...fadeUp(0.28)}
          className="mt-6 max-w-xl text-base leading-relaxed text-[#9299A6] sm:text-lg"
        >
          We&apos;re building something new. A smarter digital experience designed
          to bring everything closer together. Stay tuned.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="mt-10 w-full" id="waitlist">
          <WaitlistForm />
        </motion.div>

        <motion.p
          {...fadeUp(0.52)}
          className="mt-6 text-sm text-[#9299A6]/90"
        >
          Be among the first to experience KONEKTflow.
        </motion.p>

        {socialLinks.length > 0 ? (
          <motion.div
            {...fadeUp(0.6)}
            className="mt-8 flex items-center gap-4"
          >
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-[#9299A6] transition-colors hover:text-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
