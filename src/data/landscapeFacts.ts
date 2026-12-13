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
export const landscapeUsage = "The Account usage card shows remaining Claude and Codex allowances on this Mac. Off by default. It reads local data every 15 seconds and normally refreshes each account every five minutes. Expand to refresh manually. Rate limits can delay checks. Click an account for its last reading and next check.";
export const landscapeUpdates = "Sparkle checks for app updates every six hours when automatic checks are on. You can also choose Check for updates in the guide. Installation is optional.";
export const landscapeFacts = [
  `Nikolai wrote, “${livingLandscapes.origin}”`,
  landscapeAvailability, "macOS 13+ on Apple silicon or Intel. No Mac App Store listing.",
  "117 scenes, including photos and Apple Aerial footage fetched by the Mac.",
  livingLandscapes.longDescription, landscapeUsage, landscapeUpdates,
  "The demo slider shows Andrew Svk’s Namib dunes lit for 21 June in London.",
].join(" ");
