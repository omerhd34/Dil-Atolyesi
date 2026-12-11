import {
  Award,
  Coins as JetonIcon,
  HelpCircle,
  KeyRound,
  Mail,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { FaqKey } from "@/components/features/faq/faqKeys";

export const FAQ_ICONS: Record<FaqKey, LucideIcon> = {
  what: HelpCircle,
  xp: Award,
  nrg: Zap,
  jeton: JetonIcon,
  contact: Mail,
  google: KeyRound,
};
