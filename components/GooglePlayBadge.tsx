import { PLAY_STORE_URL } from "@/lib/site";

/** Links to Gloss, the companion app, using Google's official badge. */
export function GooglePlayBadge() {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block transition hover:opacity-85"
    >
      {/* Google's own hosted badge, already a 5 KB PNG: nothing to optimise. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Get it on Google Play"
        width={207}
        height={80}
        src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
      />
    </a>
  );
}
