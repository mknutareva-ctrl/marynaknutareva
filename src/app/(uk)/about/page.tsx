import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/AboutPage";
import { aboutMetadata } from "@/lib/metadata";

export const metadata: Metadata = aboutMetadata("uk");

export default function About() {
  return <AboutPage locale="uk" />;
}
