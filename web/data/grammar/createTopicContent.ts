import type { DashboardTopic } from "@/data/grammar/dashboardTopics";
import { GRAMMAR_LESSON_TIME_MINUTES } from "@/lib/points/xpAmounts";
import type { TopicContent as TopicContentType } from "@/data/grammar/types";

export type TopicCatalogSeed = Pick<
  TopicContentType,
  "topicId" | "level" | "title" | "titleEng" | "titleEx"
>;
import type {
  MultipleChoiceExercise,
  TopicContent,
  TopicExercise,
  TopicLessonExample,
  TrueFalseExercise,
} from "@/data/grammar/types";
import {
  LESSON_PATTERN_PLACEHOLDER_TR,
  LESSON_SENTENCE_PLACEHOLDER_TR,
  resolveLessonExampleTr,
} from "@/lib/grammar/lessonExampleTr";
import {
  TOPIC_EXAM_QUESTION_COUNT,
  ensureExamOptionCount,
} from "@/lib/topicExam";

const SAMPLE_PHRASES = [
  { en: "I understand this topic.", tr: "Bu konuyu anlıyorum." },
  { en: "Let's practice together.", tr: "Birlikte pratik yapalım." },
  { en: "This is a useful example.", tr: "Bu faydalı bir örnek." },
  { en: "Can you repeat that?", tr: "Tekrar eder misin?" },
  { en: "I use this every day.", tr: "Bunu her gün kullanırım." },
  { en: "That sounds correct.", tr: "Kulağa doğru geliyor." },
];

function pickSamples(topicId: string, count: number) {
  const start = Number.parseInt(topicId, 10) || 0;
  return Array.from({ length: count }, (_, index) => {
    return SAMPLE_PHRASES[(start + index) % SAMPLE_PHRASES.length];
  });
}

export function tsLiteral(value: unknown, indent = 0): string {
  const pad = " ".repeat(indent);
  if (value === null) {
    return "null";
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }
    const lines = value.map(
      (item) => `${" ".repeat(indent + 2)}${tsLiteral(item, indent + 2)},`,
    );
    return `[\n${lines.join("\n")}\n${pad}]`;
  }
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const lines = Object.entries(record)
      .filter(([, item]) => item !== undefined)
      .map(
        ([key, item]) =>
          `${" ".repeat(indent + 2)}${key}: ${tsLiteral(item, indent + 2)},`,
      );
    return `{\n${lines.join("\n")}\n${pad}}`;
  }
  return "undefined";
}

export function buildPracticeExercises(
  topic: DashboardTopic,
  options?: { includeCrossword?: boolean },
): TopicExercise[] {
  const includeCrossword = options?.includeCrossword ?? topic.id !== "1";
  const exercises: TopicExercise[] = [];
  const firstSubtopic = topic.subtopics[0];

  for (const subtopic of topic.subtopics) {
    exercises.push({
      id: `${topic.id}-ex-${subtopic.id}-1`,
      subtopicId: subtopic.id,
      type: "multiple_choice",
      prompt: `"${subtopic.title}" alt konusu hangi ana konuya aittir?`,
      options: [
        topic.title,
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: `Bu alt konu "${topic.title}" başlığı altındadır.`,
    });

    exercises.push({
      id: `${topic.id}-ex-${subtopic.id}-2`,
      subtopicId: subtopic.id,
      type: "multiple_choice",
      prompt: `${topic.level} seviyesindeki "${subtopic.title}" için doğru yaklaşım hangisidir?`,
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    });

    const trueFalse: TrueFalseExercise = {
      id: `${topic.id}-tf-${subtopic.id}-1`,
      subtopicId: subtopic.id,
      type: "true_false",
      prompt: `"${subtopic.title}" başlığı "${topic.title}" bölümünün bir parçasıdır.`,
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: `Bu alt başlık "${topic.title}" konusu altında işlenir.`,
    };
    exercises.push(trueFalse);

    exercises.push({
      id: `${topic.id}-fb-${subtopic.id}-1`,
      subtopicId: subtopic.id,
      type: "fill_blank",
      prompt: `"${subtopic.title}" konusu _____ seviyesine uygundur.`,
      answer: topic.level,
      explanation: `Bu konu ${topic.level} seviyesindedir.`,
    });
  }

  if (firstSubtopic) {
    const pairs =
      topic.subtopics.length > 1
        ? topic.subtopics.slice(0, 6).map((subtopic) => ({
            left: subtopic.titleEng || subtopic.titleEx,
            right: subtopic.title,
          }))
        : [
            {
              left: topic.titleEng || topic.titleEx,
              right: topic.title,
            },
            {
              left: `${topic.level} level`,
              right: `${topic.level} seviyesi`,
            },
            { left: "Practice", right: "Alıştırma" },
            { left: "Example", right: "Örnek" },
            { left: "Lesson", right: "Konu anlatımı" },
            { left: "Quiz", right: "Quiz" },
          ];

    exercises.push({
      id: `${topic.id}-match-1`,
      subtopicId: firstSubtopic.id,
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs,
    });
  }

  if (includeCrossword && firstSubtopic) {
    exercises.push({
      id: `${topic.id}-cw-1`,
      subtopicId: firstSubtopic.id,
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: "3 sayısı İngilizcede",
          answer: "THREE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "down",
          text: "10 sayısı İngilizcede",
          answer: "TEN",
          row: 0,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: "9 sayısı İngilizcede",
          answer: "NINE",
          row: 2,
          col: 0,
        },
      ],
    });
  }

  return exercises;
}

export function formatExercisesBlock(exercises: TopicExercise[]): string {
  const items = exercises
    .map((item) => `    ${tsLiteral(item, 4)}`)
    .join(",\n");
  return `  exercises: [\n${items},\n  ],`;
}

function buildExercises(topic: DashboardTopic): TopicExercise[] {
  return buildPracticeExercises(topic);
}

function buildQuizExercises(topic: DashboardTopic): MultipleChoiceExercise[] {
  const pool = [
    topic.title,
    "Tamamen farklı bir konu",
    "Sadece kelime listesi",
    "Hiçbiri",
    "Yalnızca dinleme",
    "Sadece yazım",
    "Konu dışı örnek",
    "Belirsiz başlık",
    "Örnekleri okuyup kısa pratik yapmak",
    "Konuyu tamamen atlamak",
    "Sadece çeviri yapmadan ezberlemek",
    "Hiç alıştırma çözmemek",
  ];

  const built = topic.subtopics.flatMap((subtopic, index) => {
    const base: MultipleChoiceExercise[] = [
      {
        id: `quiz-${topic.id}-${subtopic.id}-1`,
        subtopicId: subtopic.id,
        type: "multiple_choice",
        prompt: `"${subtopic.title}" alt konusu hangi ana konuya aittir?`,
        options: [
          topic.title,
          "Tamamen farklı bir konu",
          "Sadece kelime listesi",
          "Hiçbiri",
        ],
        correctIndex: 0,
        explanation: `Bu alt konu "${topic.title}" başlığı altındadır.`,
      },
      {
        id: `quiz-${topic.id}-${subtopic.id}-2`,
        subtopicId: subtopic.id,
        type: "multiple_choice",
        prompt: `${topic.level} seviyesindeki "${subtopic.title}" için doğru yaklaşım hangisidir?`,
        options: [
          "Örnekleri okuyup kısa pratik yapmak",
          "Konuyu tamamen atlamak",
          "Sadece çeviri yapmadan ezberlemek",
          "Hiç alıştırma çözmemek",
        ],
        correctIndex: 0,
        explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
      },
      {
        id: `quiz-${topic.id}-${subtopic.id}-3`,
        subtopicId: subtopic.id,
        type: "multiple_choice",
        prompt: `"${subtopic.title}" çalışırken hangisi doğrudur?`,
        options: [
          "Anlamadığın örneği işaretleyip tekrar etmek",
          "Hiç örnek okumamak",
          "Konuyu tamamen atlamak",
          "Sadece dinleyip bırakmak",
        ],
        correctIndex: 0,
        explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
      },
    ];

    if (index === 0) {
      base.push({
        id: `quiz-${topic.id}-level`,
        subtopicId: subtopic.id,
        type: "multiple_choice",
        prompt: `"${topic.title}" konusu hangi seviyeye aittir?`,
        options: [topic.level, "Yanlış seviye", "Belirsiz", "Seviye yok"],
        correctIndex: 0,
        explanation: `Bu konu ${topic.level} seviyesindedir.`,
      });
    }

    return base.map((item) => ensureExamOptionCount(item, pool));
  });

  return built.slice(0, TOPIC_EXAM_QUESTION_COUNT);
}

export function createTopicContent(topic: DashboardTopic): TopicContent {
  const samples = pickSamples(topic.id, 3);
  const exercises = buildExercises(topic);

  return {
    topicId: topic.id,
    level: topic.level,
    title: topic.title,
    titleEng: topic.titleEng,
    titleEx: topic.titleEx,
    intro: `**${topic.title}** konusuna giriş;.`,
    lesson: {
      title: topic.title,
      titleEn: topic.titleEng || topic.titleEx,
      paragraphs: [
        `"${topic.title}" başlığında bu konunun önemli noktalarını adım adım görürsün.`,
        `Bu bölümde kalıpları tanı, örnekleri sesli tekrarla ve ardından alıştırmalara geç. ${topic.level} seviyesinde düzenli tekrar yeterlidir.`,
        topic.isExam
          ? "Bu bir yeterlilik sınavı bölümüdür: önceki konuları hatırlayarak ilerlemeyi hedefle."
          : "Kısa not: Anlamadığın bir örneği işaretleyip alıştırmada yeniden dene.",
      ],
      examples: samples.map((sample, index) => ({
        en: sample.en,
        tr: sample.tr,
        note: `${topic.title} — örnek ${index + 1}`,
      })),
    },
    exercises,
    quiz: topic.isExam ? undefined : buildQuizExercises(topic),
  };
}

function seedToDashboardTopic(
  seed: TopicCatalogSeed,
  isExam = false,
): DashboardTopic {
  return {
    id: seed.topicId,
    title: seed.title,
    titleEng: seed.titleEng,
    titleEx: seed.titleEx,
    level: seed.level,
    isExam: isExam || undefined,
    subtopics: [
      {
        id: `${seed.topicId}-1`,
        title: seed.title,
        titleEng: seed.titleEng,
        titleEx: seed.titleEx,
        progress: 0,
      },
    ],
  };
}

function titleExLooksLikeSentences(titleEx: string): boolean {
  return /[.!?]/.test(titleEx) && /\s/.test(titleEx);
}

function examplesFromTitleEx(titleEx: string): TopicLessonExample[] {
  const trimmed = titleEx.trim();
  if (!trimmed) {
    return [];
  }

  if (!titleExLooksLikeSentences(trimmed)) {
    const tokens = trimmed
      .split(/\s*,\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    if (tokens.length > 0) {
      return tokens.map((en) => ({
        en,
        tr: resolveLessonExampleTr(en, LESSON_PATTERN_PLACEHOLDER_TR),
      }));
    }
  }

  const segments = trimmed
    .split(/\s*\/\s*/)
    .flatMap((part) => part.split(/\.\s+(?=[A-Z"'(])/))
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => (part.endsWith(".") ? part : `${part}.`));

  if (segments.length === 0) {
    return [
      {
        en: trimmed,
        tr: resolveLessonExampleTr(trimmed, LESSON_SENTENCE_PLACEHOLDER_TR),
      },
    ];
  }

  return segments.map((en) => ({
    en,
    tr: resolveLessonExampleTr(en, LESSON_SENTENCE_PLACEHOLDER_TR),
  }));
}

function examplesBlockMeta(titleEx: string): {
  examplesTitle: string;
  exampleHeaders: { en: string; tr: string };
} {
  if (titleEx.trim() && !titleExLooksLikeSentences(titleEx)) {
    return {
      examplesTitle: "İşlenecek kalıplar",
      exampleHeaders: { en: "İngilizce", tr: "Açıklama" },
    };
  }
  return {
    examplesTitle: "Örnek cümleler",
    exampleHeaders: { en: "İngilizce", tr: "Türkçe" },
  };
}

export function createTopicContentFromSeed(
  seed: TopicCatalogSeed,
): TopicContent {
  const topic = seedToDashboardTopic(seed, seed.topicId.startsWith("exam-"));
  const base = createTopicContent(topic);
  const introParagraphs = [
    `**${seed.title}** (${seed.titleEng}) için aşağıdaki tabloda temel kalıplar var. Açıklama paragraflarını bu dosyada güncelle.`,
  ];

  const examples = examplesFromTitleEx(seed.titleEx);
  if (examples.length === 0) {
    const samples = pickSamples(seed.topicId, 3);
    examples.push(
      ...samples.map((sample, index) => ({
        en: sample.en,
        tr: sample.tr,
        note: `örnek ${index + 1}`,
      })),
    );
  }

  const exampleMeta = examplesBlockMeta(seed.titleEx);

  return {
    ...base,
    topicId: seed.topicId,
    level: seed.level,
    title: seed.title,
    titleEng: seed.titleEng,
    titleEx: seed.titleEx,
    intro: `**${seed.title.trim()}** (${seed.titleEng.trim()}) konusuna giriş;.`,
    viewMinutes: GRAMMAR_LESSON_TIME_MINUTES,
    quizIntro: `${seed.title} bölümünü pekiştiren quiz. Başarılar.`,
    lesson: {
      parts: [
        {
          id: `${seed.topicId}-1`,
          title: seed.title.trim(),
          titleEn: seed.titleEng.trim(),
          paragraphs: introParagraphs,
          ...(examples.length > 0
            ? {
                examplesTitle: exampleMeta.examplesTitle,
                examplesLayout: "columns" as const,
                examplesPerRow: 2 as const,
                exampleHeaders: exampleMeta.exampleHeaders,
                examples,
              }
            : {}),
        },
      ],
    },
  };
}

export function formatTopicContentModule(
  topicId: string,
  content: TopicContent,
): string {
  const exportName = `topicContent${topicId}`;
  const serialized = tsLiteral(content, 0);
  return [
    `import type { TopicContent } from "@/data/grammar/types";`,
    "",
    `export const ${exportName}: TopicContent = ${serialized};`,
    "",
  ].join("\n");
}
