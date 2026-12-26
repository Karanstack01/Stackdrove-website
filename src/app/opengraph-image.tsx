import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "StackDrove — Smarter Systems. Stronger Business. Business Systems Engineering & Operations Automation.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getSymbolDataUrl(): string | null {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "brand",
      "sd-symbol-light.png"
    );
    const buf = fs.readFileSync(filePath);
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const symbolSrc = getSymbolDataUrl();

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
            "radial-gradient(circle at 86% 20%, rgba(201,239,54, 0.22) 0%, rgba(38,63,53, 0.34) 34%, transparent 66%), radial-gradient(circle at 12% 90%, rgba(38,63,53, 0.55) 0%, transparent 50%), linear-gradient(155deg, #141916 0%, #0A1511 58%, #263F35 100%)",
          color: "#F5F4EC",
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
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                background: "#263F35",
                border: "1px solid rgba(201,239,54, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {symbolSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={symbolSrc}
                  alt="StackDrove"
                  width={42}
                  height={42}
                  style={{ objectFit: "contain" }}
                />
              ) : (
                <span style={{ color: "#FFFFFF", fontSize: "26px", fontWeight: 700 }}>
                  SD
                </span>
              )}
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              Stackdrove
            </div>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(38,63,53, 0.72)",
              border: "1px solid rgba(201,239,54, 0.45)",
              color: "#C9EF36",
              fontSize: "15px",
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
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            <span>Smarter Systems.</span>
            <span style={{ color: "#C9EF36" }}>Stronger Business.</span>
          </div>
          <div
            style={{
              fontSize: "25px",
              lineHeight: 1.42,
              color: "#E9F0E9",
              maxWidth: "820px",
            }}
          >
            Business Systems Engineering &amp; Operations Automation — CRM, HRMS,
            Workflow Automation, MIS Dashboards &amp; Data Management.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245,244,236, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#B2BDB6",
          }}
        >
          <div>StackDrove · Business Systems Engineering</div>
          <div style={{ color: "#C9EF36", fontWeight: 700 }}>
            New Delhi, India
          </div>
        </div>
      </div>
    ),
    size
  );
}
