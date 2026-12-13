import type { Metadata } from "next";
import { WorkPage } from "@/components/sections/WorkPage";
import { worksMetadata } from "@/lib/metadata";

export const metadata: Metadata = worksMetadata("uk");

export default function Work() {
  return <WorkPage locale="uk" />;
}
