import release from "./quotaRelease.json";

export const quotaRelease = release;
export const quotaDownload = (platform: "mac" | "windows") =>
  "/downloads/quota/" + release.version + "/" + release[platform].file;
export const quotaSummary = "Nikolai built Quota for his AI team to track usage and reset times across multiple Claude Code and Codex accounts in one desktop widget for Mac and Windows.";
export const quotaDetails = [
  "Claude Code and Codex are two of the tools the AI team uses to assist with development. Checking each account individually interrupted their work. Quota lets them see the limits and reset times at a glance.",
  "Download the free " + release.version + " preview directly from the Quota page for Mac or Windows. The Mac ZIP is signed and notarised. The Windows ZIP is portable and unsigned.",
  "Right-click the Mac widget or open Quota in Spotlight for Settings. Show in menu bar is optional and off by default. Windows uses the system tray.",
  "The preview uses sample accounts. Try Light, Dark, Liquid Glass, Solid or Automatic with Compact, Standard and Expanded layouts or an individual account. Windows uses frosted glass.",
  "Turn on the widget to start checking. Quota reads local data every 15 seconds and checks providers about every five minutes with backoff. New accounts start separate. Hand off a reviewed excerpt, or opt in to sharing history and memory. Codex sharing also includes jobs and logs.",
].join(" ");
