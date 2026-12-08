export interface CloudinaryVideoOptions {
  width?: number;
  quality?: string;
  format?: string;
}

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "";

/**
 * Resolves a video URL or Cloudinary public ID into a streamable URL with
 * automatic codec/quality optimization (`f_auto,q_auto`). Returns `null` when
 * no source is set or Cloudinary is not configured yet, enabling clean poster fallbacks.
 */
export function getOptimizedVideoUrl(
  source: string | null | undefined,
  options: CloudinaryVideoOptions = {}
): string | null {
  if (!source) return null;

  const format = options.format ?? "auto";
  const quality = options.quality ?? "auto";
  const transforms = [
    `f_${format}`,
    `q_${quality}`,
    options.width ? `w_${options.width}` : null,
  ]
    .filter(Boolean)
    .join(",");

  if (
    source.startsWith("http://") ||
    source.startsWith("https://") ||
    source.startsWith("/")
  ) {
    if (
      source.includes("res.cloudinary.com/") &&
      source.includes("/video/upload/") &&
      !source.includes("/f_")
    ) {
      return source.replace("/video/upload/", `/video/upload/${transforms}/`);
    }
    return source;
  }

  if (!CLOUD_NAME) return null;

  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${transforms}/${source}.mp4`;
}

/**
 * Resolves a first-frame Cloudinary poster image URL or falls back cleanly
 * to the local static placeholder asset.
 */
export function getVideoPosterUrl(
  videoSource: string | null | undefined,
  fallbackPoster: string
): string {
  if (
    !videoSource ||
    videoSource.startsWith("http://") ||
    videoSource.startsWith("https://") ||
    videoSource.startsWith("/") ||
    !CLOUD_NAME
  ) {
    return fallbackPoster;
  }

  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,f_auto,q_auto/${videoSource}.jpg`;
}
