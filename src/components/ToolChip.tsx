import Image, { type StaticImageData } from "next/image";

export type ToolChipProps = {
  /** Іконка інструмента (імпортований SVG із `src/assets`). Декоративна. */
  icon: StaticImageData;
  /** Назва інструмента, наприклад «Figma». */
  children: string;
};

/**
 * Чип інструмента: біла плашка з іконкою і назвою.
 * Стоїть у секції «Мої інструменти» на сторінці «Про мене». Не інтерактивний.
 */
export function ToolChip({ icon, children }: ToolChipProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-control bg-surface px-4 py-2 font-sans text-caption text-ink shadow-chip">
      <Image src={icon} alt="" width={16} height={16} className="size-4" />
      {children}
    </span>
  );
}
