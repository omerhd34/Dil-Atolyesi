import type { TopicContent } from "@/data/grammar/types";

export const topicContent36: TopicContent = {
  topicId: "36",
  level: "A2",
  title: "Gelecek Zaman Yapılarının Karşılaştırılması",
  titleEng: "Future Forms",
  titleEx: "Will, Be Going To, Present Continuous For Future",
  intro:
    "İngilizcede geleceği anlatmanın birden fazla yolu vardır ve seçim, kararın ne zaman verildiğine bağlıdır. **\\Will\\** o anda alınan karar için, **\\be going to\\** önceden düşünülmüş niyet için, **Present Continuous** ise günü ve saati ayarlanmış programlar için uygundur: **\\I'll answer the phone.\\**, **\\I'm going to learn Spanish.\\**, **\\I'm meeting Nisa at six.\\** Üçü de Türkçeye çoğu zaman aynı biçimde çevrilir, aradaki fark niyet ve kesinliktedir.",
  testIntro:
    "Bu test, **Gelecek Zaman Yapılarının Karşılaştırılması** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "36-1",
        title: "Gelecek Zaman Yapılarının Karşılaştırılması",
        titleEn: "Future Forms",
        paragraphs: [
          "**\\Will\\** genelde konuşma anı **karar / söz** veya net olmayan **tahmin** için gelir: **\\I'll open the window.\\**",
          "**\\Be going to\\** önceden düşünülmüş **plan / niyet** veya gözle görülür **kanıta dayalı tahmin** taşır: **\\We're going to move house.\\**",
          "Yakın gelecekte **sabitlenmiş randevu** için **\\present continuous\\** sık kullanılır: **\\I'm meeting Ömer at six.\\** (planlanmış buluşma).",
          "Aynı olayı üç yapıyla kurmayı dene; hangi cümlenin en doğal hissettirdiğine karar ver.",
        ],
        examplesTitle: "Gelecek yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\I'll\\ answer the phone.",
            tr: "Telefona bakarım.",
            note: "will — anlık",
          },
          {
            en: "She \\is going to\\ start university.",
            tr: "Üniversiteye başlayacak.",
            note: "going to — plan",
          },
          {
            en: "They \\are flying\\ to Rome \\on Friday\\.",
            tr: "Cuma Roma'ya uçuyorlar.",
            note: "present cont. — program",
          },
          {
            en: "It \\will\\ probably be cold.",
            tr: "Muhtemelen soğuk olur.",
            note: "will — tahmin",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "36-mc-1",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They are flying to Rome _____.** ("Cuma Roma\'ya uçuyorlar.")',
      options: ["at Friday", "in Friday", "on Friday"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **on Friday**: They are flying to Rome on Friday. (present cont. — program)",
      speakText: "They are flying to Rome on Friday.",
    },
    {
      id: "36-mc-2",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt: '"I\'ll answer the phone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Telefona bakarım.",
        "Üniversiteye başlayacak.",
        "Cuma Roma'ya uçuyorlar.",
        "Muhtemelen soğuk olur.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Telefona bakarım.**",
      speakText: "I'll answer the phone.",
    },
    {
      id: "36-mc-3",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Cuma Roma\'ya uçuyorlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They are flying to Rome on Friday.",
        "They are flying to Rome in Friday.",
        "They are flying to Rome at Friday.",
        "They are fly to Rome on Friday.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **They are flying to Rome on Friday.** (present cont. — program)",
    },
    {
      id: "36-mc-4",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"She is going to start university." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cuma Roma'ya uçuyorlar.",
        "Üniversiteye başlayacak.",
        "Telefona bakarım.",
        "Muhtemelen soğuk olur.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Üniversiteye başlayacak.**",
      speakText: "She is going to start university.",
    },
    {
      id: "36-mc-5",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"They are flying to Rome on Friday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Telefona bakarım.",
        "Üniversiteye başlayacak.",
        "Cuma Roma'ya uçuyorlar.",
        "Muhtemelen soğuk olur.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Cuma Roma'ya uçuyorlar.**",
      speakText: "They are flying to Rome on Friday.",
    },
    {
      id: "36-mc-6",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt: '"It will probably be cold." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üniversiteye başlayacak.",
        "Cuma Roma'ya uçuyorlar.",
        "Muhtemelen soğuk olur.",
        "Telefona bakarım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Muhtemelen soğuk olur.**",
      speakText: "It will probably be cold.",
    },
    {
      id: "36-mc-7",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Üniversiteye başlayacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They are flying to Rome on Friday.",
        "She is going to start university.",
        "She am going to start university.",
        "She is go to start university.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She is going to start university.** (going to — plan)",
    },
    {
      id: "36-mc-8",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Muhtemelen soğuk olur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It wills probably be cold.",
        "I'll answer the phone.",
        "It will probably be cold.",
        "It will to probably be cold.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **It will probably be cold.** (will — tahmin)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "36-fb-1",
      subtopicId: "36-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They are flying to Rome _____.** ("Cuma Roma\'ya uçuyorlar.")',
      answer: "on Friday",
      acceptedAnswers: ["on Friday"],
      explanation:
        "Doğru cevap **on Friday**: They are flying to Rome on Friday. (present cont. — program)",
      speakText: "They are flying to Rome on Friday.",
    },
    {
      id: "36-fb-2",
      subtopicId: "36-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (fly) to Rome on Friday.** ("Cuma Roma\'ya uçuyorlar.")',
      answer: "are flying",
      acceptedAnswers: ["are flying"],
      explanation:
        "Doğru cevap **are flying**: They are flying to Rome on Friday. (present cont. — program)",
      speakText: "They are flying to Rome on Friday.",
    },
    {
      id: "36-fb-3",
      subtopicId: "36-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (go) start university.** ("Üniversiteye başlayacak.")',
      answer: "is going to",
      acceptedAnswers: ["is going to"],
      explanation:
        "Doğru cevap **is going to**: She is going to start university. (going to — plan)",
      speakText: "She is going to start university.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "36-tf-1",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"They are flying to Rome on Friday." cümlesi ("Cuma Roma\'ya uçuyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They are flying to Rome on Friday.** (present cont. — program)",
      speakText: "They are flying to Rome on Friday.",
    },
    {
      id: "36-tf-2",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"They are flying to Rome in Friday." cümlesi ("Cuma Roma\'ya uçuyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **in Friday** yerine **on Friday** gelmeli: They are flying to Rome on Friday.",
    },
    {
      id: "36-tf-3",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"It wills probably be cold." cümlesi ("Muhtemelen soğuk olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills** yerine **will** gelmeli: It will probably be cold.",
    },
    {
      id: "36-tf-4",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"She am going to start university." cümlesi ("Üniversiteye başlayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am going to** yerine **is going to** gelmeli: She is going to start university.",
    },
    {
      id: "36-tf-5",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"I\'ll answer the phone." cümlesi ("Telefona bakarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I'll answer the phone.** (will — anlık)",
      speakText: "I'll answer the phone.",
    },
  ],
  exercisesMatching: [
    {
      id: "36-match-1",
      subtopicId: "36-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It will probably be cold.",
          right: "Muhtemelen soğuk olur.",
        },
        {
          left: "They are flying to Rome on Friday.",
          right: "Cuma Roma'ya uçuyorlar.",
        },
        {
          left: "She is going to start university.",
          right: "Üniversiteye başlayacak.",
        },
        {
          left: "I'll answer the phone.",
          right: "Telefona bakarım.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "36-listen-1",
      subtopicId: "36-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She is going to start university.",
      answer: "She is going to start university.",
      acceptedAnswers: [
        "She is going to start university.",
        "She is going to start university",
        "She's going to start university.",
        "She's going to start university",
      ],
      explanation:
        'Duyulan cümle: **She is going to start university.** ("Üniversiteye başlayacak.")',
    },
    {
      id: "36-listen-2",
      subtopicId: "36-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I'll answer the phone.",
      answer: "I'll answer the phone.",
      acceptedAnswers: [
        "I'll answer the phone.",
        "I'll answer the phone",
        "I will answer the phone.",
        "I will answer the phone",
      ],
      explanation:
        'Duyulan cümle: **I\'ll answer the phone.** ("Telefona bakarım.")',
    },
  ],
  test: [
    {
      id: "test-36-mc-1",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ probably be cold.** ("Muhtemelen soğuk olur.")',
      options: ["will to", "does will", "wills", "will"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will**: It will probably be cold. (will — tahmin)",
      speakText: "It will probably be cold.",
    },
    {
      id: "test-36-mc-2",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ start university.** ("Üniversiteye başlayacak.")',
      options: ["are going to", "am going to", "is going to", "is go to"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is going to**: She is going to start university. (going to — plan)",
      speakText: "She is going to start university.",
    },
    {
      id: "test-36-mc-3",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ to Rome on Friday.** ("Cuma Roma\'ya uçuyorlar.")',
      options: ["are flies", "are flew", "are flying", "are fly"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **are flying**: They are flying to Rome on Friday. (present cont. — program)",
      speakText: "They are flying to Rome on Friday.",
    },
    {
      id: "test-36-fb-1",
      subtopicId: "36-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ probably be cold.** ("Muhtemelen soğuk olur.")',
      answer: "will",
      acceptedAnswers: ["will"],
      explanation:
        "Doğru cevap **will**: It will probably be cold. (will — tahmin)",
      speakText: "It will probably be cold.",
    },
    {
      id: "test-36-fb-2",
      subtopicId: "36-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ answer the phone.** ("Telefona bakarım.")',
      answer: "I'll",
      acceptedAnswers: ["I'll", "I will"],
      explanation:
        "Doğru cevap **I'll**: I'll answer the phone. (will — anlık)",
      speakText: "I'll answer the phone.",
    },
    {
      id: "test-36-tf-1",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"She is going to start university." cümlesi ("Üniversiteye başlayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She is going to start university.** (going to — plan)",
      speakText: "She is going to start university.",
    },
    {
      id: "test-36-tf-2",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"It will probably be cold." cümlesi ("Muhtemelen soğuk olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It will probably be cold.** (will — tahmin)",
      speakText: "It will probably be cold.",
    },
    {
      id: "test-36-listen-1",
      subtopicId: "36-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It will probably be cold.",
      answer: "It will probably be cold.",
      acceptedAnswers: [
        "It will probably be cold.",
        "It will probably be cold",
        "It'll probably be cold.",
        "It'll probably be cold",
      ],
      explanation:
        'Duyulan cümle: **It will probably be cold.** ("Muhtemelen soğuk olur.")',
    },
    {
      id: "test-36-listen-2",
      subtopicId: "36-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They are flying to Rome on Friday.",
      answer: "They are flying to Rome on Friday.",
      acceptedAnswers: [
        "They are flying to Rome on Friday.",
        "They are flying to Rome on Friday",
        "They're flying to Rome on Friday.",
        "They're flying to Rome on Friday",
      ],
      explanation:
        'Duyulan cümle: **They are flying to Rome on Friday.** ("Cuma Roma\'ya uçuyorlar.")',
    },
  ],
};
