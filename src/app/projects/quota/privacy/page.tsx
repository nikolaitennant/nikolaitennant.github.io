import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, quotaImage } from "@/lib/pageMetadata";
import styles from "../quota.module.css";
import privacy from "./privacy.module.css";

export const metadata = pageMetadata(
  "/projects/quota/privacy/", "Quota privacy policy | Nikolai Tennant",
  "How Quota checks allowances, stores local readings and handles optional account setup and chat sharing on Mac and Windows.",
  "Privacy in Quota", quotaImage,
);

export default function QuotaPrivacy() {
  return <article className={styles.page}>
    <Link href="/projects/quota/" className={styles.back}><ArrowLeft size={15} /> Quota</Link>
    <header className={privacy.header}>
      <small>Quota for Mac and Windows</small>
      <h1>Privacy policy</h1>
      <p>Quota shows Claude Code and Codex allowances on your desktop. You can use it without a Quota account. Automatic usage checks start when you turn on the widget.</p>
      <small>Nikolai Tennant · 23 December 2026</small>
    </header>
    <div className={privacy.body}>
      <section>
        <h2>Account checks</h2>
        <div>
          <p>Quota looks for existing Claude Code and Codex profiles on your computer. It uses account and workspace identifiers to match readings to profiles and avoid duplicate entries. You can also ask it to look for profiles during setup.</p>
          <p>Quota reads recent local usage records when available. To refresh Claude usage, it uses the existing Claude Code sign-in to ask Anthropic for your allowances over HTTPS. For Codex, it asks the local Codex command-line tool, which can contact OpenAI and renew its own sign-in.</p>
          <p>Those providers process requests under their own policies and can see connection details such as your IP address. Quota does not send your sign-ins, usage readings or conversations to me.</p>
        </div>
      </section>
      <section>
        <h2>Local storage</h2>
        <div>
          <p>Quota saves your preferences and recent readings on your computer. These may include account labels, email addresses, plans, percentages, reset times, check times and errors. The Windows interface also stores local WebView2 data. The usage cache relies on operating system file permissions. Other software running as you may be able to read it.</p>
          <p>On Mac, settings are in your user preferences and readings are in <code>~/Library/Caches/Quota</code>. The Windows website edition uses <code>%LOCALAPPDATA%\Quota</code>. The Microsoft Store edition keeps its own data in the package’s local storage.</p>
          <p>If you add an account, Quota can create a profile folder, prepare a sign-in script and open a terminal. You sign in with the provider’s tools. Optional terminal shortcuts can change your shell configuration or create a command file in your user folder. The Windows website edition may also add that folder to your PATH if you request a shortcut.</p>
        </div>
      </section>
      <section>
        <h2>Chats and history</h2>
        <div>
          <p>Profiles start separate. For a one-time handoff, Quota reads the text you paste or the file you select. It discards the draft when you close the review sheet. You decide what to copy and where to paste it. Your original file, clipboard tools and the receiving app may keep copies.</p>
          <p><strong>Share history &amp; memory</strong> links local data so both accounts can access and change past and future conversations. For Codex this can include archived sessions, jobs and logs. Only enable this if both accounts may access those records. The links can survive removal of Quota. Deleting a shared file can affect both accounts.</p>
        </div>
      </section>
      <section>
        <h2>Downloads and updates</h2>
        <div>
          <p>Website editions can check this site for updates. You can turn off automatic update checks in Quota. The hosting provider can see network information such as your IP address when you download the app or check for updates. Microsoft handles downloads and updates for the Store edition.</p>
        </div>
      </section>
      <section>
        <h2>Your controls</h2>
        <div>
          <p>Review names and readings in <strong>Accounts</strong>. Hide individual accounts or use a label that is safe to display. Presentation mode hides the card while checks continue. Switch off the widget or quit Quota to stop automatic usage checks.</p>
          <p>Quit Quota before clearing its cache. Uninstalling the Store edition clears its local app data. Website editions can leave settings and readings on your computer after removal. Provider accounts, exports, linked folders and shortcuts are separate. Manage provider data through the provider’s own controls.</p>
          <p><Link href="/contact/">Contact Nikolai Tennant</Link> for help accessing or removing local data or disconnecting a shared folder safely. Please leave out passwords, tokens, sign-in files and private chat content.</p>
        </div>
      </section>
    </div>
  </article>;
}
