import { pageMetadata } from "@/lib/pageMetadata";
import Contact from "@/components/Contact";

export const metadata = pageMetadata(
  "/contact/",
  "Contact | Nikolai Tennant",
  "Get in touch with Nikolai Tennant about AI engineering, research collaborations and his projects.",
  "Contact Nikolai Tennant",
);

export default function ContactPage() {
  return <Contact />;
}
