import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * One entry, because there is one page.
 *
 * The lexicon is rendered entirely on the client — there is no router in this
 * app and no word has a URL of its own — so `/` is the whole of the site as far
 * as a crawler is concerned. A sitemap this short still earns its place: it
 * declares the canonical origin (which, until lib/site.ts, the metadata was
 * getting wrong) and gives search engines a lastModified to work from.
 *
 * Worth knowing before anyone tries to make this bigger: the way to grow it is
 * not to add entries here, it is to give the 134 words routes of their own
 * (`/word/edulcorate`). That would turn one indexable page into 135, each with
 * its own title and description — far and away the largest SEO gain available
 * to this site, and a real piece of work rather than a line in this file.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
