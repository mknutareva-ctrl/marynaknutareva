"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/Button";

export type CaseImageLabels = {
  /** Дія кнопки-картинки для скрінрідера. */
  zoom: string;
  /** Кнопка закриття перегляду. */
  close: string;
};

type CaseImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  labels: CaseImageLabels;
};

/**
 * Картинка в тексті кейсу. Натискання відкриває її на весь екран у великому розмірі: до 1024
 * ширшу за екран картинку можна гортати в боки, від 1024 вона вписується в ширину. Закривається
 * кнопкою й клавішею Escape (рідний `<dialog>` також повертає фокус на картинку).
 */
export function CaseImage({ src, alt, width, height, labels }: CaseImageProps) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  // Картинки превʼю віддає `/preview/image` лише з cookie, а оптимізатор Next її не передає.
  const unoptimized = src.startsWith("/preview/");
  // Макети експортовані з подвійною щільністю, тому повний розмір — половина пікселів файлу,
  // але не менше 800 px (або ширини самого файлу, якщо він вужчий).
  const fullWidth = Math.max(Math.round(width / 2), Math.min(width, 800));

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        // Абзац із картинкою не звужується до ширини тексту (`has-data-zoom` у CaseBody).
        data-zoom=""
        onClick={() => setOpen(true)}
        className="mx-auto my-4 block w-fit max-w-full cursor-zoom-in rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {/* Справжні розміри файлу: картинка не ширша за колонку й не розтягується понад свій розмір.
            Без `data-parallax`: він збільшує картинку в рамці й обрізає краї схем і макетів. */}
        <span data-reveal="media" className="block overflow-hidden rounded-card">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized={unoptimized}
            sizes="(min-width: 1024px) 864px, 100vw"
            className="block h-auto max-w-full"
          />
        </span>
        <span className="sr-only">{labels.zoom}</span>
      </button>
      {/* Портал: `<dialog>` не може лежати всередині абзацу, у якому стоїть картинка. */}
      {open &&
        createPortal(
          <dialog
            ref={dialog}
            aria-label={alt || labels.zoom}
            onClose={() => setOpen(false)}
            className="m-0 flex size-full max-h-none max-w-none flex-col bg-canvas font-sans text-ink"
          >
            <div className="flex justify-end border-b border-line p-4">
              <Button variant="secondary" onClick={() => dialog.current?.close()}>
                {labels.close}
              </Button>
            </div>
            {/* tabIndex: щоб картинку можна було гортати з клавіатури. */}
            <div
              tabIndex={0}
              className="min-h-0 flex-1 overflow-auto overscroll-contain p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
            >
              <Image
                src={src}
                alt={alt}
                width={fullWidth}
                height={Math.round((fullWidth * height) / width)}
                unoptimized={unoptimized}
                sizes={`${fullWidth}px`}
                className="mx-auto block h-auto max-w-none lg:max-w-full"
              />
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
