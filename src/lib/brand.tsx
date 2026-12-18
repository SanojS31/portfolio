import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** For next/og, which needs the font file itself rather than next/font. */
export const syneFont = {
  name: "Syne",
  data: await readFile(join(process.cwd(), "src/assets/Syne-ExtraBold.ttf")),
  weight: 800 as const,
};

/** The gold "S." used for the favicon and the app icon. */
export function Monogram({ size, radius }: { size: number; radius: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        borderRadius: radius,
        background: "#0c3b33",
        color: "#e3b94f",
        fontFamily: "Syne",
        fontSize: size * 0.64,
        letterSpacing: "-0.04em",
        lineHeight: 1,
      }}
    >
      S.
    </div>
  );
}
