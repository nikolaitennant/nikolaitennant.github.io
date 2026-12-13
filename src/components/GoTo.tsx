"use client";
import { useEffect } from "react";

// Sends a visitor straight on to the page this one stands in for. Link previews read this page's own title and
// picture first, because previewing services don't run scripts.
export default function GoTo({ href }: { href: string }) {
  useEffect(() => { window.location.replace(href); }, [href]);
  return null;
}
