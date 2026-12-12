import type { TopicContent } from "@/data/grammar/types";

export const topicContent155: TopicContent = {
  topicId: "155",
  level: "C1",
  title: "Karmaşık Aktarım Yapıları",
  titleEng: "Complex Reporting Structures",
  titleEx: "Reported Speech, Patterns, That-Clause",
  intro:
    "Bu bölümde **Karmaşık Aktarım Yapıları** bölümünde **\\Reported Speech\\**, **\\Patterns\\**, **\\That-Clause\\** kullanarak dolaylı anlatımda zaman uyumunu öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "155-1",
        title: "Karmaşık Aktarım Yapıları",
        titleEn: "Complex Reporting Structures",
        paragraphs: [
          "**Karmaşık Aktarım Yapıları** ****\\Reported Speech\\**, **\\Patterns\\**, **\\That-Clause\\**** başkasının sözünü aktarırken zaman ve deiksi kaydırır.",
          "**\\Reported Speech\\** giriş fiili geçmişteyse zaman bir adım geri gider. **\\That-Clause\\** içerik taşır.",
          "**\\Patterns\\** sabit aktarım kalıplarıdır (advise + to, suggest + -ing). Liste halinde öğrenmek hatayı azaltır.",
          "Doğrudan alıntıyı rapora çevir; **\\Reported Speech\\** ile bir **\\that\\** yan cümlesi kullan.",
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
            en: "\\Reported Speech\\ — She said she was tired and wanted to leave.",
            tr: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
            note: "Reported Speech",
          },
          {
            en: "\\Reported Speech\\ — He asked whether we had finished the report.",
            tr: "Raporu bitirip bitirmediğimizi sordu.",
            note: "Reported Speech",
          },
          {
            en: "\\Patterns\\ — This verb pattern takes a gerund, not an infinitive.",
            tr: "Bu fiil kalıbı infinitive değil gerund alır.",
            note: "Patterns",
          },
          {
            en: "Memorise common \\patterns\\ to avoid careless mistakes.",
            tr: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
            note: "Patterns",
          },
          {
            en: "\\That-Clause\\ — The fact that she resigned surprised everyone.",
            tr: "İstifa ettiği gerçeği herkesi şaşırttı.",
            note: "That-Clause",
          },
          {
            en: "\\That-Clause\\ — I hope that you will reconsider.",
            tr: "Yeniden düşünmeni umuyorum.",
            note: "That-Clause",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "155-mc-1",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olduğunu ve ayrılmak istediğini söyledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — He asked whether we had finished the report.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-mc-2",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirip bitirmediğimizi sordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — He asked whether we had finished the report.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "155-mc-3",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Bu fiil kalıbı infinitive değil gerund alır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — He asked whether we had finished the report.",
        "Memorise common patterns to avoid careless mistakes.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "155-mc-4",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatsiz hataları önlemek için yaygın kalıpları ezberle." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — He asked whether we had finished the report.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-mc-5",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "That-Clause — The fact that she resigned surprised everyone.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-mc-6",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yeniden düşünmeni umuyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Reported Speech — He asked whether we had finished the report.",
        "That-Clause — I hope that you will reconsider.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "155-mc-7",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ne demektir?',
      options: [
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
    {
      id: "155-mc-8",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." ne demektir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Raporu bitirip bitirmediğimizi sordu..",
    },
    {
      id: "155-mc-9",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." ne demektir?',
      options: [
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Raporu bitirip bitirmediğimizi sordu.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Bu fiil kalıbı infinitive değil gerund alır..",
    },
    {
      id: "155-mc-10",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ne demektir?',
      options: [
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Raporu bitirip bitirmediğimizi sordu.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Dikkatsiz hataları önlemek için yaygın kalıpları ezberle..",
    },
    {
      id: "155-mc-11",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ne demektir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "155-mc-12",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt: '"That-Clause — I hope that you will reconsider." ne demektir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Yeniden düşünmeni umuyorum.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Yeniden düşünmeni umuyorum..",
    },
    {
      id: "155-mc-13",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olduğunu ve ayrılmak istediğini söyledi." için doğru İngilizce hangisi?',
      options: [
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-mc-14",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirip bitirmediğimizi sordu." için doğru İngilizce hangisi?',
      options: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Reported Speech — He asked whether we had finished the report.",
        "Memorise common patterns to avoid careless mistakes.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "155-mc-15",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Bu fiil kalıbı infinitive değil gerund alır." için doğru İngilizce hangisi?',
      options: [
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "155-mc-16",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatsiz hataları önlemek için yaygın kalıpları ezberle." için doğru İngilizce hangisi?',
      options: [
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — She said she was tired and wanted to leave.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-mc-17",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." için doğru İngilizce hangisi?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — She said she was tired and wanted to leave.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-mc-18",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt: '"Yeniden düşünmeni umuyorum." için doğru İngilizce hangisi?',
      options: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
        "That-Clause — I hope that you will reconsider.",
        "Reported Speech — He asked whether we had finished the report.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "155-mc-19",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." için Türkçesi hangisidir?',
      options: [
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
    {
      id: "155-mc-20",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." için Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Raporu bitirip bitirmediğimizi sordu..",
    },
    {
      id: "155-mc-21",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." için Türkçesi hangisidir?',
      options: [
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Bu fiil kalıbı infinitive değil gerund alır..",
    },
    {
      id: "155-mc-22",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." için Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Raporu bitirip bitirmediğimizi sordu.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Dikkatsiz hataları önlemek için yaygın kalıpları ezberle..",
    },
    {
      id: "155-mc-23",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." için Türkçesi hangisidir?',
      options: [
        "Raporu bitirip bitirmediğimizi sordu.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "155-mc-24",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"That-Clause — I hope that you will reconsider." için Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yeniden düşünmeni umuyorum..",
    },
    {
      id: "155-mc-25",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olduğunu ve ayrılmak istediğini söyledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reported Speech — He asked whether we had finished the report.",
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reported Speech — She said she was tired and wanted to leave..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "155-fb-1",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Speech",
      answer: "Reported",
      acceptedAnswers: ["Reported"],
      explanation: "Tam cümle: Reported Speech.",
    },
    {
      id: "155-fb-2",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reported _____ — She said she was tired and wanted to leave.",
      answer: "Speech",
      acceptedAnswers: ["Speech"],
      explanation:
        "Tam cümle: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-fb-3",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — This verb pattern takes a gerund, not an infinitive.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "155-fb-4",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Memorise common _____ to avoid careless mistakes.",
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Tam cümle: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-fb-5",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-fb-6",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "155-fb-7",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Speech",
      answer: "Reported",
      acceptedAnswers: ["Reported"],
      explanation: "Tam cümle: Reported Speech.",
    },
    {
      id: "155-fb-8",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reported _____ — She said she was tired and wanted to leave.",
      answer: "Speech",
      acceptedAnswers: ["Speech"],
      explanation:
        "Tam cümle: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-fb-9",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — This verb pattern takes a gerund, not an infinitive.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "155-fb-10",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Memorise common _____ to avoid careless mistakes.",
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Tam cümle: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-fb-11",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-fb-12",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "155-fb-13",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Speech",
      answer: "Reported",
      acceptedAnswers: ["Reported"],
      explanation: "Tam cümle: Reported Speech.",
    },
    {
      id: "155-fb-14",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reported _____ — She said she was tired and wanted to leave.",
      answer: "Speech",
      acceptedAnswers: ["Speech"],
      explanation:
        "Tam cümle: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-fb-15",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — This verb pattern takes a gerund, not an infinitive.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "155-fb-16",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Memorise common _____ to avoid careless mistakes.",
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Tam cümle: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-fb-17",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-fb-18",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "155-fb-19",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Speech",
      answer: "Reported",
      acceptedAnswers: ["Reported"],
      explanation: "Tam cümle: Reported Speech.",
    },
    {
      id: "155-fb-20",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reported _____ — She said she was tired and wanted to leave.",
      answer: "Speech",
      acceptedAnswers: ["Speech"],
      explanation:
        "Tam cümle: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-fb-21",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — This verb pattern takes a gerund, not an infinitive.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "155-fb-22",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Memorise common _____ to avoid careless mistakes.",
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Tam cümle: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-fb-23",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-fb-24",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "155-fb-25",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Speech",
      answer: "Reported",
      acceptedAnswers: ["Reported"],
      explanation: "Tam cümle: Reported Speech.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "155-tf-1",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
    {
      id: "155-tf-2",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Raporu bitirip bitirmediğimizi sordu.".',
    },
    {
      id: "155-tf-3",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi "Bu fiil kalıbı infinitive değil gerund alır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bu fiil kalıbı infinitive değil gerund alır..",
    },
    {
      id: "155-tf-4",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
    },
    {
      id: "155-tf-5",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "155-tf-6",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "155-tf-7",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
    {
      id: "155-tf-8",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Raporu bitirip bitirmediğimizi sordu.".',
    },
    {
      id: "155-tf-9",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi "Bu fiil kalıbı infinitive değil gerund alır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bu fiil kalıbı infinitive değil gerund alır..",
    },
    {
      id: "155-tf-10",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
    },
    {
      id: "155-tf-11",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "155-tf-12",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "155-tf-13",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
    {
      id: "155-tf-14",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Raporu bitirip bitirmediğimizi sordu.".',
    },
    {
      id: "155-tf-15",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi "Bu fiil kalıbı infinitive değil gerund alır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bu fiil kalıbı infinitive değil gerund alır..",
    },
    {
      id: "155-tf-16",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
    },
    {
      id: "155-tf-17",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "155-tf-18",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "155-tf-19",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
    {
      id: "155-tf-20",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Raporu bitirip bitirmediğimizi sordu.".',
    },
    {
      id: "155-tf-21",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi "Bu fiil kalıbı infinitive değil gerund alır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bu fiil kalıbı infinitive değil gerund alır..",
    },
    {
      id: "155-tf-22",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
    },
    {
      id: "155-tf-23",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "155-tf-24",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "155-tf-25",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ifadesinin Türkçesi "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olduğunu ve ayrılmak istediğini söyledi..",
    },
  ],
  exercisesMatching: [
    {
      id: "155-match-1",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech — She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns — This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "patterns",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
    {
      id: "155-match-2",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech — He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "155-match-3",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Patterns — This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "patterns",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
    {
      id: "155-match-4",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Reported Speech",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
      ],
    },
    {
      id: "155-match-5",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Reported Speech — She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
      ],
    },
    {
      id: "155-match-6",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Reported Speech",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech — He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
      ],
    },
    {
      id: "155-match-7",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech — She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns — This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "patterns",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
    {
      id: "155-match-8",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech — He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "155-match-9",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Patterns — This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "patterns",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
    {
      id: "155-match-10",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Reported Speech",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
      ],
    },
    {
      id: "155-match-11",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Reported Speech — She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
      ],
    },
    {
      id: "155-match-12",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Reported Speech",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech — He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
      ],
    },
    {
      id: "155-match-13",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech — She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "Reported Speech",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns — This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "patterns",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
    {
      id: "155-match-14",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech — He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Patterns",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "155-match-15",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Patterns — This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "patterns",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "155-cw-1",
      subtopicId: "155-1",
      type: "crossword",
      rows: 15,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "REPORTED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "SPEECH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "SAID",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "TIRED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "WANTED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "LEAVE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yorgun olduğunu ve ayrılmak istediğini söyledi." karşılığındaki kelime',
          answer: "REPORTEDSPEECH",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Raporu bitirip bitirmediğimizi sordu." karşılığındaki kelime',
          answer: "ASKED",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Raporu bitirip bitirmediğimizi sordu." karşılığındaki kelime',
          answer: "WHETHER",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Raporu bitirip bitirmediğimizi sordu." karşılığındaki kelime',
          answer: "FINISHED",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Raporu bitirip bitirmediğimizi sordu." karşılığındaki kelime',
          answer: "REPORT",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Bu fiil kalıbı infinitive değil gerund alır." karşılığındaki kelime',
          answer: "PATTERNS",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Bu fiil kalıbı infinitive değil gerund alır." karşılığındaki kelime',
          answer: "VERB",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Bu fiil kalıbı infinitive değil gerund alır." karşılığındaki kelime',
          answer: "PATTERN",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Bu fiil kalıbı infinitive değil gerund alır." karşılığındaki kelime',
          answer: "TAKES",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "155-listen-1",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Reported Speech — She said she was tired and wanted to leave.",
      answer: "Reported Speech — She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — She said she was tired and wanted to leave",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-listen-2",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reported Speech — He asked whether we had finished the report.",
      answer: "Reported Speech — He asked whether we had finished the report.",
      acceptedAnswers: [
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — He asked whether we had finished the report",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "155-listen-3",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Patterns",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation: "Duyulan ifade: Patterns.",
    },
    {
      id: "155-listen-4",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        "Duyulan ifade: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-listen-5",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-listen-6",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "That-Clause",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Duyulan ifade: That-Clause.",
    },
    {
      id: "155-listen-7",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Reported Speech — She said she was tired and wanted to leave.",
      answer: "Reported Speech — She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — She said she was tired and wanted to leave",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-listen-8",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reported Speech — He asked whether we had finished the report.",
      answer: "Reported Speech — He asked whether we had finished the report.",
      acceptedAnswers: [
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — He asked whether we had finished the report",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "155-listen-9",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Patterns",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation: "Duyulan ifade: Patterns.",
    },
    {
      id: "155-listen-10",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        "Duyulan ifade: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-listen-11",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-listen-12",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "That-Clause",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Duyulan ifade: That-Clause.",
    },
    {
      id: "155-listen-13",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Reported Speech — She said she was tired and wanted to leave.",
      answer: "Reported Speech — She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — She said she was tired and wanted to leave",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-listen-14",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reported Speech — He asked whether we had finished the report.",
      answer: "Reported Speech — He asked whether we had finished the report.",
      acceptedAnswers: [
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — He asked whether we had finished the report",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "155-listen-15",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Patterns",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation: "Duyulan ifade: Patterns.",
    },
    {
      id: "155-listen-16",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        "Duyulan ifade: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-listen-17",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-listen-18",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "That-Clause",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Duyulan ifade: That-Clause.",
    },
    {
      id: "155-listen-19",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Reported Speech — She said she was tired and wanted to leave.",
      answer: "Reported Speech — She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — She said she was tired and wanted to leave",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "155-listen-20",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reported Speech — He asked whether we had finished the report.",
      answer: "Reported Speech — He asked whether we had finished the report.",
      acceptedAnswers: [
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — He asked whether we had finished the report",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "155-listen-21",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Patterns",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation: "Duyulan ifade: Patterns.",
    },
    {
      id: "155-listen-22",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        "Duyulan ifade: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "155-listen-23",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "155-listen-24",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "That-Clause",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Duyulan ifade: That-Clause.",
    },
    {
      id: "155-listen-25",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Reported Speech — She said she was tired and wanted to leave.",
      answer: "Reported Speech — She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — She said she was tired and wanted to leave",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — She said she was tired and wanted to leave..",
    },
  ],
  quiz: [
    {
      id: "quiz-155-mc-1",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatsiz hataları önlemek için yaygın kalıpları ezberle." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "That-Clause — I hope that you will reconsider.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "Memorise common patterns to avoid careless mistakes.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "quiz-155-mc-2",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Memorise common patterns to avoid careless mistakes.",
        "That-Clause — I hope that you will reconsider.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "Reported Speech — She said she was tired and wanted to leave.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "quiz-155-mc-3",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yeniden düşünmeni umuyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — I hope that you will reconsider.",
        "Memorise common patterns to avoid careless mistakes.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "That-Clause — The fact that she resigned surprised everyone.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "quiz-155-mc-4",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olduğunu ve ayrılmak istediğini söyledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "Reported Speech — She said she was tired and wanted to leave.",
        "That-Clause — I hope that you will reconsider.",
        "Memorise common patterns to avoid careless mistakes.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "quiz-155-mc-5",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirip bitirmediğimizi sordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reported Speech — He asked whether we had finished the report.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Memorise common patterns to avoid careless mistakes.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "quiz-155-mc-6",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Bu fiil kalıbı infinitive değil gerund alır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Memorise common patterns to avoid careless mistakes.",
        "Patterns — This verb pattern takes a gerund, not an infinitive.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "quiz-155-mc-7",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ne demektir?',
      options: [
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Dikkatsiz hataları önlemek için yaygın kalıpları ezberle..",
    },
    {
      id: "quiz-155-fb-1",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — This verb pattern takes a gerund, not an infinitive.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Patterns — This verb pattern takes a gerund, not an infinitive..",
    },
    {
      id: "quiz-155-fb-2",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "quiz-155-fb-3",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "quiz-155-fb-4",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Reported _____",
      answer: "Speech",
      acceptedAnswers: ["Speech"],
      explanation: "Tam cümle: Reported Speech.",
    },
    {
      id: "quiz-155-fb-5",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reported Speech — She said she was tired and _____ to leave.",
      answer: "wanted",
      acceptedAnswers: ["wanted"],
      explanation:
        "Tam cümle: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "quiz-155-fb-6",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Memorise common _____ to avoid careless mistakes.",
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Tam cümle: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "quiz-155-tf-1",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Dikkatsiz hataları önlemek için yaygın kalıpları ezberle..",
    },
    {
      id: "quiz-155-tf-2",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İstifa ettiği gerçeği herkesi şaşırttı.".',
    },
    {
      id: "quiz-155-tf-3",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "Yeniden düşünmeni umuyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yeniden düşünmeni umuyorum..",
    },
    {
      id: "quiz-155-tf-4",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — She said she was tired and wanted to leave." ifadesinin Türkçesi "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olduğunu ve ayrılmak istediğini söyledi.".',
    },
    {
      id: "quiz-155-tf-5",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Reported Speech — He asked whether we had finished the report." ifadesinin Türkçesi "Raporu bitirip bitirmediğimizi sordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Raporu bitirip bitirmediğimizi sordu..",
    },
    {
      id: "quiz-155-tf-6",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Patterns — This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bu fiil kalıbı infinitive değil gerund alır.".',
    },
    {
      id: "quiz-155-listen-1",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        "Duyulan ifade: Memorise common patterns to avoid careless mistakes..",
    },
    {
      id: "quiz-155-listen-2",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "quiz-155-listen-3",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "That-Clause",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Duyulan ifade: That-Clause.",
    },
    {
      id: "quiz-155-listen-4",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Reported Speech — She said she was tired and wanted to leave.",
      answer: "Reported Speech — She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "Reported Speech — She said she was tired and wanted to leave.",
        "Reported Speech — She said she was tired and wanted to leave",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — She said she was tired and wanted to leave..",
    },
    {
      id: "quiz-155-listen-5",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reported Speech — He asked whether we had finished the report.",
      answer: "Reported Speech — He asked whether we had finished the report.",
      acceptedAnswers: [
        "Reported Speech — He asked whether we had finished the report.",
        "Reported Speech — He asked whether we had finished the report",
      ],
      explanation:
        "Duyulan ifade: Reported Speech — He asked whether we had finished the report..",
    },
    {
      id: "quiz-155-listen-6",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Patterns",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation: "Duyulan ifade: Patterns.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Karmaşık Aktarım Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
