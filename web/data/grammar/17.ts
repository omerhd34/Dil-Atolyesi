import type { TopicContent } from "@/data/grammar/types";

export const topicContent17: TopicContent = {
  topicId: "17",
  level: "A1",
  title: "Sıklık Zarfları",
  titleEng: "Adverbs of Frequency",
  titleEx: "Always, Usually, Often, Sometimes, Rarely, Never",
  intro:
    "Sıklık zarfları bir işin ne kadar sık yapıldığını söyler. En sıktan hiçe doğru şöyle sıralanır: **\\always\\** (her zaman), **\\usually\\** (genellikle), **\\often\\** (sık sık), **\\sometimes\\** (bazen), **\\rarely\\** (nadiren), **\\never\\** (asla). Genellikle ana fiilden önce, **\\to be\\** fiilinden sonra gelirler: **\\I always walk.\\**, **\\She is never late.\\** **\\Never\\** zaten olumsuz olduğu için cümleye ayrıca **\\not\\** eklenmez.",
  testIntro:
    "Bu test, **Sıklık Zarfları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "17-1",
        title: "Sıklık Zarfları",
        titleEn: "Adverbs of Frequency",
        paragraphs: [
          "Sıklık zarfları bir eylemin **ne kadar sık** yapıldığını gösterir. Aşağıdaki piramit **\\always\\** (her zaman) ile **\\never\\** (hiç) arasındaki yaklaşık sırayı özetler; üst katmanlar daha yüksek sıklık demektir.",
          "Geniş zaman cümlelerinde **\\be\\** dışındaki fiillerle zarf çoğu zaman **özne ile fiil arasında** durur: **\\I often read books.\\** **\\Nisa usually cooks dinner.\\** **\\Be\\** fiiliyle zarf **be'den sonra** gelir: **\\Ömer is always late.\\**",
          "**\\Always\\** %100'e yakın, **\\usually\\** çoğu zaman, **\\often\\** sık sık, **\\sometimes\\** bazen, **\\hardly ever\\** neredeyse hiç, **\\never\\** asla anlamına gelir. **\\Never\\** olumsuz anlam taşır; çifte olumsuz yapma: **\\I never smoke.\\** ( **\\I don't never…\\** yanlış).",
          "Kendi alışkanlıklarını bu zarflarla sırala; en sıktan en nadire. Piramitteki yüzdeler rehberdir — günlük dilde kesin matematik bekleme.",
        ],
        visual: "adverbsOfFrequency",
        examplesTitle: "İşlenecek kalıplar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Açıklama",
        },
        examples: [
          {
            en: "I \\always\\ brush my teeth.",
            tr: "Dişlerimi her zaman fırçalarım.",
            note: "always — %100",
          },
          {
            en: "We \\usually\\ have breakfast at eight.",
            tr: "Genelde sekizde kahvaltı ederiz.",
            note: "usually",
          },
          {
            en: "Nisa \\often\\ goes jogging.",
            tr: "Nisa sık sık koşuya çıkar.",
            note: "often",
          },
          {
            en: "They \\sometimes\\ watch films.",
            tr: "Bazen film izlerler.",
            note: "sometimes",
          },
          {
            en: "Ömer \\hardly ever\\ eats fast food.",
            tr: "Ömer neredeyse hiç fast food yemez.",
            note: "hardly ever",
          },
          {
            en: "I \\never\\ drink coffee.",
            tr: "Asla kahve içmem.",
            note: "never",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "17-mc-1",
      subtopicId: "17-1",
      type: "multiple_choice",
      prompt: '"I never drink coffee." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nisa sık sık koşuya çıkar.",
        "Bazen film izlerler.",
        "Ömer neredeyse hiç fast food yemez.",
        "Asla kahve içmem.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Asla kahve içmem.**",
      speakText: "I never drink coffee.",
    },
    {
      id: "17-mc-2",
      subtopicId: "17-1",
      type: "multiple_choice",
      prompt: '"Nisa often goes jogging." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nisa sık sık koşuya çıkar.",
        "Ömer neredeyse hiç fast food yemez.",
        "Asla kahve içmem.",
        "Dişlerimi her zaman fırçalarım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Nisa sık sık koşuya çıkar.**",
      speakText: "Nisa often goes jogging.",
    },
    {
      id: "17-mc-3",
      subtopicId: "17-1",
      type: "multiple_choice",
      prompt: '"I always brush my teeth." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dişlerimi her zaman fırçalarım.",
        "Genelde sekizde kahvaltı ederiz.",
        "Nisa sık sık koşuya çıkar.",
        "Bazen film izlerler.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Dişlerimi her zaman fırçalarım.**",
      speakText: "I always brush my teeth.",
    },
    {
      id: "17-mc-4",
      subtopicId: "17-1",
      type: "multiple_choice",
      prompt: '"They sometimes watch films." ifadesinin Türkçesi hangisidir?',
      options: [
        "Genelde sekizde kahvaltı ederiz.",
        "Bazen film izlerler.",
        "Asla kahve içmem.",
        "Dişlerimi her zaman fırçalarım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bazen film izlerler.**",
      speakText: "They sometimes watch films.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "17-fb-1",
      subtopicId: "17-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Ömer _____ eats fast food.** ("Ömer neredeyse hiç fast food yemez.")',
      answer: "hardly ever",
      acceptedAnswers: ["hardly ever"],
      explanation:
        "Doğru cevap **hardly ever**: Ömer hardly ever eats fast food. (hardly ever)",
      speakText: "Ömer hardly ever eats fast food.",
    },
    {
      id: "17-fb-2",
      subtopicId: "17-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ drink coffee.** ("Asla kahve içmem.")',
      answer: "never",
      acceptedAnswers: ["never"],
      explanation: "Doğru cevap **never**: I never drink coffee. (never)",
      speakText: "I never drink coffee.",
    },
    {
      id: "17-fb-3",
      subtopicId: "17-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ brush my teeth.** ("Dişlerimi her zaman fırçalarım.")',
      answer: "always",
      acceptedAnswers: ["always"],
      explanation:
        "Doğru cevap **always**: I always brush my teeth. (always — %100)",
      speakText: "I always brush my teeth.",
    },
    {
      id: "17-fb-4",
      subtopicId: "17-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ have breakfast at eight.** ("Genelde sekizde kahvaltı ederiz.")',
      answer: "usually",
      acceptedAnswers: ["usually"],
      explanation:
        "Doğru cevap **usually**: We usually have breakfast at eight. (usually)",
      speakText: "We usually have breakfast at eight.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "17-tf-1",
      subtopicId: "17-1",
      type: "true_false",
      prompt:
        '"Ömer hardly ever eats fast food." cümlesi ("Ömer neredeyse hiç fast food yemez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Ömer hardly ever eats fast food.** (hardly ever)",
      speakText: "Ömer hardly ever eats fast food.",
    },
    {
      id: "17-tf-2",
      subtopicId: "17-1",
      type: "true_false",
      prompt:
        '"We usually have breakfast at eight." cümlesi ("Genelde sekizde kahvaltı ederiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We usually have breakfast at eight.** (usually)",
      speakText: "We usually have breakfast at eight.",
    },
    {
      id: "17-tf-3",
      subtopicId: "17-1",
      type: "true_false",
      prompt:
        '"I never drink coffee." cümlesi ("Asla kahve içmem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I never drink coffee.** (never)",
      speakText: "I never drink coffee.",
    },
    {
      id: "17-tf-4",
      subtopicId: "17-1",
      type: "true_false",
      prompt:
        '"Nisa often goes jogging." cümlesi ("Nisa sık sık koşuya çıkar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Nisa often goes jogging.** (often)",
      speakText: "Nisa often goes jogging.",
    },
  ],
  exercisesMatching: [
    {
      id: "17-match-1",
      subtopicId: "17-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
      ],
    },
    {
      id: "17-match-2",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
      ],
    },
    {
      id: "17-match-3",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
      ],
    },
    {
      id: "17-match-4",
      subtopicId: "17-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
      ],
    },
    {
      id: "17-match-5",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
      ],
    },
    {
      id: "17-match-6",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
      ],
    },
    {
      id: "17-match-7",
      subtopicId: "17-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
      ],
    },
    {
      id: "17-match-8",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
      ],
    },
    {
      id: "17-match-9",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
      ],
    },
    {
      id: "17-match-10",
      subtopicId: "17-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
      ],
    },
    {
      id: "17-match-11",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
      ],
    },
    {
      id: "17-match-12",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
      ],
    },
    {
      id: "17-match-13",
      subtopicId: "17-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
        {
          left: "We usually have breakfast at eight.",
          right: "Genelde sekizde kahvaltı ederiz.",
        },
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "Ömer hardly ever eats fast food.",
          right: "Ömer neredeyse hiç fast food yemez.",
        },
      ],
    },
    {
      id: "17-match-14",
      subtopicId: "17-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I never drink coffee.",
          right: "Asla kahve içmem.",
        },
        {
          left: "They sometimes watch films.",
          right: "Bazen film izlerler.",
        },
        {
          left: "Nisa often goes jogging.",
          right: "Nisa sık sık koşuya çıkar.",
        },
        {
          left: "I always brush my teeth.",
          right: "Dişlerimi her zaman fırçalarım.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "17-cw-1",
      subtopicId: "17-1",
      type: "crossword",
      rows: 5,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'They _____ watch films. ("Bazen film izlerler.")',
          answer: "SOMETIMES",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I _____ brush my teeth. ("Dişlerimi her zaman fırçalarım.")',
          answer: "ALWAYS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I _____ drink coffee. ("Asla kahve içmem.")',
          answer: "NEVER",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Nisa _____ goes jogging. ("Nisa sık sık koşuya çıkar.")',
          answer: "OFTEN",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'We _____ have breakfast at eight. ("Genelde sekizde kahvaltı ederiz.")',
          answer: "USUALLY",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "17-listen-1",
      subtopicId: "17-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Nisa often goes jogging.",
      answer: "Nisa often goes jogging.",
      acceptedAnswers: ["Nisa often goes jogging.", "Nisa often goes jogging"],
      explanation:
        'Duyulan cümle: **Nisa often goes jogging.** ("Nisa sık sık koşuya çıkar.")',
    },
    {
      id: "17-listen-2",
      subtopicId: "17-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I always brush my teeth.",
      answer: "I always brush my teeth.",
      acceptedAnswers: ["I always brush my teeth.", "I always brush my teeth"],
      explanation:
        'Duyulan cümle: **I always brush my teeth.** ("Dişlerimi her zaman fırçalarım.")',
    },
    {
      id: "17-listen-3",
      subtopicId: "17-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Ömer hardly ever eats fast food.",
      answer: "Ömer hardly ever eats fast food.",
      acceptedAnswers: [
        "Ömer hardly ever eats fast food.",
        "Omer hardly ever eats fast food.",
        "Ömer hardly ever eats fast food",
      ],
      explanation:
        'Duyulan cümle: **Ömer hardly ever eats fast food.** ("Ömer neredeyse hiç fast food yemez.")',
    },
    {
      id: "17-listen-4",
      subtopicId: "17-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I never drink coffee.",
      answer: "I never drink coffee.",
      acceptedAnswers: ["I never drink coffee.", "I never drink coffee"],
      explanation:
        'Duyulan cümle: **I never drink coffee.** ("Asla kahve içmem.")',
    },
  ],
  test: [
    {
      id: "test-17-mc-1",
      subtopicId: "17-1",
      type: "multiple_choice",
      prompt:
        '"We usually have breakfast at eight." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bazen film izlerler.",
        "Ömer neredeyse hiç fast food yemez.",
        "Nisa sık sık koşuya çıkar.",
        "Genelde sekizde kahvaltı ederiz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Genelde sekizde kahvaltı ederiz.**",
      speakText: "We usually have breakfast at eight.",
    },
    {
      id: "test-17-mc-2",
      subtopicId: "17-1",
      type: "multiple_choice",
      prompt:
        '"Ömer hardly ever eats fast food." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nisa sık sık koşuya çıkar.",
        "Asla kahve içmem.",
        "Genelde sekizde kahvaltı ederiz.",
        "Ömer neredeyse hiç fast food yemez.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Ömer neredeyse hiç fast food yemez.**",
      speakText: "Ömer hardly ever eats fast food.",
    },
    {
      id: "test-17-fb-1",
      subtopicId: "17-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ watch films.** ("Bazen film izlerler.")',
      answer: "sometimes",
      acceptedAnswers: ["sometimes"],
      explanation:
        "Doğru cevap **sometimes**: They sometimes watch films. (sometimes)",
      speakText: "They sometimes watch films.",
    },
    {
      id: "test-17-fb-2",
      subtopicId: "17-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Nisa _____ goes jogging.** ("Nisa sık sık koşuya çıkar.")',
      answer: "often",
      acceptedAnswers: ["often"],
      explanation: "Doğru cevap **often**: Nisa often goes jogging. (often)",
      speakText: "Nisa often goes jogging.",
    },
    {
      id: "test-17-tf-1",
      subtopicId: "17-1",
      type: "true_false",
      prompt:
        '"They sometimes watch films." cümlesi ("Bazen film izlerler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They sometimes watch films.** (sometimes)",
      speakText: "They sometimes watch films.",
    },
    {
      id: "test-17-tf-2",
      subtopicId: "17-1",
      type: "true_false",
      prompt:
        '"I always brush my teeth." cümlesi ("Dişlerimi her zaman fırçalarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I always brush my teeth.** (always — %100)",
      speakText: "I always brush my teeth.",
    },
    {
      id: "test-17-listen-1",
      subtopicId: "17-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They sometimes watch films.",
      answer: "They sometimes watch films.",
      acceptedAnswers: [
        "They sometimes watch films.",
        "They sometimes watch films",
      ],
      explanation:
        'Duyulan cümle: **They sometimes watch films.** ("Bazen film izlerler.")',
    },
    {
      id: "test-17-listen-2",
      subtopicId: "17-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We usually have breakfast at eight.",
      answer: "We usually have breakfast at eight.",
      acceptedAnswers: [
        "We usually have breakfast at eight.",
        "We usually have breakfast at eight",
      ],
      explanation:
        'Duyulan cümle: **We usually have breakfast at eight.** ("Genelde sekizde kahvaltı ederiz.")',
    },
  ],
};
