import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteFrame from "@/components/SiteFrame";
import { pageMetadata, siteOrigin } from "@/lib/pageMetadata";

const title = "Nikolai Tennant | AI Engineer";
const description = "Nikolai Tennant is an AI engineer in London. He builds multi-agent systems at AlphaX and independently studies the biology of ageing.";

// Announce both palettes before first paint. The saved choice is applied below.
export const viewport: Viewport = { colorScheme: "light dark" };

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  ...pageMetadata("/", title, description, "Nikolai Tennant, AI Engineer"),
  icons: {
    icon: { url: process.env.NODE_ENV === "development" ? "/icon-local.svg" : "/icon.svg", type: "image/svg+xml" },
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

const initTheme = `
  (() => {
    let theme;
    try { theme = localStorage.getItem("portfolio-theme"); } catch {}
    document.documentElement.classList.toggle(
      "dark", theme !== "light"
    );
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body className="min-h-screen bg-background antialiased"><SiteFrame>{children}</SiteFrame></body>
    </html>
  );
}
