"use client";

import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          /* копирование недоступно — номер видно на экране */
        }
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
      className="rounded-full bg-panel px-4 py-2 text-sm font-extrabold text-brand shadow-sm"
    >
      {done ? "Скопировано" : "Скопировать"}
    </button>
  );
}

