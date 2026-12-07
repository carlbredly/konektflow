"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { isValidEmail, normalizeEmail } from "@/lib/email";

type FormStatus = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalized = normalizeEmail(email);
    if (!isValidEmail(normalized)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: normalized,
          source: "landing",
          website: honeypot,
        }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to join the waitlist right now.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "You're on the list. We'll be in touch soon.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-xl rounded-2xl border border-[#00D6C9]/25 bg-white/[0.03] px-5 py-4 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm text-[#F7F8FA] sm:text-base">{message}</p>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-3 sm:flex-row sm:items-stretch"
        noValidate
      >
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>

        {/* Honeypot — hidden from users */}
        <div aria-hidden="true" className="absolute -left-[9999px] opacity-0">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <input
          id="waitlist-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage("");
            }
          }}
          placeholder="Enter your email address"
          disabled={status === "loading"}
          className="h-12 flex-1 rounded-full border border-white/10 bg-[#0A0D12]/80 px-5 text-sm text-[#F7F8FA] outline-none transition-[border-color,box-shadow] placeholder:text-[#9299A6]/70 focus:border-[#00D6C9]/50 focus:shadow-[0_0_0_3px_rgba(0,214,201,0.12)] disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00D6C9] to-[#287BFF] px-6 text-sm font-medium text-[#050607] transition-[transform,filter,opacity] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6C9]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050607] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Joining…
            </>
          ) : (
            "Get early access →"
          )}
        </button>
      </form>

      <AnimatePresence>
        {status === "error" && message ? (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 text-center text-sm text-red-300/90"
            role="alert"
          >
            {message}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
