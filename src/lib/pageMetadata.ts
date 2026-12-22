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
  url: "/projects/rag-scholar/film-class-preview.jpg?v=19", width: 1200, height: 630, type: "image/jpeg",
  alt: "The Film Editing class on RAG Scholar for iPhone, alongside a cited passage about the sound of a station bell.",
};
export const senidImage = {
  url: "/research/senid/cell-comparison.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "Fluorescence microscopy from SenID, showing a cycling human nucleus beside a senescent one.",
};
export const quotaImage = {
  url: "/projects/quota/share.jpg?v=2", width: 1200, height: 630, type: "image/jpeg",
  alt: "Quota in light and dark mode, showing sample Claude Code and Codex allowances and reset times.",
};
export const livingLandscapesImage = {
  url: "/projects/living-landscapes/share-pyrenees.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "Living Landscapes casts evening light across the mist in Damien Dufour’s photograph of the French Pyrenees.",
};
export const reportImages: Partial<Record<string, typeof identityImage>> = {
  senid: senidImage,
  "premier-league": {
    url: "/reports/figures/premier-forecasts.jpg", width: 1200, height: 630, type: "image/jpeg",
    alt: "The Premier League model correctly forecast 91 of 150 matches, including 2 of 30 draws.",
  },
  airbnb: {
    url: "/projects/airbnb/nightly-error.jpg", width: 1200, height: 630, type: "image/jpeg",
    alt: "Mean absolute nightly price errors in Los Angeles County were $88.28 for the baseline, $50.22 for linear regression and $50.19 for lasso.",
  },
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
