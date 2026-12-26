import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { CEFR_LEVEL_ORDER } from "@/lib/topicAccess";

export function isCefrLevel(
  value: string | null | undefined,
): value is CefrLevel {
  if (!value) {
    return false;
  }
  return (CEFR_LEVEL_ORDER as readonly string[]).includes(value);
}

export function parseCefrLevelParam(
  value: string | string[] | undefined,
): CefrLevel | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return isCefrLevel(raw) ? raw : null;
}

export function skillLevelPath(basePath: string, level: CefrLevel): string {
  return `${basePath}?level=${level}`;
}
