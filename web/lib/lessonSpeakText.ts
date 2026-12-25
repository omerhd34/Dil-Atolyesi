export function stripLessonAuthoringMarkers(text: string): string {
  return text.replace(/\\([^\\]+)\\/g, "$1");
}

export function lessonTextToSpeech(text: string): string {
  return stripLessonAuthoringMarkers(text)
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(?<!\/)\/([^/]+)\/(?!\/)/g, "$1")
    .replace(/\s*\/\s*/g, ", ")
    .trim();
}
