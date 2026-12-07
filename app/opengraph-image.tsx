import { ogSize, renderHomeImage } from "@/lib/og";

export const alt = "TrueFit — the simple app for running a tailor shop";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderHomeImage();
}
