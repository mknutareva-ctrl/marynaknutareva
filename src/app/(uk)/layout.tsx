import type { Metadata } from "next";
import { RootDocument } from "../RootDocument";

export const metadata: Metadata = {
  title: "Maryna Knutareva — UX/UI designer",
  description: "Портфоліо UX/UI-дизайнерки: структура й дизайн сайтів для експертів і нішевих брендів.",
};

export default function UkrainianLayout({ children }: LayoutProps<"/">) {
  return <RootDocument lang="uk">{children}</RootDocument>;
}
