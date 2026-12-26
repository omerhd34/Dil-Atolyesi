const METRIC_SUFFIX = /~m(\d+)$/;

export function withMetricCorrectCount(
  sourceKey: string,
  correctCount: number,
): string {
  const base = baseSourceKey(sourceKey);
  const metric = Math.max(0, Math.floor(correctCount));
  return `${base}~m${metric}`;
}

export function baseSourceKey(sourceKey: string): string {
  return sourceKey.replace(METRIC_SUFFIX, "");
}

export function metricCorrectCountFromSourceKey(
  sourceKey: string,
): number | null {
  const match = sourceKey.match(METRIC_SUFFIX);
  if (!match?.[1]) {
    return null;
  }
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) ? parsed : null;
}
