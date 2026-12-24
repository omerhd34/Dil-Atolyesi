import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import enMessages from "../messages/en";
import trMessages from "../messages/tr";
import { routing } from "./routing";

type MessageTree = { [key: string]: string | MessageTree };

function isMessageTree(value: unknown): value is MessageTree {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeMessages(base: MessageTree, override: MessageTree): MessageTree {
  const result: MessageTree = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = result[key];
    result[key] =
      isMessageTree(baseValue) && isMessageTree(value)
        ? mergeMessages(baseValue, value)
        : value;
  }
  return result;
}

const englishWithFallback = mergeMessages(
  trMessages as unknown as MessageTree,
  enMessages as unknown as MessageTree,
);

export default getRequestConfig(async ({ locale }) => {
  let resolvedLocale = locale;

  if (!resolvedLocale) {
    const paramValue = await rootParams.locale();
    if (hasLocale(routing.locales, paramValue)) {
      resolvedLocale = paramValue;
    } else {
      notFound();
    }
  }

  if (!hasLocale(routing.locales, resolvedLocale)) {
    notFound();
  }

  return {
    locale: resolvedLocale,
    messages: resolvedLocale === "en" ? englishWithFallback : trMessages,
  };
});
