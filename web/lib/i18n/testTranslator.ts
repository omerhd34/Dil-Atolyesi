import { createStaticTranslator } from "@/lib/i18n/staticTranslator";
import enTest from "@/messages/en/test.json";
import trTest from "@/messages/tr/test.json";

export const testT = createStaticTranslator({ tr: trTest, en: enTest });
