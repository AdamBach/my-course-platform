import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Claude Course — Free AI Course. Build by Doing.";

export const size = { width: 1200, height: 630 };

export const contentType = "image/png";

export default async function Image() {
  // Load Inter from Google Fonts — works in edge runtime (no fs access needed)
  const interRegular = fetch(
    "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2"
  ).then((res) => res.arrayBuffer());

  const interBold = fetch(
    "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiA.woff2"
  ).then((res) => res.arrayBuffer());

  const [regularData, boldData] = await Promise.all([interRegular, interBold]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a", // slate-900
          padding: "64px 72px",
          fontFamily: "Inter",
        }}
      >
        {/* Top: badge + site name */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {/* Indigo dot */}
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#6366f1",
              }}
            />
            {/* Badge */}
            <div
              style={{
                display: "flex",
                backgroundColor: "rgba(99,102,241,0.15)",
                border: "1px solid rgba(99,102,241,0.4)",
                borderRadius: "999px",
                padding: "6px 16px",
                color: "#a5b4fc",
                fontSize: "16px",
                fontWeight: 400,
                letterSpacing: "0.08em",
              }}
            >
              FREE COURSE
            </div>
          </div>

          {/* Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              marginTop: "12px",
            }}
          >
            <div
              style={{
                fontSize: "80px",
                fontWeight: 700,
                color: "#f8fafc",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              Claude Course
            </div>
            <div
              style={{
                fontSize: "32px",
                fontWeight: 400,
                color: "#94a3b8", // slate-400
                lineHeight: 1.4,
                maxWidth: "780px",
              }}
            >
              AI-assisted development.
              <span style={{ color: "#e2e8f0" }}> Build by doing.</span>
            </div>
          </div>
        </div>

        {/* Bottom: CTA + accent line */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Divider */}
          <div
            style={{
              width: "100%",
              height: "1px",
              backgroundColor: "rgba(148,163,184,0.15)", // slate-400 / 15%
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* CTA pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                backgroundColor: "#6366f1",
                borderRadius: "999px",
                padding: "14px 28px",
                color: "#fff",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.01em",
              }}
            >
              Start learning free →
            </div>

            {/* Domain */}
            <div
              style={{
                color: "#475569", // slate-600
                fontSize: "20px",
                fontWeight: 400,
                letterSpacing: "0.02em",
              }}
            >
              {process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https?:\/\//, "") ??
                "claudecourse.dev"}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regularData, weight: 400, style: "normal" },
        { name: "Inter", data: boldData, weight: 700, style: "normal" },
      ],
    }
  );
}
