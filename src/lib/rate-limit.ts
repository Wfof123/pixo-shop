import "server-only";
import { isSupabaseConfigured } from "./env";
import { getSupabase } from "./supabase";

type Entry = { count: number; until: number };

// Запасной вариант, если база недоступна: лимит в памяти процесса.
const mem = new Map<string, Entry>();

/**
 * Считает попытку для ключа и возвращает true, если действие разрешено.
 * В Supabase счётчик общий для всех экземпляров сайта (функция hit_rate_limit),
 * иначе — в памяти процесса.
 */
export async function hitLimit(key: string, limit: number, windowSec: number): Promise<boolean> {
  if (isSupabaseConfigured) {
    const { data, error } = await getSupabase().rpc("hit_rate_limit", {
      p_key: key,
      p_limit: limit,
      p_window_seconds: windowSec,
    });
    if (!error) return Boolean(data);
    console.error("rate limit:", error.message);
  }

  const now = Date.now();
  const e = mem.get(key);
  if (!e || e.until < now) {
    mem.set(key, { count: 1, until: now + windowSec * 1000 });
    return true;
  }
  e.count += 1;
  return e.count <= limit;
}

/** IP клиента за прокси Netlify. */
export function clientIp(headers: Headers): string {
  return headers.get("x-nf-client-connection-ip") || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}
