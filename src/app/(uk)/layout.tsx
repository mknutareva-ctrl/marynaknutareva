import type { Metadata } from "next";
import { siteMetadata } from "@/lib/metadata";
import { RootDocument } from "../RootDocument";

export const metadata: Metadata = siteMetadata("uk");

export default function UkrainianLayout({ children }: LayoutProps<"/">) {
  return <RootDocument lang="uk">{children}</RootDocument>;
}
