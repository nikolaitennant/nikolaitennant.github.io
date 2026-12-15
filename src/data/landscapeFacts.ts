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
export const landscapeUsage = "Claude/Codex card off by default. Local reads every 15 seconds, providers every five minutes with backoff.";
export const landscapeSharing = "New accounts start separate. Hand off a reviewed excerpt. Within one tool, sharing history and memory lets you resume. Codex also shares jobs and logs.";
export const landscapeUpdates = "By default, Sparkle checks for updates at launch, after your Mac wakes and every 30 minutes. You choose when to install.";
export const landscapePreview = "7.0 is in private testing. Import photos or silent video loops, trim and crossfade locally. A Tahiti wave uses real footage relit as it plays. One Settings window covers per-display choices, logo shadows and reflections, and the optional Liquid Glass usage widget. Frame limits up to 120 fps depend on footage and display. Separate sun, moon and star controls for open skies in stills are experimental.";
export const landscapeFacts = [
  livingLandscapes.origin,
  landscapeEditions, landscapeAvailability, "macOS 13+ on Apple silicon or Intel. No Mac App Store listing.",
  "117 views, 89 with footage. No account required.",
  "Swift, AppKit, SwiftUI. SegFormer maps sky, water and plants. Depth Anything V2 estimates terrain. Metal renders local light and shadows.",
  landscapeUsage, landscapeSharing, landscapeUpdates,
  "Pyrenees and Namib day sliders, seven clips. Mon lava, Wed Pyrenees.",
  "7.0 preview only. Tue alpine lake snowfall, Thu savanna logo shadows, Fri rainforest rain, Sat imported Lake Tahoe JPEG with depth, Sun moonlit dunes. Weather presets or city forecast. Films get at most clouds. Google team sign-in is in a private pilot.",
].join(" ");
