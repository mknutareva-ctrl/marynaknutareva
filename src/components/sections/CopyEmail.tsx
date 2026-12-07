"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { contactLinks } from "@/lib/content";
import { ChannelLabel } from "./ChannelLabel";

const address = contactLinks.email.replace("mailto:", "");

/**
 * Канал Email: кнопка відкриває новий лист (`mailto:`) і тим самим натисканням копіює адресу в буфер обміну,
 * під нею підпис і результат у `role="status"`. Копіювання висить на обгортці, бо `Button` з `href` не приймає `onClick`.
 * Якщо браузер не дав доступу до буфера, показує саму адресу, щоб її можна було виділити вручну.
 */
export function CopyEmail({ note, copied, failed }: { note: string; copied: string; failed: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setMessage(copied);
    } catch {
      setMessage(`${failed} ${address}`);
    }
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <div onClick={copy} className="flex flex-col md:self-start">
        <Button href={contactLinks.email} variant="secondary" size="lg">
          <ChannelLabel label="Email" />
        </Button>
      </div>
      <div>
        <p className="text-body text-ink-muted">
          {note}
        </p>
        <p role="status" className="text-caption text-accent">
          {message}
        </p>
      </div>
    </div>
  );
}
