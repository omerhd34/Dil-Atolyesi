import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { buildLessonPractice } from "@/data/grammar/buildLessonPractice";
import { tsLiteral } from "@/data/grammar/createTopicContent";
import type { TopicContent } from "@/data/grammar/types";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { TOPIC_TEST_SESSION_SIZE } from "@/lib/topicTestOrder";
import {
  resolveMixedTopicTest,
  resolveTopicErrorCorrectionTest,
  resolveTopicExamCrosswords,
  resolveTopicExamExercises,
  resolveTopicExamFillBlanks,
  resolveTopicListeningTest,
  topicTestUsesErrorCorrectionFormat,
  topicTestUsesListeningFormat,
  topicTestUsesMixedFormat,
} from "@/lib/topicExam";

const GRAMMAR_DIR = path.resolve(process.cwd(), "data/grammar");
const HANDWRITTEN_PRACTICE = new Set(["1", "2", "3", "4"]);
const SKIPPED_LENGTH_KEYS = new Set([
  "id",
  "examplesLayout",
  "examplesPerRow",
  "exampleHeaders",
  "image",
  "icon",
]);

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

function countWords(value: unknown): number {
  if (typeof value === "string") {
    return value
      .replace(/[*\\]/g, " ")
      .split(/\s+/)
      .filter((word) => /[\p{L}\d]/u.test(word)).length;
  }
  if (Array.isArray(value)) {
    return value.reduce((sum: number, item) => sum + countWords(item), 0);
  }
  if (value && typeof value === "object") {
    return Object.entries(value).reduce(
      (sum, [key, item]) =>
        SKIPPED_LENGTH_KEYS.has(key) ? sum : sum + countWords(item),
      0,
    );
  }
  return 0;
}

function countExamples(parts: unknown): number {
  if (!Array.isArray(parts)) {
    return 0;
  }
  return parts.reduce((sum: number, part) => {
    const record = part as { examples?: unknown[]; parts?: unknown };
    return sum + (record.examples?.length ?? 0) + countExamples(record.parts);
  }, 0);
}

function lessonViewMinutes(content: TopicContent): number {
  const lesson = content.lesson as { examples?: unknown[]; parts?: unknown };
  const words = countWords(content.lesson) + countWords(content.intro);
  const examples = (lesson.examples?.length ?? 0) + countExamples(lesson.parts);
  return Math.min(20, Math.max(3, Math.ceil(words / 80 + examples / 6)));
}

const TEST_TYPE_LABELS: Record<string, string> = {
  multiple_choice: "Çoktan Seçmeli",
  fill_blank: "Boşluk Doldurma",
  true_false: "Doğru / Yanlış",
  listening: "Dinleme",
  crossword: "Bulmaca",
  error_correction: "Hata Düzeltme",
};

const TEST_TYPE_ORDER = [
  "multiple_choice",
  "fill_blank",
  "true_false",
  "listening",
  "crossword",
  "error_correction",
];

function joinTurkish(items: string[]): string {
  if (items.length <= 1) {
    return items[0] ?? "";
  }
  return `${items.slice(0, -1).join(", ")} ve ${items.at(-1)}`;
}

function describeCounts(counts: Map<string, number>): string {
  return joinTurkish(
    TEST_TYPE_ORDER.filter((type) => (counts.get(type) ?? 0) > 0).map(
      (type) => `**${TEST_TYPE_LABELS[type]}** (${counts.get(type)})`,
    ),
  );
}

function describeTypes(counts: Map<string, number>): string {
  return joinTurkish(
    TEST_TYPE_ORDER.filter((type) => (counts.get(type) ?? 0) > 0).map(
      (type) => `**${TEST_TYPE_LABELS[type]}**`,
    ),
  );
}

function countTypes(items: Array<{ type: string }>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item.type, (counts.get(item.type) ?? 0) + 1);
  }
  return counts;
}

function buildTestIntro(content: TopicContent): string {
  const topic = `**${content.title.trim()}**`;
  const pass = `**%${EXAM_PASS_PERCENT}**`;
  const closing =
    "Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!";
  if (topicTestUsesListeningFormat(content)) {
    const total = Math.min(
      resolveTopicListeningTest(content).length,
      TOPIC_TEST_SESSION_SIZE,
    );
    return `Bu test, ${topic} konusunu kulağınla pekiştirmen için hazırlandı. **Dinleme** bölümünde toplam **${total} soru** var: her cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az ${pass} doğru yapman gerekir. ${closing}`;
  }
  if (topicTestUsesErrorCorrectionFormat(content)) {
    const total = Math.min(
      resolveTopicErrorCorrectionTest(content).length,
      TOPIC_TEST_SESSION_SIZE,
    );
    return `Bu test, ${topic} konusunda yapılan tipik hataları fark edip edemediğini ölçer. **Hata Düzeltme** bölümünde toplam **${total} soru** var: her cümledeki yanlışı bulup düzelteceksin. Testi geçmek için en az ${pass} doğru yapman gerekir. ${closing}`;
  }
  if (topicTestUsesMixedFormat(content)) {
    const pool = resolveMixedTopicTest(content);
    const counts = countTypes(pool);
    const listening =
      (counts.get("listening") ?? 0) > 0
        ? " **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın."
        : "";
    const sized =
      pool.length > TOPIC_TEST_SESSION_SIZE
        ? `Testte ${describeTypes(counts)} türlerinden toplam **${TOPIC_TEST_SESSION_SIZE} soru** bulunmaktadır.`
        : `Toplam **${pool.length} soru** var: ${describeCounts(counts)}.`;
    return `Bu test, ${topic} konusunda öğrendiklerini farklı soru türleriyle ölçer. ${sized} Sorular tek testte karışık sırayla gelir.${listening} Testi geçmek için en az ${pass} doğru yapman gerekir. ${closing}`;
  }
  const parts = new Map<string, number>([
    ["multiple_choice", resolveTopicExamExercises(content).length],
    ["fill_blank", resolveTopicExamFillBlanks(content).length],
    ["crossword", resolveTopicExamCrosswords(content).length],
  ]);
  const partCount = [...parts.values()].filter((value) => value > 0).length;
  const each =
    partCount > 1
      ? "Her bölümü ayrı ayrı çözersin; testi tamamlamak için her bölümde en az"
      : "Testi geçmek için en az";
  return `Bu test, ${topic} konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: ${describeCounts(parts)}. ${each} ${pass} doğru yapman gerekir. ${closing}`;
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
    return { ...fixed, testIntro: buildTestIntro(fixed) };
  }
  fixed.viewMinutes = lessonViewMinutes(fixed);
  const practice = buildLessonPractice(fixed);
  const built: TopicContent = { ...fixed, ...practice };
  return {
    topicId: fixed.topicId,
    level: fixed.level,
    title: fixed.title,
    titleEng: fixed.titleEng,
    titleEx: fixed.titleEx,
    intro: fixed.intro,
    viewMinutes: fixed.viewMinutes,
    practiceMixed: fixed.practiceMixed,
    testOptionCount: fixed.testOptionCount,
    testIntro: buildTestIntro(built),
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
