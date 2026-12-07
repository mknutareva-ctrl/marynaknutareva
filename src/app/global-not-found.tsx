import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/sections/NotFoundMessage";
import { RootDocument } from "./RootDocument";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
};

/** Сторінка 404 для адрес без маршруту: з кількома кореневими layout спільного для неї немає. */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="uk">
      <NotFoundMessage />
    </RootDocument>
  );
}
