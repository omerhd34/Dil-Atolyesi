import type { TopicContent } from "@/data/grammar/types";

export const topicContent27: TopicContent = {
  topicId: "27",
  level: "A2",
  title: "Şimdiki Zaman",
  titleEng: "Present Continuous",
  titleEx: "Am, Is, Are + V-ing, Now, At The Moment, Right Now",
  intro:
    "Şimdiki zaman (**Present Continuous**), konuşma anında ya da bu aralar süren işleri anlatır: **\\I am reading now.\\** Kalıbı **\\am / is / are\\** + fiil + **\\-ing\\** şeklindedir ve Türkçedeki **-yor** ekine karşılık gelir. **\\Now\\**, **\\right now\\** ve **\\at the moment\\** en sık eşlik eden zaman ifadeleridir. **\\-ing\\** eklenirken bazı fiillerin yazımı değişir: **\\make – making\\**, **\\run – running\\**.",
  testIntro:
    "Bu test, **Şimdiki Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "27-1",
        title: "Şimdiki Zaman",
        titleEn: "Present Continuous",
        paragraphs: [
          "**Present Continuous** «şu anda oluyor» veya «geçici bir dönemde devam ediyor» anlatır. Yapı: **özne + am/is/are + fiil-ing**: **\\I am reading.\\** **\\She is cooking.\\**",
          "**\\-ing\\** ekinde kısa kurallar: sessizle biten tek heceli fiillerde son harf çoğalır (**\\run → running\\**); **\\-e\\** düşer (**\\write → writing\\**); **\\-ie\\** → **\\-ying\\** (**\\die → dying\\**).",
          "Zaman ipuçları: **\\now\\**, **\\right now\\**, **\\at the moment\\**, **\\today\\** (bu gün boyunca). Olumsuz: **\\am not / isn't / aren't + V-ing\\**. Soru: **\\Am I…?\\** **\\Is she…?\\**",
          "Şu an ne yaptığını İngilizce söyle: **\\I'm studying English now.\\** Geniş zaman alışkanlık, şimdiki zaman «şu an» — ikisini karıştırma.",
        ],
        examplesTitle: "Şimdiki zaman",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\am\\ \\working\\ now.",
            tr: "Şu an çalışıyorum.",
            note: "am + V-ing",
          },
          {
            en: "He \\is\\ \\watching\\ TV.",
            tr: "Televizyon izliyor.",
            note: "is + V-ing",
          },
          {
            en: "They \\are\\ \\playing\\ football.",
            tr: "Futbol oynuyorlar.",
            note: "are + V-ing",
          },
          {
            en: "\\Are you\\ listening?",
            tr: "Dinliyor musun?",
            note: "soru",
          },
          {
            en: "She \\isn't\\ sleeping.",
            tr: "Uyumuyor.",
            note: "olumsuz",
          },
          {
            en: "\\At the moment\\, we are waiting.",
            tr: "Şu an bekliyoruz.",
            note: "zaman ifadesi",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "27-mc-1",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"She isn\'t sleeping." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dinliyor musun?",
        "Uyumuyor.",
        "Şu an çalışıyorum.",
        "Şu an bekliyoruz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Uyumuyor.**",
      speakText: "She isn't sleeping.",
    },
    {
      id: "27-mc-2",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"I am working now." ifadesinin Türkçesi hangisidir?',
      options: [
        "Şu an bekliyoruz.",
        "Uyumuyor.",
        "Dinliyor musun?",
        "Şu an çalışıyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Şu an çalışıyorum.**",
      speakText: "I am working now.",
    },
    {
      id: "27-mc-3",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Dinliyor musun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Are you listening?",
        "She isn't sleeping.",
        "Are your listening?",
        "Are yours listening?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Are you listening?** (soru)",
    },
    {
      id: "27-mc-4",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"They are playing football." ifadesinin Türkçesi hangisidir?',
      options: [
        "Televizyon izliyor.",
        "Dinliyor musun?",
        "Futbol oynuyorlar.",
        "Şu an bekliyoruz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Futbol oynuyorlar.**",
      speakText: "They are playing football.",
    },
    {
      id: "27-mc-5",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He is _____ TV.** ("Televizyon izliyor.")',
      options: ["watching", "watch", "watches"],
      correctIndex: 0,
      explanation: "Doğru cevap **watching**: He is watching TV. (is + V-ing)",
      speakText: "He is watching TV.",
    },
    {
      id: "27-mc-6",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Uyumuyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She aren't sleeping.",
        "I am working now.",
        "She isn't sleeping.",
        "She doesn't sleeping.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She isn't sleeping.** (olumsuz)",
    },
    {
      id: "27-mc-7",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ sleeping.** ("Uyumuyor.")',
      options: ["isn't", "doesn't", "don't", "aren't"],
      correctIndex: 0,
      explanation: "Doğru cevap **isn't**: She isn't sleeping. (olumsuz)",
      speakText: "She isn't sleeping.",
    },
    {
      id: "27-mc-8",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I am _____ now.** ("Şu an çalışıyorum.")',
      options: ["working", "works", "work"],
      correctIndex: 0,
      explanation: "Doğru cevap **working**: I am working now. (am + V-ing)",
      speakText: "I am working now.",
    },
    {
      id: "27-mc-9",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Are you listening?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Dinliyor musun?",
        "Şu an çalışıyorum.",
        "Şu an bekliyoruz.",
        "Televizyon izliyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Dinliyor musun?**",
      speakText: "Are you listening?",
    },
    {
      id: "27-mc-10",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        '"At the moment, we are waiting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Futbol oynuyorlar.",
        "Dinliyor musun?",
        "Uyumuyor.",
        "Şu an bekliyoruz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Şu an bekliyoruz.**",
      speakText: "At the moment, we are waiting.",
    },
    {
      id: "27-mc-11",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"He is watching TV." ifadesinin Türkçesi hangisidir?',
      options: [
        "Uyumuyor.",
        "Şu an çalışıyorum.",
        "Televizyon izliyor.",
        "Dinliyor musun?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Televizyon izliyor.**",
      speakText: "He is watching TV.",
    },
    {
      id: "27-mc-12",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Şu an çalışıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I are working now.",
        "I is working now.",
        "I am working now.",
        "I am works now.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I am working now.** (am + V-ing)",
    },
    {
      id: "27-mc-13",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, we are waiting.** ("Şu an bekliyoruz.")',
      options: [
        "At the moment",
        "On the moment",
        "At an moment",
        "In the moment",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **At the moment**: At the moment, we are waiting. (zaman ifadesi)",
      speakText: "At the moment, we are waiting.",
    },
    {
      id: "27-mc-14",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ working now.** ("Şu an çalışıyorum.")',
      options: ["is", "are", "am", "be"],
      correctIndex: 2,
      explanation: "Doğru cevap **am**: I am working now. (am + V-ing)",
      speakText: "I am working now.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "27-fb-1",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ listening?** ("Dinliyor musun?")',
      answer: "Are you",
      acceptedAnswers: ["Are you"],
      explanation: "Doğru cevap **Are you**: Are you listening? (soru)",
      speakText: "Are you listening?",
    },
    {
      id: "27-fb-2",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He is _____ (watch) TV.** ("Televizyon izliyor.")',
      answer: "watching",
      acceptedAnswers: ["watching"],
      explanation: "Doğru cevap **watching**: He is watching TV. (is + V-ing)",
      speakText: "He is watching TV.",
    },
    {
      id: "27-fb-3",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They are _____ (play) football.** ("Futbol oynuyorlar.")',
      answer: "playing",
      acceptedAnswers: ["playing"],
      explanation:
        "Doğru cevap **playing**: They are playing football. (are + V-ing)",
      speakText: "They are playing football.",
    },
    {
      id: "27-fb-4",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She _____ (be) sleeping.** ("Uyumuyor.")',
      answer: "isn't",
      acceptedAnswers: ["isn't", "is not"],
      explanation: "Doğru cevap **isn't**: She isn't sleeping. (olumsuz)",
      speakText: "She isn't sleeping.",
    },
    {
      id: "27-fb-5",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I am _____ (work) now.** ("Şu an çalışıyorum.")',
      answer: "working",
      acceptedAnswers: ["working"],
      explanation: "Doğru cevap **working**: I am working now. (am + V-ing)",
      speakText: "I am working now.",
    },
    {
      id: "27-fb-6",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (be) working now.** ("Şu an çalışıyorum.")',
      answer: "am",
      acceptedAnswers: ["am"],
      explanation: "Doğru cevap **am**: I am working now. (am + V-ing)",
      speakText: "I am working now.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "27-tf-1",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"Are your listening?" cümlesi ("Dinliyor musun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Are your** yerine **Are you** gelmeli: Are you listening?",
    },
    {
      id: "27-tf-2",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"They are play football." cümlesi ("Futbol oynuyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **play** yerine **playing** gelmeli: They are playing football.",
    },
    {
      id: "27-tf-3",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"She isn\'t sleeping." cümlesi ("Uyumuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She isn't sleeping.** (olumsuz)",
      speakText: "She isn't sleeping.",
    },
    {
      id: "27-tf-4",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"In the moment, we are waiting." cümlesi ("Şu an bekliyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **In the moment** yerine **At the moment** gelmeli: At the moment, we are waiting.",
    },
    {
      id: "27-tf-5",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"She aren\'t sleeping." cümlesi ("Uyumuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **aren't** yerine **isn't** gelmeli: She isn't sleeping.",
    },
    {
      id: "27-tf-6",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"I am working now." cümlesi ("Şu an çalışıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I am working now.** (am + V-ing)",
      speakText: "I am working now.",
    },
    {
      id: "27-tf-7",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"He am watching TV." cümlesi ("Televizyon izliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **am** yerine **is** gelmeli: He is watching TV.",
    },
    {
      id: "27-tf-8",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"I is working now." cümlesi ("Şu an çalışıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **is** yerine **am** gelmeli: I am working now.",
    },
  ],
  exercisesMatching: [
    {
      id: "27-match-1",
      subtopicId: "27-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
      ],
    },
    {
      id: "27-match-2",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
      ],
    },
    {
      id: "27-match-3",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
      ],
    },
    {
      id: "27-match-4",
      subtopicId: "27-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
      ],
    },
    {
      id: "27-match-5",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
      ],
    },
    {
      id: "27-match-6",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
      ],
    },
    {
      id: "27-match-7",
      subtopicId: "27-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
      ],
    },
    {
      id: "27-match-8",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
      ],
    },
    {
      id: "27-match-9",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
      ],
    },
    {
      id: "27-match-10",
      subtopicId: "27-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
      ],
    },
    {
      id: "27-match-11",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
      ],
    },
    {
      id: "27-match-12",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
      ],
    },
    {
      id: "27-match-13",
      subtopicId: "27-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
      ],
    },
    {
      id: "27-match-14",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is watching TV.",
          right: "Televizyon izliyor.",
        },
        {
          left: "She isn't sleeping.",
          right: "Uyumuyor.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
      ],
    },
    {
      id: "27-match-15",
      subtopicId: "27-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "At the moment, we are waiting.",
          right: "Şu an bekliyoruz.",
        },
        {
          left: "Are you listening?",
          right: "Dinliyor musun?",
        },
        {
          left: "I am working now.",
          right: "Şu an çalışıyorum.",
        },
        {
          left: "They are playing football.",
          right: "Futbol oynuyorlar.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "27-cw-1",
      subtopicId: "27-1",
      type: "crossword",
      rows: 6,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'They _____ (be) playing football. ("Futbol oynuyorlar.")',
          answer: "ARE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He _____ (be) watching TV. ("Televizyon izliyor.")',
          answer: "IS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'He is _____ (watch) TV. ("Televizyon izliyor.")',
          answer: "WATCHING",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I am _____ (work) now. ("Şu an çalışıyorum.")',
          answer: "WORKING",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'They are _____ (play) football. ("Futbol oynuyorlar.")',
          answer: "PLAYING",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'I _____ (be) working now. ("Şu an çalışıyorum.")',
          answer: "AM",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "27-listen-1",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She isn't sleeping.",
      answer: "She isn't sleeping.",
      acceptedAnswers: [
        "She isn't sleeping.",
        "She isn't sleeping",
        "She is not sleeping.",
        "She is not sleeping",
        "She's not sleeping.",
        "She's not sleeping",
      ],
      explanation: 'Duyulan cümle: **She isn\'t sleeping.** ("Uyumuyor.")',
    },
    {
      id: "27-listen-2",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He is watching TV.",
      answer: "He is watching TV.",
      acceptedAnswers: [
        "He is watching TV.",
        "He is watching TV",
        "He's watching TV.",
        "He's watching TV",
      ],
      explanation:
        'Duyulan cümle: **He is watching TV.** ("Televizyon izliyor.")',
    },
    {
      id: "27-listen-3",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They are playing football.",
      answer: "They are playing football.",
      acceptedAnswers: [
        "They are playing football.",
        "They are playing football",
        "They're playing football.",
        "They're playing football",
      ],
      explanation:
        'Duyulan cümle: **They are playing football.** ("Futbol oynuyorlar.")',
    },
    {
      id: "27-listen-4",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Are you listening?",
      answer: "Are you listening?",
      acceptedAnswers: ["Are you listening?", "Are you listening"],
      explanation: 'Duyulan cümle: **Are you listening?** ("Dinliyor musun?")',
    },
  ],
  test: [
    {
      id: "test-27-mc-1",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Şu an bekliyoruz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "In the moment, we are waiting.",
        "Are you listening?",
        "At the moment, we are waiting.",
        "At an moment, we are waiting.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **At the moment, we are waiting.** (zaman ifadesi)",
    },
    {
      id: "test-27-mc-2",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Futbol oynuyorlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They is playing football.",
        "They are play football.",
        "They are plays football.",
        "They are playing football.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **They are playing football.** (are + V-ing)",
    },
    {
      id: "test-27-mc-3",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ listening?** ("Dinliyor musun?")',
      options: ["Are you", "Are yours", "Are yourself", "Are your"],
      correctIndex: 0,
      explanation: "Doğru cevap **Are you**: Are you listening? (soru)",
      speakText: "Are you listening?",
    },
    {
      id: "test-27-mc-4",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ playing football.** ("Futbol oynuyorlar.")',
      options: ["be", "are", "am", "is"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **are**: They are playing football. (are + V-ing)",
      speakText: "They are playing football.",
    },
    {
      id: "test-27-mc-5",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Televizyon izliyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He is watching TV.",
        "He is watch TV.",
        "He am watching TV.",
        "He are watching TV.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He is watching TV.** (is + V-ing)",
    },
    {
      id: "test-27-mc-6",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They are _____ football.** ("Futbol oynuyorlar.")',
      options: ["plays", "playing", "play"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **playing**: They are playing football. (are + V-ing)",
      speakText: "They are playing football.",
    },
    {
      id: "test-27-mc-7",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ watching TV.** ("Televizyon izliyor.")',
      options: ["be", "am", "is", "are"],
      correctIndex: 2,
      explanation: "Doğru cevap **is**: He is watching TV. (is + V-ing)",
      speakText: "He is watching TV.",
    },
    {
      id: "test-27-fb-1",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, we are waiting.** ("Şu an bekliyoruz.")',
      answer: "At the moment",
      acceptedAnswers: ["At the moment"],
      explanation:
        "Doğru cevap **At the moment**: At the moment, we are waiting. (zaman ifadesi)",
      speakText: "At the moment, we are waiting.",
    },
    {
      id: "test-27-fb-2",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (be) playing football.** ("Futbol oynuyorlar.")',
      answer: "are",
      acceptedAnswers: ["are"],
      explanation:
        "Doğru cevap **are**: They are playing football. (are + V-ing)",
      speakText: "They are playing football.",
    },
    {
      id: "test-27-fb-3",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (be) watching TV.** ("Televizyon izliyor.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation: "Doğru cevap **is**: He is watching TV. (is + V-ing)",
      speakText: "He is watching TV.",
    },
    {
      id: "test-27-tf-1",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"They are playing football." cümlesi ("Futbol oynuyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They are playing football.** (are + V-ing)",
      speakText: "They are playing football.",
    },
    {
      id: "test-27-tf-2",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"He is watching TV." cümlesi ("Televizyon izliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He is watching TV.** (is + V-ing)",
      speakText: "He is watching TV.",
    },
    {
      id: "test-27-tf-3",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"At the moment, we are waiting." cümlesi ("Şu an bekliyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **At the moment, we are waiting.** (zaman ifadesi)",
      speakText: "At the moment, we are waiting.",
    },
    {
      id: "test-27-tf-4",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"Are you listening?" cümlesi ("Dinliyor musun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Are you listening?** (soru)",
      speakText: "Are you listening?",
    },
    {
      id: "test-27-listen-1",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "At the moment, we are waiting.",
      answer: "At the moment, we are waiting.",
      acceptedAnswers: [
        "At the moment, we are waiting.",
        "At the moment we are waiting.",
        "At the moment, we are waiting",
        "At the moment, we're waiting.",
        "At the moment we're waiting.",
        "At the moment, we're waiting",
      ],
      explanation:
        'Duyulan cümle: **At the moment, we are waiting.** ("Şu an bekliyoruz.")',
    },
    {
      id: "test-27-listen-2",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I am working now.",
      answer: "I am working now.",
      acceptedAnswers: [
        "I am working now.",
        "I am working now",
        "I'm working now.",
        "I'm working now",
      ],
      explanation:
        'Duyulan cümle: **I am working now.** ("Şu an çalışıyorum.")',
    },
  ],
};
