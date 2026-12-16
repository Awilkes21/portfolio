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
        width: "100%",
        height: "100%",
        padding: "74px 96px",
        background: "#faf7f2",
        color: "#251e19"
      }}>
        <div style={{
          display: "flex",
          width: "100%",
          flexDirection: "column",
          justifyContent: "center",
          borderTop: "2px solid #8d352b",
          borderBottom: "2px solid #8d352b"
        }}>
          <div style={{ color: "#8d352b", fontSize: 23, letterSpacing: 4, fontWeight: 700 }}>
            SOFTWARE ENGINEER
          </div>
          <div style={{ fontSize: 94, lineHeight: 1.1, letterSpacing: -6, marginTop: 22 }}>
            {profile.name}
          </div>
          <div style={{ color: "#493d35", fontSize: 30, maxWidth: 780, marginTop: 26 }}>
            Simulation tools, data visualization, and automation
          </div>
        </div>
      </div>
    ),
    size
  );
}
