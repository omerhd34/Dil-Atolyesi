import {
  Award,
  Clock,
  Coins as JetonIcon,
  Flame,
  GraduationCap,
  HelpCircle,
  KeyRound,
  Mail,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { FaqKey } from "@/components/features/faq/faqKeys";

export const FAQ_ICONS: Record<FaqKey, LucideIcon> = {
  what: HelpCircle,
  level: GraduationCap,
  time: Clock,
  xp: Award,
  nrg: Zap,
  jeton: JetonIcon,
  streak: Flame,
  contact: Mail,
  google: KeyRound,
};
