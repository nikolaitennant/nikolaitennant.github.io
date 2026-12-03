import type { Metadata } from "next";

export const siteOrigin = new URL("https://nikolaitennant.com");
const identityImage = {
  url: "/portfolio-preview.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "Nikolai Tennant, AI Engineer, alongside Pip, his folded-paper bird.",
};
export const manuscriptImage = {
  url: "/research/timeflies/figure-6.png", width: 2008, height: 902, type: "image/png",
  alt: "The TimeFlies manuscript’s comparison of age-prediction models and diagram of the convolutional network.",
};
export const ragScholarImage = {
  url: "/projects/rag-scholar/native-preview.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "RAG Scholar for iPhone and iPad, with the class home and a cited answer from the native app.",
};

export function pageMetadata(path: string, title: string, description: string, shareTitle: string, image = identityImage): Metadata {
  const imageUrl = new URL(image.url, siteOrigin).href;
  const url = new URL(path, siteOrigin).href;
  return {
    title: process.env.NODE_ENV === "development" ? "Local · " + title : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: "Nikolai Tennant", title: shareTitle, description, url,
      images: [{ ...image, url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image", title: shareTitle, description,
      images: [{ url: imageUrl, alt: image.alt }],
    },
  };
}
