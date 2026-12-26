import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { buildLessonPractice } from "@/data/grammar/buildLessonPractice";
import { tsLiteral } from "@/data/grammar/createTopicContent";
import type { TopicContent } from "@/data/grammar/types";

const GRAMMAR_DIR = path.resolve(process.cwd(), "data/grammar");
const HANDWRITTEN_PRACTICE = new Set(["1", "2", "3", "4"]);
function fixMarkdown(value: string): string {
  return value.replace(/\*{4}\\/g, "**\\").replace(/\\\*{4}/g, "\\**");
}

function deepFix<T>(value: T): T {
  if (typeof value === "string") {
    return fixMarkdown(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepFix(item)) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, deepFix(item)]),
    ) as T;
  }
  return value;
}

type ExampleLike = { en: string; note?: string };
type PartLike = { examples?: ExampleLike[]; parts?: PartLike[] };

function splitLabeledExample(example: ExampleLike): ExampleLike {
  const match = example.en.match(/^\\([^\\]{1,40})\\\s+—\s+(.+)$/);
  if (!match) {
    return example;
  }
  return {
    ...example,
    en: match[2] ?? example.en,
    note: example.note?.trim() ? example.note : match[1],
  };
}

function normalizeLesson<T extends PartLike>(node: T): T {
  return {
    ...node,
    examples: node.examples?.map(splitLabeledExample),
    parts: node.parts?.map((part) => normalizeLesson(part)),
  };
}

function resolveFile(topicId: string): string | null {
  const direct = path.join(GRAMMAR_DIR, `${topicId}.ts`);
  if (existsSync(direct)) {
    return direct;
  }
  const times = path.join(GRAMMAR_DIR, "times", `${topicId}.ts`);
  if (existsSync(times)) {
    return times;
  }
  return null;
}

function rebuild(content: TopicContent): TopicContent {
  const fixed = deepFix({
    ...content,
    lesson: normalizeLesson(content.lesson),
  });
  if (HANDWRITTEN_PRACTICE.has(content.topicId)) {
    return fixed;
  }
  const practice = buildLessonPractice(fixed);
  return {
    topicId: fixed.topicId,
    level: fixed.level,
    title: fixed.title,
    titleEng: fixed.titleEng,
    titleEx: fixed.titleEx,
    intro: fixed.intro,
    practiceMixed: fixed.practiceMixed,
    testOptionCount: fixed.testOptionCount,
    lesson: fixed.lesson,
    exercisesMultipleChoice: practice.exercisesMultipleChoice,
    exercisesFillBlank: practice.exercisesFillBlank,
    exercisesTrueFalse: practice.exercisesTrueFalse,
    exercisesMatching: practice.exercisesMatching,
    exercisesCrossword: practice.exercisesCrossword,
    exercisesListening: practice.exercisesListening,
    test: practice.test,
  };
}

function topicIds(args: string[]): string[] {
  if (args.length > 0) {
    return args.flatMap((arg) => {
      const range = arg.match(/^(\d+)-(\d+)$/);
      if (!range) {
        return [arg];
      }
      const from = Number(range[1]);
      const to = Number(range[2]);
      return Array.from({ length: to - from + 1 }, (_, index) =>
        String(from + index),
      );
    });
  }
  return Array.from({ length: 207 }, (_, index) => String(index + 1));
}

async function loadTopic(
  topicId: string,
  file: string,
): Promise<TopicContent | null> {
  const mod = (await import(pathToFileURL(file).href)) as Record<
    string,
    TopicContent | undefined
  >;
  return mod[`topicContent${topicId}`] ?? null;
}

function formatFiles(written: string[]) {
  for (let index = 0; index < written.length; index += 40) {
    const files = written
      .slice(index, index + 40)
      .map((file) => JSON.stringify(path.relative(process.cwd(), file)))
      .join(" ");
    execSync(`npx prettier --write --log-level warn ${files}`, {
      stdio: "inherit",
    });
  }
}

async function main() {
  const written: string[] = [];
  for (const topicId of topicIds(process.argv.slice(2))) {
    const file = resolveFile(topicId);
    if (!file) {
      continue;
    }
    const content = await loadTopic(topicId, file);
    if (!content || content.topicId !== topicId) {
      continue;
    }
    const next = rebuild(content);
    const source = `import type { TopicContent } from "@/data/grammar/types";\n\nexport const topicContent${topicId}: TopicContent = ${tsLiteral(next)};\n`;
    writeFileSync(file, source, "utf8");
    written.push(file);
  }
  formatFiles(written);
  console.log(`Yeniden yazılan konu sayısı: ${written.length}`);
}

void main();
