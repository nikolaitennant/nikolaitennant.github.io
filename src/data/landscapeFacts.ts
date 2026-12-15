import { livingLandscapes } from "./portfolio";
import publication from "./landscapesRelease.json";

export const landscapePage = "/projects/living-landscapes/";
export const landscapeRepository = "https://github.com/nikolaitennant/living-landscapes-releases";
export const landscapeReleases = landscapeRepository + "/releases";

type Release = { version: string; build: number; file: string; bytes: number; sha256: string };

// Only the release process writes this record, after checking the published archive.
function publishedRelease(release: Release | null) {
  if (!release) return null;
  const { version, build, file, bytes, sha256 } = release;
  if (!/^\d+\.\d+(?:\.\d+)?$/.test(version) || !Number.isSafeInteger(build) || build < 1 ||
      !/^Living-Landscapes\.(zip|dmg)$/.test(file) || !Number.isSafeInteger(bytes) || bytes < 1 ||
      !/^[0-9a-f]{64}$/.test(sha256)) throw new Error("Invalid Living Landscapes release");
  return { ...release, url: landscapeReleases + "/download/v" + version + "/" + file,
    notes: landscapeReleases + "/tag/v" + version, size: Math.ceil(bytes / 1_000_000) + " MB" };
}

export const landscapeRelease = publishedRelease(publication.release);
export const landscapeAvailability = landscapeRelease
  ? `Free download v${landscapeRelease.version} on the website and GitHub Releases. Developer ID signed, notarised by Apple. Private source.`
  : "The interactive preview is available now. The first public Mac download is still in preparation.";
export const landscapeEditions = "Both editions use the same app, version and updater. The AlphaX edition adds company logo controls.";
export const landscapeUsage = "Optional Claude/Codex usage card, off by default. Local reads every 15 seconds, provider checks every five minutes with backoff.";
export const landscapeSharing = "New accounts start separate. Hand off a chat via a reviewed excerpt. In one tool, sharing history and memory enables resume. Codex also shares jobs and logs.";
export const landscapeUpdates = "By default, Sparkle checks for updates when you open the app, after your Mac wakes and every 30 minutes while the app runs. You decide when to install.";
export const landscapeFacts = [
  livingLandscapes.origin,
  landscapeEditions, landscapeAvailability, "macOS 13+ on Apple silicon or Intel. No Mac App Store listing.",
  "117 scenes, photos and Apple Aerial downloads. No account required.",
  "Swift, AppKit. SegFormer maps sky, water and vegetation. Depth Anything V2 estimates terrain. Metal simulates local sunlight and shadows.",
  landscapeUsage, landscapeSharing, landscapeUpdates,
  "Pyrenees and Namib day sliders, terrain maps, seven clips including lava at dusk.",
  "6.2 preview only. Snow, rain, logo shadows, Lake Tahoe photo import, night sky. Google team sign-in is in a private pilot.",
].join(" ");
