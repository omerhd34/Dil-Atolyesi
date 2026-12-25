import type { TopicContent } from "@/data/grammar/types";

export const topicContent54: TopicContent = {
  topicId: "54",
  level: "A2",
  title: "Birinci Koşul",
  titleEng: "First Conditional",
  titleEx: "If + Present, Will, First Conditional, Real Future",
  intro:
    "Birinci koşul, gerçekleşmesi mümkün bir şartı ve gelecekteki sonucunu anlatır: **\\If it rains, we will stay at home.\\** **\\If\\** tarafında geniş zaman, sonuç tarafında **\\will\\** + yalın fiil kullanılır. Şart geleceğe ait olsa bile **\\if\\** yanında **\\will\\** kullanılmaz; **\\if it will rain\\** yaygın bir hatadır. Planlar, uyarılar ve sözler çoğu zaman bu yapıyla kurulur.",
  testIntro:
    "Bu test, **Birinci Koşul** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (3), **Doğru / Yanlış** (2) ve **Dinleme** (1). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "54-1",
        title: "Birinci Koşul",
        titleEn: "First Conditional",
        paragraphs: [
          "**\\If + present simple\\**, **\\will + V1\\**: **\\If it rains, I will stay home.\\** **\\If\\** yan cümlesi gelecek zaman almaz.",
          "Olumsuz: **\\If you don't hurry, you will miss the bus.\\** **\\If\\** ve **\\when\\** birinci koşulda yakın anlam taşıyabilir.",
          "Zarflar **\\if\\** cümlesinin başında veya ortasında olabilir; virgül kullanımına dikkat et.",
          "Üç gerçekçi plan veya uyarı cümlesi kur.",
        ],
        examplesTitle: "First conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If\\ it \\rains\\, we \\will cancel\\ the picnic.",
            tr: "Yağmur yağarsa pikniği iptal ederiz.",
            note: "if + present, will",
          },
          {
            en: "She \\will be\\ late \\if\\ she \\doesn't\\ leave now.",
            tr: "Şimdi çıkmazsa geç kalır.",
            note: "will + if",
          },
          {
            en: "\\If\\ you \\help\\ me, I \\will cook\\ dinner.",
            tr: "Yardım edersen yemeği ben yaparım.",
            note: "koşul — sonuç",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "54-mc-1",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She will be late if she _____ leave now.** ("Şimdi çıkmazsa geç kalır.")',
      options: ["don't", "isn't", "doesn't"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **doesn't**: She will be late if she doesn't leave now. (will + if)",
      speakText: "She will be late if she doesn't leave now.",
    },
    {
      id: "54-mc-2",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If it rains, we _____ the picnic.** ("Yağmur yağarsa pikniği iptal ederiz.")',
      options: [
        "will cancels",
        "will canceling",
        "will cancel",
        "will to cancel",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will cancel**: If it rains, we will cancel the picnic. (if + present, will)",
      speakText: "If it rains, we will cancel the picnic.",
    },
    {
      id: "54-mc-3",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If you _____ me, I will cook dinner.** ("Yardım edersen yemeği ben yaparım.")',
      options: ["helps", "helping", "help", "to help"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **help**: If you help me, I will cook dinner. (koşul — sonuç)",
      speakText: "If you help me, I will cook dinner.",
    },
    {
      id: "54-mc-4",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağarsa pikniği iptal ederiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If it rains, we will cancels the picnic.",
        "If it rain, we will cancel the picnic.",
        "If it rains, we will cancel the picnic.",
        "If it rains, we will to cancel the picnic.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If it rains, we will cancel the picnic.** (if + present, will)",
    },
    {
      id: "54-mc-5",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ late if she doesn\'t leave now.** ("Şimdi çıkmazsa geç kalır.")',
      options: ["will to be", "will be", "does will be", "wills be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **will be**: She will be late if she doesn't leave now. (will + if)",
      speakText: "She will be late if she doesn't leave now.",
    },
    {
      id: "54-mc-6",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        '"Şimdi çıkmazsa geç kalır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will to be late if she doesn't leave now.",
        "She will be late if she doesn't leave now.",
        "She will be late if she isn't leave now.",
        "She wills be late if she doesn't leave now.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She will be late if she doesn't leave now.** (will + if)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "54-fb-1",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If you help me, I _____ (cook) dinner.** ("Yardım edersen yemeği ben yaparım.")',
      answer: "will cook",
      acceptedAnswers: ["will cook"],
      explanation:
        "Doğru cevap **will cook**: If you help me, I will cook dinner. (koşul — sonuç)",
      speakText: "If you help me, I will cook dinner.",
    },
    {
      id: "54-fb-2",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ late if she doesn\'t leave now.** ("Şimdi çıkmazsa geç kalır.")',
      answer: "will be",
      acceptedAnswers: ["will be"],
      explanation:
        "Doğru cevap **will be**: She will be late if she doesn't leave now. (will + if)",
      speakText: "She will be late if she doesn't leave now.",
    },
    {
      id: "54-fb-3",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ it rains, we will cancel the picnic.** ("Yağmur yağarsa pikniği iptal ederiz.")',
      answer: "If",
      acceptedAnswers: ["If"],
      explanation:
        "Doğru cevap **If**: If it rains, we will cancel the picnic. (if + present, will)",
      speakText: "If it rains, we will cancel the picnic.",
    },
    {
      id: "54-fb-4",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If you _____ me, I will cook dinner.** ("Yardım edersen yemeği ben yaparım.")',
      answer: "help",
      acceptedAnswers: ["help"],
      explanation:
        "Doğru cevap **help**: If you help me, I will cook dinner. (koşul — sonuç)",
      speakText: "If you help me, I will cook dinner.",
    },
    {
      id: "54-fb-5",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you help me, I will cook dinner.** ("Yardım edersen yemeği ben yaparım.")',
      answer: "If",
      acceptedAnswers: ["If"],
      explanation:
        "Doğru cevap **If**: If you help me, I will cook dinner. (koşul — sonuç)",
      speakText: "If you help me, I will cook dinner.",
    },
    {
      id: "54-fb-6",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will be late if she _____ leave now.** ("Şimdi çıkmazsa geç kalır.")',
      answer: "doesn't",
      acceptedAnswers: ["doesn't", "does not"],
      explanation:
        "Doğru cevap **doesn't**: She will be late if she doesn't leave now. (will + if)",
      speakText: "She will be late if she doesn't leave now.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "54-tf-1",
      subtopicId: "54-1",
      type: "true_false",
      prompt:
        '"If it rains, we will cancel the picnic." cümlesi ("Yağmur yağarsa pikniği iptal ederiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If it rains, we will cancel the picnic.** (if + present, will)",
      speakText: "If it rains, we will cancel the picnic.",
    },
    {
      id: "54-tf-2",
      subtopicId: "54-1",
      type: "true_false",
      prompt:
        '"If you help me, I will to cook dinner." cümlesi ("Yardım edersen yemeği ben yaparım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will to cook** yerine **will cook** gelmeli: If you help me, I will cook dinner.",
    },
    {
      id: "54-tf-3",
      subtopicId: "54-1",
      type: "true_false",
      prompt:
        '"She will be late if she doesn\'t leave now." cümlesi ("Şimdi çıkmazsa geç kalır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She will be late if she doesn't leave now.** (will + if)",
      speakText: "She will be late if she doesn't leave now.",
    },
    {
      id: "54-tf-4",
      subtopicId: "54-1",
      type: "true_false",
      prompt:
        '"She wills be late if she doesn\'t leave now." cümlesi ("Şimdi çıkmazsa geç kalır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills be** yerine **will be** gelmeli: She will be late if she doesn't leave now.",
    },
  ],
  exercisesMatching: [
    {
      id: "54-match-1",
      subtopicId: "54-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She will be late if she doesn't leave now.",
          right: "Şimdi çıkmazsa geç kalır.",
        },
        {
          left: "If you help me, I will cook dinner.",
          right: "Yardım edersen yemeği ben yaparım.",
        },
        {
          left: "If it rains, we will cancel the picnic.",
          right: "Yağmur yağarsa pikniği iptal ederiz.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "54-cw-1",
      subtopicId: "54-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'If you _____ me, I will cook dinner. ("Yardım edersen yemeği ben yaparım.")',
          answer: "HELP",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ it rains, we will cancel the picnic. ("Yağmur yağarsa pikniği iptal ederiz.")',
          answer: "IF",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'If it _____ (rain), we will cancel the picnic. ("Yağmur yağarsa pikniği iptal ederiz.")',
          answer: "RAINS",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "54-listen-1",
      subtopicId: "54-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She will be late if she doesn't leave now.",
      answer: "She will be late if she doesn't leave now.",
      acceptedAnswers: [
        "She will be late if she doesn't leave now.",
        "She will be late if she doesn't leave now",
        "She will be late if she does not leave now.",
        "She will be late if she does not leave now",
        "She'll be late if she doesn't leave now.",
        "She'll be late if she doesn't leave now",
        "She'll be late if she does not leave now.",
        "She'll be late if she does not leave now",
      ],
      explanation:
        'Duyulan cümle: **She will be late if she doesn\'t leave now.** ("Şimdi çıkmazsa geç kalır.")',
    },
    {
      id: "54-listen-2",
      subtopicId: "54-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If you help me, I will cook dinner.",
      answer: "If you help me, I will cook dinner.",
      acceptedAnswers: [
        "If you help me, I will cook dinner.",
        "If you help me I will cook dinner.",
        "If you help me, I will cook dinner",
        "If you help me, I'll cook dinner.",
        "If you help me I'll cook dinner.",
        "If you help me, I'll cook dinner",
      ],
      explanation:
        'Duyulan cümle: **If you help me, I will cook dinner.** ("Yardım edersen yemeği ben yaparım.")',
    },
  ],
  test: [
    {
      id: "test-54-mc-1",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If you help me, I _____ dinner.** ("Yardım edersen yemeği ben yaparım.")',
      options: ["will cooking", "will to cook", "will cooks", "will cook"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will cook**: If you help me, I will cook dinner. (koşul — sonuç)",
      speakText: "If you help me, I will cook dinner.",
    },
    {
      id: "test-54-mc-2",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If it _____, we will cancel the picnic.** ("Yağmur yağarsa pikniği iptal ederiz.")',
      options: ["is rain", "raining", "rains", "rain"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **rains**: If it rains, we will cancel the picnic. (if + present, will)",
      speakText: "If it rains, we will cancel the picnic.",
    },
    {
      id: "test-54-mc-3",
      subtopicId: "54-1",
      type: "multiple_choice",
      prompt:
        '"Yardım edersen yemeği ben yaparım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If you help me, I will cook dinner.",
        "If you helps me, I will cook dinner.",
        "If you help me, I will cooks dinner.",
        "If you helping me, I will cook dinner.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If you help me, I will cook dinner.** (koşul — sonuç)",
    },
    {
      id: "test-54-fb-1",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If it rains, we _____ (cancel) the picnic.** ("Yağmur yağarsa pikniği iptal ederiz.")',
      answer: "will cancel",
      acceptedAnswers: ["will cancel"],
      explanation:
        "Doğru cevap **will cancel**: If it rains, we will cancel the picnic. (if + present, will)",
      speakText: "If it rains, we will cancel the picnic.",
    },
    {
      id: "test-54-fb-2",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will be late _____ she doesn\'t leave now.** ("Şimdi çıkmazsa geç kalır.")',
      answer: "if",
      acceptedAnswers: ["if"],
      explanation:
        "Doğru cevap **if**: She will be late if she doesn't leave now. (will + if)",
      speakText: "She will be late if she doesn't leave now.",
    },
    {
      id: "test-54-fb-3",
      subtopicId: "54-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If it _____ (rain), we will cancel the picnic.** ("Yağmur yağarsa pikniği iptal ederiz.")',
      answer: "rains",
      acceptedAnswers: ["rains"],
      explanation:
        "Doğru cevap **rains**: If it rains, we will cancel the picnic. (if + present, will)",
      speakText: "If it rains, we will cancel the picnic.",
    },
    {
      id: "test-54-tf-1",
      subtopicId: "54-1",
      type: "true_false",
      prompt:
        '"If it rain, we will cancel the picnic." cümlesi ("Yağmur yağarsa pikniği iptal ederiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **rain** yerine **rains** gelmeli: If it rains, we will cancel the picnic.",
    },
    {
      id: "test-54-tf-2",
      subtopicId: "54-1",
      type: "true_false",
      prompt:
        '"If you help me, I will cook dinner." cümlesi ("Yardım edersen yemeği ben yaparım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If you help me, I will cook dinner.** (koşul — sonuç)",
      speakText: "If you help me, I will cook dinner.",
    },
    {
      id: "test-54-listen-1",
      subtopicId: "54-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If it rains, we will cancel the picnic.",
      answer: "If it rains, we will cancel the picnic.",
      acceptedAnswers: [
        "If it rains, we will cancel the picnic.",
        "If it rains we will cancel the picnic.",
        "If it rains, we will cancel the picnic",
        "If it rains, we'll cancel the picnic.",
        "If it rains we'll cancel the picnic.",
        "If it rains, we'll cancel the picnic",
      ],
      explanation:
        'Duyulan cümle: **If it rains, we will cancel the picnic.** ("Yağmur yağarsa pikniği iptal ederiz.")',
    },
  ],
};
