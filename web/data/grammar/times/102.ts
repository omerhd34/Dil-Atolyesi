import type { TopicContent } from "@/data/grammar/types";

export const topicContent102: TopicContent = {
  topicId: "102",
  level: "B2",
  title: "Geçmişte Süreklilik Bildiren Zaman",
  titleEng: "Past Perfect Continuous",
  titleEx: "Had Been + V-ing, All Day, Because",
  intro:
    "Bu bölümde **\\had been\\** + **\\-ing\\** ile geçmişte bir olaydan önce sürmekte olan eylemi anlatan **\\Past Perfect Continuous\\** yapısını öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "102-1",
        title: "Geçmişte Süreklilik Bildiren Zaman",
        titleEn: "Past Perfect Continuous",
        paragraphs: [
          "**\\Had been + V-ing\\**: geçmişte bir andan önce süren eylem: **\\I had been waiting for an hour when she arrived.\\**",
          "**\\Because\\** veya uzun süre vurgusu: **\\He was tired because he had been running.\\**",
          "**\\Past Perfect Simple\\** tamamlanmış süreye; **\\Continuous\\** o ana kadar süren sürece odaklanır.",
          "Bir **\\when\\** cümlesi ile **\\Past Perfect Continuous\\** + **\\Past Simple\\** eşleştir.",
        ],
        examplesTitle: "Past Perfect Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\had been studying\\ for two hours when he \\called\\.",
            tr: "Aradığında iki saattir ders çalışıyordum.",
            note: "when",
          },
          {
            en: "She \\was wet\\ because she \\had been swimming\\.",
            tr: "Yüzüyordu, bu yüzden ıslaktı.",
            note: "because",
          },
          {
            en: "They \\had been living\\ there \\before\\ they \\moved\\.",
            tr: "Taşınmadan önce orada yaşıyorlardı.",
            note: "before",
          },
          {
            en: "He \\had been working\\ all day.",
            tr: "Bütün gün çalışmıştı (süreç).",
            note: "all day",
          },
          {
            en: "\\How long\\ had you \\been waiting\\?",
            tr: "Ne kadar süredir bekliyordun?",
            note: "how long",
          },
          {
            en: "The ground \\was muddy\\; it \\had been raining\\.",
            tr: "Zemin çamurluydu; yağmur yağıyordu.",
            note: "sebep",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "102-mc-1",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Aradığında iki saattir ders çalışıyordum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I had been studying for two hours when he called.",
        "They had been living there before they moved.",
        "She was wet because she had been swimming.",
        "He had been working all day.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: I had been studying for two hours when he called..",
    },
    {
      id: "102-mc-2",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Yüzüyordu, bu yüzden ıslaktı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He had been working all day.",
        "She was wet because she had been swimming.",
        "I had been studying for two hours when he called.",
        "They had been living there before they moved.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: She was wet because she had been swimming..",
    },
    {
      id: "102-mc-3",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Taşınmadan önce orada yaşıyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She was wet because she had been swimming.",
        "He had been working all day.",
        "They had been living there before they moved.",
        "I had been studying for two hours when he called.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: They had been living there before they moved..",
    },
    {
      id: "102-mc-4",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Bütün gün çalışmıştı (süreç)." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I had been studying for two hours when he called.",
        "They had been living there before they moved.",
        "She was wet because she had been swimming.",
        "He had been working all day.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: He had been working all day..",
    },
    {
      id: "102-mc-5",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar süredir bekliyordun?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "They had been living there before they moved.",
        "I had been studying for two hours when he called.",
        "She was wet because she had been swimming.",
        "How long had you been waiting?",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: How long had you been waiting?.",
    },
    {
      id: "102-mc-6",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Zemin çamurluydu; yağmur yağıyordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She was wet because she had been swimming.",
        "The ground was muddy; it had been raining.",
        "I had been studying for two hours when he called.",
        "They had been living there before they moved.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: The ground was muddy; it had been raining..",
    },
    {
      id: "102-mc-7",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived" ifadesinin İngilizcesi hangisidir?',
      options: [
        "They had been living there before they moved.",
        "I had been studying for two hours when he called.",
        "Had been + V-ing",
        "She was wet because she had been swimming.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Had been + V-ing.",
    },
    {
      id: "102-mc-8",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"I had been studying for two hours when he called." ne demektir?',
      options: [
        "Bütün gün çalışmıştı (süreç).",
        "Aradığında iki saattir ders çalışıyordum.",
        "Taşınmadan önce orada yaşıyorlardı.",
        "Yüzüyordu, bu yüzden ıslaktı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Aradığında iki saattir ders çalışıyordum..",
    },
    {
      id: "102-mc-9",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"She was wet because she had been swimming." ne demektir?',
      options: [
        "Bütün gün çalışmıştı (süreç).",
        "Aradığında iki saattir ders çalışıyordum.",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Taşınmadan önce orada yaşıyorlardı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yüzüyordu, bu yüzden ıslaktı..",
    },
    {
      id: "102-mc-10",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"They had been living there before they moved." ne demektir?',
      options: [
        "Bütün gün çalışmıştı (süreç).",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Taşınmadan önce orada yaşıyorlardı.",
        "Aradığında iki saattir ders çalışıyordum.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Taşınmadan önce orada yaşıyorlardı..",
    },
    {
      id: "102-mc-11",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"He had been working all day." ne demektir?',
      options: [
        "Aradığında iki saattir ders çalışıyordum.",
        "Taşınmadan önce orada yaşıyorlardı.",
        "Bütün gün çalışmıştı (süreç).",
        "Yüzüyordu, bu yüzden ıslaktı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Bütün gün çalışmıştı (süreç)..",
    },
    {
      id: "102-mc-12",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"How long had you been waiting?" ne demektir?',
      options: [
        "Ne kadar süredir bekliyordun?",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Aradığında iki saattir ders çalışıyordum.",
        "Taşınmadan önce orada yaşıyorlardı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Ne kadar süredir bekliyordun?.",
    },
    {
      id: "102-mc-13",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"The ground was muddy; it had been raining." ne demektir?',
      options: [
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Taşınmadan önce orada yaşıyorlardı.",
        "Aradığında iki saattir ders çalışıyordum.",
        "Zemin çamurluydu; yağmur yağıyordu.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Zemin çamurluydu; yağmur yağıyordu..",
    },
    {
      id: "102-mc-14",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"Had been + V-ing" ne demektir?',
      options: [
        "Taşınmadan önce orada yaşıyorlardı.",
        "Aradığında iki saattir ders çalışıyordum.",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived.",
    },
    {
      id: "102-mc-15",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Aradığında iki saattir ders çalışıyordum." için doğru İngilizce hangisi?',
      options: [
        "She was wet because she had been swimming.",
        "They had been living there before they moved.",
        "I had been studying for two hours when he called.",
        "He had been working all day.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: I had been studying for two hours when he called..",
    },
    {
      id: "102-mc-16",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"Yüzüyordu, bu yüzden ıslaktı." için doğru İngilizce hangisi?',
      options: [
        "She was wet because she had been swimming.",
        "They had been living there before they moved.",
        "I had been studying for two hours when he called.",
        "He had been working all day.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She was wet because she had been swimming..",
    },
    {
      id: "102-mc-17",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Taşınmadan önce orada yaşıyorlardı." için doğru İngilizce hangisi?',
      options: [
        "I had been studying for two hours when he called.",
        "He had been working all day.",
        "She was wet because she had been swimming.",
        "They had been living there before they moved.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: They had been living there before they moved..",
    },
    {
      id: "102-mc-18",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"Bütün gün çalışmıştı (süreç)." için doğru İngilizce hangisi?',
      options: [
        "He had been working all day.",
        "They had been living there before they moved.",
        "She was wet because she had been swimming.",
        "I had been studying for two hours when he called.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: He had been working all day..",
    },
    {
      id: "102-mc-19",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"Ne kadar süredir bekliyordun?" için doğru İngilizce hangisi?',
      options: [
        "She was wet because she had been swimming.",
        "How long had you been waiting?",
        "I had been studying for two hours when he called.",
        "They had been living there before they moved.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: How long had you been waiting?.",
    },
    {
      id: "102-mc-20",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Zemin çamurluydu; yağmur yağıyordu." için doğru İngilizce hangisi?',
      options: [
        "They had been living there before they moved.",
        "She was wet because she had been swimming.",
        "I had been studying for two hours when he called.",
        "The ground was muddy; it had been raining.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: The ground was muddy; it had been raining..",
    },
    {
      id: "102-mc-21",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived" için doğru İngilizce hangisi?',
      options: [
        "I had been studying for two hours when he called.",
        "They had been living there before they moved.",
        "She was wet because she had been swimming.",
        "Had been + V-ing",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Had been + V-ing.",
    },
    {
      id: "102-mc-22",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"I had been studying for two hours when he called." için Türkçesi hangisidir?',
      options: [
        "Bütün gün çalışmıştı (süreç).",
        "Taşınmadan önce orada yaşıyorlardı.",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Aradığında iki saattir ders çalışıyordum.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Aradığında iki saattir ders çalışıyordum..",
    },
    {
      id: "102-mc-23",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"She was wet because she had been swimming." için Türkçesi hangisidir?',
      options: [
        "Aradığında iki saattir ders çalışıyordum.",
        "Bütün gün çalışmıştı (süreç).",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Taşınmadan önce orada yaşıyorlardı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yüzüyordu, bu yüzden ıslaktı..",
    },
    {
      id: "102-mc-24",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"They had been living there before they moved." için Türkçesi hangisidir?',
      options: [
        "Taşınmadan önce orada yaşıyorlardı.",
        "Bütün gün çalışmıştı (süreç).",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Aradığında iki saattir ders çalışıyordum.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Taşınmadan önce orada yaşıyorlardı..",
    },
    {
      id: "102-mc-25",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"He had been working all day." için Türkçesi hangisidir?',
      options: [
        "Taşınmadan önce orada yaşıyorlardı.",
        "Bütün gün çalışmıştı (süreç).",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Aradığında iki saattir ders çalışıyordum.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Bütün gün çalışmıştı (süreç)..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "102-fb-1",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I had _____ studying for two hours when he called.",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation:
        "Tam cümle: I had been studying for two hours when he called..",
    },
    {
      id: "102-fb-2",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She was wet _____ she had been swimming.",
      answer: "because",
      acceptedAnswers: ["because"],
      explanation: "Tam cümle: She was wet because she had been swimming..",
    },
    {
      id: "102-fb-3",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They had been living _____ before they moved.",
      answer: "there",
      acceptedAnswers: ["there"],
      explanation: "Tam cümle: They had been living there before they moved..",
    },
    {
      id: "102-fb-4",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He had been working all _____.",
      answer: "day",
      acceptedAnswers: ["day"],
      explanation: "Tam cümle: He had been working all day..",
    },
    {
      id: "102-fb-5",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: How long had you _____ waiting?",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: How long had you been waiting?.",
    },
    {
      id: "102-fb-6",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The ground was _____; it had been raining.",
      answer: "muddy",
      acceptedAnswers: ["muddy"],
      explanation: "Tam cümle: The ground was muddy; it had been raining..",
    },
    {
      id: "102-fb-7",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Had _____ + V-ing",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: Had been + V-ing.",
    },
    {
      id: "102-fb-8",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I had been studying for _____ hours when he called.",
      answer: "two",
      acceptedAnswers: ["two"],
      explanation:
        "Tam cümle: I had been studying for two hours when he called..",
    },
    {
      id: "102-fb-9",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She was _____ because she had been swimming.",
      answer: "wet",
      acceptedAnswers: ["wet"],
      explanation: "Tam cümle: She was wet because she had been swimming..",
    },
    {
      id: "102-fb-10",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They had been living there before they _____.",
      answer: "moved",
      acceptedAnswers: ["moved"],
      explanation: "Tam cümle: They had been living there before they moved..",
    },
    {
      id: "102-fb-11",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He had been working _____ day.",
      answer: "all",
      acceptedAnswers: ["all"],
      explanation: "Tam cümle: He had been working all day..",
    },
    {
      id: "102-fb-12",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: How long had you been _____?",
      answer: "waiting",
      acceptedAnswers: ["waiting", "WAITING"],
      explanation: "Tam cümle: How long had you been waiting?.",
    },
    {
      id: "102-fb-13",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The _____ was muddy; it had been raining.",
      answer: "ground",
      acceptedAnswers: ["ground"],
      explanation: "Tam cümle: The ground was muddy; it had been raining..",
    },
    {
      id: "102-fb-14",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Had been + _____",
      answer: "V-ing",
      acceptedAnswers: ["V-ing", "V-ING"],
      explanation: "Tam cümle: Had been + V-ing.",
    },
    {
      id: "102-fb-15",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I had been studying for two hours when he _____.",
      answer: "called",
      acceptedAnswers: ["called"],
      explanation:
        "Tam cümle: I had been studying for two hours when he called..",
    },
    {
      id: "102-fb-16",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She was wet because she had been _____.",
      answer: "swimming",
      acceptedAnswers: ["swimming", "SWIMMING"],
      explanation: "Tam cümle: She was wet because she had been swimming..",
    },
    {
      id: "102-fb-17",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They had been _____ there before they moved.",
      answer: "living",
      acceptedAnswers: ["living", "LIVING"],
      explanation: "Tam cümle: They had been living there before they moved..",
    },
    {
      id: "102-fb-18",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He had been _____ all day.",
      answer: "working",
      acceptedAnswers: ["working", "WORKING"],
      explanation: "Tam cümle: He had been working all day..",
    },
    {
      id: "102-fb-19",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: How _____ had you been waiting?",
      answer: "long",
      acceptedAnswers: ["long"],
      explanation: "Tam cümle: How long had you been waiting?.",
    },
    {
      id: "102-fb-20",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The ground was muddy; it had been _____.",
      answer: "raining",
      acceptedAnswers: ["raining", "RAINING"],
      explanation: "Tam cümle: The ground was muddy; it had been raining..",
    },
    {
      id: "102-fb-21",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Had _____ + V-ing",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: Had been + V-ing.",
    },
    {
      id: "102-fb-22",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I had been _____ for two hours when he called.",
      answer: "studying",
      acceptedAnswers: ["studying", "STUDYING"],
      explanation:
        "Tam cümle: I had been studying for two hours when he called..",
    },
    {
      id: "102-fb-23",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She was wet because she had _____ swimming.",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: She was wet because she had been swimming..",
    },
    {
      id: "102-fb-24",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: They had been living there _____ they moved.",
      answer: "before",
      acceptedAnswers: ["before"],
      explanation: "Tam cümle: They had been living there before they moved..",
    },
    {
      id: "102-fb-25",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He had _____ working all day.",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: He had been working all day..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "102-tf-1",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been studying for two hours when he called." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Aradığında iki saattir ders çalışıyordum..",
    },
    {
      id: "102-tf-2",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She was wet because she had been swimming." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüzüyordu, bu yüzden ıslaktı.".',
    },
    {
      id: "102-tf-3",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"They had been living there before they moved." ifadesinin Türkçesi "Taşınmadan önce orada yaşıyorlardı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Taşınmadan önce orada yaşıyorlardı..",
    },
    {
      id: "102-tf-4",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been working all day." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bütün gün çalışmıştı (süreç).".',
    },
    {
      id: "102-tf-5",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"How long had you been waiting?" ifadesinin Türkçesi "Ne kadar süredir bekliyordun?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne kadar süredir bekliyordun?.",
    },
    {
      id: "102-tf-6",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"The ground was muddy; it had been raining." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Zemin çamurluydu; yağmur yağıyordu.".',
    },
    {
      id: "102-tf-7",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"Had been + V-ing" ifadesinin Türkçesi "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived.",
    },
    {
      id: "102-tf-8",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been studying for two hours when he called." ifadesinin Türkçesi "Yüzüyordu, bu yüzden ıslaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Aradığında iki saattir ders çalışıyordum.".',
    },
    {
      id: "102-tf-9",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She was wet because she had been swimming." ifadesinin Türkçesi "Yüzüyordu, bu yüzden ıslaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yüzüyordu, bu yüzden ıslaktı..",
    },
    {
      id: "102-tf-10",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"They had been living there before they moved." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Taşınmadan önce orada yaşıyorlardı.".',
    },
    {
      id: "102-tf-11",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been working all day." ifadesinin Türkçesi "Bütün gün çalışmıştı (süreç).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bütün gün çalışmıştı (süreç)..",
    },
    {
      id: "102-tf-12",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"How long had you been waiting?" ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne kadar süredir bekliyordun?".',
    },
    {
      id: "102-tf-13",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"The ground was muddy; it had been raining." ifadesinin Türkçesi "Zemin çamurluydu; yağmur yağıyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Zemin çamurluydu; yağmur yağıyordu..",
    },
    {
      id: "102-tf-14",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"Had been + V-ing" ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived".',
    },
    {
      id: "102-tf-15",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been studying for two hours when he called." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Aradığında iki saattir ders çalışıyordum..",
    },
    {
      id: "102-tf-16",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She was wet because she had been swimming." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüzüyordu, bu yüzden ıslaktı.".',
    },
    {
      id: "102-tf-17",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"They had been living there before they moved." ifadesinin Türkçesi "Taşınmadan önce orada yaşıyorlardı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Taşınmadan önce orada yaşıyorlardı..",
    },
    {
      id: "102-tf-18",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been working all day." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bütün gün çalışmıştı (süreç).".',
    },
    {
      id: "102-tf-19",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"How long had you been waiting?" ifadesinin Türkçesi "Ne kadar süredir bekliyordun?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne kadar süredir bekliyordun?.",
    },
    {
      id: "102-tf-20",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"The ground was muddy; it had been raining." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Zemin çamurluydu; yağmur yağıyordu.".',
    },
    {
      id: "102-tf-21",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"Had been + V-ing" ifadesinin Türkçesi "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived.",
    },
    {
      id: "102-tf-22",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been studying for two hours when he called." ifadesinin Türkçesi "Yüzüyordu, bu yüzden ıslaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Aradığında iki saattir ders çalışıyordum.".',
    },
    {
      id: "102-tf-23",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She was wet because she had been swimming." ifadesinin Türkçesi "Yüzüyordu, bu yüzden ıslaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yüzüyordu, bu yüzden ıslaktı..",
    },
    {
      id: "102-tf-24",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"They had been living there before they moved." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Taşınmadan önce orada yaşıyorlardı.".',
    },
    {
      id: "102-tf-25",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been working all day." ifadesinin Türkçesi "Bütün gün çalışmıştı (süreç).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bütün gün çalışmıştı (süreç)..",
    },
  ],
  exercisesMatching: [
    {
      id: "102-match-1",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "was wet",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "had been working",
          right: "Bütün gün çalışmıştı (süreç).",
        },
      ],
    },
    {
      id: "102-match-2",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "had been living",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long",
          right: "Ne kadar süredir bekliyordun?",
        },
      ],
    },
    {
      id: "102-match-3",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "had been working",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "was muddy",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
      ],
    },
    {
      id: "102-match-4",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
      ],
    },
    {
      id: "102-match-5",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "was muddy",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
        {
          left: "had been studying",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
      ],
    },
    {
      id: "102-match-6",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "was wet",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
      ],
    },
    {
      id: "102-match-7",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
        {
          left: "had been studying",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "had been living",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
      ],
    },
    {
      id: "102-match-8",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "was wet",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "had been working",
          right: "Bütün gün çalışmıştı (süreç).",
        },
      ],
    },
    {
      id: "102-match-9",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "had been living",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long",
          right: "Ne kadar süredir bekliyordun?",
        },
      ],
    },
    {
      id: "102-match-10",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "had been working",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "was muddy",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
      ],
    },
    {
      id: "102-match-11",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
      ],
    },
    {
      id: "102-match-12",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "was muddy",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
        {
          left: "had been studying",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
      ],
    },
    {
      id: "102-match-13",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "was wet",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
      ],
    },
    {
      id: "102-match-14",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Had been + V-ing",
          right:
            "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived",
        },
        {
          left: "had been studying",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "had been living",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
      ],
    },
    {
      id: "102-match-15",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "was wet",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "had been working",
          right: "Bütün gün çalışmıştı (süreç).",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "102-cw-1",
      subtopicId: "102-1",
      type: "crossword",
      rows: 15,
      cols: 13,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Aradığında iki saattir ders çalışıyordum." karşılığındaki kelime',
          answer: "BEEN",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Aradığında iki saattir ders çalışıyordum." karşılığındaki kelime',
          answer: "STUDYING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Aradığında iki saattir ders çalışıyordum." karşılığındaki kelime',
          answer: "TWO",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Aradığında iki saattir ders çalışıyordum." karşılığındaki kelime',
          answer: "HOURS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Aradığında iki saattir ders çalışıyordum." karşılığındaki kelime',
          answer: "CALLED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yüzüyordu, bu yüzden ıslaktı." karşılığındaki kelime',
          answer: "WET",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yüzüyordu, bu yüzden ıslaktı." karşılığındaki kelime',
          answer: "BECAUSE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Yüzüyordu, bu yüzden ıslaktı." karşılığındaki kelime',
          answer: "SWIMMING",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Yüzüyordu, bu yüzden ıslaktı." karşılığındaki kelime',
          answer: "WASWET",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Taşınmadan önce orada yaşıyorlardı." karşılığındaki kelime',
          answer: "LIVING",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Taşınmadan önce orada yaşıyorlardı." karşılığındaki kelime',
          answer: "THERE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Taşınmadan önce orada yaşıyorlardı." karşılığındaki kelime',
          answer: "BEFORE",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Taşınmadan önce orada yaşıyorlardı." karşılığındaki kelime',
          answer: "MOVED",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Taşınmadan önce orada yaşıyorlardı." karşılığındaki kelime',
          answer: "HADBEENLIVING",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Bütün gün çalışmıştı (süreç)." karşılığındaki kelime',
          answer: "WORKING",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "102-listen-1",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I had been studying for two hours when he called.",
      answer: "I had been studying for two hours when he called.",
      acceptedAnswers: [
        "I had been studying for two hours when he called.",
        "i had been studying for two hours when he called.",
        "I had been studying for two hours when he called",
      ],
      explanation:
        "Duyulan ifade: I had been studying for two hours when he called..",
    },
    {
      id: "102-listen-2",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She was wet because she had been swimming.",
      answer: "She was wet because she had been swimming.",
      acceptedAnswers: [
        "She was wet because she had been swimming.",
        "She was wet because she had been swimming",
      ],
      explanation: "Duyulan ifade: She was wet because she had been swimming..",
    },
    {
      id: "102-listen-3",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "had been living",
      answer: "had been living",
      acceptedAnswers: ["had been living"],
      explanation: "Duyulan ifade: had been living.",
    },
    {
      id: "102-listen-4",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He had been working all day.",
      answer: "He had been working all day.",
      acceptedAnswers: [
        "He had been working all day.",
        "He had been working all day",
      ],
      explanation: "Duyulan ifade: He had been working all day..",
    },
    {
      id: "102-listen-5",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "How long had you been waiting?",
      answer: "How long had you been waiting?",
      acceptedAnswers: [
        "How long had you been waiting?",
        "How long had you been waiting",
      ],
      explanation: "Duyulan ifade: How long had you been waiting?.",
    },
    {
      id: "102-listen-6",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "was muddy",
      answer: "was muddy",
      acceptedAnswers: ["was muddy"],
      explanation: "Duyulan ifade: was muddy.",
    },
    {
      id: "102-listen-7",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Had been + V-ing",
      answer: "Had been + V-ing",
      acceptedAnswers: ["Had been + V-ing"],
      explanation: "Duyulan ifade: Had been + V-ing.",
    },
    {
      id: "102-listen-8",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I had been studying for two hours when he called.",
      answer: "I had been studying for two hours when he called.",
      acceptedAnswers: [
        "I had been studying for two hours when he called.",
        "i had been studying for two hours when he called.",
        "I had been studying for two hours when he called",
      ],
      explanation:
        "Duyulan ifade: I had been studying for two hours when he called..",
    },
    {
      id: "102-listen-9",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "was wet",
      answer: "was wet",
      acceptedAnswers: ["was wet"],
      explanation: "Duyulan ifade: was wet.",
    },
    {
      id: "102-listen-10",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "They had been living there before they moved.",
      answer: "They had been living there before they moved.",
      acceptedAnswers: [
        "They had been living there before they moved.",
        "They had been living there before they moved",
      ],
      explanation:
        "Duyulan ifade: They had been living there before they moved..",
    },
    {
      id: "102-listen-11",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "He had been working all day.",
      answer: "He had been working all day.",
      acceptedAnswers: [
        "He had been working all day.",
        "He had been working all day",
      ],
      explanation: "Duyulan ifade: He had been working all day..",
    },
    {
      id: "102-listen-12",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "How long",
      answer: "How long",
      acceptedAnswers: ["How long"],
      explanation: "Duyulan ifade: How long.",
    },
    {
      id: "102-listen-13",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The ground was muddy; it had been raining.",
      answer: "The ground was muddy; it had been raining.",
      acceptedAnswers: [
        "The ground was muddy; it had been raining.",
        "The ground was muddy; it had been raining",
      ],
      explanation: "Duyulan ifade: The ground was muddy; it had been raining..",
    },
    {
      id: "102-listen-14",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Had been + V-ing",
      answer: "Had been + V-ing",
      acceptedAnswers: ["Had been + V-ing"],
      explanation: "Duyulan ifade: Had been + V-ing.",
    },
    {
      id: "102-listen-15",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "had been studying",
      answer: "had been studying",
      acceptedAnswers: ["had been studying"],
      explanation: "Duyulan ifade: had been studying.",
    },
    {
      id: "102-listen-16",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She was wet because she had been swimming.",
      answer: "She was wet because she had been swimming.",
      acceptedAnswers: [
        "She was wet because she had been swimming.",
        "She was wet because she had been swimming",
      ],
      explanation: "Duyulan ifade: She was wet because she had been swimming..",
    },
    {
      id: "102-listen-17",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "They had been living there before they moved.",
      answer: "They had been living there before they moved.",
      acceptedAnswers: [
        "They had been living there before they moved.",
        "They had been living there before they moved",
      ],
      explanation:
        "Duyulan ifade: They had been living there before they moved..",
    },
    {
      id: "102-listen-18",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "had been working",
      answer: "had been working",
      acceptedAnswers: ["had been working"],
      explanation: "Duyulan ifade: had been working.",
    },
    {
      id: "102-listen-19",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "How long had you been waiting?",
      answer: "How long had you been waiting?",
      acceptedAnswers: [
        "How long had you been waiting?",
        "How long had you been waiting",
      ],
      explanation: "Duyulan ifade: How long had you been waiting?.",
    },
    {
      id: "102-listen-20",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The ground was muddy; it had been raining.",
      answer: "The ground was muddy; it had been raining.",
      acceptedAnswers: [
        "The ground was muddy; it had been raining.",
        "The ground was muddy; it had been raining",
      ],
      explanation: "Duyulan ifade: The ground was muddy; it had been raining..",
    },
    {
      id: "102-listen-21",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Had been + V-ing",
      answer: "Had been + V-ing",
      acceptedAnswers: ["Had been + V-ing"],
      explanation: "Duyulan ifade: Had been + V-ing.",
    },
    {
      id: "102-listen-22",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I had been studying for two hours when he called.",
      answer: "I had been studying for two hours when he called.",
      acceptedAnswers: [
        "I had been studying for two hours when he called.",
        "i had been studying for two hours when he called.",
        "I had been studying for two hours when he called",
      ],
      explanation:
        "Duyulan ifade: I had been studying for two hours when he called..",
    },
    {
      id: "102-listen-23",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She was wet because she had been swimming.",
      answer: "She was wet because she had been swimming.",
      acceptedAnswers: [
        "She was wet because she had been swimming.",
        "She was wet because she had been swimming",
      ],
      explanation: "Duyulan ifade: She was wet because she had been swimming..",
    },
    {
      id: "102-listen-24",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "had been living",
      answer: "had been living",
      acceptedAnswers: ["had been living"],
      explanation: "Duyulan ifade: had been living.",
    },
    {
      id: "102-listen-25",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He had been working all day.",
      answer: "He had been working all day.",
      acceptedAnswers: [
        "He had been working all day.",
        "He had been working all day",
      ],
      explanation: "Duyulan ifade: He had been working all day..",
    },
  ],
  quiz: [
    {
      id: "quiz-102-mc-1",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Bütün gün çalışmıştı (süreç)." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Had been + V-ing",
        "How long had you been waiting?",
        "He had been working all day.",
        "The ground was muddy; it had been raining.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: He had been working all day..",
    },
    {
      id: "quiz-102-mc-2",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar süredir bekliyordun?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Had been + V-ing",
        "How long had you been waiting?",
        "The ground was muddy; it had been raining.",
        "He had been working all day.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: How long had you been waiting?.",
    },
    {
      id: "quiz-102-mc-3",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Zemin çamurluydu; yağmur yağıyordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Had been + V-ing",
        "How long had you been waiting?",
        "He had been working all day.",
        "The ground was muddy; it had been raining.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: The ground was muddy; it had been raining..",
    },
    {
      id: "quiz-102-mc-4",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived" ifadesinin İngilizcesi hangisidir?',
      options: [
        "How long had you been waiting?",
        "Had been + V-ing",
        "He had been working all day.",
        "The ground was muddy; it had been raining.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Had been + V-ing.",
    },
    {
      id: "quiz-102-mc-5",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Aradığında iki saattir ders çalışıyordum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The ground was muddy; it had been raining.",
        "How long had you been waiting?",
        "I had been studying for two hours when he called.",
        "He had been working all day.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: I had been studying for two hours when he called..",
    },
    {
      id: "quiz-102-mc-6",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Yüzüyordu, bu yüzden ıslaktı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She was wet because she had been swimming.",
        "The ground was muddy; it had been raining.",
        "How long had you been waiting?",
        "He had been working all day.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She was wet because she had been swimming..",
    },
    {
      id: "quiz-102-mc-7",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Taşınmadan önce orada yaşıyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "How long had you been waiting?",
        "They had been living there before they moved.",
        "He had been working all day.",
        "The ground was muddy; it had been raining.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: They had been living there before they moved..",
    },
    {
      id: "quiz-102-fb-1",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He had _____ working all day.",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: He had been working all day..",
    },
    {
      id: "quiz-102-fb-2",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: How long had you _____ waiting?",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: How long had you been waiting?.",
    },
    {
      id: "quiz-102-fb-3",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The ground was muddy; it had _____ raining.",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: The ground was muddy; it had been raining..",
    },
    {
      id: "quiz-102-fb-4",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Had been + _____",
      answer: "V-ing",
      acceptedAnswers: ["V-ing", "V-ING"],
      explanation: "Tam cümle: Had been + V-ing.",
    },
    {
      id: "quiz-102-fb-5",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I had been studying for two hours when he _____.",
      answer: "called",
      acceptedAnswers: ["called"],
      explanation:
        "Tam cümle: I had been studying for two hours when he called..",
    },
    {
      id: "quiz-102-fb-6",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She was wet _____ she had been swimming.",
      answer: "because",
      acceptedAnswers: ["because"],
      explanation: "Tam cümle: She was wet because she had been swimming..",
    },
    {
      id: "quiz-102-tf-1",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been working all day." ifadesinin Türkçesi "Bütün gün çalışmıştı (süreç).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bütün gün çalışmıştı (süreç)..",
    },
    {
      id: "quiz-102-tf-2",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"How long had you been waiting?" ifadesinin Türkçesi "Bütün gün çalışmıştı (süreç).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne kadar süredir bekliyordun?".',
    },
    {
      id: "quiz-102-tf-3",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"The ground was muddy; it had been raining." ifadesinin Türkçesi "Zemin çamurluydu; yağmur yağıyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Zemin çamurluydu; yağmur yağıyordu..",
    },
    {
      id: "quiz-102-tf-4",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"Had been + V-ing" ifadesinin Türkçesi "Bütün gün çalışmıştı (süreç).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "geçmişte bir andan önce süren eylem: I had been waiting for an hour when she arrived".',
    },
    {
      id: "quiz-102-tf-5",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been studying for two hours when he called." ifadesinin Türkçesi "Aradığında iki saattir ders çalışıyordum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Aradığında iki saattir ders çalışıyordum..",
    },
    {
      id: "quiz-102-tf-6",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She was wet because she had been swimming." ifadesinin Türkçesi "Bütün gün çalışmıştı (süreç).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüzüyordu, bu yüzden ıslaktı.".',
    },
    {
      id: "quiz-102-listen-1",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He had been working all day.",
      answer: "He had been working all day.",
      acceptedAnswers: [
        "He had been working all day.",
        "He had been working all day",
      ],
      explanation: "Duyulan ifade: He had been working all day..",
    },
    {
      id: "quiz-102-listen-2",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "How long had you been waiting?",
      answer: "How long had you been waiting?",
      acceptedAnswers: [
        "How long had you been waiting?",
        "How long had you been waiting",
      ],
      explanation: "Duyulan ifade: How long had you been waiting?.",
    },
    {
      id: "quiz-102-listen-3",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "was muddy",
      answer: "was muddy",
      acceptedAnswers: ["was muddy"],
      explanation: "Duyulan ifade: was muddy.",
    },
    {
      id: "quiz-102-listen-4",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Had been + V-ing",
      answer: "Had been + V-ing",
      acceptedAnswers: ["Had been + V-ing"],
      explanation: "Duyulan ifade: Had been + V-ing.",
    },
    {
      id: "quiz-102-listen-5",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I had been studying for two hours when he called.",
      answer: "I had been studying for two hours when he called.",
      acceptedAnswers: [
        "I had been studying for two hours when he called.",
        "i had been studying for two hours when he called.",
        "I had been studying for two hours when he called",
      ],
      explanation:
        "Duyulan ifade: I had been studying for two hours when he called..",
    },
    {
      id: "quiz-102-listen-6",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "was wet",
      answer: "was wet",
      acceptedAnswers: ["was wet"],
      explanation: "Duyulan ifade: was wet.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Geçmişte Süreklilik Bildiren Zaman bölümünü pekiştiren quiz. Başarılar.",
};
