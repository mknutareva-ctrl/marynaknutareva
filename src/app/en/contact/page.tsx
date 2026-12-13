import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/ContactPage";
import { contactMetadata } from "@/lib/metadata";

export const metadata: Metadata = contactMetadata("en");

export default function EnglishContact() {
  return <ContactPage locale="en" />;
}
