import type { TopicContent } from "@/data/grammar/types";

export const topicContent42: TopicContent = {
  topicId: "42",
  level: "A2",
  title: "Karşılaştırma Sıfatları",
  titleEng: "Comparatives",
  titleEx: "Bigger, Smaller, More, Less, -er Than, -ier Than",
  intro:
    "İki kişiyi veya nesneyi kıyaslarken sıfatın karşılaştırma biçimi kullanılır. Kısa sıfatlar **\\-er\\** alır: **\\bigger than\\**; **-y** ile bitenler **\\-ier\\** olur: **\\happier than\\**; uzun sıfatların önüne **\\more\\** gelir: **\\more expensive than\\**. **\\Good – better\\** ve **\\bad – worse\\** gibi birkaç sıfat düzensizdir. Türkçedeki «-den daha» anlamını **\\than\\** tamamlar: **\\My car is faster than yours.\\**",
  testIntro:
    "Bu test, **Karşılaştırma Sıfatları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "42-1",
        title: "Karşılaştırma Sıfatları",
        titleEn: "Comparatives",
        paragraphs: [
          "Kısa sıfatlar **\\-er\\** alır: **\\tall → taller\\**. **\\Than\\** ikinci öğeyi tanıtır: **\\Ömer is taller than Nisa.\\**",
          "Uzun sıfatlar **\\more + sıfat + than\\**: **\\more expensive than\\**. **\\Good → better\\**, **\\bad → worse\\** düzensizdir.",
          "**\\Less … than\\** daha az: **\\This book is less interesting than that one.\\** Sıfat çoğu zaman **tekil** isimden önce gelir.",
          "Aile üyelerini veya iki şehri **\\than\\** ile kıyaslayan dört cümle yaz.",
        ],
        examplesTitle: "Comparatives",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "My car is \\faster than\\ yours.",
            tr: "Arabam seninkinden hızlı.",
            note: "-er than",
          },
          {
            en: "This test is \\more difficult than\\ the last one.",
            tr: "Bu sınav son sınavdan zor.",
            note: "more … than",
          },
          {
            en: "Today is \\better\\ \\than\\ yesterday.",
            tr: "Bugün dünden iyi.",
            note: "better than",
          },
          {
            en: "Rome is \\bigger\\ \\than\\ Venice.",
            tr: "Roma Venedik'ten büyük.",
            note: "comparative",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "42-mc-1",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This test is _____ the last one.** ("Bu sınav son sınavdan zor.")',
      options: [
        "much difficult than",
        "more difficult than",
        "most difficult than",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **more difficult than**: This test is more difficult than the last one. (more … than)",
      speakText: "This test is more difficult than the last one.",
    },
    {
      id: "42-mc-2",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt: '"My car is faster than yours." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu sınav son sınavdan zor.",
        "Roma Venedik'ten büyük.",
        "Bugün dünden iyi.",
        "Arabam seninkinden hızlı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Arabam seninkinden hızlı.**",
      speakText: "My car is faster than yours.",
    },
    {
      id: "42-mc-3",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        '"Today is better than yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bugün dünden iyi.",
        "Arabam seninkinden hızlı.",
        "Bu sınav son sınavdan zor.",
        "Roma Venedik'ten büyük.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bugün dünden iyi.**",
      speakText: "Today is better than yesterday.",
    },
    {
      id: "42-mc-4",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Rome is _____ than Venice.** ("Roma Venedik\'ten büyük.")',
      options: ["more bigger", "more big", "biggest", "bigger"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **bigger**: Rome is bigger than Venice. (comparative)",
      speakText: "Rome is bigger than Venice.",
    },
    {
      id: "42-mc-5",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt: '"Rome is bigger than Venice." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu sınav son sınavdan zor.",
        "Arabam seninkinden hızlı.",
        "Roma Venedik'ten büyük.",
        "Bugün dünden iyi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Roma Venedik'ten büyük.**",
      speakText: "Rome is bigger than Venice.",
    },
    {
      id: "42-mc-6",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **My car is _____ yours.** ("Arabam seninkinden hızlı.")',
      options: [
        "more fast than",
        "faster than",
        "more faster than",
        "fastest than",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **faster than**: My car is faster than yours. (-er than)",
      speakText: "My car is faster than yours.",
    },
    {
      id: "42-mc-7",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        '"This test is more difficult than the last one." ifadesinin Türkçesi hangisidir?',
      options: [
        "Roma Venedik'ten büyük.",
        "Bu sınav son sınavdan zor.",
        "Bugün dünden iyi.",
        "Arabam seninkinden hızlı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bu sınav son sınavdan zor.**",
      speakText: "This test is more difficult than the last one.",
    },
    {
      id: "42-mc-8",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        '"Arabam seninkinden hızlı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "My car is faster than yours.",
        "My car is more fast than yours.",
        "Today is better than yesterday.",
        "My car is more faster than yours.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **My car is faster than yours.** (-er than)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "42-fb-1",
      subtopicId: "42-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This test is _____ the last one.** ("Bu sınav son sınavdan zor.")',
      answer: "more difficult than",
      acceptedAnswers: ["more difficult than"],
      explanation:
        "Doğru cevap **more difficult than**: This test is more difficult than the last one. (more … than)",
      speakText: "This test is more difficult than the last one.",
    },
    {
      id: "42-fb-2",
      subtopicId: "42-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Rome is bigger _____ Venice.** ("Roma Venedik\'ten büyük.")',
      answer: "than",
      acceptedAnswers: ["than"],
      explanation:
        "Doğru cevap **than**: Rome is bigger than Venice. (comparative)",
      speakText: "Rome is bigger than Venice.",
    },
    {
      id: "42-fb-3",
      subtopicId: "42-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **My car is _____ yours.** ("Arabam seninkinden hızlı.")',
      answer: "faster than",
      acceptedAnswers: ["faster than"],
      explanation:
        "Doğru cevap **faster than**: My car is faster than yours. (-er than)",
      speakText: "My car is faster than yours.",
    },
    {
      id: "42-fb-4",
      subtopicId: "42-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Rome is _____ than Venice.** ("Roma Venedik\'ten büyük.")',
      answer: "bigger",
      acceptedAnswers: ["bigger"],
      explanation:
        "Doğru cevap **bigger**: Rome is bigger than Venice. (comparative)",
      speakText: "Rome is bigger than Venice.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "42-tf-1",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"Today is better than yesterday." cümlesi ("Bugün dünden iyi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Today is better than yesterday.** (better than)",
      speakText: "Today is better than yesterday.",
    },
    {
      id: "42-tf-2",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"Rome is more big than Venice." cümlesi ("Roma Venedik\'ten büyük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **more big** yerine **bigger** gelmeli: Rome is bigger than Venice.",
    },
    {
      id: "42-tf-3",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"My car is faster than yours." cümlesi ("Arabam seninkinden hızlı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **My car is faster than yours.** (-er than)",
      speakText: "My car is faster than yours.",
    },
    {
      id: "42-tf-4",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"Today is more good than yesterday." cümlesi ("Bugün dünden iyi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **more good** yerine **better** gelmeli: Today is better than yesterday.",
    },
    {
      id: "42-tf-5",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"My car is more fast than yours." cümlesi ("Arabam seninkinden hızlı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **more fast than** yerine **faster than** gelmeli: My car is faster than yours.",
    },
    {
      id: "42-tf-6",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"This test is most difficult than the last one." cümlesi ("Bu sınav son sınavdan zor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **most difficult than** yerine **more difficult than** gelmeli: This test is more difficult than the last one.",
    },
  ],
  exercisesMatching: [
    {
      id: "42-match-1",
      subtopicId: "42-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Today is better than yesterday.",
          right: "Bugün dünden iyi.",
        },
        {
          left: "My car is faster than yours.",
          right: "Arabam seninkinden hızlı.",
        },
        {
          left: "Rome is bigger than Venice.",
          right: "Roma Venedik'ten büyük.",
        },
        {
          left: "This test is more difficult than the last one.",
          right: "Bu sınav son sınavdan zor.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "42-cw-1",
      subtopicId: "42-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Rome is _____ than Venice. ("Roma Venedik\'ten büyük.")',
          answer: "BIGGER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Today is better _____ yesterday. ("Bugün dünden iyi.")',
          answer: "THAN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Today is _____ than yesterday. ("Bugün dünden iyi.")',
          answer: "BETTER",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "42-listen-1",
      subtopicId: "42-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "This test is more difficult than the last one.",
      answer: "This test is more difficult than the last one.",
      acceptedAnswers: [
        "This test is more difficult than the last one.",
        "This test is more difficult than the last one",
      ],
      explanation:
        'Duyulan cümle: **This test is more difficult than the last one.** ("Bu sınav son sınavdan zor.")',
    },
    {
      id: "42-listen-2",
      subtopicId: "42-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "My car is faster than yours.",
      answer: "My car is faster than yours.",
      acceptedAnswers: [
        "My car is faster than yours.",
        "My car is faster than yours",
      ],
      explanation:
        'Duyulan cümle: **My car is faster than yours.** ("Arabam seninkinden hızlı.")',
    },
  ],
  test: [
    {
      id: "test-42-mc-1",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        '"Roma Venedik\'ten büyük." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Rome is more big than Venice.",
        "Rome is bigger than Venice.",
        "Rome is more bigger than Venice.",
        "This test is more difficult than the last one.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Rome is bigger than Venice.** (comparative)",
    },
    {
      id: "test-42-mc-2",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        '"Bu sınav son sınavdan zor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This test is most difficult than the last one.",
        "This test is more difficult than the last one.",
        "Rome is bigger than Venice.",
        "This test is much difficult than the last one.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **This test is more difficult than the last one.** (more … than)",
    },
    {
      id: "test-42-mc-3",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt: '"Bugün dünden iyi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Today is more good than yesterday.",
        "Today is gooder than yesterday.",
        "Rome is bigger than Venice.",
        "Today is better than yesterday.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Today is better than yesterday.** (better than)",
    },
    {
      id: "test-42-mc-4",
      subtopicId: "42-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Today is _____ than yesterday.** ("Bugün dünden iyi.")',
      options: ["more good", "best", "better", "gooder"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **better**: Today is better than yesterday. (better than)",
      speakText: "Today is better than yesterday.",
    },
    {
      id: "test-42-fb-1",
      subtopicId: "42-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Today is better _____ yesterday.** ("Bugün dünden iyi.")',
      answer: "than",
      acceptedAnswers: ["than"],
      explanation:
        "Doğru cevap **than**: Today is better than yesterday. (better than)",
      speakText: "Today is better than yesterday.",
    },
    {
      id: "test-42-fb-2",
      subtopicId: "42-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Today is _____ than yesterday.** ("Bugün dünden iyi.")',
      answer: "better",
      acceptedAnswers: ["better"],
      explanation:
        "Doğru cevap **better**: Today is better than yesterday. (better than)",
      speakText: "Today is better than yesterday.",
    },
    {
      id: "test-42-tf-1",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"This test is more difficult than the last one." cümlesi ("Bu sınav son sınavdan zor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **This test is more difficult than the last one.** (more … than)",
      speakText: "This test is more difficult than the last one.",
    },
    {
      id: "test-42-tf-2",
      subtopicId: "42-1",
      type: "true_false",
      prompt:
        '"Rome is bigger than Venice." cümlesi ("Roma Venedik\'ten büyük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Rome is bigger than Venice.** (comparative)",
      speakText: "Rome is bigger than Venice.",
    },
    {
      id: "test-42-listen-1",
      subtopicId: "42-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Today is better than yesterday.",
      answer: "Today is better than yesterday.",
      acceptedAnswers: [
        "Today is better than yesterday.",
        "Today is better than yesterday",
      ],
      explanation:
        'Duyulan cümle: **Today is better than yesterday.** ("Bugün dünden iyi.")',
    },
    {
      id: "test-42-listen-2",
      subtopicId: "42-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Rome is bigger than Venice.",
      answer: "Rome is bigger than Venice.",
      acceptedAnswers: [
        "Rome is bigger than Venice.",
        "Rome is bigger than Venice",
      ],
      explanation:
        'Duyulan cümle: **Rome is bigger than Venice.** ("Roma Venedik\'ten büyük.")',
    },
  ],
};
