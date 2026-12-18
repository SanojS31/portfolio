import { ImageResponse } from "next/og";
import { Monogram, syneFont } from "@/lib/brand";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<Monogram size={size.width} radius={20} />, {
    ...size,
    fonts: [syneFont],
  });
}
