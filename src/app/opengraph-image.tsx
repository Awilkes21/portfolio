import { ImageResponse } from "next/og";
import { profile, socialImage } from "@/data/profile";

export const alt = socialImage.alt;
export const size = { width: socialImage.width, height: socialImage.height };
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
          {profile.role}
        </div>
        <div style={{ fontSize: 37, marginTop: 64, paddingTop: 30, borderTop: "2px solid #101114" }}>
          Web applications, APIs and real-time systems
        </div>
      </div>
    ),
    size
  );
}
