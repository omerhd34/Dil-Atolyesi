export type TransformationPromptParts = {
  sourceLabel: string;
  sourceText: string;
  targetLabel: string;
};

export const TRANSFORMATION_PROMPT_SEPARATOR = " → ";

export function parseTransformationPrompt(
  prompt: string,
): TransformationPromptParts | null {
  const trimmed = prompt.trim();
  const arrowIndex = trimmed.indexOf(TRANSFORMATION_PROMPT_SEPARATOR);
  if (arrowIndex < 0) {
    return null;
  }

  const left = trimmed.slice(0, arrowIndex).trim();
  let right = trimmed
    .slice(arrowIndex + TRANSFORMATION_PROMPT_SEPARATOR.length)
    .trim();
  if (right.endsWith(":")) {
    right = right.slice(0, -1).trim();
  }

  if (!left || !right) {
    return null;
  }

  const colonIndex = left.indexOf(":");
  if (colonIndex >= 0) {
    const sourceLabel = left.slice(0, colonIndex).trim();
    const sourceText = left.slice(colonIndex + 1).trim();
    if (sourceLabel && sourceText) {
      return { sourceLabel, sourceText, targetLabel: right };
    }
  }

  return {
    sourceLabel: "",
    sourceText: left,
    targetLabel: right,
  };
}
