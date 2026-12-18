import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { profile } from "@/content/profile";
import { syneFont } from "@/lib/brand";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PHOTO = { width: 576, height: 570 };

// next/og cannot read WebP, so the photo is converted while building.
const photo = await sharp(join(process.cwd(), "public/sanoj.webp"))
  .resize(PHOTO.width, PHOTO.height)
  .png()
  .toBuffer();
const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

// Same rings as the hero, centred behind the photo.
const CENTRE = { x: 880, y: 330 };

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#0c3b33",
          fontFamily: "Syne",
        }}
      >
        <svg
          width="1100"
          height="1100"
          viewBox="-550 -550 1100 1100"
          fill="none"
          style={{
            position: "absolute",
            left: CENTRE.x - 550,
            top: CENTRE.y - 550,
          }}
        >
          <circle r="200" stroke="#2f7a6a" strokeWidth="2" />
          <circle
            r="300"
            stroke="#2f7a6a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 10"
          />
          <circle cx="-260" cy="-150" r="9" fill="#e3b94f" />
          <circle r="420" stroke="#24685a" strokeWidth="2" />
          <circle cx="-386" cy="165" r="8" fill="#9fd8c0" />
        </svg>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          style={{
            position: "absolute",
            left: CENTRE.x - PHOTO.width / 2,
            bottom: 0,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 72,
            top: 210,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              color: "#f3f4ef",
              fontSize: 112,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            SANOJ
          </div>
          <div style={{ marginTop: 28, color: "#e3b94f", fontSize: 40 }}>
            {profile.role}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [syneFont] },
  );
}
