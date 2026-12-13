import type { Metadata } from "next";
import { WorkPage } from "@/components/sections/WorkPage";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `${content.en.works.title} — ${content.en.work.metaTitleSuffix}`,
};

export default function Work() {
  return <WorkPage locale="en" />;
}
