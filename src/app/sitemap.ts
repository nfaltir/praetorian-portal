import type { MetadataRoute } from "next";

/* Only the public welcome page belongs in search results. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.praetorianz.com/welcome" }];
}
