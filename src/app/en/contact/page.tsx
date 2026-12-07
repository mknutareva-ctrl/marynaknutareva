import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/ContactPage";

export const metadata: Metadata = {
  title: "Maryna Knutareva — UX/UI designer",
  description:
    "Portfolio of a UX/UI designer: structure and design of websites for experts and niche brands.",
};

export default function EnglishContact() {
  return <ContactPage locale="en" />;
}
