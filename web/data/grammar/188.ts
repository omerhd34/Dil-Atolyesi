import type { TopicContent } from "@/data/grammar/types";

export const topicContent188: TopicContent = {
  topicId: "188",
  level: "C2",
  title: "Öne Taşıma ve Odaklama",
  titleEng: "Advanced Fronting and Focus",
  titleEx: "Focus, End-Focus, Prominence",
  intro:
    "İngilizce cümlede vurgu doğal olarak sona düşer; en yeni ve en önemli bilgi genellikle oradadır. Buna **end-focus** denir. **\\He gave Nisa a book\\** ile **\\He gave a book to Nisa\\** aynı olayı anlatır, ama ilki kitabı, ikincisi kişiyi öne çıkarır. Başa taşınan öge ise konuyu ya da karşıtlığı belirler. Edilgen, cleft ve devrik yapılar bu düzeni bilinçli kurmanın araçlarıdır.",
  testIntro:
    "Bu test, **Öne Taşıma ve Odaklama** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "188-1",
        title: "Öne Taşıma ve Odaklama",
        titleEn: "Advanced Fronting and Focus",
        paragraphs: [
          "**Öne Taşıma ve Odaklama** **\\Focus\\**, **\\End-Focus\\**, **\\Prominence\\** dinleyicinin bildiği ve yeni bilgiyi ayırır.",
          "**\\Given\\** ve **\\New\\** bilgi sırası cümle sonunda yeni bilgiyle biter ( **\\End-Focus\\** ). **\\Focus\\** ve **\\Prominence\\** vurgu araçlarıyla birleşir.",
          "**\\Theme\\** cümle başında konuyu sabitler; Türkçe SOV akışıyla karşılaştır.",
          "Aynı olayı iki cümleyle ver: birinde **\\Focus\\** önce, diğerinde **\\new\\** bilgi sonda.",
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
            en: "The \\focus\\ of the meeting was safety.",
            tr: "Toplantının odağı güvenlikti.",
            note: "Focus",
          },
          {
            en: "Place \\focus\\ on verbs, not only nouns.",
            tr: "Yalnızca isimlere değil fiillere odaklan.",
            note: "Focus",
          },
          {
            en: "\\End-focus\\ places new information at the sentence end.",
            tr: "Son odak yeni bilgiyi cümle sonuna koyar.",
            note: "End-Focus",
          },
          {
            en: "\\End-focus\\ explains why passive is common in reports.",
            tr: "Son odak raporlarda pasifi yaygınlaştırır.",
            note: "End-Focus",
          },
          {
            en: "\\Prominence\\ can be achieved through cleft sentences.",
            tr: "Öne çıkarma cleft cümlelerle sağlanabilir.",
            note: "Prominence",
          },
          {
            en: "Give \\prominence\\ to the result, not every detail.",
            tr: "Her ayrıntıya değil sonuca öne çıkarma ver.",
            note: "Prominence",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "188-mc-1",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus places new information at the sentence end." ifadesinin Türkçesi hangisidir?',
      options: [
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Toplantının odağı güvenlikti.",
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
        "Yalnızca isimlere değil fiillere odaklan.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Son odak yeni bilgiyi cümle sonuna koyar.**",
      speakText: "End-focus places new information at the sentence end.",
    },
    {
      id: "188-mc-2",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus explains why passive is common in reports." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Toplantının odağı güvenlikti.",
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Son odak raporlarda pasifi yaygınlaştırır.**",
      speakText: "End-focus explains why passive is common in reports.",
    },
    {
      id: "188-mc-3",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Give prominence to the result, not every detail." ifadesinin Türkçesi hangisidir?',
      options: [
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Her ayrıntıya değil sonuca öne çıkarma ver.**",
      speakText: "Give prominence to the result, not every detail.",
    },
    {
      id: "188-mc-4",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Prominence can be achieved through cleft sentences." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
        "Toplantının odağı güvenlikti.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Öne çıkarma cleft cümlelerle sağlanabilir.**",
      speakText: "Prominence can be achieved through cleft sentences.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "188-fb-1",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ can be achieved through cleft sentences.** ("Öne çıkarma cleft cümlelerle sağlanabilir.")',
      answer: "Prominence",
      acceptedAnswers: ["Prominence"],
      explanation:
        "Doğru cevap **Prominence**: Prominence can be achieved through cleft sentences. (Prominence)",
      speakText: "Prominence can be achieved through cleft sentences.",
    },
    {
      id: "188-fb-2",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The _____ of the meeting was safety.** ("Toplantının odağı güvenlikti.")',
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation:
        "Doğru cevap **focus**: The focus of the meeting was safety. (Focus)",
      speakText: "The focus of the meeting was safety.",
    },
    {
      id: "188-fb-3",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Place _____ on verbs, not only nouns.** ("Yalnızca isimlere değil fiillere odaklan.")',
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation:
        "Doğru cevap **focus**: Place focus on verbs, not only nouns. (Focus)",
      speakText: "Place focus on verbs, not only nouns.",
    },
    {
      id: "188-fb-4",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ places new information at the sentence end.** ("Son odak yeni bilgiyi cümle sonuna koyar.")',
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Doğru cevap **End-focus**: End-focus places new information at the sentence end. (End-Focus)",
      speakText: "End-focus places new information at the sentence end.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "188-tf-1",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus places new information at the sentence end." cümlesi ("Son odak yeni bilgiyi cümle sonuna koyar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **End-focus places new information at the sentence end.** (End-Focus)",
      speakText: "End-focus places new information at the sentence end.",
    },
    {
      id: "188-tf-2",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." cümlesi ("Toplantının odağı güvenlikti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The focus of the meeting was safety.** (Focus)",
      speakText: "The focus of the meeting was safety.",
    },
    {
      id: "188-tf-3",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Prominence can be achieved through cleft sentences." cümlesi ("Öne çıkarma cleft cümlelerle sağlanabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Prominence can be achieved through cleft sentences.** (Prominence)",
      speakText: "Prominence can be achieved through cleft sentences.",
    },
    {
      id: "188-tf-4",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Give prominence to the result, not every detail." cümlesi ("Her ayrıntıya değil sonuca öne çıkarma ver.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Give prominence to the result, not every detail.** (Prominence)",
      speakText: "Give prominence to the result, not every detail.",
    },
  ],
  exercisesMatching: [
    {
      id: "188-match-1",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "188-match-2",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
      ],
    },
    {
      id: "188-match-3",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "188-match-4",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
      ],
    },
    {
      id: "188-match-5",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "188-match-6",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
      ],
    },
    {
      id: "188-match-7",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "188-match-8",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-9",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
      ],
    },
    {
      id: "188-match-10",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "188-match-11",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-12",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-13",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-14",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
      ],
    },
    {
      id: "188-match-15",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "188-listen-1",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Give prominence to the result, not every detail.",
      answer: "Give prominence to the result, not every detail.",
      acceptedAnswers: [
        "Give prominence to the result, not every detail.",
        "Give prominence to the result not every detail.",
        "Give prominence to the result, not every detail",
      ],
      explanation:
        'Duyulan cümle: **Give prominence to the result, not every detail.** ("Her ayrıntıya değil sonuca öne çıkarma ver.")',
    },
    {
      id: "188-listen-2",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Prominence can be achieved through cleft sentences.",
      answer: "Prominence can be achieved through cleft sentences.",
      acceptedAnswers: [
        "Prominence can be achieved through cleft sentences.",
        "Prominence can be achieved through cleft sentences",
      ],
      explanation:
        'Duyulan cümle: **Prominence can be achieved through cleft sentences.** ("Öne çıkarma cleft cümlelerle sağlanabilir.")',
    },
    {
      id: "188-listen-3",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation:
        'Duyulan cümle: **Place focus on verbs, not only nouns.** ("Yalnızca isimlere değil fiillere odaklan.")',
    },
    {
      id: "188-listen-4",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "End-focus places new information at the sentence end.",
      answer: "End-focus places new information at the sentence end.",
      acceptedAnswers: [
        "End-focus places new information at the sentence end.",
        "End-focus places new information at the sentence end",
      ],
      explanation:
        'Duyulan cümle: **End-focus places new information at the sentence end.** ("Son odak yeni bilgiyi cümle sonuna koyar.")',
    },
  ],
  test: [
    {
      id: "test-188-mc-1",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Yalnızca isimlere değil fiillere odaklan.",
        "Toplantının odağı güvenlikti.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Yalnızca isimlere değil fiillere odaklan.**",
      speakText: "Place focus on verbs, not only nouns.",
    },
    {
      id: "test-188-mc-2",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi hangisidir?',
      options: [
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
        "Toplantının odağı güvenlikti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Toplantının odağı güvenlikti.**",
      speakText: "The focus of the meeting was safety.",
    },
    {
      id: "test-188-fb-1",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Give _____ to the result, not every detail.** ("Her ayrıntıya değil sonuca öne çıkarma ver.")',
      answer: "prominence",
      acceptedAnswers: ["prominence"],
      explanation:
        "Doğru cevap **prominence**: Give prominence to the result, not every detail. (Prominence)",
      speakText: "Give prominence to the result, not every detail.",
    },
    {
      id: "test-188-fb-2",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ explains why passive is common in reports.** ("Son odak raporlarda pasifi yaygınlaştırır.")',
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Doğru cevap **End-focus**: End-focus explains why passive is common in reports. (End-Focus)",
      speakText: "End-focus explains why passive is common in reports.",
    },
    {
      id: "test-188-tf-1",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus explains why passive is common in reports." cümlesi ("Son odak raporlarda pasifi yaygınlaştırır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **End-focus explains why passive is common in reports.** (End-Focus)",
      speakText: "End-focus explains why passive is common in reports.",
    },
    {
      id: "test-188-tf-2",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." cümlesi ("Yalnızca isimlere değil fiillere odaklan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Place focus on verbs, not only nouns.** (Focus)",
      speakText: "Place focus on verbs, not only nouns.",
    },
    {
      id: "test-188-listen-1",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "End-focus explains why passive is common in reports.",
      answer: "End-focus explains why passive is common in reports.",
      acceptedAnswers: [
        "End-focus explains why passive is common in reports.",
        "End-focus explains why passive is common in reports",
      ],
      explanation:
        'Duyulan cümle: **End-focus explains why passive is common in reports.** ("Son odak raporlarda pasifi yaygınlaştırır.")',
    },
    {
      id: "test-188-listen-2",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation:
        'Duyulan cümle: **The focus of the meeting was safety.** ("Toplantının odağı güvenlikti.")',
    },
  ],
};
