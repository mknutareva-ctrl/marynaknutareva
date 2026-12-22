import Image from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Назва бренду або проєкту, велика, зверху під обкладинкою. */
  brand: string;
  /** Стан роботи в чіпі праворуч від назви, наприклад «В процесі». Без нього чіпа немає. */
  status?: string;
  /** Що це за робота: короткий заголовок під назвою. Без нього рядка немає. */
  title?: string;
  /** Роль у проєкті. */
  role?: string;
  /** Рік роботи. Разом із роллю стоїть одним рядком: «Роль · 2026». */
  year?: number;
  /** Теги проєкту, чіпами під роллю. */
  tags?: string[];
  /** Рівень заголовка назви: `h2`, коли над картками лише H1 сторінки. */
  headingLevel?: "h2" | "h3";
  /** Короткий опис: одне-два речення. */
  description: string;
  /** Куди веде картка. */
  href: string;
  /** Обкладинка зі справжніми розмірами файлу: імпорт з `src/assets` або `{ src, width, height }` з `public`. */
  image: { src: string; width: number; height: number };
  /** Опис обкладинки для скрінрідерів. Порожній, якщо картинка суто декоративна. */
  imageAlt?: string;
};

/**
 * Картка роботи: обкладинка, назва з чіпом стану, заголовок і короткий опис.
 * Уся картка є одним посиланням.
 */
export function WorkCard({
  brand,
  status,
  title,
  role,
  year,
  tags = [],
  headingLevel: Heading = "h3",
  description,
  href,
  image,
  imageAlt = "",
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "group flex flex-col gap-4 rounded-card border border-line bg-surface p-8 font-sans " +
        "transition duration-300 ease-out motion-reduce:transition-none hover:border-ink-muted active:border-ink " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      }
    >
      <div data-parallax className="relative aspect-cover w-full overflow-hidden rounded-card bg-glow">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={imageAlt}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-105 group-active:scale-100 motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Heading className="text-title text-ink underline decoration-transparent underline-offset-4 transition-colors duration-300 ease-out motion-reduce:transition-none group-hover:decoration-current">{brand}</Heading>
          {status && (
            <span className="shrink-0 rounded-full bg-line px-3 py-2 text-caption text-ink">
              {status}
            </span>
          )}
        </div>
        {title && <p className="text-body text-ink">{title}</p>}
        {(role || year) && <p className="text-body text-ink">{[role, year].filter(Boolean).join(" · ")}</p>}
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-3 py-2 text-caption text-ink-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <p className="text-body text-ink-muted">{description}</p>
      </div>
    </Link>
  );
}
