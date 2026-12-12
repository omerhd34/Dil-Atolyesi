import type { TopicContent } from "@/data/grammar/types";

export const topicContent147: TopicContent = {
  topicId: "147",
  level: "C1",
  title: "İleri Modal Çıkarım Yapıları",
  titleEng: "Advanced Modal Deduction",
  titleEx: "Must Have, Can't Have, Deduction",
  intro:
    "Bu bölümde **İleri Modal Çıkarım Yapıları** bölümünde **\\Must Have\\**, **\\Can't Have\\**, **\\Deduction\\** kullanarak modal perfect ile geçmişe yönelik çıkarımı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "147-1",
        title: "İleri Modal Çıkarım Yapıları",
        titleEn: "Advanced Modal Deduction",
        paragraphs: [
          "**İleri Modal Çıkarım Yapıları** ****\\Must Have\\**, **\\Can't Have\\**, **\\Deduction\\**** geçmişe dönük olasılık ve çıkarım kurar.",
          "**\\Could Have Been\\** / **\\Might Have Been\\** düşük kesinlikli geçmiş olasılık verir.",
          "**\\Must Have\\** güçlü çıkarım, **\\Can't Have\\** imkânsızlık bildirir. **\\Deduction\\** bağlam kanıtıyla güçlenir.",
          "Olay anlat: izlerden **\\Must Have\\** ile kesin, **\\Can't Have\\** ile elenen yorum yap.",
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
            en: "You \\must have\\ left your bag on the bus.",
            tr: "Çantanı otobüste bırakmış olmalısın.",
            note: "Must Have",
          },
          {
            en: "She \\must have\\ studied hard to score that high.",
            tr: "Bu kadar yüksek almak için çok çalışmış olmalı.",
            note: "Must Have",
          },
          {
            en: "He \\can't have\\ forgotten; he wrote it down.",
            tr: "Unutmuş olamaz; yazmıştı.",
            note: "Can't Have",
          },
          {
            en: "They \\can't have\\ arrived yet; the flight landed ten minutes ago.",
            tr: "Henüz varmış olamazlar; uçak on dakika önce indi.",
            note: "Can't Have",
          },
          {
            en: "From muddy footprints, \\deduction\\ pointed to the garden path.",
            tr: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
            note: "Deduction",
          },
          {
            en: "Logical \\deduction\\ often beats wild guessing.",
            tr: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
            note: "Deduction",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "147-mc-1",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çantanı otobüste bırakmış olmalısın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She must have studied hard to score that high.",
        "He can't have forgotten; he wrote it down.",
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: You must have left your bag on the bus..",
    },
    {
      id: "147-mc-2",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Bu kadar yüksek almak için çok çalışmış olmalı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "She must have studied hard to score that high.",
        "He can't have forgotten; he wrote it down.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: She must have studied hard to score that high..",
    },
    {
      id: "147-mc-3",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"Unutmuş olamaz; yazmıştı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "She must have studied hard to score that high.",
        "He can't have forgotten; he wrote it down.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: He can't have forgotten; he wrote it down..",
    },
    {
      id: "147-mc-4",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Henüz varmış olamazlar; uçak on dakika önce indi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "She must have studied hard to score that high.",
        "You must have left your bag on the bus.",
        "He can't have forgotten; he wrote it down.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-mc-5",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "He can't have forgotten; he wrote it down.",
        "From muddy footprints, deduction pointed to the garden path.",
        "She must have studied hard to score that high.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-mc-6",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Logical deduction often beats wild guessing.",
        "He can't have forgotten; he wrote it down.",
        "She must have studied hard to score that high.",
        "You must have left your bag on the bus.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Logical deduction often beats wild guessing..",
    },
    {
      id: "147-mc-7",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"You must have left your bag on the bus." ne demektir?',
      options: [
        "Unutmuş olamaz; yazmıştı.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Çantanı otobüste bırakmış olmalısın.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Çantanı otobüste bırakmış olmalısın..",
    },
    {
      id: "147-mc-8",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"She must have studied hard to score that high." ne demektir?',
      options: [
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Unutmuş olamaz; yazmıştı.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Bu kadar yüksek almak için çok çalışmış olmalı..",
    },
    {
      id: "147-mc-9",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"He can\'t have forgotten; he wrote it down." ne demektir?',
      options: [
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Unutmuş olamaz; yazmıştı.",
        "Çantanı otobüste bırakmış olmalısın.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Unutmuş olamaz; yazmıştı..",
    },
    {
      id: "147-mc-10",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ne demektir?',
      options: [
        "Unutmuş olamaz; yazmıştı.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Henüz varmış olamazlar; uçak on dakika önce indi..",
    },
    {
      id: "147-mc-11",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ne demektir?',
      options: [
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Unutmuş olamaz; yazmıştı.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi..",
    },
    {
      id: "147-mc-12",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"Logical deduction often beats wild guessing." ne demektir?',
      options: [
        "Çantanı otobüste bırakmış olmalısın.",
        "Unutmuş olamaz; yazmıştı.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir..",
    },
    {
      id: "147-mc-13",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çantanı otobüste bırakmış olmalısın." için doğru İngilizce hangisi?',
      options: [
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "He can't have forgotten; he wrote it down.",
        "She must have studied hard to score that high.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: You must have left your bag on the bus..",
    },
    {
      id: "147-mc-14",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Bu kadar yüksek almak için çok çalışmış olmalı." için doğru İngilizce hangisi?',
      options: [
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "She must have studied hard to score that high.",
        "He can't have forgotten; he wrote it down.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: She must have studied hard to score that high..",
    },
    {
      id: "147-mc-15",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"Unutmuş olamaz; yazmıştı." için doğru İngilizce hangisi?',
      options: [
        "She must have studied hard to score that high.",
        "He can't have forgotten; he wrote it down.",
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: He can't have forgotten; he wrote it down..",
    },
    {
      id: "147-mc-16",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Henüz varmış olamazlar; uçak on dakika önce indi." için doğru İngilizce hangisi?',
      options: [
        "He can't have forgotten; he wrote it down.",
        "She must have studied hard to score that high.",
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-mc-17",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi." için doğru İngilizce hangisi?',
      options: [
        "You must have left your bag on the bus.",
        "He can't have forgotten; he wrote it down.",
        "She must have studied hard to score that high.",
        "From muddy footprints, deduction pointed to the garden path.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-mc-18",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir." için doğru İngilizce hangisi?',
      options: [
        "She must have studied hard to score that high.",
        "He can't have forgotten; he wrote it down.",
        "Logical deduction often beats wild guessing.",
        "You must have left your bag on the bus.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Logical deduction often beats wild guessing..",
    },
    {
      id: "147-mc-19",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"You must have left your bag on the bus." için Türkçesi hangisidir?',
      options: [
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Unutmuş olamaz; yazmıştı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Çantanı otobüste bırakmış olmalısın..",
    },
    {
      id: "147-mc-20",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"She must have studied hard to score that high." için Türkçesi hangisidir?',
      options: [
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Unutmuş olamaz; yazmıştı.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Bu kadar yüksek almak için çok çalışmış olmalı..",
    },
    {
      id: "147-mc-21",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"He can\'t have forgotten; he wrote it down." için Türkçesi hangisidir?',
      options: [
        "Çantanı otobüste bırakmış olmalısın.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Unutmuş olamaz; yazmıştı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Unutmuş olamaz; yazmıştı..",
    },
    {
      id: "147-mc-22",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." için Türkçesi hangisidir?',
      options: [
        "Unutmuş olamaz; yazmıştı.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Henüz varmış olamazlar; uçak on dakika önce indi..",
    },
    {
      id: "147-mc-23",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." için Türkçesi hangisidir?',
      options: [
        "Unutmuş olamaz; yazmıştı.",
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi..",
    },
    {
      id: "147-mc-24",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Logical deduction often beats wild guessing." için Türkçesi hangisidir?',
      options: [
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Unutmuş olamaz; yazmıştı.",
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Çantanı otobüste bırakmış olmalısın.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir..",
    },
    {
      id: "147-mc-25",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çantanı otobüste bırakmış olmalısın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She must have studied hard to score that high.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "He can't have forgotten; he wrote it down.",
        "You must have left your bag on the bus.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: You must have left your bag on the bus..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "147-fb-1",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Must",
      acceptedAnswers: ["Must"],
      explanation: "Tam cümle: Must Have.",
    },
    {
      id: "147-fb-2",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You must have _____ your bag on the bus.",
      answer: "left",
      acceptedAnswers: ["left"],
      explanation: "Tam cümle: You must have left your bag on the bus..",
    },
    {
      id: "147-fb-3",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They can't have arrived _____; the flight landed ten minutes ago.",
      answer: "yet",
      acceptedAnswers: ["yet"],
      explanation:
        "Tam cümle: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-fb-4",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Can't",
      acceptedAnswers: ["Can't"],
      explanation: "Tam cümle: Can't Have.",
    },
    {
      id: "147-fb-5",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: From muddy footprints, _____ pointed to the garden path.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation:
        "Tam cümle: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-fb-6",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Logical _____ often beats wild guessing.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation: "Tam cümle: Logical deduction often beats wild guessing..",
    },
    {
      id: "147-fb-7",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Must",
      acceptedAnswers: ["Must"],
      explanation: "Tam cümle: Must Have.",
    },
    {
      id: "147-fb-8",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You must have left your bag on the _____.",
      answer: "bus",
      acceptedAnswers: ["bus"],
      explanation: "Tam cümle: You must have left your bag on the bus..",
    },
    {
      id: "147-fb-9",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They _____ have arrived yet; the flight landed ten minutes ago.",
      answer: "can't",
      acceptedAnswers: ["can't"],
      explanation:
        "Tam cümle: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-fb-10",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Can't",
      acceptedAnswers: ["Can't"],
      explanation: "Tam cümle: Can't Have.",
    },
    {
      id: "147-fb-11",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: From muddy footprints, _____ pointed to the garden path.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation:
        "Tam cümle: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-fb-12",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Logical _____ often beats wild guessing.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation: "Tam cümle: Logical deduction often beats wild guessing..",
    },
    {
      id: "147-fb-13",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Must",
      acceptedAnswers: ["Must"],
      explanation: "Tam cümle: Must Have.",
    },
    {
      id: "147-fb-14",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You must have _____ your bag on the bus.",
      answer: "left",
      acceptedAnswers: ["left"],
      explanation: "Tam cümle: You must have left your bag on the bus..",
    },
    {
      id: "147-fb-15",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They can't have arrived yet; the flight landed ten _____ ago.",
      answer: "minutes",
      acceptedAnswers: ["minutes", "MINUTES"],
      explanation:
        "Tam cümle: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-fb-16",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Can't",
      acceptedAnswers: ["Can't"],
      explanation: "Tam cümle: Can't Have.",
    },
    {
      id: "147-fb-17",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: From muddy footprints, _____ pointed to the garden path.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation:
        "Tam cümle: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-fb-18",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Logical _____ often beats wild guessing.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation: "Tam cümle: Logical deduction often beats wild guessing..",
    },
    {
      id: "147-fb-19",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Must",
      acceptedAnswers: ["Must"],
      explanation: "Tam cümle: Must Have.",
    },
    {
      id: "147-fb-20",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You must have left your bag on the _____.",
      answer: "bus",
      acceptedAnswers: ["bus"],
      explanation: "Tam cümle: You must have left your bag on the bus..",
    },
    {
      id: "147-fb-21",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They can't have arrived yet; the flight _____ ten minutes ago.",
      answer: "landed",
      acceptedAnswers: ["landed"],
      explanation:
        "Tam cümle: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-fb-22",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Can't",
      acceptedAnswers: ["Can't"],
      explanation: "Tam cümle: Can't Have.",
    },
    {
      id: "147-fb-23",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: From muddy footprints, _____ pointed to the garden path.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation:
        "Tam cümle: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-fb-24",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Logical _____ often beats wild guessing.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation: "Tam cümle: Logical deduction often beats wild guessing..",
    },
    {
      id: "147-fb-25",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Must",
      acceptedAnswers: ["Must"],
      explanation: "Tam cümle: Must Have.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "147-tf-1",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Çantanı otobüste bırakmış olmalısın..",
    },
    {
      id: "147-tf-2",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must have studied hard to score that high." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bu kadar yüksek almak için çok çalışmış olmalı.".',
    },
    {
      id: "147-tf-3",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t have forgotten; he wrote it down." ifadesinin Türkçesi "Unutmuş olamaz; yazmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Unutmuş olamaz; yazmıştı..",
    },
    {
      id: "147-tf-4",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Henüz varmış olamazlar; uçak on dakika önce indi.".',
    },
    {
      id: "147-tf-5",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ifadesinin Türkçesi "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi..",
    },
    {
      id: "147-tf-6",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"Logical deduction often beats wild guessing." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.".',
    },
    {
      id: "147-tf-7",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Çantanı otobüste bırakmış olmalısın..",
    },
    {
      id: "147-tf-8",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must have studied hard to score that high." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bu kadar yüksek almak için çok çalışmış olmalı.".',
    },
    {
      id: "147-tf-9",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t have forgotten; he wrote it down." ifadesinin Türkçesi "Unutmuş olamaz; yazmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Unutmuş olamaz; yazmıştı..",
    },
    {
      id: "147-tf-10",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Henüz varmış olamazlar; uçak on dakika önce indi.".',
    },
    {
      id: "147-tf-11",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ifadesinin Türkçesi "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi..",
    },
    {
      id: "147-tf-12",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"Logical deduction often beats wild guessing." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.".',
    },
    {
      id: "147-tf-13",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Çantanı otobüste bırakmış olmalısın..",
    },
    {
      id: "147-tf-14",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must have studied hard to score that high." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bu kadar yüksek almak için çok çalışmış olmalı.".',
    },
    {
      id: "147-tf-15",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t have forgotten; he wrote it down." ifadesinin Türkçesi "Unutmuş olamaz; yazmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Unutmuş olamaz; yazmıştı..",
    },
    {
      id: "147-tf-16",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Henüz varmış olamazlar; uçak on dakika önce indi.".',
    },
    {
      id: "147-tf-17",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ifadesinin Türkçesi "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi..",
    },
    {
      id: "147-tf-18",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"Logical deduction often beats wild guessing." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.".',
    },
    {
      id: "147-tf-19",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Çantanı otobüste bırakmış olmalısın..",
    },
    {
      id: "147-tf-20",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must have studied hard to score that high." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bu kadar yüksek almak için çok çalışmış olmalı.".',
    },
    {
      id: "147-tf-21",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t have forgotten; he wrote it down." ifadesinin Türkçesi "Unutmuş olamaz; yazmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Unutmuş olamaz; yazmıştı..",
    },
    {
      id: "147-tf-22",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Henüz varmış olamazlar; uçak on dakika önce indi.".',
    },
    {
      id: "147-tf-23",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ifadesinin Türkçesi "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi..",
    },
    {
      id: "147-tf-24",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"Logical deduction often beats wild guessing." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.".',
    },
    {
      id: "147-tf-25",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi "Çantanı otobüste bırakmış olmalısın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Çantanı otobüste bırakmış olmalısın..",
    },
  ],
  exercisesMatching: [
    {
      id: "147-match-1",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "must have",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "can't have",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
      ],
    },
    {
      id: "147-match-2",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "can't have",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "deduction",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
      ],
    },
    {
      id: "147-match-3",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "can't have",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "deduction",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
      ],
    },
    {
      id: "147-match-4",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "deduction",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "must have",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-5",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "deduction",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "must have",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
      ],
    },
    {
      id: "147-match-6",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "must have",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "can't have",
          right: "Unutmuş olamaz; yazmıştı.",
        },
      ],
    },
    {
      id: "147-match-7",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "must have",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "can't have",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
      ],
    },
    {
      id: "147-match-8",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "can't have",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "deduction",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
      ],
    },
    {
      id: "147-match-9",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "can't have",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "deduction",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
      ],
    },
    {
      id: "147-match-10",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "deduction",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "must have",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-11",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "deduction",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "must have",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
      ],
    },
    {
      id: "147-match-12",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "must have",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "can't have",
          right: "Unutmuş olamaz; yazmıştı.",
        },
      ],
    },
    {
      id: "147-match-13",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "must have",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "can't have",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
      ],
    },
    {
      id: "147-match-14",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "can't have",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "deduction",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
      ],
    },
    {
      id: "147-match-15",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "can't have",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "deduction",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "147-cw-1",
      subtopicId: "147-1",
      type: "crossword",
      rows: 15,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Çantanı otobüste bırakmış olmalısın." karşılığındaki kelime',
          answer: "MUST",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Çantanı otobüste bırakmış olmalısın." karşılığındaki kelime',
          answer: "LEFT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Çantanı otobüste bırakmış olmalısın." karşılığındaki kelime',
          answer: "BAG",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Çantanı otobüste bırakmış olmalısın." karşılığındaki kelime',
          answer: "BUS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Çantanı otobüste bırakmış olmalısın." karşılığındaki kelime',
          answer: "MUSTHAVE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Bu kadar yüksek almak için çok çalışmış olmalı." karşılığındaki kelime',
          answer: "STUDIED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Bu kadar yüksek almak için çok çalışmış olmalı." karşılığındaki kelime',
          answer: "HARD",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Bu kadar yüksek almak için çok çalışmış olmalı." karşılığındaki kelime',
          answer: "SCORE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Bu kadar yüksek almak için çok çalışmış olmalı." karşılığındaki kelime',
          answer: "HIGH",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Unutmuş olamaz; yazmıştı." karşılığındaki kelime',
          answer: "CANT",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Unutmuş olamaz; yazmıştı." karşılığındaki kelime',
          answer: "FORGOTTEN",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Unutmuş olamaz; yazmıştı." karşılığındaki kelime',
          answer: "WROTE",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Unutmuş olamaz; yazmıştı." karşılığındaki kelime',
          answer: "DOWN",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Unutmuş olamaz; yazmıştı." karşılığındaki kelime',
          answer: "CANTHAVE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Henüz varmış olamazlar; uçak on dakika önce indi." karşılığındaki kelime',
          answer: "ARRIVED",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "147-listen-1",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation: "Duyulan ifade: You must have left your bag on the bus..",
    },
    {
      id: "147-listen-2",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She must have studied hard to score that high.",
      answer: "She must have studied hard to score that high.",
      acceptedAnswers: [
        "She must have studied hard to score that high.",
        "She must have studied hard to score that high",
      ],
      explanation:
        "Duyulan ifade: She must have studied hard to score that high..",
    },
    {
      id: "147-listen-3",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "can't have",
      answer: "can't have",
      acceptedAnswers: ["can't have"],
      explanation: "Duyulan ifade: can't have.",
    },
    {
      id: "147-listen-4",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
      answer: "They can't have arrived yet; the flight landed ten minutes ago.",
      acceptedAnswers: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't have arrived yet; the flight landed ten minutes ago",
      ],
      explanation:
        "Duyulan ifade: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-listen-5",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
      answer: "From muddy footprints, deduction pointed to the garden path.",
      acceptedAnswers: [
        "From muddy footprints, deduction pointed to the garden path.",
        "From muddy footprints, deduction pointed to the garden path",
      ],
      explanation:
        "Duyulan ifade: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-listen-6",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "deduction",
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation: "Duyulan ifade: deduction.",
    },
    {
      id: "147-listen-7",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation: "Duyulan ifade: You must have left your bag on the bus..",
    },
    {
      id: "147-listen-8",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She must have studied hard to score that high.",
      answer: "She must have studied hard to score that high.",
      acceptedAnswers: [
        "She must have studied hard to score that high.",
        "She must have studied hard to score that high",
      ],
      explanation:
        "Duyulan ifade: She must have studied hard to score that high..",
    },
    {
      id: "147-listen-9",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "can't have",
      answer: "can't have",
      acceptedAnswers: ["can't have"],
      explanation: "Duyulan ifade: can't have.",
    },
    {
      id: "147-listen-10",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
      answer: "They can't have arrived yet; the flight landed ten minutes ago.",
      acceptedAnswers: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't have arrived yet; the flight landed ten minutes ago",
      ],
      explanation:
        "Duyulan ifade: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-listen-11",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
      answer: "From muddy footprints, deduction pointed to the garden path.",
      acceptedAnswers: [
        "From muddy footprints, deduction pointed to the garden path.",
        "From muddy footprints, deduction pointed to the garden path",
      ],
      explanation:
        "Duyulan ifade: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-listen-12",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "deduction",
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation: "Duyulan ifade: deduction.",
    },
    {
      id: "147-listen-13",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation: "Duyulan ifade: You must have left your bag on the bus..",
    },
    {
      id: "147-listen-14",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She must have studied hard to score that high.",
      answer: "She must have studied hard to score that high.",
      acceptedAnswers: [
        "She must have studied hard to score that high.",
        "She must have studied hard to score that high",
      ],
      explanation:
        "Duyulan ifade: She must have studied hard to score that high..",
    },
    {
      id: "147-listen-15",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "can't have",
      answer: "can't have",
      acceptedAnswers: ["can't have"],
      explanation: "Duyulan ifade: can't have.",
    },
    {
      id: "147-listen-16",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
      answer: "They can't have arrived yet; the flight landed ten minutes ago.",
      acceptedAnswers: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't have arrived yet; the flight landed ten minutes ago",
      ],
      explanation:
        "Duyulan ifade: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-listen-17",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
      answer: "From muddy footprints, deduction pointed to the garden path.",
      acceptedAnswers: [
        "From muddy footprints, deduction pointed to the garden path.",
        "From muddy footprints, deduction pointed to the garden path",
      ],
      explanation:
        "Duyulan ifade: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-listen-18",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "deduction",
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation: "Duyulan ifade: deduction.",
    },
    {
      id: "147-listen-19",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation: "Duyulan ifade: You must have left your bag on the bus..",
    },
    {
      id: "147-listen-20",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She must have studied hard to score that high.",
      answer: "She must have studied hard to score that high.",
      acceptedAnswers: [
        "She must have studied hard to score that high.",
        "She must have studied hard to score that high",
      ],
      explanation:
        "Duyulan ifade: She must have studied hard to score that high..",
    },
    {
      id: "147-listen-21",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "can't have",
      answer: "can't have",
      acceptedAnswers: ["can't have"],
      explanation: "Duyulan ifade: can't have.",
    },
    {
      id: "147-listen-22",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
      answer: "They can't have arrived yet; the flight landed ten minutes ago.",
      acceptedAnswers: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't have arrived yet; the flight landed ten minutes ago",
      ],
      explanation:
        "Duyulan ifade: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "147-listen-23",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
      answer: "From muddy footprints, deduction pointed to the garden path.",
      acceptedAnswers: [
        "From muddy footprints, deduction pointed to the garden path.",
        "From muddy footprints, deduction pointed to the garden path",
      ],
      explanation:
        "Duyulan ifade: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "147-listen-24",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "deduction",
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation: "Duyulan ifade: deduction.",
    },
    {
      id: "147-listen-25",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation: "Duyulan ifade: You must have left your bag on the bus..",
    },
  ],
  quiz: [
    {
      id: "quiz-147-mc-1",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Henüz varmış olamazlar; uçak on dakika önce indi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "Logical deduction often beats wild guessing.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "From muddy footprints, deduction pointed to the garden path.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "quiz-147-mc-2",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "Logical deduction often beats wild guessing.",
        "From muddy footprints, deduction pointed to the garden path.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "quiz-147-mc-3",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "Logical deduction often beats wild guessing.",
        "From muddy footprints, deduction pointed to the garden path.",
        "You must have left your bag on the bus.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Logical deduction often beats wild guessing..",
    },
    {
      id: "quiz-147-mc-4",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çantanı otobüste bırakmış olmalısın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "From muddy footprints, deduction pointed to the garden path.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "Logical deduction often beats wild guessing.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: You must have left your bag on the bus..",
    },
    {
      id: "quiz-147-mc-5",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Bu kadar yüksek almak için çok çalışmış olmalı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "From muddy footprints, deduction pointed to the garden path.",
        "Logical deduction often beats wild guessing.",
        "She must have studied hard to score that high.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She must have studied hard to score that high..",
    },
    {
      id: "quiz-147-mc-6",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt: '"Unutmuş olamaz; yazmıştı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Logical deduction often beats wild guessing.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "From muddy footprints, deduction pointed to the garden path.",
        "He can't have forgotten; he wrote it down.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: He can't have forgotten; he wrote it down..",
    },
    {
      id: "quiz-147-mc-7",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ne demektir?',
      options: [
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        "Çantanı otobüste bırakmış olmalısın.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Henüz varmış olamazlar; uçak on dakika önce indi..",
    },
    {
      id: "quiz-147-fb-1",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Can't",
      acceptedAnswers: ["Can't"],
      explanation: "Tam cümle: Can't Have.",
    },
    {
      id: "quiz-147-fb-2",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Logical _____ often beats wild guessing.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation: "Tam cümle: Logical deduction often beats wild guessing..",
    },
    {
      id: "quiz-147-fb-3",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: From muddy footprints, _____ pointed to the garden path.",
      answer: "deduction",
      acceptedAnswers: ["deduction", "DEDUCTION"],
      explanation:
        "Tam cümle: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "quiz-147-fb-4",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Have",
      answer: "Must",
      acceptedAnswers: ["Must"],
      explanation: "Tam cümle: Must Have.",
    },
    {
      id: "quiz-147-fb-5",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You _____ have left your bag on the bus.",
      answer: "must",
      acceptedAnswers: ["must"],
      explanation: "Tam cümle: You must have left your bag on the bus..",
    },
    {
      id: "quiz-147-fb-6",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They can't have arrived yet; the flight landed _____ minutes ago.",
      answer: "ten",
      acceptedAnswers: ["ten"],
      explanation:
        "Tam cümle: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "quiz-147-tf-1",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ifadesinin Türkçesi "Henüz varmış olamazlar; uçak on dakika önce indi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Henüz varmış olamazlar; uçak on dakika önce indi..",
    },
    {
      id: "quiz-147-tf-2",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ifadesinin Türkçesi "Henüz varmış olamazlar; uçak on dakika önce indi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.".',
    },
    {
      id: "quiz-147-tf-3",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"Logical deduction often beats wild guessing." ifadesinin Türkçesi "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir..",
    },
    {
      id: "quiz-147-tf-4",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi "Henüz varmış olamazlar; uçak on dakika önce indi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Çantanı otobüste bırakmış olmalısın.".',
    },
    {
      id: "quiz-147-tf-5",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must have studied hard to score that high." ifadesinin Türkçesi "Bu kadar yüksek almak için çok çalışmış olmalı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bu kadar yüksek almak için çok çalışmış olmalı..",
    },
    {
      id: "quiz-147-tf-6",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t have forgotten; he wrote it down." ifadesinin Türkçesi "Henüz varmış olamazlar; uçak on dakika önce indi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Unutmuş olamaz; yazmıştı.".',
    },
    {
      id: "quiz-147-listen-1",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
      answer: "They can't have arrived yet; the flight landed ten minutes ago.",
      acceptedAnswers: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't have arrived yet; the flight landed ten minutes ago",
      ],
      explanation:
        "Duyulan ifade: They can't have arrived yet; the flight landed ten minutes ago..",
    },
    {
      id: "quiz-147-listen-2",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
      answer: "From muddy footprints, deduction pointed to the garden path.",
      acceptedAnswers: [
        "From muddy footprints, deduction pointed to the garden path.",
        "From muddy footprints, deduction pointed to the garden path",
      ],
      explanation:
        "Duyulan ifade: From muddy footprints, deduction pointed to the garden path..",
    },
    {
      id: "quiz-147-listen-3",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "deduction",
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation: "Duyulan ifade: deduction.",
    },
    {
      id: "quiz-147-listen-4",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation: "Duyulan ifade: You must have left your bag on the bus..",
    },
    {
      id: "quiz-147-listen-5",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She must have studied hard to score that high.",
      answer: "She must have studied hard to score that high.",
      acceptedAnswers: [
        "She must have studied hard to score that high.",
        "She must have studied hard to score that high",
      ],
      explanation:
        "Duyulan ifade: She must have studied hard to score that high..",
    },
    {
      id: "quiz-147-listen-6",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "can't have",
      answer: "can't have",
      acceptedAnswers: ["can't have"],
      explanation: "Duyulan ifade: can't have.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "İleri Modal Çıkarım Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
