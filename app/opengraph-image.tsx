import { ImageResponse } from "next/og";

/**
 * Default OpenGraph image — rendered at build time using next/og.
 * Editorial composition: Fraunces title on paper, terracotta accent.
 *
 * Used as the fallback OG image for every page that doesn't define its own.
 */
export const runtime = "edge";

export const alt =
  "Surya Veena Adarsh Niketan Trust — Change Management For All";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#faf6ee",
          color: "#1a1814",
          padding: "80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "16px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#5a1f1a",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "1px",
              background: "#5a1f1a",
            }}
          />
          Change Management · For All
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "84px",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              fontWeight: 300,
              color: "#1a1814",
              display: "flex",
              flexWrap: "wrap",
              gap: "0 20px",
            }}
          >
            <span>Surya Veena Adarsh</span>
            <span>Niketan Trust</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#2d2822",
              fontStyle: "italic",
              maxWidth: "920px",
              lineHeight: 1.3,
            }}
          >
            A 15-year-old Indian non-profit. UDDAN · UTTHAN · PEHCHAN. 22,000+
            trained across schools, colleges, PSUs and government.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "14px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#8a8276",
            borderTop: "1px solid #d4cfc4",
            paddingTop: "20px",
          }}
        >
          <span>SVANT India · Est. 2010</span>
          <span style={{ color: "#c44d2b" }}>svantindia.org.in</span>
        </div>
      </div>
    ),
    size,
  );
}
