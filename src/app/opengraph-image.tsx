import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const dynamic = "force-static";

export const alt = `${site.name}: Governança de IA com evidências técnicas`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const lockup = await readFile(join(process.cwd(), "public", "brand", "aig-lockup.png"));
  const lockupSrc = `data:image/png;base64,${lockup.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#ffffff",
          color: "#111817",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(17,24,23,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,23,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 70,
            width: 280,
            height: 280,
            borderRadius: 999,
            background: "#008751",
            opacity: 0.9,
          }}
        />
        <img
          src={lockupSrc}
          width={420}
          height={114}
          alt=""
          style={{ width: 420, height: 114, objectFit: "contain", objectPosition: "left center" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 980 }}>
          <div style={{ fontSize: 58, fontWeight: 500, lineHeight: 1.12, letterSpacing: -1.4 }}>
            Nós implementamos IA na sua empresa. Com governança. Antes que ela vire risco.
          </div>
          <div style={{ fontSize: 26, color: "#525b58", maxWidth: 900, lineHeight: 1.35, fontFamily: "sans-serif" }}>
            Identificamos, avaliamos, controlamos e monitoramos sistemas de IA, e transformamos governança em
            evidências técnicas.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 15,
            letterSpacing: 3,
            color: "#008751",
            textTransform: "uppercase",
            fontFamily: "sans-serif",
          }}
        >
          <span>Identificar</span>
          <span style={{ color: "#525b58" }}>→</span>
          <span>Avaliar</span>
          <span style={{ color: "#525b58" }}>→</span>
          <span>Controlar</span>
          <span style={{ color: "#525b58" }}>→</span>
          <span>Monitorar</span>
          <span style={{ color: "#525b58" }}>→</span>
          <span>Evidenciar</span>
          <span style={{ color: "#525b58" }}>→</span>
          <span>Melhorar</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
