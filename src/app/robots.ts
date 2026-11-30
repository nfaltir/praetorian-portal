import type { MetadataRoute } from "next";

/*
  Crawling is allowed everywhere on purpose. Private pages are kept out of
  search by their noindex header and metadata, and a crawler has to be able
  to fetch a page to see that. Blocking paths here would also advertise
  them, since this file is public. Login is what actually protects them.
*/
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.praetorianz.com/sitemap.xml",
  };
}
