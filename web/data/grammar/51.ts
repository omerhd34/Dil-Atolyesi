import type { TopicContent } from "@/data/grammar/types";

export const topicContent51: TopicContent = {
  topicId: "51",
  level: "A2",
  title: "Gerund ve Mastar – Verb + -  ing / To + Verb",
  titleEng: "Gerund and Infinitive – Verb + -  ing / To + Verb",
  titleEx: "Verb + -ing, Verb + To Infinitive, Like Doing, Want To",
  intro:
    "İngilizcede iki fiil arka arkaya geldiğinde ikincisi ya **\\-ing\\** (**gerund**) ya da **\\to\\** + fiil (**infinitive**) biçimini alır. Hangisinin geleceğini ilk fiil belirler: **\\enjoy\\** ardından **\\-ing\\**, **\\want\\** ardından **\\to\\** gelir: **\\I enjoy reading.\\**, **\\I want to read.\\** **\\Like\\** ve **\\start\\** gibi bazı fiiller ikisiyle de kullanılabilir. Edatlardan sonra ise fiil **\\-ing\\** alır: **\\good at cooking\\**.",
  testIntro:
    "Bu test, **Gerund ve Mastar – Verb + -  ing / To + Verb** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "51-1",
        title: "Gerund ve Mastar – Verb + -  ing / To + Verb",
        titleEn: "Gerund ve Infinitive – Verb + -  ing / To + Verb",
        paragraphs: [
          "**\\Like / love / hate\\** sonrası **\\-ing\\** veya **\\to\\** mümkün: **\\I like swimming.\\** / **\\I like to swim.\\** Anlam çoğu zaman yakındır.",
          "**\\Want\\**, **\\need\\**, **\\decide\\** genelde **\\to\\** alır: **\\I want to learn.\\**",
          "**\\Enjoy\\**, **\\finish\\** çoğunlukla yalnızca **\\-ing\\**: **\\She enjoys reading.\\**",
          "Beş fiil seç; hangisinin **-ing**, hangisinin **to** istediğini not et ve örnek cümle yaz.",
        ],
        examplesTitle: "Gerund & infinitive",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I enjoy \\reading\\.",
            tr: "Okumaktan hoşlanırım.",
            note: "enjoy + -ing",
          },
          {
            en: "She wants \\to travel\\.",
            tr: "Seyahat etmek istiyor.",
            note: "want + to",
          },
          {
            en: "He likes \\cooking\\.",
            tr: "Yemek yapmayı sever.",
            note: "like + -ing",
          },
          {
            en: "They decided \\to stay\\.",
            tr: "Kalmaya karar verdiler.",
            note: "decide + to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "51-mc-1",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt: '"He likes cooking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Okumaktan hoşlanırım.",
        "Yemek yapmayı sever.",
        "Seyahat etmek istiyor.",
        "Kalmaya karar verdiler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yemek yapmayı sever.**",
      speakText: "He likes cooking.",
    },
    {
      id: "51-mc-2",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Seyahat etmek istiyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She wants to travel.",
        "She wants traveling.",
        "I enjoy reading.",
        "She wants travel.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **She wants to travel.** (want + to)",
    },
    {
      id: "51-mc-3",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt: '"I enjoy reading." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek yapmayı sever.",
        "Okumaktan hoşlanırım.",
        "Seyahat etmek istiyor.",
        "Kalmaya karar verdiler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Okumaktan hoşlanırım.**",
      speakText: "I enjoy reading.",
    },
    {
      id: "51-mc-4",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She wants _____.** ("Seyahat etmek istiyor.")',
      options: ["to traveling", "travel", "traveling", "to travel"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **to travel**: She wants to travel. (want + to)",
      speakText: "She wants to travel.",
    },
    {
      id: "51-mc-5",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They decided _____.** ("Kalmaya karar verdiler.")',
      options: ["stay", "to stay", "staying", "to staying"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **to stay**: They decided to stay. (decide + to)",
      speakText: "They decided to stay.",
    },
    {
      id: "51-mc-6",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt: '"They decided to stay." ifadesinin Türkçesi hangisidir?',
      options: [
        "Seyahat etmek istiyor.",
        "Yemek yapmayı sever.",
        "Kalmaya karar verdiler.",
        "Okumaktan hoşlanırım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kalmaya karar verdiler.**",
      speakText: "They decided to stay.",
    },
    {
      id: "51-mc-7",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt: '"She wants to travel." ifadesinin Türkçesi hangisidir?',
      options: [
        "Okumaktan hoşlanırım.",
        "Kalmaya karar verdiler.",
        "Yemek yapmayı sever.",
        "Seyahat etmek istiyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Seyahat etmek istiyor.**",
      speakText: "She wants to travel.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "51-fb-1",
      subtopicId: "51-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He likes _____ (cook).** ("Yemek yapmayı sever.")',
      answer: "cooking",
      acceptedAnswers: ["cooking"],
      explanation: "Doğru cevap **cooking**: He likes cooking. (like + -ing)",
      speakText: "He likes cooking.",
    },
    {
      id: "51-fb-2",
      subtopicId: "51-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They decided _____ (stay).** ("Kalmaya karar verdiler.")',
      answer: "to stay",
      acceptedAnswers: ["to stay"],
      explanation:
        "Doğru cevap **to stay**: They decided to stay. (decide + to)",
      speakText: "They decided to stay.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "51-tf-1",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"He likes cooking." cümlesi ("Yemek yapmayı sever.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He likes cooking.** (like + -ing)",
      speakText: "He likes cooking.",
    },
    {
      id: "51-tf-2",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"They decided to stay." cümlesi ("Kalmaya karar verdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They decided to stay.** (decide + to)",
      speakText: "They decided to stay.",
    },
    {
      id: "51-tf-3",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"They decided staying." cümlesi ("Kalmaya karar verdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **staying** yerine **to stay** gelmeli: They decided to stay.",
    },
    {
      id: "51-tf-4",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"She wants traveling." cümlesi ("Seyahat etmek istiyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **traveling** yerine **to travel** gelmeli: She wants to travel.",
    },
    {
      id: "51-tf-5",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"I enjoy to read." cümlesi ("Okumaktan hoşlanırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to read** yerine **reading** gelmeli: I enjoy reading.",
    },
  ],
  exercisesMatching: [
    {
      id: "51-match-1",
      subtopicId: "51-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I enjoy reading.",
          right: "Okumaktan hoşlanırım.",
        },
        {
          left: "She wants to travel.",
          right: "Seyahat etmek istiyor.",
        },
        {
          left: "He likes cooking.",
          right: "Yemek yapmayı sever.",
        },
        {
          left: "They decided to stay.",
          right: "Kalmaya karar verdiler.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "51-listen-1",
      subtopicId: "51-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She wants to travel.",
      answer: "She wants to travel.",
      acceptedAnswers: ["She wants to travel.", "She wants to travel"],
      explanation:
        'Duyulan cümle: **She wants to travel.** ("Seyahat etmek istiyor.")',
    },
    {
      id: "51-listen-2",
      subtopicId: "51-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They decided to stay.",
      answer: "They decided to stay.",
      acceptedAnswers: ["They decided to stay.", "They decided to stay"],
      explanation:
        'Duyulan cümle: **They decided to stay.** ("Kalmaya karar verdiler.")',
    },
  ],
  test: [
    {
      id: "test-51-mc-1",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I enjoy _____.** ("Okumaktan hoşlanırım.")',
      options: ["reading", "to read", "read"],
      correctIndex: 0,
      explanation: "Doğru cevap **reading**: I enjoy reading. (enjoy + -ing)",
      speakText: "I enjoy reading.",
    },
    {
      id: "test-51-mc-2",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Okumaktan hoşlanırım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I enjoy read.",
        "I enjoy to read.",
        "I enjoy reading.",
        "He likes cooking.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I enjoy reading.** (enjoy + -ing)",
    },
    {
      id: "test-51-mc-3",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Kalmaya karar verdiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They decided staying.",
        "She wants to travel.",
        "They decided stay.",
        "They decided to stay.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **They decided to stay.** (decide + to)",
    },
    {
      id: "test-51-fb-1",
      subtopicId: "51-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She wants _____ (travel).** ("Seyahat etmek istiyor.")',
      answer: "to travel",
      acceptedAnswers: ["to travel"],
      explanation:
        "Doğru cevap **to travel**: She wants to travel. (want + to)",
      speakText: "She wants to travel.",
    },
    {
      id: "test-51-fb-2",
      subtopicId: "51-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I enjoy _____ (read).** ("Okumaktan hoşlanırım.")',
      answer: "reading",
      acceptedAnswers: ["reading"],
      explanation: "Doğru cevap **reading**: I enjoy reading. (enjoy + -ing)",
      speakText: "I enjoy reading.",
    },
    {
      id: "test-51-tf-1",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"I enjoy reading." cümlesi ("Okumaktan hoşlanırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I enjoy reading.** (enjoy + -ing)",
      speakText: "I enjoy reading.",
    },
    {
      id: "test-51-tf-2",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"She wants to travel." cümlesi ("Seyahat etmek istiyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She wants to travel.** (want + to)",
      speakText: "She wants to travel.",
    },
    {
      id: "test-51-listen-1",
      subtopicId: "51-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He likes cooking.",
      answer: "He likes cooking.",
      acceptedAnswers: ["He likes cooking.", "He likes cooking"],
      explanation:
        'Duyulan cümle: **He likes cooking.** ("Yemek yapmayı sever.")',
    },
    {
      id: "test-51-listen-2",
      subtopicId: "51-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I enjoy reading.",
      answer: "I enjoy reading.",
      acceptedAnswers: ["I enjoy reading.", "I enjoy reading"],
      explanation:
        'Duyulan cümle: **I enjoy reading.** ("Okumaktan hoşlanırım.")',
    },
  ],
};
