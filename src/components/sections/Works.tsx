import { content, type Locale } from "@/lib/content";
import { Section } from "./Section";

export function Works({ locale = "uk" }: { locale?: Locale }) {
  return <Section id="works" title={content[locale].works.title} />;
}
