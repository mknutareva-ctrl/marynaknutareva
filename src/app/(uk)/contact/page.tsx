import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/ContactPage";
import { contactMetadata } from "@/lib/metadata";

export const metadata: Metadata = contactMetadata("uk");

export default function Contact() {
  return <ContactPage locale="uk" />;
}
