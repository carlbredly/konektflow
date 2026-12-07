"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";

type NavbarProps = {
  onJoinClick?: () => void;
};

export function Navbar({ onJoinClick }: NavbarProps) {
  const contactHref = siteConfig.contactEmail
    ? `mailto:${siteConfig.contactEmail}`
    : "#contact";

  return (
    <header className="relative z-30 border-b border-white/10 bg-transparent">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="group inline-flex items-center outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050607]"
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={168}
            height={36}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#9299A6] sm:inline-flex">
            COMING SOON
          </span>

          <a
            href={contactHref}
            className="hidden text-sm text-[#9299A6] transition-colors hover:text-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40 sm:inline"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={onJoinClick}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-[#F7F8FA] transition-colors hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40"
          >
            Join the waitlist
          </button>
        </div>
      </nav>
    </header>
  );
}
