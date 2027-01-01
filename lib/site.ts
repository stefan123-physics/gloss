/**
 * The canonical origin of the published site.
 *
 * This used to live in app/layout.tsx and fall back to localhost, which is the
 * wrong default for a value that ends up in metadata: NEXT_PUBLIC_SITE_URL was
 * not set in the deployment, so the live site served
 *
 *   og:image      http://localhost:3010/opengraph-image.png
 *   twitter:image http://localhost:3010/twitter-image.png
 *
 * and every share of the link — X, LinkedIn, WhatsApp, Slack, Discord — came up
 * with no preview image at all, because the URL is unreachable from anywhere
 * but the machine that built it. Measured on the deployed site, 2026-09-12.
 *
 * So the fallback is production. An environment variable still wins where one
 * is set, which is what a preview deployment or a custom domain needs; what has
 * changed is that forgetting to set it now costs a slightly wrong URL in local
 * development rather than a broken preview card in public.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gloss-navy.vercel.app";

/** Gloss, the companion Android app, on Google Play. */
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.raimonvibe.beautiful_words";

/**
 * Whether the prayer-chat chatbot (components/PrayerChat.tsx) is shown. Set to
 * true to bring it back; while it is off, its script is not loaded at all.
 */
export const SHOW_CHATBOT = false;

/** The maker's own site, linked from the footer. */
export const WEBSITE_URL = "https://stefan.gift";

/** The privacy policy of this website (the Android app has its own). */
export const PRIVACY_URL = `${WEBSITE_URL}/sites/gloss/privacy/`;
