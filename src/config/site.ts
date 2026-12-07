export const siteConfig = {
  name: "KONEKTflow",
  title: "KONEKTflow — Coming Soon",
  description: "Discover KONEKTflow. Something new is coming.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://konektflow.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    x: process.env.NEXT_PUBLIC_X_URL ?? "",
  },
} as const;
