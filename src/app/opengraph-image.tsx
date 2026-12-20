import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Andrew Wilkes, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 84,
        background: "#f7f3e9",
        color: "#201b18",
        alignItems: "center"
      }}>
        <div style={{ fontSize: 118, lineHeight: 1.1, letterSpacing: -7 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 64, letterSpacing: -3, color: "#9e301e", marginTop: 12 }}>
          Software Engineer
        </div>
        <div style={{ fontSize: 37, marginTop: 64, paddingTop: 30, borderTop: "2px solid #101114" }}>
          Web applications and APIs with React, Node.js, and Python
        </div>
      </div>
    ),
    size
  );
}
