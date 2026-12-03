import type { Metadata } from "next";
import "./globals.css";
import SiteFrame from "@/components/SiteFrame";

const title = "Nikolai Tennant | AI Engineer";
const description = "Nikolai Tennant is an AI engineer in London. Explore his work at NatureAlpha and dunnhumby, published machine-learning research at Brown, and independent software projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nikolaitennant.github.io"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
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
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body className="min-h-screen bg-background antialiased"><SiteFrame>{children}</SiteFrame></body>
    </html>
  );
}
