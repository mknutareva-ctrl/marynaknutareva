import Image, { type StaticImageData } from "next/image";

export type ServiceCardProps = {
  /** Ілюстрація послуги: картинка, імпортована з теки assets. */
  image: StaticImageData;
  /** Опис ілюстрації для скрінрідерів. Порожній, якщо картинка суто декоративна. */
  imageAlt?: string;
  /** Назва послуги, наприклад «Дослідження». */
  title: string;
  /** Що входить у послугу: одне-два речення. */
  description: string;
};

/**
 * Картка послуги: ілюстрація й текст. До 768 вертикально (малюнок угорі), від 768 малюнок ліворуч, текст праворуч. Не інтерактивна, не є посиланням.
 */
export function ServiceCard({ image, imageAlt = "", title, description }: ServiceCardProps) {
  return (
    <div className="relative flex h-full flex-col items-start gap-4 md:flex-row md:items-center overflow-hidden rounded-card border border-line bg-surface p-6 font-sans md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-8 -right-8 size-glow-sm rounded-full bg-glow blur-glow" />
        <div className="absolute -top-8 right-8 size-glow-sm rounded-full bg-glow opacity-50 blur-glow" />
      </div>
      <div data-reveal="media" data-parallax className="relative aspect-square w-1/2 shrink-0 md:w-1/3 overflow-hidden rounded-control bg-canvas shadow-card">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 14vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="relative flex flex-1 flex-col gap-3">
        <h3 className="text-title text-ink">{title}</h3>
        <p className="text-body text-ink-muted">{description}</p>
      </div>
    </div>
  );
}
