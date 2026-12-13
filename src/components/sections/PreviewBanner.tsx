import { draftMode } from "next/headers";
import { exitPreview } from "@/app/preview/actions";
import { Button } from "@/components/Button";
import type { Locale } from "@/lib/content";

const texts = {
  uk: { note: "Режим превʼю: чернетки бачите лише ви.", exit: "Вийти з превʼю" },
  en: { note: "Preview mode: only you can see drafts.", exit: "Exit preview" },
} as const;

/** Плашка внизу екрана, поки ввімкнено превʼю. */
export async function PreviewBanner({ locale }: { locale: Locale }) {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  const text = texts[locale];

  return (
    <aside className="sticky bottom-0 z-20 flex flex-wrap items-center justify-center gap-4 border-t border-line bg-surface px-4 py-3 font-sans text-ink">
      <p className="text-body">{text.note}</p>
      <form action={exitPreview.bind(null, locale)}>
        <Button type="submit" variant="secondary">
          {text.exit}
        </Button>
      </form>
    </aside>
  );
}
