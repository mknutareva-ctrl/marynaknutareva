import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/AboutPage";
import { aboutMetadata } from "@/lib/metadata";

export const metadata: Metadata = aboutMetadata("en");

export default function EnglishAbout() {
  return <AboutPage locale="en" />;
}
