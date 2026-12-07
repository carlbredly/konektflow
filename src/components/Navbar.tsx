"use client";

import { siteConfig } from "@/config/site";

function LogoMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="11" cy="11" r="3.2" fill="#00D6C9" />
      <circle cx="4.2" cy="6.5" r="1.7" fill="#287BFF" opacity="0.9" />
      <circle cx="17.8" cy="6.5" r="1.7" fill="#287BFF" opacity="0.9" />
      <circle cx="4.2" cy="15.5" r="1.7" fill="#00D6C9" opacity="0.75" />
      <circle cx="17.8" cy="15.5" r="1.7" fill="#00D6C9" opacity="0.75" />
      <path
        d="M6 7.2L9.2 9.6M16 7.2L12.8 9.6M6 14.8L9.2 12.4M16 14.8L12.8 12.4"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
          className="group flex items-center gap-2.5 text-[#F7F8FA] outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050607]"
        >
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-[-0.02em]">
            {siteConfig.name}
          </span>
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
