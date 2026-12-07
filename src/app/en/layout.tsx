import type { Metadata } from "next";
import { RootDocument } from "../RootDocument";

export const metadata: Metadata = {
  title: "Maryna Knutareva — UX/UI designer",
  description:
    "Portfolio of a UX/UI designer: structure and design of websites for experts and niche brands.",
};

export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
