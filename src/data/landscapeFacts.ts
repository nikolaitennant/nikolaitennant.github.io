import { livingLandscapes } from "./portfolio";
import publication from "./landscapesRelease.json";
import store from "./windowsStore.json";

export const landscapePage = "/projects/living-landscapes/";
export const landscapeRepository = "https://github.com/nikolaitennant/living-landscapes-releases";
export const landscapeReleases = landscapeRepository + "/releases";

type Installer = { file: string; bytes: number; sha256: string };
type Release = Installer & { version: string; build: number; windows?: Installer };

// Only the release process writes this record, after checking the published archive.
function publishedRelease(release: Release | null) {
  if (!release) return null;
  const { version, build, file, bytes, sha256, windows } = release;
  const valid = (x: Installer, name: RegExp) => name.test(x.file) && Number.isSafeInteger(x.bytes) && x.bytes > 0 && /^[0-9a-f]{64}$/.test(x.sha256);
  if (!/^\d+\.\d+(?:\.\d+)?$/.test(version) || !Number.isSafeInteger(build) || build < 1 ||
      !valid({ file, bytes, sha256 }, /^Living-Landscapes\.(zip|dmg)$/) ||
      (windows && !valid(windows, /^LivingLandscapesSetup\.exe$/))) throw new Error("Invalid Living Landscapes release");
  const download = (x: Installer) => ({ ...x, url: landscapeReleases + "/download/v" + version + "/" + x.file, size: Math.ceil(x.bytes / 1_000_000) + " MB" });
  return { ...download({ file, bytes, sha256 }), version, build, windows: windows ? download(windows) : null,
    notes: landscapeReleases + "/tag/v" + version };
}

export const landscapeRelease = publishedRelease(publication.release);
export const landscapeStore = store.livingLandscapes;
export const landscapeWindowsDownload = landscapeStore || landscapeRelease?.windows?.url;
export const landscapeAvailability = landscapeRelease
  ? `Free download for Mac v${landscapeRelease.version} from GitHub Releases. Developer ID signed, notarised by Apple.${landscapeStore ? " Microsoft Store installs and updates the free Windows app." : landscapeRelease.windows ? " Windows 10 and 11." : ""} Private source.`
  : "The interactive preview is available now. The first public Mac download is still in preparation.";
export const landscapeEditions = "Each channel gives teams and individuals the same app and updater. Anyone can import their own logo. Verified company accounts load private artwork and collections.";
export const landscapeUpdates = "Website copies check for updates at launch, after your computer wakes and every 30 minutes. You choose when to install.";
export const landscapePreview = [
  ...(landscapeStore ? ["The Windows Store edition offers full-screen playback without installing a screen saver. Quit any website copy and disable its startup option before switching."] : []),
  "The Living Landscapes comparison on the homepage and project detail page opens on Damien Dufour’s photograph of mist in the French Pyrenees. The original is on the left and the wallpaper starts at 21:00 on the right. Drag the divider to compare them. The time slider changes the light independently. Play day runs for eight seconds.",
  "On Projects, recorded previews play a Metal export. Holding an hour uses simpler browser lighting so the film keeps moving. A sky mask keeps the moon and stars above the trees in the Pyrenees. In Sunset flight, 24 masks follow the hills above the tea gardens. Kelp forest shows light fading with depth. Twelve angles record which directions are blocked. Both Mac and Windows use the solar position to shade the hills.",
  "Settings → Landscapes → Movement filters the current collection by water, mist, clouds or plants. It leaves the schedule alone. For the Windows website edition, use the mountains icon in the system tray to open Settings → General → Updates. Choose Check for Updates, then Update now.",
  "Menu bar → Preview opens Settings on Landscapes, or Motion for your own media. General holds Google sign-in. Check for Updates… is on the menu bar panel and under General.",
  "Selecting a scene defaults to Use for today. Save changes applies it now and the schedule resumes tomorrow. Keep this view pins the scene. Keep schedule saves other edits only. Display pins override the schedule.",
  "Import photos and films, trim silent loops. The Tahiti wave has a 56-second Full wave option. Settings → Landscapes → Recorded videos shows offline clips. For Patagonian Peaks use Download video or Get 72s video. 23 aerial glides turn slowly. 38 forward shots hold after a minute.",
  "Use the app locally without an account. For sync, a Cloudflare Worker checks Google sign-in and mediates the private library. Firestore in London holds account records and saved settings. Firebase Storage in the eastern US holds selected images.",
  "Google requests identity and email only. No Drive access. Sync starts off. Save favourites, motion and sky settings. Photos and logos are separate choices. Up to 20 photos and 5 logos within 100 MB, 24 MB each.",
  "On another Mac or PC use the same account, Settings → General → My library → Latest setup → Preview. Save or cancel. Videos, location, chats, team art and usage accounts are excluded.",
  "Play a day previews 24 hours in one 15-second shot on downloaded videos at least 15s long. Drag the clock to hold light. The Neist Point lighthouse lights up at dusk. Weather → Open sky has sun, moon and stars on open photos and five videos. Full Patagonian Peaks flight, Sandstone Pillars, Acadia shoreline, Scottish loch and Neist Point lighthouse. Sky tracks separately from the tower.",
  "Weather presets or city forecast. Conditions shows each view’s options. Mist, rain and falling snow track the same five full videos. Other clips use clouds. Try Animate photo. Dunes stay dry, warm views skip snow, underwater and lava keep their lighting. Snow on slopes adds seasonal snow to two Icelandic highland photos.",
  "Preview midnight on Acadia for moonlight on water. Low sun, moon and logo reflections follow recorded ripples or the photo’s simulated swell. Cloud, land, lunar phase and crop affect visibility.",
  "Smart Loop under a downloaded video or Edit loop on an import uses Apple Vision locally to check both directions, align changing camera motion and adjust the blend length. No generation or upload. Clean loops and poor matches stay unchanged. Preview loop → Watch join. Set wallpaper saves a personal copy and pauses rotation.",
  "Offline videos filters the current collection. Motion → Smoothness adjusts drawing separately from speed. Automatic aims for 60 fps video or 30 photos on power and 15 on battery. Manual limits 15/30/60/120. Recording and screen limit playback.",
  "Compact 1080p, Balanced 4K/60, Highest up to 4K/120. A smaller saved file can use the same download. Downloads has optional storage limits. Matching displays share playback. Displays → Live playback shows actual fps and limits.",
  "macOS caches a still for each Space. If Mission Control shows an old night scene, visit each desktop for a few seconds to refresh the still. Settings → Displays → Repair wallpaper preserves settings.",
  "Logo contrast adapts locally. Shadows and reflections. Up to 120 fps depending on footage and display. The separate weekly gallery ends on Sunday with Andrew Svk’s Namib photograph.",
].join(" ");
export const landscapeFacts = [
  livingLandscapes.origin,
  landscapeEditions, landscapeAvailability, "macOS 13+, Apple silicon or Intel. Outside the Mac App Store.",
  "109 views, 89 with footage. No account required.",
  "DETR ResNet-50 maps sky, water and plants. Depth Anything V2 estimates terrain. Mac uses Swift and Metal. Windows uses WebView2 and WebGL.",
  landscapeUpdates,
  "Projects opens on a photo. Tap for Painted Canyon, Redwood River or Skye video. The homepage and Learn more default to the Pyrenees at 21:00. Other comparisons include Namib dunes, Sunset flight, Kelp forest video and Acadia film. How I built it shows masks and depth.",
  "A week on my desktop, seven clips (20–24s). Mon Tuscany, Tue Iceland sunset, Wed Pyrenees, Thu centred AlphaX logo and water reflection at Neist Point on Skye, Fri Acadia cliffs, Sat imported Lake Tahoe JPEG with depth, Sun moonlit Namib.",
].join(" ");
