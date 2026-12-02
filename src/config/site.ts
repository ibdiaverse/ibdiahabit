/**
 * Central site configuration. Edit values here (or via env vars) before deploying.
 */
/** "" locally and on a custom domain; "/ibdiahabit" on GitHub Pages. */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ibdiaverse.github.io").replace(/\/$/, "");

/** Prefix a public-folder path (e.g. "/images/logo.webp") with the base path. */
export const asset = (path: string) => `${basePath}${path}`;

/** Absolute public URL for a site path (e.g. "/privacy-policy/"). */
export const absoluteUrl = (path = "/") => `${siteOrigin}${basePath}${path}`;

export const siteConfig = {
  name: "IbdiaHabit",
  developer: "IbdiaVerse",
  tagline: "Small habits. Bigger you.",
  title: "IbdiaHabit - Free Offline Daily Habit Tracker",
  description:
    "Build better habits with IbdiaHabit, a free offline habit tracker with daily reminders, calendar, streaks, statistics, and no ads or registration.",

  /**
   * Public base URL of the site (origin + base path), no trailing slash.
   * Set NEXT_PUBLIC_SITE_URL to the origin only (e.g. https://habit.ibdiaverse.com)
   * and NEXT_PUBLIC_BASE_PATH to "" (custom domain) or "/ibdiahabit" (GitHub Pages).
   */
  url: `${siteOrigin}${basePath}`,

  /**
   * Official Google Play listing URL. Leave empty to show a "Coming soon" state.
   * Example: "https://play.google.com/store/apps/details?id=<package.name>"
   */
  playStoreUrl: process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "",

  /** Verified support email. Leave empty to hide it everywhere. */
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "ibdiaverse@gmail.com",

  /** Privacy policy effective date (ISO yyyy-mm-dd). Leave empty to show a placeholder. */
  privacyEffectiveDate: process.env.NEXT_PUBLIC_PRIVACY_DATE ?? "2026-12-02",

  /** Pixel size of the screenshot files; keeps the original aspect ratio. */
  screenshotSize: { width: 506, height: 1076 },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Privacy Policy", href: "/privacy-policy" },
] as const;

export const screenshots = [
  { key: "home", label: "Home Dashboard", alt: "IbdiaHabit home dashboard showing today's habits and progress" },
  { key: "calendar", label: "Calendar", alt: "IbdiaHabit habit calendar with completed, partial and missed days" },
  { key: "statistics", label: "Statistics", alt: "IbdiaHabit statistics screen with streaks and completion rates" },
  { key: "achievements", label: "Achievements", alt: "IbdiaHabit achievements screen with unlocked milestones" },
  { key: "settings", label: "Settings", alt: "IbdiaHabit settings screen with reminders, backup and restore options" },
] as const;

export const screenshotSrc = (key: string) => asset(`/images/screenshots/${key}.webp`);
