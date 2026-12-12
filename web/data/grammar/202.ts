import type { TopicContent } from "@/data/grammar/types";

export const topicContent202: TopicContent = {
  topicId: "202",
  level: "C2",
  title: "İleri Retorik Yapılar",
  titleEng: "Advanced Rhetorical Structures",
  titleEx: "Rhetoric, Antithesis, Parallelism",
  intro:
    "Bu bölümde **İleri Retorik Yapılar** bölümünde **\\Rhetoric\\**, **\\Antithesis\\**, **\\Parallelism\\** kullanarak paralel dilbilgisel yapılarla net anlatımı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "202-1",
        title: "İleri Retorik Yapılar",
        titleEn: "Advanced Rhetorical Structures",
        paragraphs: [
          "**İleri Retorik Yapılar** ****\\Rhetoric\\**, **\\Antithesis\\**, **\\Parallelism\\**** liste ve bağlı cümlelerde aynı dilbilgisel biçimi tekrarlar.",
          "**\\Parallelism\\** öğeleri aynı türde tutar (-ing, to-inf, noun). **\\Not Only But Also\\** devrik başlayabilir.",
          "**\\Either Or\\** zorunlu seçim sunar; paralel yapı bozulursa anlam belirsizleşir.",
          "Üç maddelik slogan yaz: **\\Rhetoric\\** kuralına uyarak aynı formu sürdür.",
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
            en: "\\Rhetoric\\ arranges ideas for persuasion.",
            tr: "Retorik fikirleri ikna için düzenler.",
            note: "Rhetoric",
          },
          {
            en: "Strong \\rhetoric\\ still needs facts.",
            tr: "Güçlü retorik yine de veriye ihtiyaç duyar.",
            note: "Rhetoric",
          },
          {
            en: "\\Antithesis\\ pairs opposite ideas for contrast.",
            tr: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
            note: "Antithesis",
          },
          {
            en: "It was the best of times, the worst of times—classic \\antithesis\\.",
            tr: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
            note: "Antithesis",
          },
          {
            en: "She likes \\reading, swimming, and cycling\\.",
            tr: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
            note: "paralel -ing listesi",
          },
          {
            en: "\\Parallelism\\ — The job requires planning, organising, and leading.",
            tr: "İş planlama, organize etme ve yönetme gerektirir.",
            note: "Parallelism",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "202-mc-1",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Retorik fikirleri ikna için düzenler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Rhetoric arranges ideas for persuasion.",
        "Strong rhetoric still needs facts.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Antithesis pairs opposite ideas for contrast.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-mc-2",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü retorik yine de veriye ihtiyaç duyar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Antithesis pairs opposite ideas for contrast.",
        "Strong rhetoric still needs facts.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Rhetoric arranges ideas for persuasion.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Strong rhetoric still needs facts..",
    },
    {
      id: "202-mc-3",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Antitez zıt fikirleri karşıtlık için eşleştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong rhetoric still needs facts.",
        "Rhetoric arranges ideas for persuasion.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Antithesis pairs opposite ideas for contrast.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "202-mc-4",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"En iyi zamanlardı, en kötü zamanlardı—klasik antitez." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Rhetoric arranges ideas for persuasion.",
        "Strong rhetoric still needs facts.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Antithesis pairs opposite ideas for contrast.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-mc-5",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Okumayı, yüzmeyi ve bisiklete binmeyi sever." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She likes reading, swimming, and cycling.",
        "Rhetoric arranges ideas for persuasion.",
        "Antithesis pairs opposite ideas for contrast.",
        "Strong rhetoric still needs facts.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-mc-6",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"İş planlama, organize etme ve yönetme gerektirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong rhetoric still needs facts.",
        "Parallelism — The job requires planning, organising, and leading.",
        "Antithesis pairs opposite ideas for contrast.",
        "Rhetoric arranges ideas for persuasion.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "202-mc-7",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt: '"Rhetoric arranges ideas for persuasion." ne demektir?',
      options: [
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Retorik fikirleri ikna için düzenler.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Retorik fikirleri ikna için düzenler..",
    },
    {
      id: "202-mc-8",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt: '"Strong rhetoric still needs facts." ne demektir?',
      options: [
        "Retorik fikirleri ikna için düzenler.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Güçlü retorik yine de veriye ihtiyaç duyar..",
    },
    {
      id: "202-mc-9",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt: '"Antithesis pairs opposite ideas for contrast." ne demektir?',
      options: [
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Antitez zıt fikirleri karşıtlık için eşleştirir..",
    },
    {
      id: "202-mc-10",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ne demektir?',
      options: [
        "Retorik fikirleri ikna için düzenler.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: En iyi zamanlardı, en kötü zamanlardı—klasik antitez..",
    },
    {
      id: "202-mc-11",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt: '"She likes reading, swimming, and cycling." ne demektir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Okumayı, yüzmeyi ve bisiklete binmeyi sever..",
    },
    {
      id: "202-mc-12",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." ne demektir?',
      options: [
        "Retorik fikirleri ikna için düzenler.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "İş planlama, organize etme ve yönetme gerektirir.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: İş planlama, organize etme ve yönetme gerektirir..",
    },
    {
      id: "202-mc-13",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Retorik fikirleri ikna için düzenler." için doğru İngilizce hangisi?',
      options: [
        "Rhetoric arranges ideas for persuasion.",
        "Antithesis pairs opposite ideas for contrast.",
        "Strong rhetoric still needs facts.",
        "It was the best of times, the worst of times—classic antithesis.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-mc-14",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü retorik yine de veriye ihtiyaç duyar." için doğru İngilizce hangisi?',
      options: [
        "Rhetoric arranges ideas for persuasion.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Antithesis pairs opposite ideas for contrast.",
        "Strong rhetoric still needs facts.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Strong rhetoric still needs facts..",
    },
    {
      id: "202-mc-15",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Antitez zıt fikirleri karşıtlık için eşleştirir." için doğru İngilizce hangisi?',
      options: [
        "Antithesis pairs opposite ideas for contrast.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Strong rhetoric still needs facts.",
        "Rhetoric arranges ideas for persuasion.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "202-mc-16",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"En iyi zamanlardı, en kötü zamanlardı—klasik antitez." için doğru İngilizce hangisi?',
      options: [
        "Antithesis pairs opposite ideas for contrast.",
        "Strong rhetoric still needs facts.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Rhetoric arranges ideas for persuasion.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-mc-17",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Okumayı, yüzmeyi ve bisiklete binmeyi sever." için doğru İngilizce hangisi?',
      options: [
        "She likes reading, swimming, and cycling.",
        "Antithesis pairs opposite ideas for contrast.",
        "Rhetoric arranges ideas for persuasion.",
        "Strong rhetoric still needs facts.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-mc-18",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"İş planlama, organize etme ve yönetme gerektirir." için doğru İngilizce hangisi?',
      options: [
        "Strong rhetoric still needs facts.",
        "Parallelism — The job requires planning, organising, and leading.",
        "Rhetoric arranges ideas for persuasion.",
        "Antithesis pairs opposite ideas for contrast.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "202-mc-19",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Rhetoric arranges ideas for persuasion." için Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Retorik fikirleri ikna için düzenler..",
    },
    {
      id: "202-mc-20",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt: '"Strong rhetoric still needs facts." için Türkçesi hangisidir?',
      options: [
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Güçlü retorik yine de veriye ihtiyaç duyar..",
    },
    {
      id: "202-mc-21",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." için Türkçesi hangisidir?',
      options: [
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "Retorik fikirleri ikna için düzenler.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Antitez zıt fikirleri karşıtlık için eşleştirir..",
    },
    {
      id: "202-mc-22",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." için Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: En iyi zamanlardı, en kötü zamanlardı—klasik antitez..",
    },
    {
      id: "202-mc-23",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"She likes reading, swimming, and cycling." için Türkçesi hangisidir?',
      options: [
        "Retorik fikirleri ikna için düzenler.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Okumayı, yüzmeyi ve bisiklete binmeyi sever..",
    },
    {
      id: "202-mc-24",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." için Türkçesi hangisidir?',
      options: [
        "İş planlama, organize etme ve yönetme gerektirir.",
        "Retorik fikirleri ikna için düzenler.",
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: İş planlama, organize etme ve yönetme gerektirir..",
    },
    {
      id: "202-mc-25",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Retorik fikirleri ikna için düzenler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was the best of times, the worst of times—classic antithesis.",
        "Rhetoric arranges ideas for persuasion.",
        "Strong rhetoric still needs facts.",
        "Antithesis pairs opposite ideas for contrast.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Rhetoric arranges ideas for persuasion..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "202-fb-1",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ arranges ideas for persuasion.",
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-fb-2",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Strong _____ still needs facts.",
      answer: "rhetoric",
      acceptedAnswers: ["rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Strong rhetoric still needs facts..",
    },
    {
      id: "202-fb-3",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ pairs opposite ideas for contrast.",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis", "ANTITHESIS"],
      explanation: "Tam cümle: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "202-fb-4",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the best of times, the worst of times—classic _____.",
      answer: "antithesis",
      acceptedAnswers: ["antithesis", "ANTITHESIS"],
      explanation:
        "Tam cümle: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-fb-5",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She _____ reading, swimming, and cycling.",
      answer: "likes",
      acceptedAnswers: ["likes", "LIKES"],
      explanation: "Tam cümle: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-fb-6",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The job requires planning, organising, and leading.",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism", "PARALLELISM"],
      explanation:
        "Tam cümle: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "202-fb-7",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ arranges ideas for persuasion.",
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-fb-8",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Strong _____ still needs facts.",
      answer: "rhetoric",
      acceptedAnswers: ["rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Strong rhetoric still needs facts..",
    },
    {
      id: "202-fb-9",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ pairs opposite ideas for contrast.",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis", "ANTITHESIS"],
      explanation: "Tam cümle: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "202-fb-10",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the best of times, the worst of times—classic _____.",
      answer: "antithesis",
      acceptedAnswers: ["antithesis", "ANTITHESIS"],
      explanation:
        "Tam cümle: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-fb-11",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She likes reading, _____, and cycling.",
      answer: "swimming",
      acceptedAnswers: ["swimming", "SWIMMING"],
      explanation: "Tam cümle: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-fb-12",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The job requires planning, organising, and leading.",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism", "PARALLELISM"],
      explanation:
        "Tam cümle: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "202-fb-13",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ arranges ideas for persuasion.",
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-fb-14",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Strong _____ still needs facts.",
      answer: "rhetoric",
      acceptedAnswers: ["rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Strong rhetoric still needs facts..",
    },
    {
      id: "202-fb-15",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ pairs opposite ideas for contrast.",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis", "ANTITHESIS"],
      explanation: "Tam cümle: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "202-fb-16",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the best of times, the worst of times—classic _____.",
      answer: "antithesis",
      acceptedAnswers: ["antithesis", "ANTITHESIS"],
      explanation:
        "Tam cümle: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-fb-17",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She _____ reading, swimming, and cycling.",
      answer: "likes",
      acceptedAnswers: ["likes", "LIKES"],
      explanation: "Tam cümle: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-fb-18",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The job requires planning, organising, and leading.",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism", "PARALLELISM"],
      explanation:
        "Tam cümle: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "202-fb-19",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ arranges ideas for persuasion.",
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-fb-20",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Strong _____ still needs facts.",
      answer: "rhetoric",
      acceptedAnswers: ["rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Strong rhetoric still needs facts..",
    },
    {
      id: "202-fb-21",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ pairs opposite ideas for contrast.",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis", "ANTITHESIS"],
      explanation: "Tam cümle: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "202-fb-22",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the best of times, the worst of times—classic _____.",
      answer: "antithesis",
      acceptedAnswers: ["antithesis", "ANTITHESIS"],
      explanation:
        "Tam cümle: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-fb-23",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She likes reading, _____, and cycling.",
      answer: "swimming",
      acceptedAnswers: ["swimming", "SWIMMING"],
      explanation: "Tam cümle: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-fb-24",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The job requires planning, organising, and leading.",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism", "PARALLELISM"],
      explanation:
        "Tam cümle: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "202-fb-25",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ arranges ideas for persuasion.",
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Rhetoric arranges ideas for persuasion..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "202-tf-1",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Retorik fikirleri ikna için düzenler..",
    },
    {
      id: "202-tf-2",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Strong rhetoric still needs facts." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Güçlü retorik yine de veriye ihtiyaç duyar.".',
    },
    {
      id: "202-tf-3",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." ifadesinin Türkçesi "Antitez zıt fikirleri karşıtlık için eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Antitez zıt fikirleri karşıtlık için eşleştirir..",
    },
    {
      id: "202-tf-4",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
    },
    {
      id: "202-tf-5",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi "Okumayı, yüzmeyi ve bisiklete binmeyi sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Okumayı, yüzmeyi ve bisiklete binmeyi sever..",
    },
    {
      id: "202-tf-6",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İş planlama, organize etme ve yönetme gerektirir.".',
    },
    {
      id: "202-tf-7",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Retorik fikirleri ikna için düzenler..",
    },
    {
      id: "202-tf-8",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Strong rhetoric still needs facts." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Güçlü retorik yine de veriye ihtiyaç duyar.".',
    },
    {
      id: "202-tf-9",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." ifadesinin Türkçesi "Antitez zıt fikirleri karşıtlık için eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Antitez zıt fikirleri karşıtlık için eşleştirir..",
    },
    {
      id: "202-tf-10",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
    },
    {
      id: "202-tf-11",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi "Okumayı, yüzmeyi ve bisiklete binmeyi sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Okumayı, yüzmeyi ve bisiklete binmeyi sever..",
    },
    {
      id: "202-tf-12",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İş planlama, organize etme ve yönetme gerektirir.".',
    },
    {
      id: "202-tf-13",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Retorik fikirleri ikna için düzenler..",
    },
    {
      id: "202-tf-14",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Strong rhetoric still needs facts." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Güçlü retorik yine de veriye ihtiyaç duyar.".',
    },
    {
      id: "202-tf-15",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." ifadesinin Türkçesi "Antitez zıt fikirleri karşıtlık için eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Antitez zıt fikirleri karşıtlık için eşleştirir..",
    },
    {
      id: "202-tf-16",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
    },
    {
      id: "202-tf-17",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi "Okumayı, yüzmeyi ve bisiklete binmeyi sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Okumayı, yüzmeyi ve bisiklete binmeyi sever..",
    },
    {
      id: "202-tf-18",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İş planlama, organize etme ve yönetme gerektirir.".',
    },
    {
      id: "202-tf-19",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Retorik fikirleri ikna için düzenler..",
    },
    {
      id: "202-tf-20",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Strong rhetoric still needs facts." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Güçlü retorik yine de veriye ihtiyaç duyar.".',
    },
    {
      id: "202-tf-21",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." ifadesinin Türkçesi "Antitez zıt fikirleri karşıtlık için eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Antitez zıt fikirleri karşıtlık için eşleştirir..",
    },
    {
      id: "202-tf-22",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
    },
    {
      id: "202-tf-23",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi "Okumayı, yüzmeyi ve bisiklete binmeyi sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Okumayı, yüzmeyi ve bisiklete binmeyi sever..",
    },
    {
      id: "202-tf-24",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İş planlama, organize etme ve yönetme gerektirir.".',
    },
    {
      id: "202-tf-25",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi "Retorik fikirleri ikna için düzenler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Retorik fikirleri ikna için düzenler..",
    },
  ],
  exercisesMatching: [
    {
      id: "202-match-1",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "rhetoric",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "antithesis",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
      ],
    },
    {
      id: "202-match-2",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "reading, swimming, and cycling",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-3",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "antithesis",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
      ],
    },
    {
      id: "202-match-4",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "reading, swimming, and cycling",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism — The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Rhetoric",
          right: "Retorik fikirleri ikna için düzenler.",
        },
      ],
    },
    {
      id: "202-match-5",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "rhetoric",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
      ],
    },
    {
      id: "202-match-6",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Parallelism — The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Rhetoric",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
      ],
    },
    {
      id: "202-match-7",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "rhetoric",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "antithesis",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
      ],
    },
    {
      id: "202-match-8",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "reading, swimming, and cycling",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-9",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "antithesis",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
      ],
    },
    {
      id: "202-match-10",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "reading, swimming, and cycling",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism — The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Rhetoric",
          right: "Retorik fikirleri ikna için düzenler.",
        },
      ],
    },
    {
      id: "202-match-11",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "rhetoric",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
      ],
    },
    {
      id: "202-match-12",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Parallelism — The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Rhetoric",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
      ],
    },
    {
      id: "202-match-13",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "rhetoric",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "antithesis",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
      ],
    },
    {
      id: "202-match-14",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Antithesis",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "reading, swimming, and cycling",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-15",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "antithesis",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Parallelism",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "202-cw-1",
      subtopicId: "202-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Retorik fikirleri ikna için düzenler." karşılığındaki kelime',
          answer: "RHETORIC",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Retorik fikirleri ikna için düzenler." karşılığındaki kelime',
          answer: "ARRANGES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Retorik fikirleri ikna için düzenler." karşılığındaki kelime',
          answer: "IDEAS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Retorik fikirleri ikna için düzenler." karşılığındaki kelime',
          answer: "PERSUASION",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Güçlü retorik yine de veriye ihtiyaç duyar." karşılığındaki kelime',
          answer: "STRONG",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Güçlü retorik yine de veriye ihtiyaç duyar." karşılığındaki kelime',
          answer: "STILL",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Güçlü retorik yine de veriye ihtiyaç duyar." karşılığındaki kelime',
          answer: "NEEDS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Güçlü retorik yine de veriye ihtiyaç duyar." karşılığındaki kelime',
          answer: "FACTS",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Antitez zıt fikirleri karşıtlık için eşleştirir." karşılığındaki kelime',
          answer: "ANTITHESIS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Antitez zıt fikirleri karşıtlık için eşleştirir." karşılığındaki kelime',
          answer: "PAIRS",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Antitez zıt fikirleri karşıtlık için eşleştirir." karşılığındaki kelime',
          answer: "OPPOSITE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Antitez zıt fikirleri karşıtlık için eşleştirir." karşılığındaki kelime',
          answer: "CONTRAST",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"En iyi zamanlardı, en kötü zamanlardı—klasik antitez." karşılığındaki kelime',
          answer: "BEST",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"En iyi zamanlardı, en kötü zamanlardı—klasik antitez." karşılığındaki kelime',
          answer: "TIMES",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"En iyi zamanlardı, en kötü zamanlardı—klasik antitez." karşılığındaki kelime',
          answer: "WORST",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "202-listen-1",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation: "Duyulan ifade: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-listen-2",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Strong rhetoric still needs facts.",
      answer: "Strong rhetoric still needs facts.",
      acceptedAnswers: [
        "Strong rhetoric still needs facts.",
        "Strong rhetoric still needs facts",
      ],
      explanation: "Duyulan ifade: Strong rhetoric still needs facts..",
    },
    {
      id: "202-listen-3",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Antithesis",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis"],
      explanation: "Duyulan ifade: Antithesis.",
    },
    {
      id: "202-listen-4",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
      answer:
        "It was the best of times, the worst of times—classic antithesis.",
      acceptedAnswers: [
        "It was the best of times, the worst of times—classic antithesis.",
        "it was the best of times, the worst of times—classic antithesis.",
        "It was the best of times, the worst of times—classic antithesis",
      ],
      explanation:
        "Duyulan ifade: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-listen-5",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation: "Duyulan ifade: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-listen-6",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Parallelism",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism"],
      explanation: "Duyulan ifade: Parallelism.",
    },
    {
      id: "202-listen-7",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation: "Duyulan ifade: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-listen-8",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Strong rhetoric still needs facts.",
      answer: "Strong rhetoric still needs facts.",
      acceptedAnswers: [
        "Strong rhetoric still needs facts.",
        "Strong rhetoric still needs facts",
      ],
      explanation: "Duyulan ifade: Strong rhetoric still needs facts..",
    },
    {
      id: "202-listen-9",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Antithesis",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis"],
      explanation: "Duyulan ifade: Antithesis.",
    },
    {
      id: "202-listen-10",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
      answer:
        "It was the best of times, the worst of times—classic antithesis.",
      acceptedAnswers: [
        "It was the best of times, the worst of times—classic antithesis.",
        "it was the best of times, the worst of times—classic antithesis.",
        "It was the best of times, the worst of times—classic antithesis",
      ],
      explanation:
        "Duyulan ifade: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-listen-11",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation: "Duyulan ifade: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-listen-12",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Parallelism",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism"],
      explanation: "Duyulan ifade: Parallelism.",
    },
    {
      id: "202-listen-13",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation: "Duyulan ifade: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-listen-14",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Strong rhetoric still needs facts.",
      answer: "Strong rhetoric still needs facts.",
      acceptedAnswers: [
        "Strong rhetoric still needs facts.",
        "Strong rhetoric still needs facts",
      ],
      explanation: "Duyulan ifade: Strong rhetoric still needs facts..",
    },
    {
      id: "202-listen-15",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Antithesis",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis"],
      explanation: "Duyulan ifade: Antithesis.",
    },
    {
      id: "202-listen-16",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
      answer:
        "It was the best of times, the worst of times—classic antithesis.",
      acceptedAnswers: [
        "It was the best of times, the worst of times—classic antithesis.",
        "it was the best of times, the worst of times—classic antithesis.",
        "It was the best of times, the worst of times—classic antithesis",
      ],
      explanation:
        "Duyulan ifade: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-listen-17",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation: "Duyulan ifade: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-listen-18",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Parallelism",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism"],
      explanation: "Duyulan ifade: Parallelism.",
    },
    {
      id: "202-listen-19",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation: "Duyulan ifade: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "202-listen-20",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Strong rhetoric still needs facts.",
      answer: "Strong rhetoric still needs facts.",
      acceptedAnswers: [
        "Strong rhetoric still needs facts.",
        "Strong rhetoric still needs facts",
      ],
      explanation: "Duyulan ifade: Strong rhetoric still needs facts..",
    },
    {
      id: "202-listen-21",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Antithesis",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis"],
      explanation: "Duyulan ifade: Antithesis.",
    },
    {
      id: "202-listen-22",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
      answer:
        "It was the best of times, the worst of times—classic antithesis.",
      acceptedAnswers: [
        "It was the best of times, the worst of times—classic antithesis.",
        "it was the best of times, the worst of times—classic antithesis.",
        "It was the best of times, the worst of times—classic antithesis",
      ],
      explanation:
        "Duyulan ifade: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "202-listen-23",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation: "Duyulan ifade: She likes reading, swimming, and cycling..",
    },
    {
      id: "202-listen-24",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Parallelism",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism"],
      explanation: "Duyulan ifade: Parallelism.",
    },
    {
      id: "202-listen-25",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation: "Duyulan ifade: Rhetoric arranges ideas for persuasion..",
    },
  ],
  quiz: [
    {
      id: "quiz-202-mc-1",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"En iyi zamanlardı, en kötü zamanlardı—klasik antitez." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Rhetoric arranges ideas for persuasion.",
        "Parallelism — The job requires planning, organising, and leading.",
        "She likes reading, swimming, and cycling.",
        "It was the best of times, the worst of times—classic antithesis.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "quiz-202-mc-2",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Okumayı, yüzmeyi ve bisiklete binmeyi sever." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She likes reading, swimming, and cycling.",
        "Parallelism — The job requires planning, organising, and leading.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Rhetoric arranges ideas for persuasion.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She likes reading, swimming, and cycling..",
    },
    {
      id: "quiz-202-mc-3",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"İş planlama, organize etme ve yönetme gerektirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was the best of times, the worst of times—classic antithesis.",
        "She likes reading, swimming, and cycling.",
        "Parallelism — The job requires planning, organising, and leading.",
        "Rhetoric arranges ideas for persuasion.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "quiz-202-mc-4",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Retorik fikirleri ikna için düzenler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Rhetoric arranges ideas for persuasion.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Parallelism — The job requires planning, organising, and leading.",
        "She likes reading, swimming, and cycling.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "quiz-202-mc-5",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü retorik yine de veriye ihtiyaç duyar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Parallelism — The job requires planning, organising, and leading.",
        "Strong rhetoric still needs facts.",
        "She likes reading, swimming, and cycling.",
        "It was the best of times, the worst of times—classic antithesis.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Strong rhetoric still needs facts..",
    },
    {
      id: "quiz-202-mc-6",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Antitez zıt fikirleri karşıtlık için eşleştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Parallelism — The job requires planning, organising, and leading.",
        "She likes reading, swimming, and cycling.",
        "It was the best of times, the worst of times—classic antithesis.",
        "Antithesis pairs opposite ideas for contrast.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "quiz-202-mc-7",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ne demektir?',
      options: [
        "İş planlama, organize etme ve yönetme gerektirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: En iyi zamanlardı, en kötü zamanlardı—klasik antitez..",
    },
    {
      id: "quiz-202-fb-1",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ pairs opposite ideas for contrast.",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis", "ANTITHESIS"],
      explanation: "Tam cümle: Antithesis pairs opposite ideas for contrast..",
    },
    {
      id: "quiz-202-fb-2",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She likes _____, swimming, and cycling.",
      answer: "reading",
      acceptedAnswers: ["reading", "READING"],
      explanation: "Tam cümle: She likes reading, swimming, and cycling..",
    },
    {
      id: "quiz-202-fb-3",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The job requires planning, organising, and leading.",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism", "PARALLELISM"],
      explanation:
        "Tam cümle: Parallelism — The job requires planning, organising, and leading..",
    },
    {
      id: "quiz-202-fb-4",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Strong _____ still needs facts.",
      answer: "rhetoric",
      acceptedAnswers: ["rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Strong rhetoric still needs facts..",
    },
    {
      id: "quiz-202-fb-5",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ arranges ideas for persuasion.",
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric", "RHETORIC"],
      explanation: "Tam cümle: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "quiz-202-fb-6",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the best of times, the worst of times—classic _____.",
      answer: "antithesis",
      acceptedAnswers: ["antithesis", "ANTITHESIS"],
      explanation:
        "Tam cümle: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "quiz-202-tf-1",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ifadesinin Türkçesi "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: En iyi zamanlardı, en kötü zamanlardı—klasik antitez..",
    },
    {
      id: "quiz-202-tf-2",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Okumayı, yüzmeyi ve bisiklete binmeyi sever.".',
    },
    {
      id: "quiz-202-tf-3",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Parallelism — The job requires planning, organising, and leading." ifadesinin Türkçesi "İş planlama, organize etme ve yönetme gerektirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İş planlama, organize etme ve yönetme gerektirir..",
    },
    {
      id: "quiz-202-tf-4",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Retorik fikirleri ikna için düzenler.".',
    },
    {
      id: "quiz-202-tf-5",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Strong rhetoric still needs facts." ifadesinin Türkçesi "Güçlü retorik yine de veriye ihtiyaç duyar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü retorik yine de veriye ihtiyaç duyar..",
    },
    {
      id: "quiz-202-tf-6",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." ifadesinin Türkçesi "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Antitez zıt fikirleri karşıtlık için eşleştirir.".',
    },
    {
      id: "quiz-202-listen-1",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
      answer:
        "It was the best of times, the worst of times—classic antithesis.",
      acceptedAnswers: [
        "It was the best of times, the worst of times—classic antithesis.",
        "it was the best of times, the worst of times—classic antithesis.",
        "It was the best of times, the worst of times—classic antithesis",
      ],
      explanation:
        "Duyulan ifade: It was the best of times, the worst of times—classic antithesis..",
    },
    {
      id: "quiz-202-listen-2",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation: "Duyulan ifade: She likes reading, swimming, and cycling..",
    },
    {
      id: "quiz-202-listen-3",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Parallelism",
      answer: "Parallelism",
      acceptedAnswers: ["Parallelism"],
      explanation: "Duyulan ifade: Parallelism.",
    },
    {
      id: "quiz-202-listen-4",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation: "Duyulan ifade: Rhetoric arranges ideas for persuasion..",
    },
    {
      id: "quiz-202-listen-5",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Strong rhetoric still needs facts.",
      answer: "Strong rhetoric still needs facts.",
      acceptedAnswers: [
        "Strong rhetoric still needs facts.",
        "Strong rhetoric still needs facts",
      ],
      explanation: "Duyulan ifade: Strong rhetoric still needs facts..",
    },
    {
      id: "quiz-202-listen-6",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Antithesis",
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis"],
      explanation: "Duyulan ifade: Antithesis.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Retorik Yapılar bölümünü pekiştiren quiz. Başarılar.",
};
