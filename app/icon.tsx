import { ImageResponse } from "next/og";
import { brand, gelasio } from "@/lib/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon: a Gelasio "V" on a navy rounded square, with the wordmark's blue dot. */
export default async function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brand.navy,
        borderRadius: 7,
        position: "relative",
      }}
    >
      <div style={{ fontFamily: "Gelasio", fontSize: 26, lineHeight: 1, color: "white", marginTop: 2 }}>V</div>
      <div
        style={{
          position: "absolute",
          right: 4,
          bottom: 5,
          width: 5,
          height: 5,
          borderRadius: 5,
          background: brand.accent,
        }}
      />
    </div>,
    { ...size, fonts: [{ name: "Gelasio", data: gelasio, style: "normal", weight: 400 }] },
  );
}
