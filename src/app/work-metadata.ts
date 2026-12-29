import type { Work } from "./work-body";

/** Картинка для шерингу кейсу в openGraph. */
export function shareImages({ shareImage, coverAlt }: Work) {
  return [
    { url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: coverAlt },
  ];
}
