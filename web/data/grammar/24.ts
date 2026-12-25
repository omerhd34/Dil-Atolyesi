import type { TopicContent } from "@/data/grammar/types";

export const topicContent24: TopicContent = {
  topicId: "24",
  level: "A1",
  title: "İstek Bildirme",
  titleEng: "Expressing Wishes",
  titleEx: "Would Like",
  intro:
    "**\\Would like\\**, «isterim, istiyorum» demenin kibar yoludur; aynı anlamdaki **\\want\\** kulağa daha doğrudan gelir. Ardından isim ya da **\\to\\** + fiil gelir: **\\I would like a coffee.\\**, **\\I'd like to pay.\\** Birine bir şey ikram ederken veya teklif ederken **\\Would you like…?\\** kullanılır. Restoranda, mağazada ve otelde en çok duyulan kalıplardan biridir.",
  testIntro:
    "Bu test, **İstek Bildirme** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "24-1",
        title: "İstek Bildirme",
        titleEn: "Expressing Wishes",
        paragraphs: [
          "**\\Would like\\** «… istiyorum / … isterim» anlamında **kibar** bir istek kurar; doğrudan **\\I want\\** yerine sosyal ortamlarda daha yaygındır. Yapı: **özne + would like + isim** veya **özne + would like + to + V1**: **\\I'd like a coffee.\\** **\\She'd like to travel.\\**",
          "Kısaltmalar konuşmada sık: **\\I'd\\**, **\\you'd\\**, **\\he'd\\**. Olumsuz **\\wouldn't like\\**, soru **\\Would you like…?\\** — teklif ve davet için ideal: **\\Would you like some tea?\\**",
          "**\\Want\\** daha doğrudan ve gündelik; **\\would like\\** aynı bağlamda yumuşatır. A1'de ikisini de tanı; restoran diyaloglarında **\\would like\\** tercih et.",
          "Kendi sipariş listeni İngilizce kur: **\\I'd like the soup and a glass of water, please.\\**",
        ],
        examplesTitle: "Would like",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\would like\\ a sandwich.",
            tr: "Bir sandviç istiyorum.",
            note: "would like + isim",
          },
          {
            en: "We \\would like\\ to sit outside.",
            tr: "Dışarıda oturmak istiyoruz.",
            note: "would like to + V1",
          },
          {
            en: "\\Would you like\\ some cake?",
            tr: "Biraz kek ister misiniz?",
            note: "kibar teklif",
          },
          {
            en: "She \\wouldn't like\\ fish.",
            tr: "Balık istemez.",
            note: "olumsuz",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "24-mc-1",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt: '"We would like to sit outside." ifadesinin Türkçesi hangisidir?',
      options: [
        "Biraz kek ister misiniz?",
        "Balık istemez.",
        "Bir sandviç istiyorum.",
        "Dışarıda oturmak istiyoruz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Dışarıda oturmak istiyoruz.**",
      speakText: "We would like to sit outside.",
    },
    {
      id: "24-mc-2",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ fish.** ("Balık istemez.")',
      options: [
        "wouldn't to like",
        "wouldn't like",
        "wouldn't liking",
        "wouldn't likes",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **wouldn't like**: She wouldn't like fish. (olumsuz)",
      speakText: "She wouldn't like fish.",
    },
    {
      id: "24-mc-3",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt: '"I would like a sandwich." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir sandviç istiyorum.",
        "Dışarıda oturmak istiyoruz.",
        "Biraz kek ister misiniz?",
        "Balık istemez.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bir sandviç istiyorum.**",
      speakText: "I would like a sandwich.",
    },
    {
      id: "24-mc-4",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt: '"Would you like some cake?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir sandviç istiyorum.",
        "Dışarıda oturmak istiyoruz.",
        "Biraz kek ister misiniz?",
        "Balık istemez.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Biraz kek ister misiniz?**",
      speakText: "Would you like some cake?",
    },
    {
      id: "24-mc-5",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt: '"Balık istemez." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She wouldn't likes fish.",
        "I would like a sandwich.",
        "She wouldn't to like fish.",
        "She wouldn't like fish.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **She wouldn't like fish.** (olumsuz)",
    },
    {
      id: "24-mc-6",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt: '"She wouldn\'t like fish." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dışarıda oturmak istiyoruz.",
        "Balık istemez.",
        "Bir sandviç istiyorum.",
        "Biraz kek ister misiniz?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Balık istemez.**",
      speakText: "She wouldn't like fish.",
    },
    {
      id: "24-mc-7",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        '"Dışarıda oturmak istiyoruz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We would to like to sit outside.",
        "She wouldn't like fish.",
        "We would like to sit outside.",
        "We would likes to sit outside.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We would like to sit outside.** (would like to + V1)",
    },
    {
      id: "24-mc-8",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ to sit outside.** ("Dışarıda oturmak istiyoruz.")',
      options: ["would likes", "would to like", "would liking", "would like"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would like**: We would like to sit outside. (would like to + V1)",
      speakText: "We would like to sit outside.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "24-fb-1",
      subtopicId: "24-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (like) to sit outside.** ("Dışarıda oturmak istiyoruz.")',
      answer: "would like",
      acceptedAnswers: ["would like"],
      explanation:
        "Doğru cevap **would like**: We would like to sit outside. (would like to + V1)",
      speakText: "We would like to sit outside.",
    },
    {
      id: "24-fb-2",
      subtopicId: "24-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (like) some cake?** ("Biraz kek ister misiniz?")',
      answer: "Would you like",
      acceptedAnswers: ["Would you like"],
      explanation:
        "Doğru cevap **Would you like**: Would you like some cake? (kibar teklif)",
      speakText: "Would you like some cake?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "24-tf-1",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"Would you likes some cake?" cümlesi ("Biraz kek ister misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Would you likes** yerine **Would you like** gelmeli: Would you like some cake?",
    },
    {
      id: "24-tf-2",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"I would to like a sandwich." cümlesi ("Bir sandviç istiyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would to like** yerine **would like** gelmeli: I would like a sandwich.",
    },
    {
      id: "24-tf-3",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"We would like to sit outside." cümlesi ("Dışarıda oturmak istiyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We would like to sit outside.** (would like to + V1)",
      speakText: "We would like to sit outside.",
    },
    {
      id: "24-tf-4",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"She wouldn\'t like fish." cümlesi ("Balık istemez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She wouldn't like fish.** (olumsuz)",
      speakText: "She wouldn't like fish.",
    },
    {
      id: "24-tf-5",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"We would to like to sit outside." cümlesi ("Dışarıda oturmak istiyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would to like** yerine **would like** gelmeli: We would like to sit outside.",
    },
    {
      id: "24-tf-6",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"She wouldn\'t to like fish." cümlesi ("Balık istemez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wouldn't to like** yerine **wouldn't like** gelmeli: She wouldn't like fish.",
    },
  ],
  exercisesMatching: [
    {
      id: "24-match-1",
      subtopicId: "24-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I would like a sandwich.",
          right: "Bir sandviç istiyorum.",
        },
        {
          left: "Would you like some cake?",
          right: "Biraz kek ister misiniz?",
        },
        {
          left: "She wouldn't like fish.",
          right: "Balık istemez.",
        },
        {
          left: "We would like to sit outside.",
          right: "Dışarıda oturmak istiyoruz.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "24-listen-1",
      subtopicId: "24-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She wouldn't like fish.",
      answer: "She wouldn't like fish.",
      acceptedAnswers: [
        "She wouldn't like fish.",
        "She wouldn't like fish",
        "She would not like fish.",
        "She would not like fish",
      ],
      explanation:
        'Duyulan cümle: **She wouldn\'t like fish.** ("Balık istemez.")',
    },
    {
      id: "24-listen-2",
      subtopicId: "24-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I would like a sandwich.",
      answer: "I would like a sandwich.",
      acceptedAnswers: [
        "I would like a sandwich.",
        "I would like a sandwich",
        "I'd like a sandwich.",
        "I'd like a sandwich",
      ],
      explanation:
        'Duyulan cümle: **I would like a sandwich.** ("Bir sandviç istiyorum.")',
    },
  ],
  test: [
    {
      id: "test-24-mc-1",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        '"Bir sandviç istiyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I would like a sandwich.",
        "I would likes a sandwich.",
        "I would to like a sandwich.",
        "We would like to sit outside.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I would like a sandwich.** (would like + isim)",
    },
    {
      id: "test-24-mc-2",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ some cake?** ("Biraz kek ister misiniz?")',
      options: [
        "Would you to like",
        "Would you likes",
        "Would you like",
        "Would you liking",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Would you like**: Would you like some cake? (kibar teklif)",
      speakText: "Would you like some cake?",
    },
    {
      id: "test-24-mc-3",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ a sandwich.** ("Bir sandviç istiyorum.")',
      options: ["would like", "would likes", "would liking", "would to like"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would like**: I would like a sandwich. (would like + isim)",
      speakText: "I would like a sandwich.",
    },
    {
      id: "test-24-mc-4",
      subtopicId: "24-1",
      type: "multiple_choice",
      prompt:
        '"Biraz kek ister misiniz?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Would you like some cake?",
        "We would like to sit outside.",
        "Would you likes some cake?",
        "Would you liking some cake?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Would you like some cake?** (kibar teklif)",
    },
    {
      id: "test-24-fb-1",
      subtopicId: "24-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (like) a sandwich.** ("Bir sandviç istiyorum.")',
      answer: "would like",
      acceptedAnswers: ["would like"],
      explanation:
        "Doğru cevap **would like**: I would like a sandwich. (would like + isim)",
      speakText: "I would like a sandwich.",
    },
    {
      id: "test-24-fb-2",
      subtopicId: "24-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She _____ (like) fish.** ("Balık istemez.")',
      answer: "wouldn't like",
      acceptedAnswers: ["wouldn't like", "would not like"],
      explanation:
        "Doğru cevap **wouldn't like**: She wouldn't like fish. (olumsuz)",
      speakText: "She wouldn't like fish.",
    },
    {
      id: "test-24-tf-1",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"Would you like some cake?" cümlesi ("Biraz kek ister misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Would you like some cake?** (kibar teklif)",
      speakText: "Would you like some cake?",
    },
    {
      id: "test-24-tf-2",
      subtopicId: "24-1",
      type: "true_false",
      prompt:
        '"I would like a sandwich." cümlesi ("Bir sandviç istiyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I would like a sandwich.** (would like + isim)",
      speakText: "I would like a sandwich.",
    },
    {
      id: "test-24-listen-1",
      subtopicId: "24-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We would like to sit outside.",
      answer: "We would like to sit outside.",
      acceptedAnswers: [
        "We would like to sit outside.",
        "We would like to sit outside",
      ],
      explanation:
        'Duyulan cümle: **We would like to sit outside.** ("Dışarıda oturmak istiyoruz.")',
    },
    {
      id: "test-24-listen-2",
      subtopicId: "24-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Would you like some cake?",
      answer: "Would you like some cake?",
      acceptedAnswers: [
        "Would you like some cake?",
        "Would you like some cake",
      ],
      explanation:
        'Duyulan cümle: **Would you like some cake?** ("Biraz kek ister misiniz?")',
    },
  ],
};
