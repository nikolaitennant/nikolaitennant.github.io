import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";
import styles from "../landscapes.module.css";

export const metadata = pageMetadata(
  landscapePage + "privacy/", "Living Landscapes privacy policy | Nikolai Tennant",
  "What Living Landscapes stores on your Mac, when it connects to other services and how to remove a team sign-in.",
  "Privacy in Living Landscapes", livingLandscapesImage,
);

export default function LandscapePrivacy() {
  return (
    <article className={styles.page}>
      <Link href={landscapePage} className={styles.back}><ArrowLeft size={15} aria-hidden="true" /> Living Landscapes</Link>
      <header className={styles.privacyHeader}>
        <p className={styles.kicker}>Living Landscapes for Mac</p>
        <h1>Privacy policy</h1>
        <p className={styles.intro}>You can use the wallpaper without an account. Your Mac works out the daylight from its time zone and keeps your wallpaper settings locally.</p>
        <p className={styles.system}>Nikolai Tennant · 15 December 2026</p>
      </header>
      <section className={styles.section}>
        <h2>Downloads and updates</h2>
        <div>
          <p>The app downloads Aerial films from Apple as needed. Sparkle checks this website for updates and downloads signed releases from GitHub. You can switch off automatic checks in the app’s guide.</p>
          <p>When the app connects to an online service, that service and its hosting providers can see network information such as your IP address.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Claude Code and Codex</h2>
        <div>
          <p>The optional usage card starts off. If you turn it on, the app uses existing sign-ins on your Mac to request your remaining allowance from Anthropic or OpenAI. It uses local account details to distinguish profiles and caches readings on your Mac. Switch the card off to stop its checks.</p>
          <p>If you hand off a chat, review the text before copying it. Closing the window clears the draft. Your clipboard and the receiving chat can retain a copy. Sharing history and memory gives the selected accounts access to each other’s local conversations in the same tool.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Google sign-in</h2>
        <div>
          <p><strong>Private pilot only.</strong> In test builds, you can sign in with Google to unlock company artwork and collections. The app asks for your identity and email address. Your Gmail messages, contacts and personal Drive files stay outside this permission.</p>
          <p>My sign-in service runs on Cloudflare. It exchanges a sign-in code with Google and checks your account identifier, verified email and Workspace domain to confirm eligibility. It processes these details and renewal tokens in memory. It keeps no user database. Google account information is used only to check and renew access.</p>
          <p>Your Mac stores the renewal token and encryption key in Keychain, and keeps an encrypted copy of the team artwork locally. The app checks access again after 12 hours. If it cannot reach the service, the artwork is hidden 72 hours after the last successful check.</p>
          <p>Choose <strong>Sign out on this Mac</strong> under Company artwork to remove the local sign-in and encrypted copy. You can also remove the app’s access in your <a href="https://myaccount.google.com/connections">Google Account connections</a>. An existing offline team installation works independently.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Photos, video and weather</h2>
        <div>
          <p>In preview builds, your Mac processes personal photos, video, depth estimates and custom logos locally. Saving wallpaper stores a copy on the Mac. For video this is a silent clip and a still frame. Restoring the landscape collection removes the saved copy and leaves your original intact.</p>
          <p>Weather effects work offline. If you save a live forecast, <a href="https://api.met.no/">MET Norway</a> receives the rounded coordinates of the city you chose and your IP address. Choose an offline effect to stop requests and clear the saved forecast.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Questions or removal requests</h2>
        <div>
          <p>I develop Living Landscapes. <Link href="/contact/">Contact me</Link> for help with your data or removing a local copy. Please leave passwords, sign-in codes, tokens and private conversations out of your message.</p>
        </div>
      </section>
    </article>
  );
}
