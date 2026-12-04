import { createTranslator, type AbstractIntlMessages } from "next-intl";
import trMessages from "@/messages/tr.json";

export type StaticTranslator = (
  key: string,
  values?: Record<string, string | number>,
) => string;

export function createStaticTranslator(namespace: string): StaticTranslator {
  const translator = createTranslator({
    locale: "tr",
    messages: trMessages as unknown as AbstractIntlMessages,
    namespace,
  });
  return (key, values) =>
    (translator as unknown as StaticTranslator)(key, values);
}
