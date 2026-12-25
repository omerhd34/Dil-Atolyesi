import type { TopicContent } from "@/data/grammar/types";

export const topicContent44: TopicContent = {
  topicId: "44",
  level: "A2",
  title: "Eşitlik Karşılaştırmaları",
  titleEng: "Comparisons of Equality",
  titleEx: "As ... As / Not As ... As",
  intro:
    "**\\As … as\\**, iki şeyin aynı derecede olduğunu söyler ve «kadar» anlamına gelir: **\\She is as tall as her brother.\\** (Kardeşi kadar uzun.) Araya giren sıfat veya zarf yalın kalır; **\\-er\\** ya da **\\more\\** almaz. Olumsuz biçimi **\\not as … as\\** eşitliği bozar: **\\Tea is not as strong as coffee.\\** «Daha az» demenin de en doğal yollarından biridir.",
  testIntro:
    "Bu test, **Eşitlik Karşılaştırmaları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "44-1",
        title: "Eşitlik Karşılaştırmaları",
        titleEn: "Comparisons of Equality",
        paragraphs: [
          "**\\As + sıfat + as\\** eşitlik: **\\She is as tall as her brother.\\** İkinci **\\as\\**dan sonra isim veya özne gelir.",
          "Olumsuz **\\not as … as\\** (veya **\\not so … as\\**): **\\He is not as fast as me.\\** = Benden kadar hızlı değil.",
          "Karşılaştırma sıfatı **\\than\\** almaz; yapı **simetrik** iki **\\as\\** ile kurulur.",
          "İki nesneyi eşit, iki nesneyi **not as … as** ile kıyaslayan cümleler yaz.",
        ],
        examplesTitle: "As … as",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "This bag is \\as heavy as\\ that one.",
            tr: "Bu çanta o kadar ağır.",
            note: "as … as",
          },
          {
            en: "He isn't \\as tall as\\ his dad.",
            tr: "Babası kadar uzun değil.",
            note: "not as … as",
          },
          {
            en: "Your room is \\as clean as\\ mine.",
            tr: "Odan benimki kadar temiz.",
            note: "eşitlik",
          },
          {
            en: "Today isn't \\as cold as\\ yesterday.",
            tr: "Bugün dün kadar soğuk değil.",
            note: "eşitsizlik",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "44-mc-1",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"Your room is as clean as mine." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu çanta o kadar ağır.",
        "Odan benimki kadar temiz.",
        "Babası kadar uzun değil.",
        "Bugün dün kadar soğuk değil.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Odan benimki kadar temiz.**",
      speakText: "Your room is as clean as mine.",
    },
    {
      id: "44-mc-2",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This bag is _____ that one.** ("Bu çanta o kadar ağır.")',
      options: ["heavier as", "as heavier as", "as heavy as", "as heavy than"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **as heavy as**: This bag is as heavy as that one. (as … as)",
      speakText: "This bag is as heavy as that one.",
    },
    {
      id: "44-mc-3",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt: '"He isn\'t as tall as his dad." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu çanta o kadar ağır.",
        "Odan benimki kadar temiz.",
        "Babası kadar uzun değil.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Babası kadar uzun değil.**",
      speakText: "He isn't as tall as his dad.",
    },
    {
      id: "44-mc-4",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"Babası kadar uzun değil." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He isn't as taller as his dad.",
        "He isn't taller as his dad.",
        "He isn't as tall as his dad.",
        "Your room is as clean as mine.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He isn't as tall as his dad.** (not as … as)",
    },
    {
      id: "44-mc-5",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"This bag is as heavy as that one." ifadesinin Türkçesi hangisidir?',
      options: [
        "Odan benimki kadar temiz.",
        "Babası kadar uzun değil.",
        "Bu çanta o kadar ağır.",
        "Bugün dün kadar soğuk değil.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bu çanta o kadar ağır.**",
      speakText: "This bag is as heavy as that one.",
    },
    {
      id: "44-mc-6",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"Today isn\'t as cold as yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu çanta o kadar ağır.",
        "Bugün dün kadar soğuk değil.",
        "Odan benimki kadar temiz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bugün dün kadar soğuk değil.**",
      speakText: "Today isn't as cold as yesterday.",
    },
    {
      id: "44-mc-7",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Today isn\'t _____ yesterday.** ("Bugün dün kadar soğuk değil.")',
      options: ["as colder as", "as cold as", "colder as", "as cold than"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **as cold as**: Today isn't as cold as yesterday. (eşitsizlik)",
      speakText: "Today isn't as cold as yesterday.",
    },
    {
      id: "44-mc-8",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He isn\'t _____ his dad.** ("Babası kadar uzun değil.")',
      options: ["taller as", "as tall than", "as tall as", "as taller as"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **as tall as**: He isn't as tall as his dad. (not as … as)",
      speakText: "He isn't as tall as his dad.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "44-fb-1",
      subtopicId: "44-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He isn\'t _____ his dad.** ("Babası kadar uzun değil.")',
      answer: "as tall as",
      acceptedAnswers: ["as tall as"],
      explanation:
        "Doğru cevap **as tall as**: He isn't as tall as his dad. (not as … as)",
      speakText: "He isn't as tall as his dad.",
    },
    {
      id: "44-fb-2",
      subtopicId: "44-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Today isn\'t _____ yesterday.** ("Bugün dün kadar soğuk değil.")',
      answer: "as cold as",
      acceptedAnswers: ["as cold as"],
      explanation:
        "Doğru cevap **as cold as**: Today isn't as cold as yesterday. (eşitsizlik)",
      speakText: "Today isn't as cold as yesterday.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "44-tf-1",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"Your room is as cleaner as mine." cümlesi ("Odan benimki kadar temiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **as cleaner as** yerine **as clean as** gelmeli: Your room is as clean as mine.",
    },
    {
      id: "44-tf-2",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"He isn\'t as tall as his dad." cümlesi ("Babası kadar uzun değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He isn't as tall as his dad.** (not as … as)",
      speakText: "He isn't as tall as his dad.",
    },
    {
      id: "44-tf-3",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"He isn\'t as taller as his dad." cümlesi ("Babası kadar uzun değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **as taller as** yerine **as tall as** gelmeli: He isn't as tall as his dad.",
    },
    {
      id: "44-tf-4",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"This bag is as heavier as that one." cümlesi ("Bu çanta o kadar ağır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **as heavier as** yerine **as heavy as** gelmeli: This bag is as heavy as that one.",
    },
    {
      id: "44-tf-5",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"Your room is as clean as mine." cümlesi ("Odan benimki kadar temiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Your room is as clean as mine.** (eşitlik)",
      speakText: "Your room is as clean as mine.",
    },
    {
      id: "44-tf-6",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"This bag is as heavy as that one." cümlesi ("Bu çanta o kadar ağır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **This bag is as heavy as that one.** (as … as)",
      speakText: "This bag is as heavy as that one.",
    },
  ],
  exercisesMatching: [
    {
      id: "44-match-1",
      subtopicId: "44-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Today isn't as cold as yesterday.",
          right: "Bugün dün kadar soğuk değil.",
        },
        {
          left: "Your room is as clean as mine.",
          right: "Odan benimki kadar temiz.",
        },
        {
          left: "He isn't as tall as his dad.",
          right: "Babası kadar uzun değil.",
        },
        {
          left: "This bag is as heavy as that one.",
          right: "Bu çanta o kadar ağır.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "44-listen-1",
      subtopicId: "44-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He isn't as tall as his dad.",
      answer: "He isn't as tall as his dad.",
      acceptedAnswers: [
        "He isn't as tall as his dad.",
        "He isn't as tall as his dad",
        "He is not as tall as his dad.",
        "He is not as tall as his dad",
        "He's not as tall as his dad.",
        "He's not as tall as his dad",
      ],
      explanation:
        'Duyulan cümle: **He isn\'t as tall as his dad.** ("Babası kadar uzun değil.")',
    },
    {
      id: "44-listen-2",
      subtopicId: "44-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Your room is as clean as mine.",
      answer: "Your room is as clean as mine.",
      acceptedAnswers: [
        "Your room is as clean as mine.",
        "Your room is as clean as mine",
      ],
      explanation:
        'Duyulan cümle: **Your room is as clean as mine.** ("Odan benimki kadar temiz.")',
    },
  ],
  test: [
    {
      id: "test-44-mc-1",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"Bugün dün kadar soğuk değil." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Your room is as clean as mine.",
        "Today isn't as cold as yesterday.",
        "Today isn't as colder as yesterday.",
        "Today isn't colder as yesterday.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Today isn't as cold as yesterday.** (eşitsizlik)",
    },
    {
      id: "test-44-mc-2",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"Bu çanta o kadar ağır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He isn't as tall as his dad.",
        "This bag is as heavier as that one.",
        "This bag is heavier as that one.",
        "This bag is as heavy as that one.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **This bag is as heavy as that one.** (as … as)",
    },
    {
      id: "test-44-mc-3",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        '"Odan benimki kadar temiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Today isn't as cold as yesterday.",
        "Your room is as cleaner as mine.",
        "Your room is as clean as mine.",
        "Your room is cleaner as mine.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Your room is as clean as mine.** (eşitlik)",
    },
    {
      id: "test-44-mc-4",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Your room is _____ mine.** ("Odan benimki kadar temiz.")',
      options: ["cleaner as", "as cleaner as", "as clean than", "as clean as"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **as clean as**: Your room is as clean as mine. (eşitlik)",
      speakText: "Your room is as clean as mine.",
    },
    {
      id: "test-44-fb-1",
      subtopicId: "44-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Your room is _____ (clean) mine.** ("Odan benimki kadar temiz.")',
      answer: "as clean as",
      acceptedAnswers: ["as clean as"],
      explanation:
        "Doğru cevap **as clean as**: Your room is as clean as mine. (eşitlik)",
      speakText: "Your room is as clean as mine.",
    },
    {
      id: "test-44-fb-2",
      subtopicId: "44-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This bag is _____ that one.** ("Bu çanta o kadar ağır.")',
      answer: "as heavy as",
      acceptedAnswers: ["as heavy as"],
      explanation:
        "Doğru cevap **as heavy as**: This bag is as heavy as that one. (as … as)",
      speakText: "This bag is as heavy as that one.",
    },
    {
      id: "test-44-tf-1",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"Today isn\'t as cold as yesterday." cümlesi ("Bugün dün kadar soğuk değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Today isn't as cold as yesterday.** (eşitsizlik)",
      speakText: "Today isn't as cold as yesterday.",
    },
    {
      id: "test-44-tf-2",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"Today isn\'t as colder as yesterday." cümlesi ("Bugün dün kadar soğuk değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **as colder as** yerine **as cold as** gelmeli: Today isn't as cold as yesterday.",
    },
    {
      id: "test-44-listen-1",
      subtopicId: "44-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Today isn't as cold as yesterday.",
      answer: "Today isn't as cold as yesterday.",
      acceptedAnswers: [
        "Today isn't as cold as yesterday.",
        "Today isn't as cold as yesterday",
        "Today is not as cold as yesterday.",
        "Today is not as cold as yesterday",
      ],
      explanation:
        'Duyulan cümle: **Today isn\'t as cold as yesterday.** ("Bugün dün kadar soğuk değil.")',
    },
    {
      id: "test-44-listen-2",
      subtopicId: "44-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "This bag is as heavy as that one.",
      answer: "This bag is as heavy as that one.",
      acceptedAnswers: [
        "This bag is as heavy as that one.",
        "This bag is as heavy as that one",
      ],
      explanation:
        'Duyulan cümle: **This bag is as heavy as that one.** ("Bu çanta o kadar ağır.")',
    },
  ],
};
