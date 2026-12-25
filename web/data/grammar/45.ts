import type { TopicContent } from "@/data/grammar/types";

export const topicContent45: TopicContent = {
  topicId: "45",
  level: "A2",
  title: "Fazlalık ve Yeterlilik",
  titleEng: "Excess and Sufficiency",
  titleEx: "Too / Enough",
  intro:
    "**\\Too\\**, bir şeyin gereğinden fazla olduğunu söyler ve sıfattan önce gelir: **\\This coffee is too hot.\\** **\\Enough\\** ise yeterliliği anlatır ve sıfattan **sonra**, isimden **önce** durur: **\\warm enough\\**, **\\enough money\\**. **\\Very\\** ile **\\too\\** aynı şey değildir: **\\very hot\\** yalnızca çok sıcaktır, **\\too hot\\** ise içilemeyecek kadar sıcaktır.",
  testIntro:
    "Bu test, **Fazlalık ve Yeterlilik** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "45-1",
        title: "Fazlalık ve Yeterlilik",
        titleEn: "Excess and Sufficiency",
        paragraphs: [
          "**\\Too + sıfat/zarf\\** = fazla / aşırı: **\\too hot\\**, **\\too quickly\\**. Olumsuz sonuç ima eder: **\\It's too late.\\**",
          "**\\Adjective + enough\\**: **\\old enough\\**. **\\Enough + noun\\**: **\\enough money\\**. **\\Enough\\** yeterlilik bildirir.",
          "**\\Too\\**den sonra fiil gelirse **\\to + V1\\**: **\\too tired to go out\\**. **\\Enough\\**den sonra da **\\to\\** mümkün: **\\strong enough to lift it\\**.",
          "Günlük hayattan iki **too** ve iki **enough** cümlesi kur.",
        ],
        examplesTitle: "Too / enough",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The coffee is \\too\\ hot.",
            tr: "Kahve fazla sıcak.",
            note: "too + adj",
          },
          {
            en: "She's \\old enough\\ to drive.",
            tr: "Sürmek için yeterince yaşlı.",
            note: "adj + enough",
          },
          {
            en: "I don't have \\enough\\ time.",
            tr: "Yeterli zamanım yok.",
            note: "enough + noun",
          },
          {
            en: "He ran \\too\\ fast.",
            tr: "Fazla hızlı koştu.",
            note: "too + adverb",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "45-mc-1",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"She\'s old enough to drive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeterli zamanım yok.",
        "Fazla hızlı koştu.",
        "Kahve fazla sıcak.",
        "Sürmek için yeterince yaşlı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sürmek için yeterince yaşlı.**",
      speakText: "She's old enough to drive.",
    },
    {
      id: "45-mc-2",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The coffee is _____ hot.** ("Kahve fazla sıcak.")',
      options: ["enough", "too"],
      correctIndex: 1,
      explanation: "Doğru cevap **too**: The coffee is too hot. (too + adj)",
      speakText: "The coffee is too hot.",
    },
    {
      id: "45-mc-3",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I don\'t have _____ time.** ("Yeterli zamanım yok.")',
      options: ["enough", "too"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **enough**: I don't have enough time. (enough + noun)",
      speakText: "I don't have enough time.",
    },
    {
      id: "45-mc-4",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She\'s _____ to drive.** ("Sürmek için yeterince yaşlı.")',
      options: ["old enough", "old too"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **old enough**: She's old enough to drive. (adj + enough)",
      speakText: "She's old enough to drive.",
    },
    {
      id: "45-mc-5",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"He ran too fast." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kahve fazla sıcak.",
        "Fazla hızlı koştu.",
        "Sürmek için yeterince yaşlı.",
        "Yeterli zamanım yok.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Fazla hızlı koştu.**",
      speakText: "He ran too fast.",
    },
    {
      id: "45-mc-6",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"Yeterli zamanım yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The coffee is too hot.",
        "She's old enough to drive.",
        "I don't have too time.",
        "I don't have enough time.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I don't have enough time.** (enough + noun)",
    },
    {
      id: "45-mc-7",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"I don\'t have enough time." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kahve fazla sıcak.",
        "Fazla hızlı koştu.",
        "Sürmek için yeterince yaşlı.",
        "Yeterli zamanım yok.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yeterli zamanım yok.**",
      speakText: "I don't have enough time.",
    },
    {
      id: "45-mc-8",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"The coffee is too hot." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kahve fazla sıcak.",
        "Sürmek için yeterince yaşlı.",
        "Yeterli zamanım yok.",
        "Fazla hızlı koştu.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kahve fazla sıcak.**",
      speakText: "The coffee is too hot.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "45-fb-1",
      subtopicId: "45-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I don\'t have _____ time.** ("Yeterli zamanım yok.")',
      answer: "enough",
      acceptedAnswers: ["enough"],
      explanation:
        "Doğru cevap **enough**: I don't have enough time. (enough + noun)",
      speakText: "I don't have enough time.",
    },
    {
      id: "45-fb-2",
      subtopicId: "45-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **He ran _____ fast.** ("Fazla hızlı koştu.")',
      answer: "too",
      acceptedAnswers: ["too"],
      explanation: "Doğru cevap **too**: He ran too fast. (too + adverb)",
      speakText: "He ran too fast.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "45-tf-1",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"She\'s old enough to drive." cümlesi ("Sürmek için yeterince yaşlı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She's old enough to drive.** (adj + enough)",
      speakText: "She's old enough to drive.",
    },
    {
      id: "45-tf-2",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"I don\'t have too time." cümlesi ("Yeterli zamanım yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **too** yerine **enough** gelmeli: I don't have enough time.",
    },
    {
      id: "45-tf-3",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"I don\'t have enough time." cümlesi ("Yeterli zamanım yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I don't have enough time.** (enough + noun)",
      speakText: "I don't have enough time.",
    },
    {
      id: "45-tf-4",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"He ran too fast." cümlesi ("Fazla hızlı koştu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He ran too fast.** (too + adverb)",
      speakText: "He ran too fast.",
    },
    {
      id: "45-tf-5",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"She\'s old too to drive." cümlesi ("Sürmek için yeterince yaşlı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **old too** yerine **old enough** gelmeli: She's old enough to drive.",
    },
    {
      id: "45-tf-6",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"The coffee is too hot." cümlesi ("Kahve fazla sıcak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The coffee is too hot.** (too + adj)",
      speakText: "The coffee is too hot.",
    },
  ],
  exercisesMatching: [
    {
      id: "45-match-1",
      subtopicId: "45-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She's old enough to drive.",
          right: "Sürmek için yeterince yaşlı.",
        },
        {
          left: "He ran too fast.",
          right: "Fazla hızlı koştu.",
        },
        {
          left: "The coffee is too hot.",
          right: "Kahve fazla sıcak.",
        },
        {
          left: "I don't have enough time.",
          right: "Yeterli zamanım yok.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "45-listen-1",
      subtopicId: "45-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I don't have enough time.",
      answer: "I don't have enough time.",
      acceptedAnswers: [
        "I don't have enough time.",
        "I don't have enough time",
        "I do not have enough time.",
        "I do not have enough time",
      ],
      explanation:
        'Duyulan cümle: **I don\'t have enough time.** ("Yeterli zamanım yok.")',
    },
    {
      id: "45-listen-2",
      subtopicId: "45-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She's old enough to drive.",
      answer: "She's old enough to drive.",
      acceptedAnswers: [
        "She's old enough to drive.",
        "She's old enough to drive",
        "She is old enough to drive.",
        "She is old enough to drive",
      ],
      explanation:
        'Duyulan cümle: **She\'s old enough to drive.** ("Sürmek için yeterince yaşlı.")',
    },
  ],
  test: [
    {
      id: "test-45-mc-1",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He ran _____ fast.** ("Fazla hızlı koştu.")',
      options: ["enough", "too"],
      correctIndex: 1,
      explanation: "Doğru cevap **too**: He ran too fast. (too + adverb)",
      speakText: "He ran too fast.",
    },
    {
      id: "test-45-mc-2",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"Kahve fazla sıcak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The coffee is too hot.",
        "The coffee is enough hot.",
        "I don't have enough time.",
        "He ran too fast.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **The coffee is too hot.** (too + adj)",
    },
    {
      id: "test-45-mc-3",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt: '"Fazla hızlı koştu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The coffee is too hot.",
        "He ran too fast.",
        "She's old enough to drive.",
        "He ran enough fast.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **He ran too fast.** (too + adverb)",
    },
    {
      id: "test-45-mc-4",
      subtopicId: "45-1",
      type: "multiple_choice",
      prompt:
        '"Sürmek için yeterince yaşlı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She's old too to drive.",
        "I don't have enough time.",
        "She's old enough to drive.",
        "The coffee is too hot.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She's old enough to drive.** (adj + enough)",
    },
    {
      id: "test-45-fb-1",
      subtopicId: "45-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The coffee is _____ hot.** ("Kahve fazla sıcak.")',
      answer: "too",
      acceptedAnswers: ["too"],
      explanation: "Doğru cevap **too**: The coffee is too hot. (too + adj)",
      speakText: "The coffee is too hot.",
    },
    {
      id: "test-45-fb-2",
      subtopicId: "45-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She\'s _____ to drive.** ("Sürmek için yeterince yaşlı.")',
      answer: "old enough",
      acceptedAnswers: ["old enough"],
      explanation:
        "Doğru cevap **old enough**: She's old enough to drive. (adj + enough)",
      speakText: "She's old enough to drive.",
    },
    {
      id: "test-45-tf-1",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"The coffee is enough hot." cümlesi ("Kahve fazla sıcak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **enough** yerine **too** gelmeli: The coffee is too hot.",
    },
    {
      id: "test-45-tf-2",
      subtopicId: "45-1",
      type: "true_false",
      prompt:
        '"He ran enough fast." cümlesi ("Fazla hızlı koştu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **enough** yerine **too** gelmeli: He ran too fast.",
    },
    {
      id: "test-45-listen-1",
      subtopicId: "45-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He ran too fast.",
      answer: "He ran too fast.",
      acceptedAnswers: ["He ran too fast.", "He ran too fast"],
      explanation: 'Duyulan cümle: **He ran too fast.** ("Fazla hızlı koştu.")',
    },
    {
      id: "test-45-listen-2",
      subtopicId: "45-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The coffee is too hot.",
      answer: "The coffee is too hot.",
      acceptedAnswers: ["The coffee is too hot.", "The coffee is too hot"],
      explanation:
        'Duyulan cümle: **The coffee is too hot.** ("Kahve fazla sıcak.")',
    },
  ],
};
