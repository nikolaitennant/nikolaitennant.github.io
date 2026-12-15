import Hero from "@/components/Hero";
import HomeHighlights from "@/components/HomeHighlights";

export const metadata = {
  verification: { google: "_d34PUsMiQhl_1vU6GwsacyiaJOqIpva94H6AxSdXtI" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <HomeHighlights />
    </>
  );
}
