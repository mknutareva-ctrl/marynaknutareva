import type { Metadata } from "next";
import { siteMetadata } from "@/lib/metadata";
import { RootDocument } from "../RootDocument";

export const metadata: Metadata = siteMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
