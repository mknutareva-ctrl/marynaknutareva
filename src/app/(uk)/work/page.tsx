import type { Metadata } from "next";
import { WorkPage } from "@/components/sections/WorkPage";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `${content.uk.works.title} — ${content.uk.work.metaTitleSuffix}`,
};

export default function Work() {
  return <WorkPage locale="uk" />;
}
