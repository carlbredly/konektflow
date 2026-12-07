import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Footer() {
  const contactHref = siteConfig.contactEmail
    ? `mailto:${siteConfig.contactEmail}`
    : null;

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/10 bg-[#050607]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={140}
            height={30}
            className="h-6 w-auto opacity-90"
          />
          <p className="text-sm text-[#9299A6]">
            © 2026 · Built for what&apos;s next.
          </p>
        </div>

        {contactHref ? (
          <a
            href={contactHref}
            className="text-sm text-[#9299A6] transition-colors hover:text-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6C9]/40"
          >
            Contact
          </a>
        ) : null}
      </div>
    </footer>
  );
}
