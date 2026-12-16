import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#8d352b",
        color: "#fff6eb",
        fontSize: 12,
        fontWeight: 700
      }}>
        AW
      </div>
    ),
    size
  );
}
