// Cloudinary helpers. The cloud name comes from NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in .env.local.
//
// Images:  <CldImage src="your-public-id" width={1600} height={900} alt="..." />   (from "next-cloudinary")
// Videos:  cldVideo("your-public-id") / cldPoster("your-public-id") below, used in a <video> tag.
//
// A public ID is the asset's name in your Cloudinary Media Library, without the file extension
// (e.g. https://res.cloudinary.com/<cloud>/video/upload/v123/dp-new-web.mp4  →  "dp-new-web").
import { getCldVideoUrl } from "next-cloudinary";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "xy9mbaf8";

/** Optimised video URL: best format and quality for each browser, resized to `width`. */
export function cldVideo(publicId: string, width = 1600) {
  return getCldVideoUrl(
    { src: publicId, width, format: "auto", quality: "auto" },
    { cloud: { cloudName: CLOUD } }
  );
}

/**
 * A still frame from a video (taken `atSecond` seconds in), as a JPG.
 * Pass `height` too to crop it to that exact shape (used for thumbnails).
 */
export function cldPoster(publicId: string, width = 1600, height?: number, atSecond = 1) {
  const size = height ? `c_fill,g_auto,w_${width},h_${height}` : `c_limit,w_${width}`;
  return `https://res.cloudinary.com/${CLOUD}/video/upload/so_${atSecond},${size},f_jpg,q_auto/${publicId}`;
}
