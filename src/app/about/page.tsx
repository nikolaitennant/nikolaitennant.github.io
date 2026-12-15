import { pageMetadata, siteOrigin } from "@/lib/pageMetadata";
import { brownFellowship, personalInfo } from "@/data/portfolio";
import About from "@/components/About";

export const metadata = pageMetadata(
  "/about/",
  "About me | Nikolai Tennant",
  "Meet Nikolai, a London-based AI engineer. From studying history at Brown to ageing research, retail machine learning at dunnhumby and building AI at AlphaX (NatureAlpha).",
  "About Nikolai Tennant",
);

export default function AboutPage() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: new URL("/about/", siteOrigin).href,
    mainEntity: {
      "@type": "Person",
      "@id": new URL("/about/#nikolai-tennant", siteOrigin).href,
      name: personalInfo.name,
      alternateName: brownFellowship.creditedName,
      jobTitle: personalInfo.title,
      url: new URL("/about/", siteOrigin).href,
      homeLocation: { "@type": "City", name: "London", containedInPlace: { "@type": "Country", name: "United Kingdom" } },
      worksFor: { "@type": "Organization", name: "AlphaX", alternateName: "NatureAlpha", url: "https://alphax.ai/" },
      image: new URL("/nikolai-tennant-garden.webp", siteOrigin).href,
      sameAs: [personalInfo.orcid, personalInfo.scholar, personalInfo.researchGate, personalInfo.openAlex, personalInfo.semanticScholar, personalInfo.github, personalInfo.linkedin],
    },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
    <About />
  </>;
}
