export const siteConfig = {
  name: "KONEKTflow",
  title: "KONEKTflow — Coming Soon",
  description: "Discover KONEKTflow. Something new is coming.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://konektflow.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /** First prototype launch target */
  launchDateIso: "2026-12-22T00:00:00+02:00",
  launchDateLabel: "December 22, 2026",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    x: process.env.NEXT_PUBLIC_X_URL ?? "",
  },
} as const;
