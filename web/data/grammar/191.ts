import type { TopicContent } from "@/data/grammar/types";

export const topicContent191: TopicContent = {
  topicId: "191",
  level: "C2",
  title: "İleri Cümlecik Kısaltmaları",
  titleEng: "Advanced Clause Reduction",
  titleEx: "Clause Reduction, Ellipsis in Clauses",
  intro:
    "Bu bölümde **İleri Cümlecik Kısaltmaları** bölümünde **\\Clause Reduction\\**, **\\Ellipsis in Clauses\\** kullanarak bağlamda anlaşılan kısımları atlayarak doğal akış oluşturmayı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "191-1",
        title: "İleri Cümlecik Kısaltmaları",
        titleEn: "Advanced Clause Reduction",
        paragraphs: [
          "**İleri Cümlecik Kısaltmaları** (Advanced Clause Reduction) bağlamda anlaşılan sözcükleri bilinçli atar; ****\\Clause Reduction\\**, **\\Ellipsis in Clauses\\**** tekrarı azaltır.",
          "**\\Omission\\** cevaplarda tam fiil öbeğini değil yalnızca yardımcıyı bırakır: **\\— Are you ready? — I am.\\** **\\So Do I\\** önceki cümleye katılımı kısaltır.",
          "**\\Auxiliary Ellipsis\\** koordinasyonda tekrar eden yardımcıyı düşürür: **\\She can swim and he can too.\\** Anlam kaybı olmamalıdır.",
          "Kısa diyalog yaz: üç cümlede **\\Clause Reduction\\** kullan; atlanan parçayı Türkçe çeviride parantezle göster.",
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
            en: "\\Clause reduction\\ trims redundant words.",
            tr: "Cümlecik kısaltma gereksiz sözcükleri atar.",
            note: "Clause Reduction",
          },
          {
            en: "After \\clause reduction\\, check the subject.",
            tr: "Kısaltmadan sonra özneyi kontrol et.",
            note: "Clause Reduction",
          },
          {
            en: "\\Ellipsis in clauses\\ is fine when the verb is obvious.",
            tr: "Fiil açıksa cümlecikte ellipsis uygundur.",
            note: "Ellipsis in Clauses",
          },
          {
            en: "Coordinate clauses often allow \\ellipsis in clauses\\.",
            tr: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
            note: "Ellipsis in Clauses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "191-mc-1",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Cümlecik kısaltma gereksiz sözcükleri atar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Clause reduction trims redundant words..",
    },
    {
      id: "191-mc-2",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltmadan sonra özneyi kontrol et." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Clause reduction trims redundant words.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: After clause reduction, check the subject..",
    },
    {
      id: "191-mc-3",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Fiil açıksa cümlecikte ellipsis uygundur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "After clause reduction, check the subject.",
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Coordinate clauses often allow ellipsis in clauses.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-mc-4",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Eşgüdümlü cümlecikler sık ellipsis kabul eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-mc-5",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"Clause reduction trims redundant words." ne demektir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-mc-6",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"After clause reduction, check the subject." ne demektir?',
      options: [
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Kısaltmadan sonra özneyi kontrol et..",
    },
    {
      id: "191-mc-7",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ne demektir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Kısaltmadan sonra özneyi kontrol et.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-mc-8",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ne demektir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Eşgüdümlü cümlecikler sık ellipsis kabul eder..",
    },
    {
      id: "191-mc-9",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Cümlecik kısaltma gereksiz sözcükleri atar." için doğru İngilizce hangisi?',
      options: [
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
        "Coordinate clauses often allow ellipsis in clauses.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Clause reduction trims redundant words..",
    },
    {
      id: "191-mc-10",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltmadan sonra özneyi kontrol et." için doğru İngilizce hangisi?',
      options: [
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
        "Coordinate clauses often allow ellipsis in clauses.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: After clause reduction, check the subject..",
    },
    {
      id: "191-mc-11",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Fiil açıksa cümlecikte ellipsis uygundur." için doğru İngilizce hangisi?',
      options: [
        "Clause reduction trims redundant words.",
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-mc-12",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Eşgüdümlü cümlecikler sık ellipsis kabul eder." için doğru İngilizce hangisi?',
      options: [
        "After clause reduction, check the subject.",
        "Clause reduction trims redundant words.",
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-mc-13",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Clause reduction trims redundant words." için Türkçesi hangisidir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-mc-14",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"After clause reduction, check the subject." için Türkçesi hangisidir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Kısaltmadan sonra özneyi kontrol et.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Kısaltmadan sonra özneyi kontrol et..",
    },
    {
      id: "191-mc-15",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." için Türkçesi hangisidir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-mc-16",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." için Türkçesi hangisidir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Kısaltmadan sonra özneyi kontrol et.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Eşgüdümlü cümlecikler sık ellipsis kabul eder..",
    },
    {
      id: "191-mc-17",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Cümlecik kısaltma gereksiz sözcükleri atar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "After clause reduction, check the subject.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Clause reduction trims redundant words.",
        "Coordinate clauses often allow ellipsis in clauses.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Clause reduction trims redundant words..",
    },
    {
      id: "191-mc-18",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltmadan sonra özneyi kontrol et." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Clause reduction trims redundant words.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: After clause reduction, check the subject..",
    },
    {
      id: "191-mc-19",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Fiil açıksa cümlecikte ellipsis uygundur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
        "Clause reduction trims redundant words.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-mc-20",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Eşgüdümlü cümlecikler sık ellipsis kabul eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
        "Clause reduction trims redundant words.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-mc-21",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"Clause reduction trims redundant words." ne demektir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-mc-22",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"After clause reduction, check the subject." ne demektir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Kısaltmadan sonra özneyi kontrol et..",
    },
    {
      id: "191-mc-23",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ne demektir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-mc-24",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ne demektir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Eşgüdümlü cümlecikler sık ellipsis kabul eder..",
    },
    {
      id: "191-mc-25",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Cümlecik kısaltma gereksiz sözcükleri atar." için doğru İngilizce hangisi?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "After clause reduction, check the subject.",
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Clause reduction trims redundant words..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "191-fb-1",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Reduction",
      answer: "Clause",
      acceptedAnswers: ["Clause"],
      explanation: "Tam cümle: Clause Reduction.",
    },
    {
      id: "191-fb-2",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Clause _____ trims redundant words.",
      answer: "reduction",
      acceptedAnswers: ["reduction", "REDUCTION"],
      explanation: "Tam cümle: Clause reduction trims redundant words..",
    },
    {
      id: "191-fb-3",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Coordinate clauses _____ allow ellipsis in clauses.",
      answer: "often",
      acceptedAnswers: ["often"],
      explanation:
        "Tam cümle: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-fb-4",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Ellipsis in _____",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation: "Tam cümle: Ellipsis in Clauses.",
    },
    {
      id: "191-fb-5",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Clause reduction trims redundant _____.",
      answer: "words",
      acceptedAnswers: ["words"],
      explanation: "Tam cümle: Clause reduction trims redundant words..",
    },
    {
      id: "191-fb-6",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clause reduction, check the subject.",
      answer: "After",
      acceptedAnswers: ["After"],
      explanation: "Tam cümle: After clause reduction, check the subject..",
    },
    {
      id: "191-fb-7",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ in Clauses",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis in Clauses.",
    },
    {
      id: "191-fb-8",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Ellipsis in clauses is _____ when the verb is obvious.",
      answer: "fine",
      acceptedAnswers: ["fine", "FINE"],
      explanation:
        "Tam cümle: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-fb-9",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: After clause reduction, _____ the subject.",
      answer: "check",
      acceptedAnswers: ["check"],
      explanation: "Tam cümle: After clause reduction, check the subject..",
    },
    {
      id: "191-fb-10",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Clause _____",
      answer: "Reduction",
      acceptedAnswers: ["Reduction", "REDUCTION"],
      explanation: "Tam cümle: Clause Reduction.",
    },
    {
      id: "191-fb-11",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in clauses is fine when the verb is obvious.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation:
        "Tam cümle: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-fb-12",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Coordinate clauses often allow ellipsis in _____.",
      answer: "clauses",
      acceptedAnswers: ["clauses"],
      explanation:
        "Tam cümle: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-fb-13",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Reduction",
      answer: "Clause",
      acceptedAnswers: ["Clause"],
      explanation: "Tam cümle: Clause Reduction.",
    },
    {
      id: "191-fb-14",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Clause reduction trims _____ words.",
      answer: "redundant",
      acceptedAnswers: ["redundant"],
      explanation: "Tam cümle: Clause reduction trims redundant words..",
    },
    {
      id: "191-fb-15",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Coordinate clauses _____ allow ellipsis in clauses.",
      answer: "often",
      acceptedAnswers: ["often"],
      explanation:
        "Tam cümle: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-fb-16",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Ellipsis in _____",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation: "Tam cümle: Ellipsis in Clauses.",
    },
    {
      id: "191-fb-17",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Clause _____ trims redundant words.",
      answer: "reduction",
      acceptedAnswers: ["reduction", "REDUCTION"],
      explanation: "Tam cümle: Clause reduction trims redundant words..",
    },
    {
      id: "191-fb-18",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: After clause _____, check the subject.",
      answer: "reduction",
      acceptedAnswers: ["reduction", "REDUCTION"],
      explanation: "Tam cümle: After clause reduction, check the subject..",
    },
    {
      id: "191-fb-19",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ in Clauses",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis in Clauses.",
    },
    {
      id: "191-fb-20",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Ellipsis in clauses is fine when the verb is _____.",
      answer: "obvious",
      acceptedAnswers: ["obvious", "OBVIOUS"],
      explanation:
        "Tam cümle: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-fb-21",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clause reduction, check the subject.",
      answer: "After",
      acceptedAnswers: ["After"],
      explanation: "Tam cümle: After clause reduction, check the subject..",
    },
    {
      id: "191-fb-22",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Clause _____",
      answer: "Reduction",
      acceptedAnswers: ["Reduction", "REDUCTION"],
      explanation: "Tam cümle: Clause Reduction.",
    },
    {
      id: "191-fb-23",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Ellipsis in clauses is _____ when the verb is obvious.",
      answer: "fine",
      acceptedAnswers: ["fine", "FINE"],
      explanation:
        "Tam cümle: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-fb-24",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Coordinate clauses often allow ellipsis in _____.",
      answer: "clauses",
      acceptedAnswers: ["clauses"],
      explanation:
        "Tam cümle: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-fb-25",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Reduction",
      answer: "Clause",
      acceptedAnswers: ["Clause"],
      explanation: "Tam cümle: Clause Reduction.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "191-tf-1",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-tf-2",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kısaltmadan sonra özneyi kontrol et.".',
    },
    {
      id: "191-tf-3",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Fiil açıksa cümlecikte ellipsis uygundur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-tf-4",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
    },
    {
      id: "191-tf-5",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-tf-6",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kısaltmadan sonra özneyi kontrol et.".',
    },
    {
      id: "191-tf-7",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Fiil açıksa cümlecikte ellipsis uygundur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-tf-8",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
    },
    {
      id: "191-tf-9",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-tf-10",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kısaltmadan sonra özneyi kontrol et.".',
    },
    {
      id: "191-tf-11",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Fiil açıksa cümlecikte ellipsis uygundur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-tf-12",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
    },
    {
      id: "191-tf-13",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-tf-14",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kısaltmadan sonra özneyi kontrol et.".',
    },
    {
      id: "191-tf-15",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Fiil açıksa cümlecikte ellipsis uygundur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-tf-16",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
    },
    {
      id: "191-tf-17",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-tf-18",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kısaltmadan sonra özneyi kontrol et.".',
    },
    {
      id: "191-tf-19",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Fiil açıksa cümlecikte ellipsis uygundur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-tf-20",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
    },
    {
      id: "191-tf-21",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "191-tf-22",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kısaltmadan sonra özneyi kontrol et.".',
    },
    {
      id: "191-tf-23",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Fiil açıksa cümlecikte ellipsis uygundur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Fiil açıksa cümlecikte ellipsis uygundur..",
    },
    {
      id: "191-tf-24",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
    },
    {
      id: "191-tf-25",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Cümlecik kısaltma gereksiz sözcükleri atar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
  ],
  exercisesMatching: [
    {
      id: "191-match-1",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
      ],
    },
    {
      id: "191-match-2",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
      ],
    },
    {
      id: "191-match-3",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
      ],
    },
    {
      id: "191-match-4",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
      ],
    },
    {
      id: "191-match-5",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
      ],
    },
    {
      id: "191-match-6",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
      ],
    },
    {
      id: "191-match-7",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
      ],
    },
    {
      id: "191-match-8",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
      ],
    },
    {
      id: "191-match-9",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
      ],
    },
    {
      id: "191-match-10",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
      ],
    },
    {
      id: "191-match-11",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
      ],
    },
    {
      id: "191-match-12",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
      ],
    },
    {
      id: "191-match-13",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
      ],
    },
    {
      id: "191-match-14",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
        {
          left: "Ellipsis in clauses",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
      ],
    },
    {
      id: "191-match-15",
      subtopicId: "191-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "ellipsis in clauses",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "clause reduction",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "191-cw-1",
      subtopicId: "191-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Cümlecik kısaltma gereksiz sözcükleri atar." karşılığındaki kelime',
          answer: "CLAUSE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Cümlecik kısaltma gereksiz sözcükleri atar." karşılığındaki kelime',
          answer: "REDUCTION",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Cümlecik kısaltma gereksiz sözcükleri atar." karşılığındaki kelime',
          answer: "TRIMS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Cümlecik kısaltma gereksiz sözcükleri atar." karşılığındaki kelime',
          answer: "REDUNDANT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Cümlecik kısaltma gereksiz sözcükleri atar." karşılığındaki kelime',
          answer: "WORDS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Kısaltmadan sonra özneyi kontrol et." karşılığındaki kelime',
          answer: "AFTER",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Kısaltmadan sonra özneyi kontrol et." karşılığındaki kelime',
          answer: "CHECK",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Kısaltmadan sonra özneyi kontrol et." karşılığındaki kelime',
          answer: "SUBJECT",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Fiil açıksa cümlecikte ellipsis uygundur." karşılığındaki kelime',
          answer: "ELLIPSIS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Fiil açıksa cümlecikte ellipsis uygundur." karşılığındaki kelime',
          answer: "CLAUSES",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Fiil açıksa cümlecikte ellipsis uygundur." karşılığındaki kelime',
          answer: "FINE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Fiil açıksa cümlecikte ellipsis uygundur." karşılığındaki kelime',
          answer: "VERB",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Fiil açıksa cümlecikte ellipsis uygundur." karşılığındaki kelime',
          answer: "OBVIOUS",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Eşgüdümlü cümlecikler sık ellipsis kabul eder." karşılığındaki kelime',
          answer: "COORDINATE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Eşgüdümlü cümlecikler sık ellipsis kabul eder." karşılığındaki kelime',
          answer: "OFTEN",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "191-listen-1",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation: "Duyulan ifade: Clause reduction trims redundant words..",
    },
    {
      id: "191-listen-2",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "After clause reduction, check the subject.",
      answer: "After clause reduction, check the subject.",
      acceptedAnswers: [
        "After clause reduction, check the subject.",
        "After clause reduction, check the subject",
      ],
      explanation: "Duyulan ifade: After clause reduction, check the subject..",
    },
    {
      id: "191-listen-3",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Ellipsis in clauses",
      answer: "Ellipsis in clauses",
      acceptedAnswers: ["Ellipsis in clauses"],
      explanation: "Duyulan ifade: Ellipsis in clauses.",
    },
    {
      id: "191-listen-4",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        "Duyulan ifade: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-listen-5",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation: "Duyulan ifade: Clause reduction trims redundant words..",
    },
    {
      id: "191-listen-6",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "clause reduction",
      answer: "clause reduction",
      acceptedAnswers: ["clause reduction"],
      explanation: "Duyulan ifade: clause reduction.",
    },
    {
      id: "191-listen-7",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
      answer: "Ellipsis in clauses is fine when the verb is obvious.",
      acceptedAnswers: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Ellipsis in clauses is fine when the verb is obvious",
      ],
      explanation:
        "Duyulan ifade: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-listen-8",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        "Duyulan ifade: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-listen-9",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Clause reduction",
      answer: "Clause reduction",
      acceptedAnswers: ["Clause reduction"],
      explanation: "Duyulan ifade: Clause reduction.",
    },
    {
      id: "191-listen-10",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "After clause reduction, check the subject.",
      answer: "After clause reduction, check the subject.",
      acceptedAnswers: [
        "After clause reduction, check the subject.",
        "After clause reduction, check the subject",
      ],
      explanation: "Duyulan ifade: After clause reduction, check the subject..",
    },
    {
      id: "191-listen-11",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
      answer: "Ellipsis in clauses is fine when the verb is obvious.",
      acceptedAnswers: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Ellipsis in clauses is fine when the verb is obvious",
      ],
      explanation:
        "Duyulan ifade: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-listen-12",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "ellipsis in clauses",
      answer: "ellipsis in clauses",
      acceptedAnswers: ["ellipsis in clauses"],
      explanation: "Duyulan ifade: ellipsis in clauses.",
    },
    {
      id: "191-listen-13",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation: "Duyulan ifade: Clause reduction trims redundant words..",
    },
    {
      id: "191-listen-14",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "After clause reduction, check the subject.",
      answer: "After clause reduction, check the subject.",
      acceptedAnswers: [
        "After clause reduction, check the subject.",
        "After clause reduction, check the subject",
      ],
      explanation: "Duyulan ifade: After clause reduction, check the subject..",
    },
    {
      id: "191-listen-15",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Ellipsis in clauses",
      answer: "Ellipsis in clauses",
      acceptedAnswers: ["Ellipsis in clauses"],
      explanation: "Duyulan ifade: Ellipsis in clauses.",
    },
    {
      id: "191-listen-16",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        "Duyulan ifade: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-listen-17",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation: "Duyulan ifade: Clause reduction trims redundant words..",
    },
    {
      id: "191-listen-18",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "clause reduction",
      answer: "clause reduction",
      acceptedAnswers: ["clause reduction"],
      explanation: "Duyulan ifade: clause reduction.",
    },
    {
      id: "191-listen-19",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
      answer: "Ellipsis in clauses is fine when the verb is obvious.",
      acceptedAnswers: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Ellipsis in clauses is fine when the verb is obvious",
      ],
      explanation:
        "Duyulan ifade: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-listen-20",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        "Duyulan ifade: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "191-listen-21",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Clause reduction",
      answer: "Clause reduction",
      acceptedAnswers: ["Clause reduction"],
      explanation: "Duyulan ifade: Clause reduction.",
    },
    {
      id: "191-listen-22",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "After clause reduction, check the subject.",
      answer: "After clause reduction, check the subject.",
      acceptedAnswers: [
        "After clause reduction, check the subject.",
        "After clause reduction, check the subject",
      ],
      explanation: "Duyulan ifade: After clause reduction, check the subject..",
    },
    {
      id: "191-listen-23",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
      answer: "Ellipsis in clauses is fine when the verb is obvious.",
      acceptedAnswers: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Ellipsis in clauses is fine when the verb is obvious",
      ],
      explanation:
        "Duyulan ifade: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "191-listen-24",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "ellipsis in clauses",
      answer: "ellipsis in clauses",
      acceptedAnswers: ["ellipsis in clauses"],
      explanation: "Duyulan ifade: ellipsis in clauses.",
    },
    {
      id: "191-listen-25",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation: "Duyulan ifade: Clause reduction trims redundant words..",
    },
  ],
  quiz: [
    {
      id: "quiz-191-mc-1",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Eşgüdümlü cümlecikler sık ellipsis kabul eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Clause reduction trims redundant words.",
        "After clause reduction, check the subject.",
        "Ellipsis in clauses is fine when the verb is obvious.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "quiz-191-mc-2",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Cümlecik kısaltma gereksiz sözcükleri atar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Clause reduction trims redundant words.",
        "Coordinate clauses often allow ellipsis in clauses.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Clause reduction trims redundant words..",
    },
    {
      id: "quiz-191-mc-3",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltmadan sonra özneyi kontrol et." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Clause reduction trims redundant words.",
        "Coordinate clauses often allow ellipsis in clauses.",
        "Ellipsis in clauses is fine when the verb is obvious.",
        "After clause reduction, check the subject.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: After clause reduction, check the subject..",
    },
    {
      id: "quiz-191-mc-4",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Fiil açıksa cümlecikte ellipsis uygundur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "After clause reduction, check the subject.",
        "Clause reduction trims redundant words.",
        "Ellipsis in clauses is fine when the verb is obvious.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "quiz-191-mc-5",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ne demektir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Eşgüdümlü cümlecikler sık ellipsis kabul eder..",
    },
    {
      id: "quiz-191-mc-6",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"Clause reduction trims redundant words." ne demektir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Cümlecik kısaltma gereksiz sözcükleri atar..",
    },
    {
      id: "quiz-191-mc-7",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"After clause reduction, check the subject." ne demektir?',
      options: [
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Kısaltmadan sonra özneyi kontrol et..",
    },
    {
      id: "quiz-191-fb-1",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ in Clauses",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis in Clauses.",
    },
    {
      id: "quiz-191-fb-2",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Clause _____ trims redundant words.",
      answer: "reduction",
      acceptedAnswers: ["reduction", "REDUCTION"],
      explanation: "Tam cümle: Clause reduction trims redundant words..",
    },
    {
      id: "quiz-191-fb-3",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: After clause _____, check the subject.",
      answer: "reduction",
      acceptedAnswers: ["reduction", "REDUCTION"],
      explanation: "Tam cümle: After clause reduction, check the subject..",
    },
    {
      id: "quiz-191-fb-4",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Ellipsis in _____",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation: "Tam cümle: Ellipsis in Clauses.",
    },
    {
      id: "quiz-191-fb-5",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Ellipsis in clauses is fine when the verb is _____.",
      answer: "obvious",
      acceptedAnswers: ["obvious", "OBVIOUS"],
      explanation:
        "Tam cümle: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "quiz-191-fb-6",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clause reduction, check the subject.",
      answer: "After",
      acceptedAnswers: ["After"],
      explanation: "Tam cümle: After clause reduction, check the subject..",
    },
    {
      id: "quiz-191-tf-1",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eşgüdümlü cümlecikler sık ellipsis kabul eder..",
    },
    {
      id: "quiz-191-tf-2",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Cümlecik kısaltma gereksiz sözcükleri atar.".',
    },
    {
      id: "quiz-191-tf-3",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi "Kısaltmadan sonra özneyi kontrol et.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kısaltmadan sonra özneyi kontrol et..",
    },
    {
      id: "quiz-191-tf-4",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fiil açıksa cümlecikte ellipsis uygundur.".',
    },
    {
      id: "quiz-191-tf-5",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eşgüdümlü cümlecikler sık ellipsis kabul eder..",
    },
    {
      id: "quiz-191-tf-6",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi "Eşgüdümlü cümlecikler sık ellipsis kabul eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Cümlecik kısaltma gereksiz sözcükleri atar.".',
    },
    {
      id: "quiz-191-listen-1",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        "Duyulan ifade: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "quiz-191-listen-2",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation: "Duyulan ifade: Clause reduction trims redundant words..",
    },
    {
      id: "quiz-191-listen-3",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "clause reduction",
      answer: "clause reduction",
      acceptedAnswers: ["clause reduction"],
      explanation: "Duyulan ifade: clause reduction.",
    },
    {
      id: "quiz-191-listen-4",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
      answer: "Ellipsis in clauses is fine when the verb is obvious.",
      acceptedAnswers: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Ellipsis in clauses is fine when the verb is obvious",
      ],
      explanation:
        "Duyulan ifade: Ellipsis in clauses is fine when the verb is obvious..",
    },
    {
      id: "quiz-191-listen-5",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        "Duyulan ifade: Coordinate clauses often allow ellipsis in clauses..",
    },
    {
      id: "quiz-191-listen-6",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Clause reduction",
      answer: "Clause reduction",
      acceptedAnswers: ["Clause reduction"],
      explanation: "Duyulan ifade: Clause reduction.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Cümlecik Kısaltmaları bölümünü pekiştiren quiz. Başarılar.",
};
