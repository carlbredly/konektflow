import { NextResponse } from "next/server";
import { isValidEmail, normalizeEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

type WaitlistBody = {
  email?: string;
  source?: string;
  website?: string; // honeypot
};

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Waitlist is not configured yet. Add Supabase environment variables to enable signups.",
        },
        { status: 503 },
      );
    }

    const ip = getClientIp(request);
    const limited = rateLimit(`waitlist:${ip}`);
    if (!limited.success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    let body: WaitlistBody;
    try {
      body = (await request.json()) as WaitlistBody;
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    // Honeypot: bots fill hidden fields; humans leave them empty.
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        message: "You're on the list. We'll be in touch soon.",
      });
    }

    const email = normalizeEmail(body.email ?? "");
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const source =
      typeof body.source === "string" && body.source.trim().length > 0
        ? body.source.trim().slice(0, 64)
        : "landing";

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("waitlist").insert({ email, source });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This email is already on the waitlist." },
          { status: 409 },
        );
      }

      console.error("Waitlist insert error:", error.message);
      return NextResponse.json(
        { error: "Unable to join the waitlist right now. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      message: "You're on the list. We'll be in touch soon.",
    });
  } catch (error) {
    console.error("Waitlist unexpected error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
