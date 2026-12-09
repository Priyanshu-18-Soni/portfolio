import { siteMetadata } from "@/src/data/portfolio";

export default function sitemap() {
  return siteMetadata.url ? [{ url: new URL("/", siteMetadata.url).href }] : [];
}
