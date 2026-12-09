import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import { siteMetadata } from "@/src/data/portfolio";
import "./globals.css";

const ui = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-ui" });
const prose = Newsreader({ subsets: ["latin"], variable: "--font-prose" });
const { url, title, description } = siteMetadata;

export const metadata = {
  metadataBase: url ? new URL(url) : undefined,
  title,
  description,
  openGraph: { title, description, url, type: "website" },
  twitter: { title, description, card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ui.variable} ${prose.variable}`}>
      <body>{children}</body>
    </html>
  );
}
