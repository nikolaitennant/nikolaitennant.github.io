import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact | Nikolai Tennant",
  description: "Get in touch with Nikolai Tennant about AI engineering, research collaborations and his projects.",
};

export default function ContactPage() {
  return <Contact />;
}
