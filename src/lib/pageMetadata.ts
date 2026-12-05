import type { Metadata } from "next";

export const siteOrigin = new URL("https://nikolaitennant.com");
const identityImage = {
  url: "/portfolio-preview.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "Nikolai Tennant, AI Engineer, alongside Pip, his folded-paper bird.",
};
export const timefliesImage = {
  url: "/research/timeflies/age-groups.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "TimeFlies classified donor ages of 5, 30, 50 and 70 days from a single nucleus with 94.6% test accuracy.",
};
export const ragScholarImage = {
  url: "/projects/rag-scholar/citation-preview.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "A RAG Scholar iPhone answer alongside the passage it cites on page 45 of a psychology document.",
};
export const senidImage = {
  url: "/research/senid/cell-comparison.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "Fluorescence microscopy from SenID, showing a cycling human nucleus beside a senescent one.",
};

export function pageMetadata(path: string, title: string, description: string, shareTitle: string, image = identityImage): Metadata {
  const imageUrl = new URL(image.url, siteOrigin).href;
  const url = new URL(path, siteOrigin).href;
  return {
    title: process.env.NODE_ENV === "development" ? "Local · " + title : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "en_GB", siteName: "Nikolai Tennant", title: shareTitle, description, url,
      images: [{ ...image, url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image", title: shareTitle, description,
      images: [{ url: imageUrl, alt: image.alt }],
    },
  };
}
