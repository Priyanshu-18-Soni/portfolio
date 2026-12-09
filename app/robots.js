import { siteMetadata } from "@/src/data/portfolio";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteMetadata.url && new URL("/sitemap.xml", siteMetadata.url).href,
  };
}
