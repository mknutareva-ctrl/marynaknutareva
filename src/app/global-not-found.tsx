import type { Metadata } from "next";
import { RootDocument } from "./RootDocument";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
};

/** Сторінка 404 для адрес без маршруту: з кількома кореневими layout спільного для неї немає. */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="uk">
      <section className="flex flex-col items-center gap-4 px-4 py-section text-center">
        <h1 className="text-heading">404</h1>
        <p className="text-body">This page could not be found.</p>
      </section>
    </RootDocument>
  );
}
