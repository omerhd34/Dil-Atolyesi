import type { TopicContent } from "@/data/grammar/types";

export const topicContent59: TopicContent = {
  topicId: "59",
  level: "A2",
  title: "Soru Eklentileri",
  titleEng: "Question Tags",
  titleEx: "Isn't He, Aren't You, You're Late Aren't You, Tags",
  intro:
    "Soru eklentileri cümlenin sonuna gelen kısa sorulardır ve Türkçedeki «değil mi?» anlamını verir: **\\You're late, aren't you?\\** Türkçede ifade hep aynıdır, İngilizcede ise cümlenin yardımcı fiiline ve öznesine göre değişir. Cümle olumluysa eklenti olumsuz, cümle olumsuzsa eklenti olumlu olur: **\\She isn't here, is she?\\** Onay almak ve sohbeti sürdürmek için sık kullanılır.",
  testIntro:
    "Bu test, **Soru Eklentileri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "59-1",
        title: "Soru Eklentileri",
        titleEn: "Question Tags",
        paragraphs: [
          "Olumlu cümle + **olumsuz eklenti**: **\\You're tired, aren't you?\\** Olumsuz cümle + **olumlu eklenti**: **\\She isn't here, is she?\\**",
          "Eklentide **özne zamirine** dönülür; **\\am\\** → **\\aren't I?\\** (çoğu lehçede).",
          "Şimdiki zamanda **\\be\\** kısaltılır; **\\will\\**, **\\can\\** modalden sonra gelir.",
          "Beş duygu veya durum cümlesine uygun tag ekle.",
        ],
        examplesTitle: "Question tags",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You're coming, \\aren't you\\?",
            tr: "Geliyorsun, değil mi?",
            note: "olumlu → aren't",
          },
          {
            en: "She doesn't like tea, \\does she\\?",
            tr: "Çay sevmez, değil mi?",
            note: "olumsuz → does",
          },
          {
            en: "We can start now, \\can't we\\?",
            tr: "Şimdi başlayabiliriz, değil mi?",
            note: "can → can't",
          },
          {
            en: "They weren't late, \\were they\\?",
            tr: "Geç kalmadılar, değil mi?",
            note: "were → weren't",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "59-mc-1",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        '"Çay sevmez, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She doesn't like tea, does hers?",
        "She doesn't like tea, does her?",
        "They weren't late, were they?",
        "She doesn't like tea, does she?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She doesn't like tea, does she?** (olumsuz → does)",
    },
    {
      id: "59-mc-2",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        '"She doesn\'t like tea, does she?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Geç kalmadılar, değil mi?",
        "Şimdi başlayabiliriz, değil mi?",
        "Çay sevmez, değil mi?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çay sevmez, değil mi?**",
      speakText: "She doesn't like tea, does she?",
    },
    {
      id: "59-mc-3",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        '"They weren\'t late, were they?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Geç kalmadılar, değil mi?",
        "Çay sevmez, değil mi?",
        "Şimdi başlayabiliriz, değil mi?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Geç kalmadılar, değil mi?**",
      speakText: "They weren't late, were they?",
    },
    {
      id: "59-mc-4",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You\'re coming, _____?** ("Geliyorsun, değil mi?")',
      options: ["aren't you", "aren't yours", "aren't yourself", "aren't your"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **aren't you**: You're coming, aren't you? (olumlu → aren't)",
      speakText: "You're coming, aren't you?",
    },
    {
      id: "59-mc-5",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        '"Şimdi başlayabiliriz, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We can start now, can't we?",
        "We can start now, can't us?",
        "She doesn't like tea, does she?",
        "We can start now, can't our?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We can start now, can't we?** (can → can't)",
    },
    {
      id: "59-mc-6",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt: '"We can start now, can\'t we?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Şimdi başlayabiliriz, değil mi?",
        "Çay sevmez, değil mi?",
        "Geç kalmadılar, değil mi?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Şimdi başlayabiliriz, değil mi?**",
      speakText: "We can start now, can't we?",
    },
    {
      id: "59-mc-7",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They weren\'t late, _____?** ("Geç kalmadılar, değil mi?")',
      options: ["were their", "were them", "were theirs", "were they"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **were they**: They weren't late, were they? (were → weren't)",
      speakText: "They weren't late, were they?",
    },
    {
      id: "59-mc-8",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She doesn\'t like tea, _____?** ("Çay sevmez, değil mi?")',
      options: ["does hers", "does her", "does she", "does herself"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **does she**: She doesn't like tea, does she? (olumsuz → does)",
      speakText: "She doesn't like tea, does she?",
    },
  ],
  exercisesFillBlank: [
    {
      id: "59-fb-1",
      subtopicId: "59-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She doesn\'t like tea, _____?** ("Çay sevmez, değil mi?")',
      answer: "does she",
      acceptedAnswers: ["does she"],
      explanation:
        "Doğru cevap **does she**: She doesn't like tea, does she? (olumsuz → does)",
      speakText: "She doesn't like tea, does she?",
    },
    {
      id: "59-fb-2",
      subtopicId: "59-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They weren\'t late, _____?** ("Geç kalmadılar, değil mi?")',
      answer: "were they",
      acceptedAnswers: ["were they"],
      explanation:
        "Doğru cevap **were they**: They weren't late, were they? (were → weren't)",
      speakText: "They weren't late, were they?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "59-tf-1",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"You\'re coming, aren\'t you?" cümlesi ("Geliyorsun, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You're coming, aren't you?** (olumlu → aren't)",
      speakText: "You're coming, aren't you?",
    },
    {
      id: "59-tf-2",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"You\'re coming, aren\'t your?" cümlesi ("Geliyorsun, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **aren't your** yerine **aren't you** gelmeli: You're coming, aren't you?",
    },
    {
      id: "59-tf-3",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"They weren\'t late, were them?" cümlesi ("Geç kalmadılar, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were them** yerine **were they** gelmeli: They weren't late, were they?",
    },
    {
      id: "59-tf-4",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"We can start now, can\'t we?" cümlesi ("Şimdi başlayabiliriz, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We can start now, can't we?** (can → can't)",
      speakText: "We can start now, can't we?",
    },
    {
      id: "59-tf-5",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"We can start now, can\'t us?" cümlesi ("Şimdi başlayabiliriz, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can't us** yerine **can't we** gelmeli: We can start now, can't we?",
    },
    {
      id: "59-tf-6",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"She doesn\'t like tea, does she?" cümlesi ("Çay sevmez, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She doesn't like tea, does she?** (olumsuz → does)",
      speakText: "She doesn't like tea, does she?",
    },
  ],
  exercisesMatching: [
    {
      id: "59-match-1",
      subtopicId: "59-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She doesn't like tea, does she?",
          right: "Çay sevmez, değil mi?",
        },
        {
          left: "We can start now, can't we?",
          right: "Şimdi başlayabiliriz, değil mi?",
        },
        {
          left: "You're coming, aren't you?",
          right: "Geliyorsun, değil mi?",
        },
        {
          left: "They weren't late, were they?",
          right: "Geç kalmadılar, değil mi?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "59-listen-1",
      subtopicId: "59-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She doesn't like tea, does she?",
      answer: "She doesn't like tea, does she?",
      acceptedAnswers: [
        "She doesn't like tea, does she?",
        "She doesn't like tea does she?",
        "She doesn't like tea, does she",
        "She does not like tea, does she?",
        "She does not like tea does she?",
        "She does not like tea, does she",
      ],
      explanation:
        'Duyulan cümle: **She doesn\'t like tea, does she?** ("Çay sevmez, değil mi?")',
    },
    {
      id: "59-listen-2",
      subtopicId: "59-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You're coming, aren't you?",
      answer: "You're coming, aren't you?",
      acceptedAnswers: [
        "You're coming, aren't you?",
        "You're coming aren't you?",
        "You're coming, aren't you",
        "You're coming, are not you?",
        "You're coming are not you?",
        "You're coming, are not you",
        "You are coming, aren't you?",
        "You are coming aren't you?",
        "You are coming, aren't you",
        "You are coming, are not you?",
        "You are coming are not you?",
        "You are coming, are not you",
      ],
      explanation:
        "Duyulan cümle: **You're coming, aren't you?** (\"Geliyorsun, değil mi?\")",
    },
  ],
  test: [
    {
      id: "test-59-mc-1",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        '"Geç kalmadılar, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They weren't late, were them?",
        "They weren't late, were they?",
        "We can start now, can't we?",
        "They weren't late, were their?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They weren't late, were they?** (were → weren't)",
    },
    {
      id: "test-59-mc-2",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        '"Geliyorsun, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You're coming, aren't yours?",
        "You're coming, aren't your?",
        "You're coming, aren't you?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **You're coming, aren't you?** (olumlu → aren't)",
    },
    {
      id: "test-59-mc-3",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We can start now, _____?** ("Şimdi başlayabiliriz, değil mi?")',
      options: ["can't we", "can't ours", "can't us", "can't our"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **can't we**: We can start now, can't we? (can → can't)",
      speakText: "We can start now, can't we?",
    },
    {
      id: "test-59-fb-1",
      subtopicId: "59-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We can start now, _____?** ("Şimdi başlayabiliriz, değil mi?")',
      answer: "can't we",
      acceptedAnswers: ["can't we", "cannot we"],
      explanation:
        "Doğru cevap **can't we**: We can start now, can't we? (can → can't)",
      speakText: "We can start now, can't we?",
    },
    {
      id: "test-59-fb-2",
      subtopicId: "59-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You\'re coming, _____?** ("Geliyorsun, değil mi?")',
      answer: "aren't you",
      acceptedAnswers: ["aren't you", "are not you"],
      explanation:
        "Doğru cevap **aren't you**: You're coming, aren't you? (olumlu → aren't)",
      speakText: "You're coming, aren't you?",
    },
    {
      id: "test-59-tf-1",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"She doesn\'t like tea, does her?" cümlesi ("Çay sevmez, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does her** yerine **does she** gelmeli: She doesn't like tea, does she?",
    },
    {
      id: "test-59-tf-2",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"They weren\'t late, were they?" cümlesi ("Geç kalmadılar, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They weren't late, were they?** (were → weren't)",
      speakText: "They weren't late, were they?",
    },
    {
      id: "test-59-listen-1",
      subtopicId: "59-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We can start now, can't we?",
      answer: "We can start now, can't we?",
      acceptedAnswers: [
        "We can start now, can't we?",
        "We can start now can't we?",
        "We can start now, can't we",
        "We can start now, cannot we?",
        "We can start now cannot we?",
        "We can start now, cannot we",
      ],
      explanation:
        'Duyulan cümle: **We can start now, can\'t we?** ("Şimdi başlayabiliriz, değil mi?")',
    },
    {
      id: "test-59-listen-2",
      subtopicId: "59-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They weren't late, were they?",
      answer: "They weren't late, were they?",
      acceptedAnswers: [
        "They weren't late, were they?",
        "They weren't late were they?",
        "They weren't late, were they",
        "They were not late, were they?",
        "They were not late were they?",
        "They were not late, were they",
      ],
      explanation:
        'Duyulan cümle: **They weren\'t late, were they?** ("Geç kalmadılar, değil mi?")',
    },
  ],
};
