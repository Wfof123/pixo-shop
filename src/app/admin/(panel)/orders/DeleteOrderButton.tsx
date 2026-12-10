"use client";

import { useState, useTransition } from "react";
import { deleteOrderAction } from "@/app/admin/actions";

export function DeleteOrderButton({ id }: { id: string }) {
  const [confirm, setConfirm] = useState(false);
  const [pending, start] = useTransition();
  if (!confirm) {
    return (
      <button
        onClick={() => setConfirm(true)}
        className="rounded-full border-2 border-white/10 px-3 py-1 text-xs font-extrabold text-red-500 hover:border-red-300 hover:bg-red-50"
      >
        Удалить
      </button>
    );
  }
  return (
    <span className="flex items-center gap-2">
      <button
        disabled={pending}
        onClick={() => {
          const fd = new FormData();
          fd.set("id", id);
          start(() => deleteOrderAction(fd));
        }}
        className="rounded-full bg-red-500 px-3 py-1 text-xs font-extrabold text-white hover:bg-red-600"
      >
        {pending ? "Удаляем…" : "Точно удалить"}
      </button>
      <button
        onClick={() => setConfirm(false)}
        className="rounded-full px-2 py-1 text-xs font-extrabold text-gray-400 hover:bg-white/10"
      >
        Отмена
      </button>
    </span>
  );
}

