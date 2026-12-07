import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/AboutPage";

export const metadata: Metadata = {
  title: "Maryna Knutareva — UX/UI designer",
  description:
    "Portfolio of a UX/UI designer: structure and design of websites for experts and niche brands.",
};

export default function EnglishAbout() {
  return <AboutPage locale="en" />;
}
