import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { listAllTopicContents } from "@/data/grammar";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";

const GRAMMAR_DIR = path.join(process.cwd(), "data", "grammar");

function topicFilePath(topicId: string): string {
  if (isLevelExamTopicId(topicId)) {
    return path.join(GRAMMAR_DIR, "exam", `${topicId}.ts`);
  }
  return path.join(GRAMMAR_DIR, `${topicId}.ts`);
}

function injectIntro(source: string, intro: string): string | null {
  if (/\bintro:\s*/.test(source)) {
    return null;
  }
  const line = `  intro: ${JSON.stringify(intro)},\n`;
  const multi = source.replace(
    /(titleEx:\s*\n(?:\s*.+\n)+?)(\s*(?:viewMinutes|quizIntro|lesson):)/,
    `$1${line}$2`,
  );
  if (multi !== source) {
    return multi;
  }
  const single = source.replace(
    /(titleEx:\s*.+,\n)(\s*(?:viewMinutes|quizIntro|lesson):)/,
    `$1${line}$2`,
  );
  if (single !== source) {
    return single;
  }
  return source.replace(
    /(titleEng:\s*.+,\n)(\s*lesson:)/,
    `$1  titleEx: "",\n${line}$2`,
  );
}

function main(): void {
  let updated = 0;
  for (const content of listAllTopicContents()) {
    const intro = `**${content.title.trim()}** konusuna giriş;.`;
    const filePath = topicFilePath(content.topicId);
    let source: string;
    try {
      source = readFileSync(filePath, "utf8");
    } catch {
      continue;
    }
    const next = injectIntro(source, intro);
    if (next && next !== source) {
      writeFileSync(filePath, next, "utf8");
      updated += 1;
    }
  }
  console.log(`intro eklendi: ${updated} dosya`);
}

main();
