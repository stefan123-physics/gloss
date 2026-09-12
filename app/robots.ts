import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * The lexicon is written work, and the site hands all 134 entries to every
 * visitor inside the JavaScript bundle — so being private on GitHub protects
 * the history and nothing else. This file is where the intent is stated to
 * the machines; CONTENT-LICENSE states it to people.
 *
 * The split below is deliberate and worth keeping straight:
 *
 *   - SEARCH crawlers stay welcome. Being findable is how readers arrive, and
 *     how anyone hears about the app. Blocking them would cost more than the
 *     scraping does.
 *
 *   - TRAINING crawlers are refused. `Google-Extended` and `Applebot-Extended`
 *     are the two that matter most here, because they turn off AI training
 *     WITHOUT touching Google Search or Siri/Spotlight ranking. Blocking them
 *     costs nothing in reach.
 *
 *   - ANSWER-ENGINE crawlers that cite and link back (OAI-SearchBot,
 *     PerplexityBot, Claude-SearchBot) are allowed by omission. They send
 *     readers here. Move them into the refused list if that stops being true.
 *
 * None of this is enforcement — a crawler that ignores robots.txt will take
 * the words anyway. What it does is remove "there was no indication" as an
 * argument, which is the part that matters if it ever has to be argued.
 */

/** Crawlers whose stated purpose is collecting text to train models. */
const trainingCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "FacebookBot",
  "cohere-ai",
  "Diffbot",
  "Omgilibot",
  "ImagesiftBot",
  "Timpibot",
  "YouBot",
  "PanguBot",
  "AI2Bot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: trainingCrawlers,
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
