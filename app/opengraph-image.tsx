import { ImageResponse } from "next/og";
import { stages } from "@/lib/data/persona";
import { brand, geist, gelasio, gelasioItalic, parentLogo } from "@/lib/og";

export const alt = "Vivoki: From AI readiness to real capability. Assess, Practice, Learn, Evaluate on one platform.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: brand.navy,
        backgroundImage:
          "radial-gradient(circle at 88% 8%, rgba(22,143,240,0.42), rgba(22,143,240,0) 52%), radial-gradient(circle at 0% 100%, rgba(2,183,235,0.16), rgba(2,183,235,0) 45%)",
        color: "white",
        fontFamily: "Geist",
      }}
    >
      {/* Wordmark + parent brand */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ display: "flex", fontSize: 40, letterSpacing: "-0.02em" }}>
          Vivoki<span style={{ color: brand.accent, marginLeft: -6 }}>.</span>
        </div>
        <div style={{ width: 1, height: 30, background: "rgba(255,255,255,0.25)", margin: "0 22px" }} />
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.55)", marginRight: 14 }}>by</div>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
        <img src={parentLogo} width={143} height={45} alt="" />
      </div>

      {/* Headline */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 20, letterSpacing: "0.24em", color: brand.accentSoft }}>
          AI SKILL INTELLIGENCE PLATFORM
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", marginTop: 22, fontFamily: "Gelasio", lineHeight: 1.05 }}
        >
          <div style={{ fontSize: 84, letterSpacing: "-0.02em" }}>From AI readiness to</div>
          <div style={{ fontSize: 84, letterSpacing: "-0.02em", fontStyle: "italic", color: brand.accent }}>
            real capability.
          </div>
        </div>
      </div>

      {/* Journey strip */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {stages.map((stage, i) => (
            <div key={stage.id} style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 20px",
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: i === stages.length - 1 ? "rgba(22,143,240,0.22)" : "rgba(255,255,255,0.05)",
                  fontSize: 22,
                }}
              >
                <span style={{ color: brand.accentSoft, marginRight: 10 }}>{stage.number}</span>
                {stage.label}
              </div>
              {i < stages.length - 1 ? (
                <div style={{ width: 28, height: 2, background: "rgba(124,192,247,0.5)" }} />
              ) : null}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 16, color: "rgba(255,255,255,0.45)" }}>Concept redesign · illustrative data</div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: geist, style: "normal", weight: 400 },
        { name: "Gelasio", data: gelasio, style: "normal", weight: 400 },
        { name: "Gelasio", data: gelasioItalic, style: "italic", weight: 400 },
      ],
    },
  );
}
