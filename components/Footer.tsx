import { Feather } from "lucide-react";
import { Divider } from "@/components/Divider";
import { SocialLinks } from "@/components/SocialLinks";
import { PRIVACY_URL, WEBSITE_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 pb-28 pt-4 text-center text-sm text-foreground-muted">
      <Divider symbol="✒" />
      <p className="flex items-center justify-center gap-2">
        <Feather className="h-4 w-4 text-accent-gold" strokeWidth={1.5} />
        Beautiful Words &middot; a small lexicon, kept with care
      </p>
      <SocialLinks />
      {/* The words themselves are written work, not data. Saying so on the page
          is the only place a reader — or a scraper's owner — will ever see it;
          CONTENT-LICENSE is not served to browsers. */}
      <p className="mt-3 text-xs">
        &copy; {new Date().getFullYear()} Beautiful Words by{" "}
        <a
          href={WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-2 transition hover:text-accent-gold"
        >
          Stefan
        </a>{" "}
        &middot; all rights reserved &middot;{" "}
        <a
          href={PRIVACY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition hover:text-accent-gold"
        >
          Privacy policy
        </a>
      </p>
    </footer>
  );
}
