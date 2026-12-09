import { ImageResponse } from "next/og";
import { personal, siteMetadata } from "@/src/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteMetadata.title;

export default function SocialImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: 80,
      background: "#E9EEE8", color: "#1E2A2B", borderLeft: "18px solid #1D5E5B",
    }}>
      <div style={{ fontSize: 96 }}>{personal.name}</div>
      <div style={{ fontSize: 42, color: "#1D5E5B" }}>{personal.role}</div>
    </div>,
    size
  );
}
