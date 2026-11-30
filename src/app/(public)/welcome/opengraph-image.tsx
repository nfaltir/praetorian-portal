import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/*
  Link preview card for /welcome (Messenger, WhatsApp, Facebook, iMessage).
  Evergreen on purpose: apps cache previews for weeks, so no seasonal theme.
  Rendered once at build time. The crest is a PNG copy of xhs_logo.avif,
  because the image renderer cannot read AVIF.
*/
export const alt = "Praetorianz, Xavier High School Class of 2010, Chuuk";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#1f2328";
const MUTED = "#5f6670";
const RED = "#a3121f";

export default async function Image() {
  const crest = await readFile(join(process.cwd(), "src/assets/og-crest.png"));
  const crestSrc = `data:image/png;base64,${crest.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 96px",
          gap: 64,
          background: "linear-gradient(160deg, #fffdf9 0%, #f6efe6 100%)",
          borderBottom: `14px solid ${RED}`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={crestSrc} width={240} height={228} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: MUTED }}>XAVIER HIGH SCHOOL · CHUUK</div>
          <div style={{ fontSize: 112, color: INK, lineHeight: 1.05, marginTop: 14 }}>Praetorianz</div>
          <div style={{ fontSize: 46, color: RED, marginTop: 10 }}>Class of 2010</div>
          <div style={{ fontSize: 28, color: MUTED, marginTop: 30 }}>Reunion 2030 · Classmates only</div>
        </div>
      </div>
    ),
    size,
  );
}
