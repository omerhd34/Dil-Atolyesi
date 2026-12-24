import { createStaticTranslator } from "@/lib/i18n/staticTranslator";
import { getRequestLocale } from "@/lib/server/requestLocale";
import enServer from "@/messages/en/server.json";
import trServer from "@/messages/tr/server.json";

const translate = createStaticTranslator({ tr: trServer, en: enServer });

export function serverT(
  key: string,
  values?: Record<string, string | number>,
): string {
  return translate(getRequestLocale(), key, values);
}
