import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

type Children = { children?: React.ReactNode };

const components = {
  CaseParagraph: ({ children }: Children) => <p className="text-body">{children}</p>,
  CaseHeading: ({ children }: Children) => <h2 className="text-heading">{children}</h2>,
  CaseSubheading: ({ children }: Children) => <h3 className="text-title">{children}</h3>,
  CaseList: ({ children }: Children) => <ul className="list-disc pl-6 text-body">{children}</ul>,
  CaseOrderedList: ({ children }: Children) => <ol className="list-decimal pl-6 text-body">{children}</ol>,
  CaseQuote: ({ children }: Children) => (
    <blockquote className="border-l-4 border-accent pl-4 text-ink-muted">{children}</blockquote>
  ),
  CaseDivider: () => <hr className="border-line" />,
  CaseLink: ({ children, href, title }: Children & { href: string; title?: string }) => (
    <Link
      href={href}
      title={title}
      className="rounded-control text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {children}
    </Link>
  ),
  // Справжні розміри файлу: картинка не ширша за колонку й не розтягується понад свій розмір.
  CaseImage: ({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) => (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      // Картинки превʼю віддає `/preview/image` лише з cookie, а оптимізатор Next її не передає.
      unoptimized={src.startsWith("/preview/")}
      sizes="(min-width: 1024px) 864px, 100vw"
      className="mx-auto my-4 block h-auto max-w-full rounded-card"
    />
  ),
};

/** Текст кейсу з адмінки: абзаци й картинки в тому самому порядку, що й у редакторі. */
export function CaseBody({ body }: { body: RenderableTreeNode }) {
  return (
    <div className="flex flex-col gap-4 wrap-break-word">
      {Markdoc.renderers.react(body, React, { components })}
    </div>
  );
}
