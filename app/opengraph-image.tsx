import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { HusIllustration } from "@/components/onboarding/HusIllustration";

/*
  Delningsbilden (Open Graph, och Twitter via twitter-image.tsx). Statisk: den
  genereras en gång vid bygget. ImageResponse läser inte woff2, så typsnitten
  ligger som TTF i assets/fonts (samma Fraunces och DM Sans som appen, OFL).
*/

export const alt = "Husplanen – håller koll på huset, tillsammans.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [fraunces, dmSans] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Fraunces-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/DMSans-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 48,
          padding: "0 72px",
          background: "#F5EFE4",
        }}
      >
        <HusIllustration width={448} height={280} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontFamily: "Fraunces", fontSize: 92, lineHeight: 1.05, color: "#2C2416" }}>Husplanen</div>
          <div style={{ marginTop: 24, fontFamily: "DM Sans", fontSize: 36, lineHeight: 1.3, color: "#4A3F35" }}>
            Håller koll på huset, tillsammans.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 400 },
        { name: "DM Sans", data: dmSans, style: "normal", weight: 400 },
      ],
    },
  );
}
