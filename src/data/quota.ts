import release from "./quotaRelease.json";

export const quotaRelease = release;
export const quotaDownload = (platform: "mac" | "windows") =>
  "/downloads/quota/" + release.version + "/" + release[platform].file;
export const quotaSummary = "Nikolai built Quota for his AI team to track usage and reset times across multiple Claude Code and Codex accounts in one desktop widget for Mac and Windows.";
export const quotaDetails = [
  "Claude Code and Codex are two of the tools the AI team uses to assist with development. Checking each account individually interrupted their work. Quota lets them see the limits and reset times at a glance.",
  "Download Quota " + release.version + " for free from the Quota page for Mac or Windows. Unzip the signed and notarised Mac app into Applications. On Windows run " + release.windows.file + ". The Windows installer is unsigned.",
  "Open Quota from Spotlight on Mac or Start on Windows. Closing the window leaves the widget running. Right-click the Mac widget or use the Windows tray for settings. The Mac menu bar icon is optional and off by default.",
  "If you have the 0.1 preview, quit it and install the new download once. Your settings carry over. From version 0.2 Quota checks a signed update feed daily and asks before installing. You can turn off automatic checks or choose Check for Updates in the app.",
  "The preview uses sample accounts. Try Light, Dark, Liquid Glass, Solid or Automatic with Compact, Standard and Expanded layouts or an individual account. Windows uses frosted glass.",
  "Turn on the widget to start checking. Quota reads local data every 15 seconds and checks providers about every five minutes with backoff. New accounts start separate. Hand off a reviewed excerpt, or opt in to sharing history and memory. Codex sharing also includes jobs and logs.",
].join(" ");
