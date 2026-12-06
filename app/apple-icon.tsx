import { ImageResponse } from "next/og";
import { brand, gelasio } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: full-bleed navy (iOS applies its own corner mask). */
export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brand.navy,
        position: "relative",
      }}
    >
      <div style={{ fontFamily: "Gelasio", fontSize: 132, lineHeight: 1, color: "white", marginTop: 10 }}>V</div>
      <div
        style={{
          position: "absolute",
          right: 34,
          bottom: 40,
          width: 18,
          height: 18,
          borderRadius: 18,
          background: brand.accent,
        }}
      />
    </div>,
    { ...size, fonts: [{ name: "Gelasio", data: gelasio, style: "normal", weight: 400 }] },
  );
}
