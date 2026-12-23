import release from "./quotaRelease.json";
import store from "./windowsStore.json";

export const quotaRelease = release;
// A public listing can become available independently of a website release.
export const quotaStore = store.quota;
export const quotaDownload = (platform: "mac" | "windows") =>
  platform === "windows" && quotaStore ? quotaStore : "/downloads/quota/" + release.version + "/" + release[platform].file;
export const quotaSummary = "Nikolai built Quota for his AI team to track usage and reset times across multiple Claude Code and Codex accounts in one desktop widget for Mac and Windows.";
export const quotaDetails = [
  "Claude Code and Codex are two of the tools our team uses to assist with development. Quota shows limits and reset times at a glance.",
  "Get Quota for free on Mac or Windows. Unzip the signed, notarised Mac app into Applications.",
  quotaStore
    ? "Microsoft Store installs and updates Quota on Windows. Disable startup and quit the old copy first. Enable Quota in Settings → Apps → Startup."
    : "On Windows run " + release.windows.file + ". The Windows installer is unsigned.",
  "Open via Spotlight or Start. Closing the window keeps the widget running. For settings, right-click the Mac widget or use the Windows tray. The Mac menu bar icon starts off.",
  "Website edition upgrades preserve settings. Quit the 0.1 preview and install once. From 0.2 it checks a signed update feed daily and asks before installing. Disable checks or use Check for Updates.",
  "The preview uses sample accounts. Try Light, Dark, Liquid Glass, Solid or Automatic with Compact, Standard and Expanded layouts or an individual account. Windows uses frosted glass.",
  "Turn on the widget to start checking. Quota reads local data every 15 seconds and checks providers about every five minutes with backoff. New accounts start separate. Hand off a reviewed excerpt, or opt in to sharing history and memory. Codex sharing also includes jobs and logs.",
].join(" ");
