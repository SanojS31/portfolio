import { ImageResponse } from "next/og";
import { Monogram, syneFont } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Square: the phone rounds the corners itself.
export default function AppleIcon() {
  return new ImageResponse(<Monogram size={size.width} radius={0} />, {
    ...size,
    fonts: [syneFont],
  });
}
