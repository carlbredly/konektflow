"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";

export function ComingSoonPage() {
  function scrollToWaitlist() {
    const target = document.getElementById("waitlist");
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      const input = document.getElementById(
        "waitlist-email",
      ) as HTMLInputElement | null;
      input?.focus();
    }, 400);
  }

  return (
    <div id="top" className="flex min-h-svh flex-col bg-[#050607]">
      <Navbar onJoinClick={scrollToWaitlist} />
      <main className="flex-1">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
