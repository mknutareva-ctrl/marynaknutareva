import type { Metadata } from "next";
import { HomePage } from "@/components/sections/HomePage";

export const metadata: Metadata = {
  title: "Maryna Knutareva — UX/UI designer",
  description:
    "Portfolio of a UX/UI designer: structure and design of websites for experts and niche brands.",
};

export default function EnglishHome() {
  return <HomePage locale="en" />;
}
