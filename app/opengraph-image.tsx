import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ecg =
  "M0 60 H140 Q150 48 160 60 H178 L184 66 L194 10 L204 84 L212 60 H232 Q250 42 268 60 H420 Q430 48 440 60 H458 L464 66 L474 10 L484 84 L492 60 H512 Q530 42 548 60 H700 Q710 48 720 60 H738 L744 66 L754 10 L764 84 L772 60 H792 Q810 42 828 60 H1056";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f2f0eb",
          color: "#1a1a19",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#6b6862",
            borderBottom: "1px solid rgba(26,26,25,0.15)",
            paddingBottom: 18,
          }}
        >
          <span style={{ color: "#c8361f" }}>{`${profile.year} MBBS`}</span>
          <span>{profile.batch.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, letterSpacing: -6, lineHeight: 0.9 }}>{profile.name}</div>
          <svg width="1056" height="96" viewBox="0 0 1056 96" style={{ marginTop: 28 }}>
            <path d={ecg} fill="none" stroke="#c8361f" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#4a4844" }}>
          <span>{profile.institution}</span>
          <span>{`Batch of ${profile.batch.year}`}</span>
        </div>
      </div>
    ),
    size,
  );
}
