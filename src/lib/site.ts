// Single source of truth for the public site URL.
// Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain (e.g. https://kafacafe.com).
// The fallback is only used in local/dev or if the env var is not configured.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kafacafeandresto.vercel.app";

// Image used for social share previews (Open Graph + Twitter cards).
// A real cafe ambience photo from the gallery.
export const OG_IMAGE = "/images/atmosphere/atmosphere-1.jpg";
