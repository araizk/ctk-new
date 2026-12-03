import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OG_CARDS, ogCardForSlug, ogSlug } from "@/lib/og-cards";

// Every card is rendered once at build time and served as a static PNG.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(OG_CARDS).map((path) => ({ slug: ogSlug(path) }));
}

const WIDTH = 1200;
const HEIGHT = 630;

async function assets() {
  const root = process.cwd();
  const [display, body, bold, logo] = await Promise.all([
    readFile(join(root, "public/Fonts/ClashGrotesk-Medium.ttf")),
    readFile(join(root, "public/Fonts/Nunito-SemiBold.ttf")),
    readFile(join(root, "public/Fonts/Nunito-Bold.ttf")),
    readFile(join(root, "public/Images/logoWhite.svg")),
  ]);
  return {
    fonts: [
      { name: "Display", data: display, weight: 500 as const, style: "normal" as const },
      { name: "Body", data: body, weight: 600 as const, style: "normal" as const },
      { name: "Body", data: bold, weight: 700 as const, style: "normal" as const },
    ],
    logo: `data:image/svg+xml;base64,${logo.toString("base64")}`,
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const card = ogCardForSlug(slug);
  if (!card) {
    return new Response("Not found", { status: 404 });
  }
  const { fonts, logo } = await assets();
  const titleSize = card.title.length > 62 ? 58 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(160deg, #0d1526 0%, #0a1120 60%, #0b1430 100%)",
          color: "#ffffff",
          fontFamily: "Body",
          position: "relative",
        }}
      >
        {/* Soft brand glows */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 640,
            height: 640,
            borderRadius: 640,
            background: "radial-gradient(circle, rgba(43,143,232,0.35), rgba(43,143,232,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: 260,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: "radial-gradient(circle, rgba(123,108,255,0.22), rgba(123,108,255,0) 70%)",
          }}
        />

        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={64} height={36} alt="" />
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>CodetoKloud</span>
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#cfe3ff",
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(111,182,255,0.45)",
              background: "rgba(9,114,211,0.18)",
            }}
          >
            AI · Software · DevOps
          </span>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1020 }}>
          <span style={{ fontSize: 26, fontWeight: 700, color: "#6fb6ff" }}>{card.eyebrow}</span>
          <span
            style={{
              fontFamily: "Display",
              fontWeight: 500,
              fontSize: titleSize,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            {card.title}
          </span>
        </div>

        {/* Facts + domain */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {card.chips.slice(0, 3).map((chip) => (
              <span
                key={chip}
                style={{
                  fontSize: 21,
                  fontWeight: 600,
                  color: "#e6eefb",
                  padding: "10px 18px",
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: "rgba(255,255,255,0.06)",
                }}
              >
                {chip}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 22, fontWeight: 700, color: "#93a3b8" }}>codetokloud.com</span>
        </div>

        {/* Gradient rule */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 8,
            background: "linear-gradient(90deg, #0972d3 0%, #2b8fe8 48%, #7b6cff 85%, #ff9900 100%)",
          }}
        />
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" },
    },
  );
}
