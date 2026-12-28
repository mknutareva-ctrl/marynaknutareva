import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Link from "next/link";
import * as React from "react";
import { CaseImage, type CaseImageLabels } from "./CaseImage";

type Children = { children?: React.ReactNode };

const components = {
  CaseParagraph: ({ children }: Children) => <p data-reveal="item" className="text-body">{children}</p>,
  // Підпис під картинкою (визначає `markCaptions` у `src/lib/work.ts`); `-mt-4` притискає його до картинки.
  CaseCaption: ({ children }: Children) => <p data-reveal="item" className="-mt-4 text-caption text-ink-muted">{children}</p>,
  CaseHeading: ({ children }: Children) => <h2 data-reveal="title" className="text-heading">{children}</h2>,
  CaseSubheading: ({ children }: Children) => <h3 data-reveal="title" className="text-title">{children}</h3>,
  CaseList: ({ children }: Children) => <ul data-reveal="item" className="list-disc pl-6 text-body">{children}</ul>,
  CaseOrderedList: ({ children }: Children) => <ol data-reveal="item" className="list-decimal pl-6 text-body">{children}</ol>,
  CaseQuote: ({ children }: Children) => (
    <blockquote data-reveal="item" className="border-l-4 border-accent pl-4 text-ink-muted">{children}</blockquote>
  ),
  CaseDivider: () => <hr data-reveal="line" className="border-line" />,
  CaseLink: ({ children, href, title }: Children & { href: string; title?: string }) => (
    <Link
      href={href}
      title={title}
      className="rounded-control text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {children}
    </Link>
  ),
};

/** Текст кейсу з адмінки: абзаци й картинки в тому самому порядку, що й у редакторі. */
export function CaseBody({ body, imageLabels }: { body: RenderableTreeNode; imageLabels: CaseImageLabels }) {
  const withImage = {
    ...components,
    CaseImage: (props: Omit<React.ComponentProps<typeof CaseImage>, "labels">) => (
      <CaseImage {...props} labels={imageLabels} />
    ),
  };
  return (
    <div className="flex flex-col gap-4 wrap-break-word">
      {Markdoc.renderers.react(body, React, { components: withImage })}
    </div>
  );
}
