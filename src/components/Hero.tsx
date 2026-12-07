"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { AuroraBackground } from "@/components/AuroraBackground";
import { Countdown } from "@/components/Countdown";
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
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.85,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-14 sm:px-8 sm:pb-28 sm:pt-16">
      <AuroraBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.div
          {...fadeUp(0.05)}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] py-1.5 pl-1.5 pr-4 backdrop-blur-sm"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#050607]">
            <Image
              src="/logo.png"
              alt=""
              width={48}
              height={16}
              className="h-3 w-auto max-w-[28px] object-contain object-left"
              aria-hidden="true"
            />
          </span>
          <span className="text-[11px] font-medium tracking-[0.08em] text-[#F7F8FA]/90 sm:text-xs">
            KONEKT flow
            <span className="mx-1.5 text-[#00D6C9]">✦</span>
            <span className="text-[#9299A6]">Prototype · Dec 22, 2026</span>
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.15)}
          className="max-w-[16ch] text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.04em] text-[#F7F8FA] sm:max-w-[18ch] sm:text-5xl md:text-[3.75rem]"
        >
          Coming Soon.
          <br />
          <span className="bg-gradient-to-r from-[#F7F8FA] via-[#F7F8FA] to-[#9299A6] bg-clip-text text-transparent">
            Built for what&apos;s next.
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.28)}
          className="mt-6 max-w-lg text-base leading-relaxed text-[#9299A6] sm:text-lg"
        >
          Stay close to the launch and be among the first to experience the
          first prototype of KONEKTflow.
        </motion.p>

        <motion.div {...fadeUp(0.38)} className="mt-10 w-full flex justify-center">
          <Countdown />
        </motion.div>

        <motion.div {...fadeUp(0.5)} className="mt-10 w-full" id="waitlist">
          <WaitlistForm />
        </motion.div>

        <motion.p
          {...fadeUp(0.58)}
          className="mt-5 text-sm text-[#9299A6]/85"
        >
          Be among the first to experience KONEKTflow.
        </motion.p>

        {socialLinks.length > 0 ? (
          <motion.div
            {...fadeUp(0.66)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#9299A6] transition-colors hover:text-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </a>
              );
            })}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
