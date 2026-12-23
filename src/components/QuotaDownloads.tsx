import { Download } from "lucide-react";
import { quotaDownload, quotaRelease, quotaStore } from "@/data/quota";

export default function QuotaDownloads() {
  return <div className="landscape-downloads quota-downloads" aria-label="Download Quota" role="group">
    {(["mac", "windows"] as const).map(platform => {
      const name = platform === "mac" ? "Mac" : "Windows";
      const fromStore = platform === "windows" && quotaStore;
      return <a key={platform} className="hero-primary" href={quotaDownload(platform)}
        download={fromStore ? undefined : quotaRelease[platform].file}
        aria-label={"Download Quota for " + name + (fromStore ? " from Microsoft Store" : "")}>
        <Download size={16} aria-hidden="true" />
        <span>Download <span className="download-for">for </span>{name}</span>
      </a>;
    })}
  </div>;
}
