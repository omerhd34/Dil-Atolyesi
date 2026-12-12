import type { TopicContent } from "@/data/grammar/types";

export const topicContent164: TopicContent = {
  topicId: "164",
  level: "C1",
  title: "İleri Devrik Yapılar",
  titleEng: "Advanced Inversion",
  titleEx: "Inversion, Fronting, Emphasis",
  intro:
    "Bu bölümde **İleri Devrik Yapılar** bölümünde **\\Inversion\\**, **\\Fronting\\**, **\\Emphasis\\** kullanarak ögeyi öne taşıyarak vurgu ve devrik düzen kurmayı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "164-1",
        title: "İleri Devrik Yapılar",
        titleEn: "Advanced Inversion",
        paragraphs: [
          "**İleri Devrik Yapılar** (Advanced Inversion) C1 düzeyinde ****\\Inversion\\**, **\\Fronting\\**, **\\Emphasis\\**** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
          "**\\Fronting\\** yer zarfı, nesne veya tamamlayıcıyı öne alır; fiil bazen özneden önce gelir (**\\Down the road came a car.\\**). **\\Topicalisation\\** konuyu konuşmanın merkezine çeker.",
          "**\\Here Comes\\** / **\\There Goes\\** kalıpları sahne anlatımında yaygındır; fiil özneden önce gelir ve dikkati olaya çeker.",
          "Yazılı metinde aşırı devrik yapıdan kaçın; konuşmada kısa bir **\\Inversion\\** cümlesi doğal vurgu verir. Örnekleri taklit ederek ritmi yakala.",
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
            en: "\\Inversion\\ — Never have I seen such a crowded station.",
            tr: "Hiç bu kadar kalabalık bir istasyon görmedim.",
            note: "Inversion",
          },
          {
            en: "\\Inversion\\ — Little did they know what awaited them.",
            tr: "Onları neyin beklediğini pek bilmiyorlardı.",
            note: "Inversion",
          },
          {
            en: "\\Down the hill\\ came the children.",
            tr: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
            note: "yer zarfı devriği",
          },
          {
            en: "\\This problem\\ I cannot solve alone.",
            tr: "Bu sorunu tek başıma çözemem. (nesne önde)",
            note: "nesne öne alma",
          },
          {
            en: "I do want to help, \\emphasis\\ on do.",
            tr: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
            note: "Emphasis",
          },
          {
            en: "What we need is \\emphasis\\ on clarity, not length.",
            tr: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
            note: "Emphasis",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "164-mc-1",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Hiç bu kadar kalabalık bir istasyon görmedim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "This problem I cannot solve alone.",
        "Inversion — Little did they know what awaited them.",
        "Down the hill came the children.",
        "Inversion — Never have I seen such a crowded station.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-mc-2",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Onları neyin beklediğini pek bilmiyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Down the hill came the children.",
        "Inversion — Little did they know what awaited them.",
        "Inversion — Never have I seen such a crowded station.",
        "This problem I cannot solve alone.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-mc-3",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" ifadesinin İngilizcesi hangisidir?',
      options: [
        "This problem I cannot solve alone.",
        "Inversion — Never have I seen such a crowded station.",
        "Down the hill came the children.",
        "Inversion — Little did they know what awaited them.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Down the hill came the children..",
    },
    {
      id: "164-mc-4",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Bu sorunu tek başıma çözemem. (nesne önde)" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Down the hill came the children.",
        "This problem I cannot solve alone.",
        "Inversion — Little did they know what awaited them.",
        "Inversion — Never have I seen such a crowded station.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: This problem I cannot solve alone..",
    },
    {
      id: "164-mc-5",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten yardım etmek istiyorum; vurgu do üzerinde." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Inversion — Little did they know what awaited them.",
        "I do want to help, emphasis on do.",
        "Inversion — Never have I seen such a crowded station.",
        "Down the hill came the children.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: I do want to help, emphasis on do..",
    },
    {
      id: "164-mc-6",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacımız olan uzunluk değil açıklığa vurgu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Inversion — Never have I seen such a crowded station.",
        "Inversion — Little did they know what awaited them.",
        "What we need is emphasis on clarity, not length.",
        "Down the hill came the children.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: What we need is emphasis on clarity, not length..",
    },
    {
      id: "164-mc-7",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ne demektir?',
      options: [
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
    {
      id: "164-mc-8",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Inversion — Little did they know what awaited them." ne demektir?',
      options: [
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Onları neyin beklediğini pek bilmiyorlardı..",
    },
    {
      id: "164-mc-9",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"Down the hill came the children." ne demektir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Çocuklar tepeden aşağı geldi. (yer zarfı önde).",
    },
    {
      id: "164-mc-10",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"This problem I cannot solve alone." ne demektir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Bu sorunu tek başıma çözemem. (nesne önde).",
    },
    {
      id: "164-mc-11",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"I do want to help, emphasis on do." ne demektir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "164-mc-12",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"What we need is emphasis on clarity, not length." ne demektir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Onları neyin beklediğini pek bilmiyorlardı.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: İhtiyacımız olan uzunluk değil açıklığa vurgu..",
    },
    {
      id: "164-mc-13",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Hiç bu kadar kalabalık bir istasyon görmedim." için doğru İngilizce hangisi?',
      options: [
        "Inversion — Little did they know what awaited them.",
        "Down the hill came the children.",
        "Inversion — Never have I seen such a crowded station.",
        "This problem I cannot solve alone.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-mc-14",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Onları neyin beklediğini pek bilmiyorlardı." için doğru İngilizce hangisi?',
      options: [
        "This problem I cannot solve alone.",
        "Down the hill came the children.",
        "Inversion — Never have I seen such a crowded station.",
        "Inversion — Little did they know what awaited them.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-mc-15",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" için doğru İngilizce hangisi?',
      options: [
        "Inversion — Never have I seen such a crowded station.",
        "This problem I cannot solve alone.",
        "Inversion — Little did they know what awaited them.",
        "Down the hill came the children.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Down the hill came the children..",
    },
    {
      id: "164-mc-16",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Bu sorunu tek başıma çözemem. (nesne önde)" için doğru İngilizce hangisi?',
      options: [
        "This problem I cannot solve alone.",
        "Down the hill came the children.",
        "Inversion — Little did they know what awaited them.",
        "Inversion — Never have I seen such a crowded station.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: This problem I cannot solve alone..",
    },
    {
      id: "164-mc-17",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten yardım etmek istiyorum; vurgu do üzerinde." için doğru İngilizce hangisi?',
      options: [
        "Inversion — Never have I seen such a crowded station.",
        "Down the hill came the children.",
        "I do want to help, emphasis on do.",
        "Inversion — Little did they know what awaited them.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: I do want to help, emphasis on do..",
    },
    {
      id: "164-mc-18",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacımız olan uzunluk değil açıklığa vurgu." için doğru İngilizce hangisi?',
      options: [
        "Inversion — Little did they know what awaited them.",
        "Inversion — Never have I seen such a crowded station.",
        "What we need is emphasis on clarity, not length.",
        "Down the hill came the children.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: What we need is emphasis on clarity, not length..",
    },
    {
      id: "164-mc-19",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Inversion — Never have I seen such a crowded station." için Türkçesi hangisidir?',
      options: [
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
    {
      id: "164-mc-20",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Inversion — Little did they know what awaited them." için Türkçesi hangisidir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Onları neyin beklediğini pek bilmiyorlardı..",
    },
    {
      id: "164-mc-21",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"Down the hill came the children." için Türkçesi hangisidir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Çocuklar tepeden aşağı geldi. (yer zarfı önde).",
    },
    {
      id: "164-mc-22",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"This problem I cannot solve alone." için Türkçesi hangisidir?',
      options: [
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Bu sorunu tek başıma çözemem. (nesne önde).",
    },
    {
      id: "164-mc-23",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"I do want to help, emphasis on do." için Türkçesi hangisidir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "164-mc-24",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"What we need is emphasis on clarity, not length." için Türkçesi hangisidir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: İhtiyacımız olan uzunluk değil açıklığa vurgu..",
    },
    {
      id: "164-mc-25",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Hiç bu kadar kalabalık bir istasyon görmedim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Inversion — Little did they know what awaited them.",
        "Down the hill came the children.",
        "Inversion — Never have I seen such a crowded station.",
        "This problem I cannot solve alone.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Inversion — Never have I seen such a crowded station..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "164-fb-1",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Never have I seen such a crowded station.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-fb-2",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Little did they know what awaited them.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-fb-3",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Down the hill _____ the children.",
      answer: "came",
      acceptedAnswers: ["came"],
      explanation: "Tam cümle: Down the hill came the children..",
    },
    {
      id: "164-fb-4",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: This problem I cannot solve _____.",
      answer: "alone",
      acceptedAnswers: ["alone"],
      explanation: "Tam cümle: This problem I cannot solve alone..",
    },
    {
      id: "164-fb-5",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "164-fb-6",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "164-fb-7",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Never have I seen such a crowded station.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-fb-8",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Little did they know what awaited them.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-fb-9",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the hill came the children.",
      answer: "Down",
      acceptedAnswers: ["Down"],
      explanation: "Tam cümle: Down the hill came the children..",
    },
    {
      id: "164-fb-10",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: This problem I _____ solve alone.",
      answer: "cannot",
      acceptedAnswers: ["cannot"],
      explanation: "Tam cümle: This problem I cannot solve alone..",
    },
    {
      id: "164-fb-11",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "164-fb-12",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "164-fb-13",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Never have I seen such a crowded station.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-fb-14",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Little did they know what awaited them.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-fb-15",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Down the hill _____ the children.",
      answer: "came",
      acceptedAnswers: ["came"],
      explanation: "Tam cümle: Down the hill came the children..",
    },
    {
      id: "164-fb-16",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: This problem I cannot solve _____.",
      answer: "alone",
      acceptedAnswers: ["alone"],
      explanation: "Tam cümle: This problem I cannot solve alone..",
    },
    {
      id: "164-fb-17",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "164-fb-18",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "164-fb-19",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Never have I seen such a crowded station.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-fb-20",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Little did they know what awaited them.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-fb-21",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ the hill came the children.",
      answer: "Down",
      acceptedAnswers: ["Down"],
      explanation: "Tam cümle: Down the hill came the children..",
    },
    {
      id: "164-fb-22",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: This problem I _____ solve alone.",
      answer: "cannot",
      acceptedAnswers: ["cannot"],
      explanation: "Tam cümle: This problem I cannot solve alone..",
    },
    {
      id: "164-fb-23",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "164-fb-24",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "164-fb-25",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Never have I seen such a crowded station.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Never have I seen such a crowded station..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "164-tf-1",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
    {
      id: "164-tf-2",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Little did they know what awaited them." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Onları neyin beklediğini pek bilmiyorlardı.".',
    },
    {
      id: "164-tf-3",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi "Çocuklar tepeden aşağı geldi. (yer zarfı önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çocuklar tepeden aşağı geldi. (yer zarfı önde).",
    },
    {
      id: "164-tf-4",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bu sorunu tek başıma çözemem. (nesne önde)".',
    },
    {
      id: "164-tf-5",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "164-tf-6",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
    },
    {
      id: "164-tf-7",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
    {
      id: "164-tf-8",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Little did they know what awaited them." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Onları neyin beklediğini pek bilmiyorlardı.".',
    },
    {
      id: "164-tf-9",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi "Çocuklar tepeden aşağı geldi. (yer zarfı önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çocuklar tepeden aşağı geldi. (yer zarfı önde).",
    },
    {
      id: "164-tf-10",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bu sorunu tek başıma çözemem. (nesne önde)".',
    },
    {
      id: "164-tf-11",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "164-tf-12",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
    },
    {
      id: "164-tf-13",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
    {
      id: "164-tf-14",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Little did they know what awaited them." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Onları neyin beklediğini pek bilmiyorlardı.".',
    },
    {
      id: "164-tf-15",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi "Çocuklar tepeden aşağı geldi. (yer zarfı önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çocuklar tepeden aşağı geldi. (yer zarfı önde).",
    },
    {
      id: "164-tf-16",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bu sorunu tek başıma çözemem. (nesne önde)".',
    },
    {
      id: "164-tf-17",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "164-tf-18",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
    },
    {
      id: "164-tf-19",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
    {
      id: "164-tf-20",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Little did they know what awaited them." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Onları neyin beklediğini pek bilmiyorlardı.".',
    },
    {
      id: "164-tf-21",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi "Çocuklar tepeden aşağı geldi. (yer zarfı önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çocuklar tepeden aşağı geldi. (yer zarfı önde).",
    },
    {
      id: "164-tf-22",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bu sorunu tek başıma çözemem. (nesne önde)".',
    },
    {
      id: "164-tf-23",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "164-tf-24",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
    },
    {
      id: "164-tf-25",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ifadesinin Türkçesi "Hiç bu kadar kalabalık bir istasyon görmedim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hiç bu kadar kalabalık bir istasyon görmedim..",
    },
  ],
  exercisesMatching: [
    {
      id: "164-match-1",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Inversion — Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-2",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Inversion — Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "164-match-3",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "164-match-4",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Inversion",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
      ],
    },
    {
      id: "164-match-5",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Inversion — Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
      ],
    },
    {
      id: "164-match-6",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Inversion",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion — Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "164-match-7",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Inversion — Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-8",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Inversion — Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "164-match-9",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "164-match-10",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Inversion",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
      ],
    },
    {
      id: "164-match-11",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Inversion — Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
      ],
    },
    {
      id: "164-match-12",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Inversion",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion — Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "164-match-13",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Inversion — Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Inversion",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-14",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Inversion — Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "164-match-15",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "164-cw-1",
      subtopicId: "164-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Hiç bu kadar kalabalık bir istasyon görmedim." karşılığındaki kelime',
          answer: "INVERSION",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Hiç bu kadar kalabalık bir istasyon görmedim." karşılığındaki kelime',
          answer: "NEVER",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Hiç bu kadar kalabalık bir istasyon görmedim." karşılığındaki kelime',
          answer: "SEEN",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Hiç bu kadar kalabalık bir istasyon görmedim." karşılığındaki kelime',
          answer: "SUCH",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Hiç bu kadar kalabalık bir istasyon görmedim." karşılığındaki kelime',
          answer: "CROWDED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Hiç bu kadar kalabalık bir istasyon görmedim." karşılığındaki kelime',
          answer: "STATION",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Onları neyin beklediğini pek bilmiyorlardı." karşılığındaki kelime',
          answer: "LITTLE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Onları neyin beklediğini pek bilmiyorlardı." karşılığındaki kelime',
          answer: "DID",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Onları neyin beklediğini pek bilmiyorlardı." karşılığındaki kelime',
          answer: "KNOW",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Onları neyin beklediğini pek bilmiyorlardı." karşılığındaki kelime',
          answer: "AWAITED",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" karşılığındaki kelime',
          answer: "DOWN",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" karşılığındaki kelime',
          answer: "HILL",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" karşılığındaki kelime',
          answer: "CAME",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" karşılığındaki kelime',
          answer: "CHILDREN",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" karşılığındaki kelime',
          answer: "DOWNTHEHILL",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "164-listen-1",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Inversion — Never have I seen such a crowded station.",
      answer: "Inversion — Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Inversion — Never have I seen such a crowded station.",
        "inversion — never have i seen such a crowded station.",
        "Inversion — Never have I seen such a crowded station",
      ],
      explanation:
        "Duyulan ifade: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-listen-2",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Inversion — Little did they know what awaited them.",
      answer: "Inversion — Little did they know what awaited them.",
      acceptedAnswers: [
        "Inversion — Little did they know what awaited them.",
        "inversion — little did they know what awaited them.",
        "Inversion — Little did they know what awaited them",
      ],
      explanation:
        "Duyulan ifade: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-listen-3",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Down the hill",
      answer: "Down the hill",
      acceptedAnswers: ["Down the hill"],
      explanation: "Duyulan ifade: Down the hill.",
    },
    {
      id: "164-listen-4",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "This problem I cannot solve alone.",
      answer: "This problem I cannot solve alone.",
      acceptedAnswers: [
        "This problem I cannot solve alone.",
        "this problem i cannot solve alone.",
        "This problem I cannot solve alone",
      ],
      explanation: "Duyulan ifade: This problem I cannot solve alone..",
    },
    {
      id: "164-listen-5",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "164-listen-6",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "164-listen-7",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Inversion — Never have I seen such a crowded station.",
      answer: "Inversion — Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Inversion — Never have I seen such a crowded station.",
        "inversion — never have i seen such a crowded station.",
        "Inversion — Never have I seen such a crowded station",
      ],
      explanation:
        "Duyulan ifade: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-listen-8",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Inversion — Little did they know what awaited them.",
      answer: "Inversion — Little did they know what awaited them.",
      acceptedAnswers: [
        "Inversion — Little did they know what awaited them.",
        "inversion — little did they know what awaited them.",
        "Inversion — Little did they know what awaited them",
      ],
      explanation:
        "Duyulan ifade: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-listen-9",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Down the hill",
      answer: "Down the hill",
      acceptedAnswers: ["Down the hill"],
      explanation: "Duyulan ifade: Down the hill.",
    },
    {
      id: "164-listen-10",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "This problem I cannot solve alone.",
      answer: "This problem I cannot solve alone.",
      acceptedAnswers: [
        "This problem I cannot solve alone.",
        "this problem i cannot solve alone.",
        "This problem I cannot solve alone",
      ],
      explanation: "Duyulan ifade: This problem I cannot solve alone..",
    },
    {
      id: "164-listen-11",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "164-listen-12",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "164-listen-13",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Inversion — Never have I seen such a crowded station.",
      answer: "Inversion — Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Inversion — Never have I seen such a crowded station.",
        "inversion — never have i seen such a crowded station.",
        "Inversion — Never have I seen such a crowded station",
      ],
      explanation:
        "Duyulan ifade: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-listen-14",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Inversion — Little did they know what awaited them.",
      answer: "Inversion — Little did they know what awaited them.",
      acceptedAnswers: [
        "Inversion — Little did they know what awaited them.",
        "inversion — little did they know what awaited them.",
        "Inversion — Little did they know what awaited them",
      ],
      explanation:
        "Duyulan ifade: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-listen-15",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Down the hill",
      answer: "Down the hill",
      acceptedAnswers: ["Down the hill"],
      explanation: "Duyulan ifade: Down the hill.",
    },
    {
      id: "164-listen-16",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "This problem I cannot solve alone.",
      answer: "This problem I cannot solve alone.",
      acceptedAnswers: [
        "This problem I cannot solve alone.",
        "this problem i cannot solve alone.",
        "This problem I cannot solve alone",
      ],
      explanation: "Duyulan ifade: This problem I cannot solve alone..",
    },
    {
      id: "164-listen-17",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "164-listen-18",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "164-listen-19",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Inversion — Never have I seen such a crowded station.",
      answer: "Inversion — Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Inversion — Never have I seen such a crowded station.",
        "inversion — never have i seen such a crowded station.",
        "Inversion — Never have I seen such a crowded station",
      ],
      explanation:
        "Duyulan ifade: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "164-listen-20",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Inversion — Little did they know what awaited them.",
      answer: "Inversion — Little did they know what awaited them.",
      acceptedAnswers: [
        "Inversion — Little did they know what awaited them.",
        "inversion — little did they know what awaited them.",
        "Inversion — Little did they know what awaited them",
      ],
      explanation:
        "Duyulan ifade: Inversion — Little did they know what awaited them..",
    },
    {
      id: "164-listen-21",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Down the hill",
      answer: "Down the hill",
      acceptedAnswers: ["Down the hill"],
      explanation: "Duyulan ifade: Down the hill.",
    },
    {
      id: "164-listen-22",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "This problem I cannot solve alone.",
      answer: "This problem I cannot solve alone.",
      acceptedAnswers: [
        "This problem I cannot solve alone.",
        "this problem i cannot solve alone.",
        "This problem I cannot solve alone",
      ],
      explanation: "Duyulan ifade: This problem I cannot solve alone..",
    },
    {
      id: "164-listen-23",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "164-listen-24",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "164-listen-25",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Inversion — Never have I seen such a crowded station.",
      answer: "Inversion — Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Inversion — Never have I seen such a crowded station.",
        "inversion — never have i seen such a crowded station.",
        "Inversion — Never have I seen such a crowded station",
      ],
      explanation:
        "Duyulan ifade: Inversion — Never have I seen such a crowded station..",
    },
  ],
  quiz: [
    {
      id: "quiz-164-mc-1",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Bu sorunu tek başıma çözemem. (nesne önde)" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Inversion — Never have I seen such a crowded station.",
        "What we need is emphasis on clarity, not length.",
        "This problem I cannot solve alone.",
        "I do want to help, emphasis on do.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: This problem I cannot solve alone..",
    },
    {
      id: "quiz-164-mc-2",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten yardım etmek istiyorum; vurgu do üzerinde." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Inversion — Never have I seen such a crowded station.",
        "This problem I cannot solve alone.",
        "What we need is emphasis on clarity, not length.",
        "I do want to help, emphasis on do.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: I do want to help, emphasis on do..",
    },
    {
      id: "quiz-164-mc-3",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacımız olan uzunluk değil açıklığa vurgu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I do want to help, emphasis on do.",
        "What we need is emphasis on clarity, not length.",
        "This problem I cannot solve alone.",
        "Inversion — Never have I seen such a crowded station.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: What we need is emphasis on clarity, not length..",
    },
    {
      id: "quiz-164-mc-4",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Hiç bu kadar kalabalık bir istasyon görmedim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What we need is emphasis on clarity, not length.",
        "This problem I cannot solve alone.",
        "Inversion — Never have I seen such a crowded station.",
        "I do want to help, emphasis on do.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "quiz-164-mc-5",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Onları neyin beklediğini pek bilmiyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "This problem I cannot solve alone.",
        "What we need is emphasis on clarity, not length.",
        "Inversion — Little did they know what awaited them.",
        "I do want to help, emphasis on do.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Inversion — Little did they know what awaited them..",
    },
    {
      id: "quiz-164-mc-6",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Down the hill came the children.",
        "What we need is emphasis on clarity, not length.",
        "I do want to help, emphasis on do.",
        "This problem I cannot solve alone.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Down the hill came the children..",
    },
    {
      id: "quiz-164-mc-7",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"This problem I cannot solve alone." ne demektir?',
      options: [
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Bu sorunu tek başıma çözemem. (nesne önde).",
    },
    {
      id: "quiz-164-fb-1",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: This _____ I cannot solve alone.",
      answer: "problem",
      acceptedAnswers: ["problem"],
      explanation: "Tam cümle: This problem I cannot solve alone..",
    },
    {
      id: "quiz-164-fb-2",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "quiz-164-fb-3",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "quiz-164-fb-4",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Little did they know what awaited them.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Little did they know what awaited them..",
    },
    {
      id: "quiz-164-fb-5",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Never have I seen such a crowded station.",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion", "INVERSION"],
      explanation:
        "Tam cümle: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "quiz-164-fb-6",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Down the _____ came the children.",
      answer: "hill",
      acceptedAnswers: ["hill", "HILL"],
      explanation: "Tam cümle: Down the hill came the children..",
    },
    {
      id: "quiz-164-tf-1",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi "Bu sorunu tek başıma çözemem. (nesne önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bu sorunu tek başıma çözemem. (nesne önde).",
    },
    {
      id: "quiz-164-tf-2",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Bu sorunu tek başıma çözemem. (nesne önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
    },
    {
      id: "quiz-164-tf-3",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İhtiyacımız olan uzunluk değil açıklığa vurgu..",
    },
    {
      id: "quiz-164-tf-4",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Never have I seen such a crowded station." ifadesinin Türkçesi "Bu sorunu tek başıma çözemem. (nesne önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Hiç bu kadar kalabalık bir istasyon görmedim.".',
    },
    {
      id: "quiz-164-tf-5",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Inversion — Little did they know what awaited them." ifadesinin Türkçesi "Onları neyin beklediğini pek bilmiyorlardı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Onları neyin beklediğini pek bilmiyorlardı..",
    },
    {
      id: "quiz-164-tf-6",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi "Bu sorunu tek başıma çözemem. (nesne önde)".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Çocuklar tepeden aşağı geldi. (yer zarfı önde)".',
    },
    {
      id: "quiz-164-listen-1",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "This problem I cannot solve alone.",
      answer: "This problem I cannot solve alone.",
      acceptedAnswers: [
        "This problem I cannot solve alone.",
        "this problem i cannot solve alone.",
        "This problem I cannot solve alone",
      ],
      explanation: "Duyulan ifade: This problem I cannot solve alone..",
    },
    {
      id: "quiz-164-listen-2",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "quiz-164-listen-3",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "quiz-164-listen-4",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Inversion — Never have I seen such a crowded station.",
      answer: "Inversion — Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Inversion — Never have I seen such a crowded station.",
        "inversion — never have i seen such a crowded station.",
        "Inversion — Never have I seen such a crowded station",
      ],
      explanation:
        "Duyulan ifade: Inversion — Never have I seen such a crowded station..",
    },
    {
      id: "quiz-164-listen-5",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Inversion — Little did they know what awaited them.",
      answer: "Inversion — Little did they know what awaited them.",
      acceptedAnswers: [
        "Inversion — Little did they know what awaited them.",
        "inversion — little did they know what awaited them.",
        "Inversion — Little did they know what awaited them",
      ],
      explanation:
        "Duyulan ifade: Inversion — Little did they know what awaited them..",
    },
    {
      id: "quiz-164-listen-6",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Down the hill",
      answer: "Down the hill",
      acceptedAnswers: ["Down the hill"],
      explanation: "Duyulan ifade: Down the hill.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Devrik Yapılar bölümünü pekiştiren quiz. Başarılar.",
};
