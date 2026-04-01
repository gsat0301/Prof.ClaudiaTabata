// Bunny.net URL signing utility
// Docs: https://docs.bunny.net/docs/cdn-token-authentication

import crypto from "crypto";

const BUNNY_SECURITY_KEY = process.env.BUNNY_SECURITY_KEY || "";
const BUNNY_CDN_HOSTNAME = process.env.BUNNY_CDN_HOSTNAME || "your-zone.b-cdn.net"; // e.g. claudia-videos.b-cdn.net

/**
 * Generate a signed Bunny.net URL for secure content delivery.
 * The URL expires after `expiresInSeconds` and can optionally be tied to a user IP.
 *
 * @param filePath - Path to the file on Bunny CDN (e.g. "/courses/lesson-1/video.mp4")
 * @param expiresInSeconds - How long the URL is valid (default: 3600 = 1 hour)
 * @param userIp - Optional: restrict URL to this IP for extra security
 */
export function generateSignedBunnyUrl(
  filePath: string,
  expiresInSeconds = 3600,
  userIp?: string
): string {
  const expires = Math.floor(Date.now() / 1000) + expiresInSeconds;

  // Build the hash string
  const hashBase = `${BUNNY_SECURITY_KEY}${filePath}${expires}${userIp ?? ""}`;
  const token = crypto
    .createHash("sha256")
    .update(hashBase)
    .digest("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");

  const params = new URLSearchParams({
    token,
    expires: expires.toString(),
  });

  if (userIp) {
    params.set("ip", userIp);
  }

  return `https://${BUNNY_CDN_HOSTNAME}${filePath}?${params.toString()}`;
}

/**
 * Get a secure embed URL for Bunny Stream (video player)
 * @param videoId - The Bunny Stream video ID
 * @param libraryId - Your Bunny Stream library ID
 */
export function getBunnyStreamEmbedUrl(videoId: string, libraryId: string): string {
  const STREAM_KEY = process.env.BUNNY_STREAM_API_KEY || "";
  const expires = Math.floor(Date.now() / 1000) + 3600;

  const hashString = `${libraryId}${STREAM_KEY}${expires}${videoId}`;
  const token = crypto
    .createHash("sha256")
    .update(hashString)
    .digest("hex");

  return `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}?token=${token}&expires=${expires}`;
}
