import { livingLandscapes } from "./portfolio";
import publication from "./landscapesRelease.json";

export const landscapePage = "/projects/living-landscapes/";
export const landscapeReleases = "https://github.com/nikolaitennant/living-landscapes-releases/releases";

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
  ? `Version ${landscapeRelease.version} is on the Living Landscapes page and GitHub Releases. Signed with Developer ID, notarised by Apple. Private source code.`
  : "The interactive preview is available now. The first public Mac download is still in preparation.";
export const landscapeEditions = "Both editions use the same app, version and updater. The AlphaX edition adds company logo controls.";
export const landscapeUsage = "Claude and Codex usage card off by default. Local reads every 15 seconds, provider checks every five minutes unless rate limited. Expand to refresh.";
export const landscapeSharing = "New accounts start separate. In Account usage, choose Hand off a chat and paste a reviewed excerpt into a new chat in either tool. Within one tool, opt in to sharing history and memory to resume the original chat. Codex also shares local jobs and logs.";
export const landscapeUpdates = "By default, Sparkle checks for updates when you open the app, after your Mac wakes and every 30 minutes while the app runs. You decide when to install.";
export const landscapeFacts = [
  `Nikolai wrote, “${livingLandscapes.origin}”`,
  landscapeEditions, landscapeAvailability, "macOS 13+ on Apple silicon or Intel. No Mac App Store listing.",
  "117 scenes with photos and Apple Aerial downloads.",
  "Swift and AppKit. SegFormer identifies sky, water and vegetation. Depth Anything V2 estimates terrain. Metal adjusts light and shadows to the local sun.",
  landscapeUsage, landscapeSharing, landscapeUpdates,
  "Preview of Andrew Svk’s Namib dunes on 21 June in London.",
].join(" ");
