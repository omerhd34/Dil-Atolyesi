import type { TopicContent } from "@/data/grammar/types";

export const topicContent174: TopicContent = {
  topicId: "174",
  level: "C1",
  title: "İleri Bağlaçlar",
  titleEng: "Advanced Conjunctions",
  titleEx: "Notwithstanding, Albeit, Complex Conjunctions",
  intro:
    "Bu bölümde **İleri Bağlaçlar** bölümünde **\\Notwithstanding\\**, **\\Albeit\\**, **\\Complex Conjunctions\\** kullanarak ileri düzey bağlaçları öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "174-1",
        title: "İleri Bağlaçlar",
        titleEn: "Advanced Conjunctions",
        paragraphs: [
          "**İleri Bağlaçlar** ****\\Notwithstanding\\**, **\\Albeit\\**, **\\Complex Conjunctions\\**** resmî metinlerde cümleleri birbirine bağlar.",
          "**\\Notwithstanding\\** ve **\\Albeit\\** yazılı ve hukuki üslupta görülür. **\\Complex Conjunctions\\** iki yanlı ilişki kurar.",
          "Bu bağlaçlar konuşmada seyrek; okuma metinlerinde tanımak yeterlidir.",
          "Kısa rapor: iki cümle **\\Notwithstanding\\**, bir cümle **\\Albeit\\** ile başlasın.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Notwithstanding\\ the delays, we met the target.",
            tr: "Gecikmelere rağmen hedefe ulaştık.",
            note: "Notwithstanding",
          },
          {
            en: "The law applies \\notwithstanding\\ prior agreements.",
            tr: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
            note: "Notwithstanding",
          },
          {
            en: "The plan is risky, \\albeit\\ workable.",
            tr: "Plan riskli ama uygulanabilir.",
            note: "Albeit",
          },
          {
            en: "He accepted, \\albeit\\ reluctantly.",
            tr: "İsteksiz de olsa kabul etti.",
            note: "Albeit",
          },
          {
            en: "\\Complex conjunctions\\ tie long sentences without losing logic.",
            tr: "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
            note: "Complex Conjunctions",
          },
          {
            en: "Use \\complex conjunctions\\ sparingly in speech.",
            tr: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
            note: "Complex Conjunctions",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "174-mc-1",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Gecikmelere rağmen hedefe ulaştık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He accepted, albeit reluctantly.",
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
        "Notwithstanding the delays, we met the target.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-mc-2",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Notwithstanding the delays, we met the target.",
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
        "He accepted, albeit reluctantly.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-mc-3",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Plan riskli ama uygulanabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He accepted, albeit reluctantly.",
        "Notwithstanding the delays, we met the target.",
        "The plan is risky, albeit workable.",
        "The law applies notwithstanding prior agreements.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: The plan is risky, albeit workable..",
    },
    {
      id: "174-mc-4",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"İsteksiz de olsa kabul etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The plan is risky, albeit workable.",
        "The law applies notwithstanding prior agreements.",
        "He accepted, albeit reluctantly.",
        "Notwithstanding the delays, we met the target.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: He accepted, albeit reluctantly..",
    },
    {
      id: "174-mc-5",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
        "Complex conjunctions tie long sentences without losing logic.",
        "Notwithstanding the delays, we met the target.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-mc-6",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Konuşmada karmaşık bağlaçları ölçülü kullan." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Notwithstanding the delays, we met the target.",
        "The plan is risky, albeit workable.",
        "The law applies notwithstanding prior agreements.",
        "Use complex conjunctions sparingly in speech.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "174-mc-7",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"Notwithstanding the delays, we met the target." ne demektir?',
      options: [
        "Gecikmelere rağmen hedefe ulaştık.",
        "İsteksiz de olsa kabul etti.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Plan riskli ama uygulanabilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Gecikmelere rağmen hedefe ulaştık..",
    },
    {
      id: "174-mc-8",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"The law applies notwithstanding prior agreements." ne demektir?',
      options: [
        "Gecikmelere rağmen hedefe ulaştık.",
        "İsteksiz de olsa kabul etti.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Plan riskli ama uygulanabilir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Kanun önceki anlaşmalara bakılmaksızın uygulanır..",
    },
    {
      id: "174-mc-9",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"The plan is risky, albeit workable." ne demektir?',
      options: [
        "Plan riskli ama uygulanabilir.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Gecikmelere rağmen hedefe ulaştık.",
        "İsteksiz de olsa kabul etti.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Plan riskli ama uygulanabilir..",
    },
    {
      id: "174-mc-10",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"He accepted, albeit reluctantly." ne demektir?',
      options: [
        "Plan riskli ama uygulanabilir.",
        "İsteksiz de olsa kabul etti.",
        "Gecikmelere rağmen hedefe ulaştık.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: İsteksiz de olsa kabul etti..",
    },
    {
      id: "174-mc-11",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." ne demektir?',
      options: [
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        "Gecikmelere rağmen hedefe ulaştık.",
        "Plan riskli ama uygulanabilir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar..",
    },
    {
      id: "174-mc-12",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"Use complex conjunctions sparingly in speech." ne demektir?',
      options: [
        "Plan riskli ama uygulanabilir.",
        "Gecikmelere rağmen hedefe ulaştık.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Konuşmada karmaşık bağlaçları ölçülü kullan.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Konuşmada karmaşık bağlaçları ölçülü kullan..",
    },
    {
      id: "174-mc-13",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Gecikmelere rağmen hedefe ulaştık." için doğru İngilizce hangisi?',
      options: [
        "He accepted, albeit reluctantly.",
        "The plan is risky, albeit workable.",
        "Notwithstanding the delays, we met the target.",
        "The law applies notwithstanding prior agreements.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-mc-14",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." için doğru İngilizce hangisi?',
      options: [
        "He accepted, albeit reluctantly.",
        "Notwithstanding the delays, we met the target.",
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-mc-15",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"Plan riskli ama uygulanabilir." için doğru İngilizce hangisi?',
      options: [
        "Notwithstanding the delays, we met the target.",
        "He accepted, albeit reluctantly.",
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: The plan is risky, albeit workable..",
    },
    {
      id: "174-mc-16",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"İsteksiz de olsa kabul etti." için doğru İngilizce hangisi?',
      options: [
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
        "He accepted, albeit reluctantly.",
        "Notwithstanding the delays, we met the target.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: He accepted, albeit reluctantly..",
    },
    {
      id: "174-mc-17",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar." için doğru İngilizce hangisi?',
      options: [
        "The plan is risky, albeit workable.",
        "The law applies notwithstanding prior agreements.",
        "Complex conjunctions tie long sentences without losing logic.",
        "Notwithstanding the delays, we met the target.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-mc-18",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Konuşmada karmaşık bağlaçları ölçülü kullan." için doğru İngilizce hangisi?',
      options: [
        "Use complex conjunctions sparingly in speech.",
        "The plan is risky, albeit workable.",
        "Notwithstanding the delays, we met the target.",
        "The law applies notwithstanding prior agreements.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "174-mc-19",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Notwithstanding the delays, we met the target." için Türkçesi hangisidir?',
      options: [
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "İsteksiz de olsa kabul etti.",
        "Plan riskli ama uygulanabilir.",
        "Gecikmelere rağmen hedefe ulaştık.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Gecikmelere rağmen hedefe ulaştık..",
    },
    {
      id: "174-mc-20",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"The law applies notwithstanding prior agreements." için Türkçesi hangisidir?',
      options: [
        "Plan riskli ama uygulanabilir.",
        "İsteksiz de olsa kabul etti.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Gecikmelere rağmen hedefe ulaştık.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Kanun önceki anlaşmalara bakılmaksızın uygulanır..",
    },
    {
      id: "174-mc-21",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"The plan is risky, albeit workable." için Türkçesi hangisidir?',
      options: [
        "Gecikmelere rağmen hedefe ulaştık.",
        "İsteksiz de olsa kabul etti.",
        "Plan riskli ama uygulanabilir.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Plan riskli ama uygulanabilir..",
    },
    {
      id: "174-mc-22",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"He accepted, albeit reluctantly." için Türkçesi hangisidir?',
      options: [
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Plan riskli ama uygulanabilir.",
        "İsteksiz de olsa kabul etti.",
        "Gecikmelere rağmen hedefe ulaştık.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: İsteksiz de olsa kabul etti..",
    },
    {
      id: "174-mc-23",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." için Türkçesi hangisidir?',
      options: [
        "Gecikmelere rağmen hedefe ulaştık.",
        "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        "Plan riskli ama uygulanabilir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar..",
    },
    {
      id: "174-mc-24",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Use complex conjunctions sparingly in speech." için Türkçesi hangisidir?',
      options: [
        "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        "Plan riskli ama uygulanabilir.",
        "Gecikmelere rağmen hedefe ulaştık.",
        "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Konuşmada karmaşık bağlaçları ölçülü kullan..",
    },
    {
      id: "174-mc-25",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Gecikmelere rağmen hedefe ulaştık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He accepted, albeit reluctantly.",
        "Notwithstanding the delays, we met the target.",
        "The law applies notwithstanding prior agreements.",
        "The plan is risky, albeit workable.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Notwithstanding the delays, we met the target..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "174-fb-1",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the delays, we met the target.",
      answer: "Notwithstanding",
      acceptedAnswers: ["Notwithstanding", "NOTWITHSTANDING"],
      explanation: "Tam cümle: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-fb-2",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The law applies _____ prior agreements.",
      answer: "notwithstanding",
      acceptedAnswers: ["notwithstanding", "NOTWITHSTANDING"],
      explanation:
        "Tam cümle: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-fb-3",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The plan is risky, _____ workable.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: The plan is risky, albeit workable..",
    },
    {
      id: "174-fb-4",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He accepted, _____ reluctantly.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: He accepted, albeit reluctantly..",
    },
    {
      id: "174-fb-5",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex conjunctions tie long _____ without losing logic.",
      answer: "sentences",
      acceptedAnswers: ["sentences"],
      explanation:
        "Tam cümle: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-fb-6",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ complex conjunctions sparingly in speech.",
      answer: "Use",
      acceptedAnswers: ["Use"],
      explanation: "Tam cümle: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "174-fb-7",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the delays, we met the target.",
      answer: "Notwithstanding",
      acceptedAnswers: ["Notwithstanding", "NOTWITHSTANDING"],
      explanation: "Tam cümle: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-fb-8",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The law applies _____ prior agreements.",
      answer: "notwithstanding",
      acceptedAnswers: ["notwithstanding", "NOTWITHSTANDING"],
      explanation:
        "Tam cümle: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-fb-9",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The plan is risky, _____ workable.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: The plan is risky, albeit workable..",
    },
    {
      id: "174-fb-10",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He accepted, _____ reluctantly.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: He accepted, albeit reluctantly..",
    },
    {
      id: "174-fb-11",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex conjunctions _____ long sentences without losing logic.",
      answer: "tie",
      acceptedAnswers: ["tie", "TIE"],
      explanation:
        "Tam cümle: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-fb-12",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Use _____ conjunctions sparingly in speech.",
      answer: "complex",
      acceptedAnswers: ["complex"],
      explanation: "Tam cümle: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "174-fb-13",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the delays, we met the target.",
      answer: "Notwithstanding",
      acceptedAnswers: ["Notwithstanding", "NOTWITHSTANDING"],
      explanation: "Tam cümle: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-fb-14",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The law applies _____ prior agreements.",
      answer: "notwithstanding",
      acceptedAnswers: ["notwithstanding", "NOTWITHSTANDING"],
      explanation:
        "Tam cümle: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-fb-15",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The plan is risky, _____ workable.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: The plan is risky, albeit workable..",
    },
    {
      id: "174-fb-16",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He accepted, _____ reluctantly.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: He accepted, albeit reluctantly..",
    },
    {
      id: "174-fb-17",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ conjunctions tie long sentences without losing logic.",
      answer: "Complex",
      acceptedAnswers: ["Complex"],
      explanation:
        "Tam cümle: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-fb-18",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Use complex _____ sparingly in speech.",
      answer: "conjunctions",
      acceptedAnswers: ["conjunctions", "CONJUNCTIONS"],
      explanation: "Tam cümle: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "174-fb-19",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the delays, we met the target.",
      answer: "Notwithstanding",
      acceptedAnswers: ["Notwithstanding", "NOTWITHSTANDING"],
      explanation: "Tam cümle: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-fb-20",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The law applies _____ prior agreements.",
      answer: "notwithstanding",
      acceptedAnswers: ["notwithstanding", "NOTWITHSTANDING"],
      explanation:
        "Tam cümle: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-fb-21",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The plan is risky, _____ workable.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: The plan is risky, albeit workable..",
    },
    {
      id: "174-fb-22",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He accepted, _____ reluctantly.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: He accepted, albeit reluctantly..",
    },
    {
      id: "174-fb-23",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex conjunctions tie long sentences without _____ logic.",
      answer: "losing",
      acceptedAnswers: ["losing", "LOSING"],
      explanation:
        "Tam cümle: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-fb-24",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Use complex conjunctions _____ in speech.",
      answer: "sparingly",
      acceptedAnswers: ["sparingly", "SPARINGLY"],
      explanation: "Tam cümle: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "174-fb-25",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the delays, we met the target.",
      answer: "Notwithstanding",
      acceptedAnswers: ["Notwithstanding", "NOTWITHSTANDING"],
      explanation: "Tam cümle: Notwithstanding the delays, we met the target..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "174-tf-1",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Notwithstanding the delays, we met the target." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Gecikmelere rağmen hedefe ulaştık..",
    },
    {
      id: "174-tf-2",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The law applies notwithstanding prior agreements." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kanun önceki anlaşmalara bakılmaksızın uygulanır.".',
    },
    {
      id: "174-tf-3",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The plan is risky, albeit workable." ifadesinin Türkçesi "Plan riskli ama uygulanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Plan riskli ama uygulanabilir..",
    },
    {
      id: "174-tf-4",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"He accepted, albeit reluctantly." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İsteksiz de olsa kabul etti.".',
    },
    {
      id: "174-tf-5",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." ifadesinin Türkçesi "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar..",
    },
    {
      id: "174-tf-6",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Use complex conjunctions sparingly in speech." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Konuşmada karmaşık bağlaçları ölçülü kullan.".',
    },
    {
      id: "174-tf-7",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Notwithstanding the delays, we met the target." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Gecikmelere rağmen hedefe ulaştık..",
    },
    {
      id: "174-tf-8",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The law applies notwithstanding prior agreements." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kanun önceki anlaşmalara bakılmaksızın uygulanır.".',
    },
    {
      id: "174-tf-9",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The plan is risky, albeit workable." ifadesinin Türkçesi "Plan riskli ama uygulanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Plan riskli ama uygulanabilir..",
    },
    {
      id: "174-tf-10",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"He accepted, albeit reluctantly." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İsteksiz de olsa kabul etti.".',
    },
    {
      id: "174-tf-11",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." ifadesinin Türkçesi "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar..",
    },
    {
      id: "174-tf-12",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Use complex conjunctions sparingly in speech." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Konuşmada karmaşık bağlaçları ölçülü kullan.".',
    },
    {
      id: "174-tf-13",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Notwithstanding the delays, we met the target." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Gecikmelere rağmen hedefe ulaştık..",
    },
    {
      id: "174-tf-14",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The law applies notwithstanding prior agreements." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kanun önceki anlaşmalara bakılmaksızın uygulanır.".',
    },
    {
      id: "174-tf-15",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The plan is risky, albeit workable." ifadesinin Türkçesi "Plan riskli ama uygulanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Plan riskli ama uygulanabilir..",
    },
    {
      id: "174-tf-16",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"He accepted, albeit reluctantly." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İsteksiz de olsa kabul etti.".',
    },
    {
      id: "174-tf-17",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." ifadesinin Türkçesi "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar..",
    },
    {
      id: "174-tf-18",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Use complex conjunctions sparingly in speech." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Konuşmada karmaşık bağlaçları ölçülü kullan.".',
    },
    {
      id: "174-tf-19",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Notwithstanding the delays, we met the target." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Gecikmelere rağmen hedefe ulaştık..",
    },
    {
      id: "174-tf-20",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The law applies notwithstanding prior agreements." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kanun önceki anlaşmalara bakılmaksızın uygulanır.".',
    },
    {
      id: "174-tf-21",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The plan is risky, albeit workable." ifadesinin Türkçesi "Plan riskli ama uygulanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Plan riskli ama uygulanabilir..",
    },
    {
      id: "174-tf-22",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"He accepted, albeit reluctantly." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İsteksiz de olsa kabul etti.".',
    },
    {
      id: "174-tf-23",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." ifadesinin Türkçesi "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar..",
    },
    {
      id: "174-tf-24",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Use complex conjunctions sparingly in speech." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Konuşmada karmaşık bağlaçları ölçülü kullan.".',
    },
    {
      id: "174-tf-25",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Notwithstanding the delays, we met the target." ifadesinin Türkçesi "Gecikmelere rağmen hedefe ulaştık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Gecikmelere rağmen hedefe ulaştık..",
    },
  ],
  exercisesMatching: [
    {
      id: "174-match-1",
      subtopicId: "174-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Notwithstanding the delays, we met the target.",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "notwithstanding",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "The plan is risky, albeit workable.",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "albeit",
          right: "İsteksiz de olsa kabul etti.",
        },
      ],
    },
    {
      id: "174-match-2",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "The law applies notwithstanding prior agreements.",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "albeit",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "He accepted, albeit reluctantly.",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
      ],
    },
    {
      id: "174-match-3",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The plan is risky, albeit workable.",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "albeit",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions tie long sentences without losing logic.",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "complex conjunctions",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
      ],
    },
    {
      id: "174-match-4",
      subtopicId: "174-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He accepted, albeit reluctantly.",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "Use complex conjunctions sparingly in speech.",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
        {
          left: "Notwithstanding",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
      ],
    },
    {
      id: "174-match-5",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Complex conjunctions tie long sentences without losing logic.",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "complex conjunctions",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
        {
          left: "Notwithstanding the delays, we met the target.",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "notwithstanding",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
      ],
    },
    {
      id: "174-match-6",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Use complex conjunctions sparingly in speech.",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
        {
          left: "Notwithstanding",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "The law applies notwithstanding prior agreements.",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "albeit",
          right: "Plan riskli ama uygulanabilir.",
        },
      ],
    },
    {
      id: "174-match-7",
      subtopicId: "174-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Notwithstanding the delays, we met the target.",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "notwithstanding",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "The plan is risky, albeit workable.",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "albeit",
          right: "İsteksiz de olsa kabul etti.",
        },
      ],
    },
    {
      id: "174-match-8",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "The law applies notwithstanding prior agreements.",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "albeit",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "He accepted, albeit reluctantly.",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
      ],
    },
    {
      id: "174-match-9",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The plan is risky, albeit workable.",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "albeit",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions tie long sentences without losing logic.",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "complex conjunctions",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
      ],
    },
    {
      id: "174-match-10",
      subtopicId: "174-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He accepted, albeit reluctantly.",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "Use complex conjunctions sparingly in speech.",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
        {
          left: "Notwithstanding",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
      ],
    },
    {
      id: "174-match-11",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Complex conjunctions tie long sentences without losing logic.",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "complex conjunctions",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
        {
          left: "Notwithstanding the delays, we met the target.",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "notwithstanding",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
      ],
    },
    {
      id: "174-match-12",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Use complex conjunctions sparingly in speech.",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
        {
          left: "Notwithstanding",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "The law applies notwithstanding prior agreements.",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "albeit",
          right: "Plan riskli ama uygulanabilir.",
        },
      ],
    },
    {
      id: "174-match-13",
      subtopicId: "174-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Notwithstanding the delays, we met the target.",
          right: "Gecikmelere rağmen hedefe ulaştık.",
        },
        {
          left: "notwithstanding",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "The plan is risky, albeit workable.",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "albeit",
          right: "İsteksiz de olsa kabul etti.",
        },
      ],
    },
    {
      id: "174-match-14",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "The law applies notwithstanding prior agreements.",
          right: "Kanun önceki anlaşmalara bakılmaksızın uygulanır.",
        },
        {
          left: "albeit",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "He accepted, albeit reluctantly.",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
      ],
    },
    {
      id: "174-match-15",
      subtopicId: "174-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The plan is risky, albeit workable.",
          right: "Plan riskli ama uygulanabilir.",
        },
        {
          left: "albeit",
          right: "İsteksiz de olsa kabul etti.",
        },
        {
          left: "Complex conjunctions tie long sentences without losing logic.",
          right:
            "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
        },
        {
          left: "complex conjunctions",
          right: "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "174-cw-1",
      subtopicId: "174-1",
      type: "crossword",
      rows: 15,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Gecikmelere rağmen hedefe ulaştık." karşılığındaki kelime',
          answer: "DELAYS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Gecikmelere rağmen hedefe ulaştık." karşılığındaki kelime',
          answer: "MET",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Gecikmelere rağmen hedefe ulaştık." karşılığındaki kelime',
          answer: "TARGET",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." karşılığındaki kelime',
          answer: "LAW",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." karşılığındaki kelime',
          answer: "APPLIES",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." karşılığındaki kelime',
          answer: "PRIOR",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." karşılığındaki kelime',
          answer: "AGREEMENTS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Plan riskli ama uygulanabilir." karşılığındaki kelime',
          answer: "PLAN",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Plan riskli ama uygulanabilir." karşılığındaki kelime',
          answer: "RISKY",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Plan riskli ama uygulanabilir." karşılığındaki kelime',
          answer: "ALBEIT",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Plan riskli ama uygulanabilir." karşılığındaki kelime',
          answer: "WORKABLE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"İsteksiz de olsa kabul etti." karşılığındaki kelime',
          answer: "ACCEPTED",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"İsteksiz de olsa kabul etti." karşılığındaki kelime',
          answer: "RELUCTANTLY",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar." karşılığındaki kelime',
          answer: "COMPLEX",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar." karşılığındaki kelime',
          answer: "CONJUNCTIONS",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "174-listen-1",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Notwithstanding the delays, we met the target.",
      answer: "Notwithstanding the delays, we met the target.",
      acceptedAnswers: [
        "Notwithstanding the delays, we met the target.",
        "Notwithstanding the delays, we met the target",
      ],
      explanation:
        "Duyulan ifade: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-listen-2",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The law applies notwithstanding prior agreements.",
      answer: "The law applies notwithstanding prior agreements.",
      acceptedAnswers: [
        "The law applies notwithstanding prior agreements.",
        "The law applies notwithstanding prior agreements",
      ],
      explanation:
        "Duyulan ifade: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-listen-3",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "albeit",
      answer: "albeit",
      acceptedAnswers: ["albeit"],
      explanation: "Duyulan ifade: albeit.",
    },
    {
      id: "174-listen-4",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He accepted, albeit reluctantly.",
      answer: "He accepted, albeit reluctantly.",
      acceptedAnswers: [
        "He accepted, albeit reluctantly.",
        "He accepted, albeit reluctantly",
      ],
      explanation: "Duyulan ifade: He accepted, albeit reluctantly..",
    },
    {
      id: "174-listen-5",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex conjunctions tie long sentences without losing logic.",
      answer: "Complex conjunctions tie long sentences without losing logic.",
      acceptedAnswers: [
        "Complex conjunctions tie long sentences without losing logic.",
        "Complex conjunctions tie long sentences without losing logic",
      ],
      explanation:
        "Duyulan ifade: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-listen-6",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "complex conjunctions",
      answer: "complex conjunctions",
      acceptedAnswers: ["complex conjunctions"],
      explanation: "Duyulan ifade: complex conjunctions.",
    },
    {
      id: "174-listen-7",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Notwithstanding the delays, we met the target.",
      answer: "Notwithstanding the delays, we met the target.",
      acceptedAnswers: [
        "Notwithstanding the delays, we met the target.",
        "Notwithstanding the delays, we met the target",
      ],
      explanation:
        "Duyulan ifade: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-listen-8",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The law applies notwithstanding prior agreements.",
      answer: "The law applies notwithstanding prior agreements.",
      acceptedAnswers: [
        "The law applies notwithstanding prior agreements.",
        "The law applies notwithstanding prior agreements",
      ],
      explanation:
        "Duyulan ifade: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-listen-9",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "albeit",
      answer: "albeit",
      acceptedAnswers: ["albeit"],
      explanation: "Duyulan ifade: albeit.",
    },
    {
      id: "174-listen-10",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He accepted, albeit reluctantly.",
      answer: "He accepted, albeit reluctantly.",
      acceptedAnswers: [
        "He accepted, albeit reluctantly.",
        "He accepted, albeit reluctantly",
      ],
      explanation: "Duyulan ifade: He accepted, albeit reluctantly..",
    },
    {
      id: "174-listen-11",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex conjunctions tie long sentences without losing logic.",
      answer: "Complex conjunctions tie long sentences without losing logic.",
      acceptedAnswers: [
        "Complex conjunctions tie long sentences without losing logic.",
        "Complex conjunctions tie long sentences without losing logic",
      ],
      explanation:
        "Duyulan ifade: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-listen-12",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "complex conjunctions",
      answer: "complex conjunctions",
      acceptedAnswers: ["complex conjunctions"],
      explanation: "Duyulan ifade: complex conjunctions.",
    },
    {
      id: "174-listen-13",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Notwithstanding the delays, we met the target.",
      answer: "Notwithstanding the delays, we met the target.",
      acceptedAnswers: [
        "Notwithstanding the delays, we met the target.",
        "Notwithstanding the delays, we met the target",
      ],
      explanation:
        "Duyulan ifade: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-listen-14",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The law applies notwithstanding prior agreements.",
      answer: "The law applies notwithstanding prior agreements.",
      acceptedAnswers: [
        "The law applies notwithstanding prior agreements.",
        "The law applies notwithstanding prior agreements",
      ],
      explanation:
        "Duyulan ifade: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-listen-15",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "albeit",
      answer: "albeit",
      acceptedAnswers: ["albeit"],
      explanation: "Duyulan ifade: albeit.",
    },
    {
      id: "174-listen-16",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He accepted, albeit reluctantly.",
      answer: "He accepted, albeit reluctantly.",
      acceptedAnswers: [
        "He accepted, albeit reluctantly.",
        "He accepted, albeit reluctantly",
      ],
      explanation: "Duyulan ifade: He accepted, albeit reluctantly..",
    },
    {
      id: "174-listen-17",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex conjunctions tie long sentences without losing logic.",
      answer: "Complex conjunctions tie long sentences without losing logic.",
      acceptedAnswers: [
        "Complex conjunctions tie long sentences without losing logic.",
        "Complex conjunctions tie long sentences without losing logic",
      ],
      explanation:
        "Duyulan ifade: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-listen-18",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "complex conjunctions",
      answer: "complex conjunctions",
      acceptedAnswers: ["complex conjunctions"],
      explanation: "Duyulan ifade: complex conjunctions.",
    },
    {
      id: "174-listen-19",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Notwithstanding the delays, we met the target.",
      answer: "Notwithstanding the delays, we met the target.",
      acceptedAnswers: [
        "Notwithstanding the delays, we met the target.",
        "Notwithstanding the delays, we met the target",
      ],
      explanation:
        "Duyulan ifade: Notwithstanding the delays, we met the target..",
    },
    {
      id: "174-listen-20",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The law applies notwithstanding prior agreements.",
      answer: "The law applies notwithstanding prior agreements.",
      acceptedAnswers: [
        "The law applies notwithstanding prior agreements.",
        "The law applies notwithstanding prior agreements",
      ],
      explanation:
        "Duyulan ifade: The law applies notwithstanding prior agreements..",
    },
    {
      id: "174-listen-21",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "albeit",
      answer: "albeit",
      acceptedAnswers: ["albeit"],
      explanation: "Duyulan ifade: albeit.",
    },
    {
      id: "174-listen-22",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He accepted, albeit reluctantly.",
      answer: "He accepted, albeit reluctantly.",
      acceptedAnswers: [
        "He accepted, albeit reluctantly.",
        "He accepted, albeit reluctantly",
      ],
      explanation: "Duyulan ifade: He accepted, albeit reluctantly..",
    },
    {
      id: "174-listen-23",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex conjunctions tie long sentences without losing logic.",
      answer: "Complex conjunctions tie long sentences without losing logic.",
      acceptedAnswers: [
        "Complex conjunctions tie long sentences without losing logic.",
        "Complex conjunctions tie long sentences without losing logic",
      ],
      explanation:
        "Duyulan ifade: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "174-listen-24",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "complex conjunctions",
      answer: "complex conjunctions",
      acceptedAnswers: ["complex conjunctions"],
      explanation: "Duyulan ifade: complex conjunctions.",
    },
    {
      id: "174-listen-25",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Notwithstanding the delays, we met the target.",
      answer: "Notwithstanding the delays, we met the target.",
      acceptedAnswers: [
        "Notwithstanding the delays, we met the target.",
        "Notwithstanding the delays, we met the target",
      ],
      explanation:
        "Duyulan ifade: Notwithstanding the delays, we met the target..",
    },
  ],
  quiz: [
    {
      id: "quiz-174-mc-1",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"İsteksiz de olsa kabul etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex conjunctions tie long sentences without losing logic.",
        "He accepted, albeit reluctantly.",
        "Notwithstanding the delays, we met the target.",
        "Use complex conjunctions sparingly in speech.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: He accepted, albeit reluctantly..",
    },
    {
      id: "quiz-174-mc-2",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Use complex conjunctions sparingly in speech.",
        "Complex conjunctions tie long sentences without losing logic.",
        "Notwithstanding the delays, we met the target.",
        "He accepted, albeit reluctantly.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "quiz-174-mc-3",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Konuşmada karmaşık bağlaçları ölçülü kullan." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex conjunctions tie long sentences without losing logic.",
        "Notwithstanding the delays, we met the target.",
        "Use complex conjunctions sparingly in speech.",
        "He accepted, albeit reluctantly.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "quiz-174-mc-4",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Gecikmelere rağmen hedefe ulaştık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He accepted, albeit reluctantly.",
        "Complex conjunctions tie long sentences without losing logic.",
        "Use complex conjunctions sparingly in speech.",
        "Notwithstanding the delays, we met the target.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Notwithstanding the delays, we met the target..",
    },
    {
      id: "quiz-174-mc-5",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Kanun önceki anlaşmalara bakılmaksızın uygulanır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The law applies notwithstanding prior agreements.",
        "He accepted, albeit reluctantly.",
        "Complex conjunctions tie long sentences without losing logic.",
        "Use complex conjunctions sparingly in speech.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: The law applies notwithstanding prior agreements..",
    },
    {
      id: "quiz-174-mc-6",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt:
        '"Plan riskli ama uygulanabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Use complex conjunctions sparingly in speech.",
        "The plan is risky, albeit workable.",
        "He accepted, albeit reluctantly.",
        "Complex conjunctions tie long sentences without losing logic.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: The plan is risky, albeit workable..",
    },
    {
      id: "quiz-174-mc-7",
      subtopicId: "174-1",
      type: "multiple_choice",
      prompt: '"He accepted, albeit reluctantly." ne demektir?',
      options: [
        "İsteksiz de olsa kabul etti.",
        "Konuşmada karmaşık bağlaçları ölçülü kullan.",
        "Gecikmelere rağmen hedefe ulaştık.",
        "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: İsteksiz de olsa kabul etti..",
    },
    {
      id: "quiz-174-fb-1",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The plan is risky, _____ workable.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: The plan is risky, albeit workable..",
    },
    {
      id: "quiz-174-fb-2",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex _____ tie long sentences without losing logic.",
      answer: "conjunctions",
      acceptedAnswers: ["conjunctions", "CONJUNCTIONS"],
      explanation:
        "Tam cümle: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "quiz-174-fb-3",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Use complex _____ sparingly in speech.",
      answer: "conjunctions",
      acceptedAnswers: ["conjunctions", "CONJUNCTIONS"],
      explanation: "Tam cümle: Use complex conjunctions sparingly in speech..",
    },
    {
      id: "quiz-174-fb-4",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The law applies _____ prior agreements.",
      answer: "notwithstanding",
      acceptedAnswers: ["notwithstanding", "NOTWITHSTANDING"],
      explanation:
        "Tam cümle: The law applies notwithstanding prior agreements..",
    },
    {
      id: "quiz-174-fb-5",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the delays, we met the target.",
      answer: "Notwithstanding",
      acceptedAnswers: ["Notwithstanding", "NOTWITHSTANDING"],
      explanation: "Tam cümle: Notwithstanding the delays, we met the target..",
    },
    {
      id: "quiz-174-fb-6",
      subtopicId: "174-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He accepted, _____ reluctantly.",
      answer: "albeit",
      acceptedAnswers: ["albeit", "ALBEIT"],
      explanation: "Tam cümle: He accepted, albeit reluctantly..",
    },
    {
      id: "quiz-174-tf-1",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"He accepted, albeit reluctantly." ifadesinin Türkçesi "İsteksiz de olsa kabul etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İsteksiz de olsa kabul etti..",
    },
    {
      id: "quiz-174-tf-2",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Complex conjunctions tie long sentences without losing logic." ifadesinin Türkçesi "İsteksiz de olsa kabul etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Karmaşık bağlaçlar uzun cümleleri mantığı kaybetmeden bağlar.".',
    },
    {
      id: "quiz-174-tf-3",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Use complex conjunctions sparingly in speech." ifadesinin Türkçesi "Konuşmada karmaşık bağlaçları ölçülü kullan.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Konuşmada karmaşık bağlaçları ölçülü kullan..",
    },
    {
      id: "quiz-174-tf-4",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"Notwithstanding the delays, we met the target." ifadesinin Türkçesi "İsteksiz de olsa kabul etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Gecikmelere rağmen hedefe ulaştık.".',
    },
    {
      id: "quiz-174-tf-5",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The law applies notwithstanding prior agreements." ifadesinin Türkçesi "Kanun önceki anlaşmalara bakılmaksızın uygulanır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Kanun önceki anlaşmalara bakılmaksızın uygulanır..",
    },
    {
      id: "quiz-174-tf-6",
      subtopicId: "174-1",
      type: "true_false",
      prompt:
        '"The plan is risky, albeit workable." ifadesinin Türkçesi "İsteksiz de olsa kabul etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Plan riskli ama uygulanabilir.".',
    },
    {
      id: "quiz-174-listen-1",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He accepted, albeit reluctantly.",
      answer: "He accepted, albeit reluctantly.",
      acceptedAnswers: [
        "He accepted, albeit reluctantly.",
        "He accepted, albeit reluctantly",
      ],
      explanation: "Duyulan ifade: He accepted, albeit reluctantly..",
    },
    {
      id: "quiz-174-listen-2",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex conjunctions tie long sentences without losing logic.",
      answer: "Complex conjunctions tie long sentences without losing logic.",
      acceptedAnswers: [
        "Complex conjunctions tie long sentences without losing logic.",
        "Complex conjunctions tie long sentences without losing logic",
      ],
      explanation:
        "Duyulan ifade: Complex conjunctions tie long sentences without losing logic..",
    },
    {
      id: "quiz-174-listen-3",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "complex conjunctions",
      answer: "complex conjunctions",
      acceptedAnswers: ["complex conjunctions"],
      explanation: "Duyulan ifade: complex conjunctions.",
    },
    {
      id: "quiz-174-listen-4",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Notwithstanding the delays, we met the target.",
      answer: "Notwithstanding the delays, we met the target.",
      acceptedAnswers: [
        "Notwithstanding the delays, we met the target.",
        "Notwithstanding the delays, we met the target",
      ],
      explanation:
        "Duyulan ifade: Notwithstanding the delays, we met the target..",
    },
    {
      id: "quiz-174-listen-5",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The law applies notwithstanding prior agreements.",
      answer: "The law applies notwithstanding prior agreements.",
      acceptedAnswers: [
        "The law applies notwithstanding prior agreements.",
        "The law applies notwithstanding prior agreements",
      ],
      explanation:
        "Duyulan ifade: The law applies notwithstanding prior agreements..",
    },
    {
      id: "quiz-174-listen-6",
      subtopicId: "174-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "albeit",
      answer: "albeit",
      acceptedAnswers: ["albeit"],
      explanation: "Duyulan ifade: albeit.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Bağlaçlar bölümünü pekiştiren quiz. Başarılar.",
};
