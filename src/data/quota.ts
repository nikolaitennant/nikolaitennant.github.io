import release from "./quotaRelease.json";

export const quotaRelease = release;
export const quotaDownload = (platform: "mac" | "windows") =>
  "/downloads/quota/" + release.version + "/" + release[platform].file;
export const quotaSummary = "Quota is a desktop widget for Mac and Windows. See how much Claude Code and Codex usage you have left and when each limit resets.";
export const quotaDetails = [
  "Download the free " + release.version + " preview directly from the Quota page for Mac or Windows. The Mac ZIP is signed and notarised. The Windows ZIP is portable and unsigned.",
  "Right-click the Mac widget or open Quota in Spotlight for Settings. Show in menu bar is optional and off by default. Windows uses the system tray.",
  "The preview uses sample accounts. Try Light, Dark, Liquid Glass, Solid or Automatic with Compact, Standard and Expanded layouts or an individual account. Windows uses frosted glass.",
  "Turn on the widget to start checking. Quota reads local data every 15 seconds and checks providers about every five minutes with backoff. New accounts start separate. Hand off a reviewed excerpt, or opt in to sharing history and memory. Codex sharing also includes jobs and logs.",
].join(" ");
