import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 86% 22%, rgba(255, 138, 0,0.22), transparent 46%), linear-gradient(155deg, #0B1220 0%, #0B1220 56%, #1E293B 100%)",
          color: "#F1F5F9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "#FF8A00",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0B1220",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              S
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              StackDrove
            </div>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(255, 138, 0,0.16)",
              border: "1px solid rgba(255, 138, 0,0.45)",
              color: "#FF8A00",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            BUILD · AUTOMATE · SCALE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            <span>Smarter Systems.</span>
            <span style={{ color: "#FF8A00" }}>Stronger Business.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#E2E8F0",
              maxWidth: "820px",
            }}
          >
            Business Systems Engineering & Operations Automation — CRM, HRMS,
            Workflow Automation, MIS Dashboards & Data Management.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(241, 245, 249,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <div>stackdrove-gpvl.arcada.app</div>
          <div style={{ color: "#FF8A00", fontWeight: 700 }}>
            New Delhi, India
          </div>
        </div>
      </div>
    ),
    size
  );
}
