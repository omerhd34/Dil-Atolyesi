import type { TopicContent } from "@/data/grammar/types";

export const topicContent111: TopicContent = {
  topicId: "111",
  level: "B2",
  title: "Tercih Yapıları",
  titleEng: "Would Rather / Would Prefer",
  titleEx: "Would Rather, Would Prefer, Than",
  intro:
    "**\\Would rather\\** ve **\\would prefer\\** ikisi de tercih bildirir, ama kalıpları farklıdır. **\\Would rather\\** yalın fiil ve **\\than\\** alır: **\\I'd rather walk than drive.\\** **\\Would prefer\\** ise **\\to\\** ister ve genellikle **\\rather than\\** ile karşılaştırılır: **\\I'd prefer to walk rather than drive.\\** Başkasının ne yapmasını istediğini söylerken **\\would rather\\** sonrası geçmiş biçim gelir: **\\I'd rather you didn't smoke.\\**",
  testIntro:
    "Bu test, **Tercih Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (4), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "111-1",
        title: "Tercih Yapıları",
        titleEn: "Would Rather / Would Prefer",
        paragraphs: [
          "**\\Would rather\\** + **\\V1\\**: **\\I'd rather stay home.\\** Başkası için: **\\I'd rather you didn't smoke.\\** (+ **\\Past\\**)",
          "**\\Would prefer\\** + **\\to\\** veya **\\‑ing\\**: **\\I'd prefer to walk.\\**",
          "**\\Than\\** karşılaştırma: **\\I prefer tea to coffee.\\**",
          "Akşam planın için **\\would rather\\** ve **\\would prefer\\** kullan.",
        ],
        examplesTitle: "Tercih yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\would rather\\ stay \\than\\ go out.",
            tr: "Dışarı çıkmaktansa kalmayı tercih ederim.",
            note: "rather + V1",
          },
          {
            en: "She \\would prefer\\ \\to drive\\.",
            tr: "Araba kullanmayı tercih eder.",
            note: "prefer + to",
          },
          {
            en: "I'd \\rather\\ you \\didn't\\ mention it.",
            tr: "Bundan bahsetmesen daha iyi olur.",
            note: "rather + Past",
          },
          {
            en: "We \\prefer\\ \\eating\\ at home.",
            tr: "Evde yemeyi tercih ederiz.",
            note: "prefer + -ing",
          },
          {
            en: "He \\would rather\\ \\not\\ talk about it.",
            tr: "Bundan bahsetmemeyi tercih eder.",
            note: "rather not",
          },
          {
            en: "I'd \\prefer\\ tea \\to\\ coffee.",
            tr: "Kahveye göre çayı tercih ederim.",
            note: "prefer to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "111-mc-1",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"I would rather stay than go out." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bundan bahsetmesen daha iyi olur.",
        "Dışarı çıkmaktansa kalmayı tercih ederim.",
        "Araba kullanmayı tercih eder.",
        "Bundan bahsetmemeyi tercih eder.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Dışarı çıkmaktansa kalmayı tercih ederim.**",
      speakText: "I would rather stay than go out.",
    },
    {
      id: "111-mc-2",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        "\"I'd rather you didn't mention it.\" ifadesinin Türkçesi hangisidir?",
      options: [
        "Dışarı çıkmaktansa kalmayı tercih ederim.",
        "Bundan bahsetmesen daha iyi olur.",
        "Kahveye göre çayı tercih ederim.",
        "Evde yemeyi tercih ederiz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bundan bahsetmesen daha iyi olur.**",
      speakText: "I'd rather you didn't mention it.",
    },
    {
      id: "111-mc-3",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"Araba kullanmayı tercih eder." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She would to prefer to drive.",
        "She would prefer to drove.",
        "She would prefer to drive.",
        "She would prefers to drive.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She would prefer to drive.** (prefer + to)",
    },
    {
      id: "111-mc-4",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ stay than go out.** ("Dışarı çıkmaktansa kalmayı tercih ederim.")',
      options: [
        "would rather",
        "woulds rather",
        "does would rather",
        "would to rather",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would rather**: I would rather stay than go out. (rather + V1)",
      speakText: "I would rather stay than go out.",
    },
    {
      id: "111-mc-5",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt: '"She would prefer to drive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Araba kullanmayı tercih eder.",
        "Bundan bahsetmesen daha iyi olur.",
        "Dışarı çıkmaktansa kalmayı tercih ederim.",
        "Kahveye göre çayı tercih ederim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Araba kullanmayı tercih eder.**",
      speakText: "She would prefer to drive.",
    },
    {
      id: "111-mc-6",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ eating at home.** ("Evde yemeyi tercih ederiz.")',
      options: ["prefers", "prefering", "to prefer", "prefer"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **prefer**: We prefer eating at home. (prefer + -ing)",
      speakText: "We prefer eating at home.",
    },
    {
      id: "111-mc-7",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"He would rather not talk about it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kahveye göre çayı tercih ederim.",
        "Bundan bahsetmemeyi tercih eder.",
        "Dışarı çıkmaktansa kalmayı tercih ederim.",
        "Evde yemeyi tercih ederiz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bundan bahsetmemeyi tercih eder.**",
      speakText: "He would rather not talk about it.",
    },
    {
      id: "111-mc-8",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt: '"We prefer eating at home." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bundan bahsetmemeyi tercih eder.",
        "Bundan bahsetmesen daha iyi olur.",
        "Araba kullanmayı tercih eder.",
        "Evde yemeyi tercih ederiz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Evde yemeyi tercih ederiz.**",
      speakText: "We prefer eating at home.",
    },
    {
      id: "111-mc-9",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ to drive.** ("Araba kullanmayı tercih eder.")',
      options: [
        "would prefering",
        "would prefers",
        "would to prefer",
        "would prefer",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would prefer**: She would prefer to drive. (prefer + to)",
      speakText: "She would prefer to drive.",
    },
    {
      id: "111-mc-10",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"Bundan bahsetmemeyi tercih eder." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He woulds rather not talk about it.",
        "I would rather stay than go out.",
        "He would rather not talk about it.",
        "He would to rather not talk about it.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He would rather not talk about it.** (rather not)",
    },
    {
      id: "111-mc-11",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"Bundan bahsetmesen daha iyi olur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'd rather you don't mention it.",
        "I'd rather you didn't mention it.",
        "I'd rather you doesn't mention it.",
        "I would rather stay than go out.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I'd rather you didn't mention it.** (rather + Past)",
    },
    {
      id: "111-mc-12",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt: '"I\'d prefer tea to coffee." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kahveye göre çayı tercih ederim.",
        "Bundan bahsetmesen daha iyi olur.",
        "Bundan bahsetmemeyi tercih eder.",
        "Dışarı çıkmaktansa kalmayı tercih ederim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kahveye göre çayı tercih ederim.**",
      speakText: "I'd prefer tea to coffee.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "111-fb-1",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She would prefer _____ (drive).** ("Araba kullanmayı tercih eder.")',
      answer: "to drive",
      acceptedAnswers: ["to drive"],
      explanation:
        "Doğru cevap **to drive**: She would prefer to drive. (prefer + to)",
      speakText: "She would prefer to drive.",
    },
    {
      id: "111-fb-2",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We prefer _____ (eat) at home.** ("Evde yemeyi tercih ederiz.")',
      answer: "eating",
      acceptedAnswers: ["eating"],
      explanation:
        "Doğru cevap **eating**: We prefer eating at home. (prefer + -ing)",
      speakText: "We prefer eating at home.",
    },
    {
      id: "111-fb-3",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'d rather you _____ mention it.** ("Bundan bahsetmesen daha iyi olur.")',
      answer: "didn't",
      acceptedAnswers: ["didn't", "did not"],
      explanation:
        "Doğru cevap **didn't**: I'd rather you didn't mention it. (rather + Past)",
      speakText: "I'd rather you didn't mention it.",
    },
    {
      id: "111-fb-4",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (prefer) to drive.** ("Araba kullanmayı tercih eder.")',
      answer: "would prefer",
      acceptedAnswers: ["would prefer"],
      explanation:
        "Doğru cevap **would prefer**: She would prefer to drive. (prefer + to)",
      speakText: "She would prefer to drive.",
    },
    {
      id: "111-fb-5",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ eating at home.** ("Evde yemeyi tercih ederiz.")',
      answer: "prefer",
      acceptedAnswers: ["prefer"],
      explanation:
        "Doğru cevap **prefer**: We prefer eating at home. (prefer + -ing)",
      speakText: "We prefer eating at home.",
    },
    {
      id: "111-fb-6",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ not talk about it.** ("Bundan bahsetmemeyi tercih eder.")',
      answer: "would rather",
      acceptedAnswers: ["would rather"],
      explanation:
        "Doğru cevap **would rather**: He would rather not talk about it. (rather not)",
      speakText: "He would rather not talk about it.",
    },
    {
      id: "111-fb-7",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He would rather _____ talk about it.** ("Bundan bahsetmemeyi tercih eder.")',
      answer: "not",
      acceptedAnswers: ["not"],
      explanation:
        "Doğru cevap **not**: He would rather not talk about it. (rather not)",
      speakText: "He would rather not talk about it.",
    },
    {
      id: "111-fb-8",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I would rather stay _____ go out.** ("Dışarı çıkmaktansa kalmayı tercih ederim.")',
      answer: "than",
      acceptedAnswers: ["than"],
      explanation:
        "Doğru cevap **than**: I would rather stay than go out. (rather + V1)",
      speakText: "I would rather stay than go out.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "111-tf-1",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"I woulds rather stay than go out." cümlesi ("Dışarı çıkmaktansa kalmayı tercih ederim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds rather** yerine **would rather** gelmeli: I would rather stay than go out.",
    },
    {
      id: "111-tf-2",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"He woulds rather not talk about it." cümlesi ("Bundan bahsetmemeyi tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds rather** yerine **would rather** gelmeli: He would rather not talk about it.",
    },
    {
      id: "111-tf-3",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"I\'d rather you doesn\'t mention it." cümlesi ("Bundan bahsetmesen daha iyi olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't** yerine **didn't** gelmeli: I'd rather you didn't mention it.",
    },
    {
      id: "111-tf-4",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"I\'d prefer tea to coffee." cümlesi ("Kahveye göre çayı tercih ederim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I'd prefer tea to coffee.** (prefer to)",
      speakText: "I'd prefer tea to coffee.",
    },
    {
      id: "111-tf-5",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"She would prefer to drive." cümlesi ("Araba kullanmayı tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She would prefer to drive.** (prefer + to)",
      speakText: "She would prefer to drive.",
    },
    {
      id: "111-tf-6",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"I\'d rather you didn\'t mention it." cümlesi ("Bundan bahsetmesen daha iyi olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I'd rather you didn't mention it.** (rather + Past)",
      speakText: "I'd rather you didn't mention it.",
    },
    {
      id: "111-tf-7",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"We prefers eating at home." cümlesi ("Evde yemeyi tercih ederiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **prefers** yerine **prefer** gelmeli: We prefer eating at home.",
    },
    {
      id: "111-tf-8",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"I would rather stay than go out." cümlesi ("Dışarı çıkmaktansa kalmayı tercih ederim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I would rather stay than go out.** (rather + V1)",
      speakText: "I would rather stay than go out.",
    },
  ],
  exercisesMatching: [
    {
      id: "111-match-1",
      subtopicId: "111-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
      ],
    },
    {
      id: "111-match-2",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
      ],
    },
    {
      id: "111-match-3",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
      ],
    },
    {
      id: "111-match-4",
      subtopicId: "111-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
      ],
    },
    {
      id: "111-match-5",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
      ],
    },
    {
      id: "111-match-6",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
      ],
    },
    {
      id: "111-match-7",
      subtopicId: "111-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
      ],
    },
    {
      id: "111-match-8",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
      ],
    },
    {
      id: "111-match-9",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
      ],
    },
    {
      id: "111-match-10",
      subtopicId: "111-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
      ],
    },
    {
      id: "111-match-11",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
      ],
    },
    {
      id: "111-match-12",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
      ],
    },
    {
      id: "111-match-13",
      subtopicId: "111-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "I'd rather you didn't mention it.",
          right: "Bundan bahsetmesen daha iyi olur.",
        },
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
      ],
    },
    {
      id: "111-match-14",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
        {
          left: "She would prefer to drive.",
          right: "Araba kullanmayı tercih eder.",
        },
      ],
    },
    {
      id: "111-match-15",
      subtopicId: "111-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I'd prefer tea to coffee.",
          right: "Kahveye göre çayı tercih ederim.",
        },
        {
          left: "He would rather not talk about it.",
          right: "Bundan bahsetmemeyi tercih eder.",
        },
        {
          left: "We prefer eating at home.",
          right: "Evde yemeyi tercih ederiz.",
        },
        {
          left: "I would rather stay than go out.",
          right: "Dışarı çıkmaktansa kalmayı tercih ederim.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "111-cw-1",
      subtopicId: "111-1",
      type: "crossword",
      rows: 6,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: "I'd _____ you didn't mention it. (\"Bundan bahsetmesen daha iyi olur.\")",
          answer: "RATHER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'We prefer _____ (eat) at home. ("Evde yemeyi tercih ederiz.")',
          answer: "EATING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'We _____ eating at home. ("Evde yemeyi tercih ederiz.")',
          answer: "PREFER",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I would rather stay _____ go out. ("Dışarı çıkmaktansa kalmayı tercih ederim.")',
          answer: "THAN",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I\'d prefer tea _____ coffee. ("Kahveye göre çayı tercih ederim.")',
          answer: "TO",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'He would rather _____ talk about it. ("Bundan bahsetmemeyi tercih eder.")',
          answer: "NOT",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "111-listen-1",
      subtopicId: "111-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I would rather stay than go out.",
      answer: "I would rather stay than go out.",
      acceptedAnswers: [
        "I would rather stay than go out.",
        "I would rather stay than go out",
        "I'd rather stay than go out.",
        "I'd rather stay than go out",
      ],
      explanation:
        'Duyulan cümle: **I would rather stay than go out.** ("Dışarı çıkmaktansa kalmayı tercih ederim.")',
    },
    {
      id: "111-listen-2",
      subtopicId: "111-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We prefer eating at home.",
      answer: "We prefer eating at home.",
      acceptedAnswers: [
        "We prefer eating at home.",
        "We prefer eating at home",
      ],
      explanation:
        'Duyulan cümle: **We prefer eating at home.** ("Evde yemeyi tercih ederiz.")',
    },
    {
      id: "111-listen-3",
      subtopicId: "111-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He would rather not talk about it.",
      answer: "He would rather not talk about it.",
      acceptedAnswers: [
        "He would rather not talk about it.",
        "He would rather not talk about it",
      ],
      explanation:
        'Duyulan cümle: **He would rather not talk about it.** ("Bundan bahsetmemeyi tercih eder.")',
    },
    {
      id: "111-listen-4",
      subtopicId: "111-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She would prefer to drive.",
      answer: "She would prefer to drive.",
      acceptedAnswers: [
        "She would prefer to drive.",
        "She would prefer to drive",
      ],
      explanation:
        'Duyulan cümle: **She would prefer to drive.** ("Araba kullanmayı tercih eder.")',
    },
  ],
  test: [
    {
      id: "test-111-mc-1",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'d rather you _____ mention it.** ("Bundan bahsetmesen daha iyi olur.")',
      options: ["wasn't", "don't", "doesn't", "didn't"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **didn't**: I'd rather you didn't mention it. (rather + Past)",
      speakText: "I'd rather you didn't mention it.",
    },
    {
      id: "test-111-mc-2",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"Evde yemeyi tercih ederiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'd rather you didn't mention it.",
        "We prefering eating at home.",
        "We prefers eating at home.",
        "We prefer eating at home.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **We prefer eating at home.** (prefer + -ing)",
    },
    {
      id: "test-111-mc-3",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She would prefer _____.** ("Araba kullanmayı tercih eder.")',
      options: ["to drive", "to drives", "to driving", "to drove"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **to drive**: She would prefer to drive. (prefer + to)",
      speakText: "She would prefer to drive.",
    },
    {
      id: "test-111-mc-4",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ not talk about it.** ("Bundan bahsetmemeyi tercih eder.")',
      options: [
        "woulds rather",
        "would rather",
        "does would rather",
        "would to rather",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would rather**: He would rather not talk about it. (rather not)",
      speakText: "He would rather not talk about it.",
    },
    {
      id: "test-111-mc-5",
      subtopicId: "111-1",
      type: "multiple_choice",
      prompt:
        '"Dışarı çıkmaktansa kalmayı tercih ederim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She would prefer to drive.",
        "I woulds rather stay than go out.",
        "I would rather stay than go out.",
        "I would to rather stay than go out.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I would rather stay than go out.** (rather + V1)",
    },
    {
      id: "test-111-fb-1",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ stay than go out.** ("Dışarı çıkmaktansa kalmayı tercih ederim.")',
      answer: "would rather",
      acceptedAnswers: ["would rather"],
      explanation:
        "Doğru cevap **would rather**: I would rather stay than go out. (rather + V1)",
      speakText: "I would rather stay than go out.",
    },
    {
      id: "test-111-fb-2",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'d prefer tea _____ coffee.** ("Kahveye göre çayı tercih ederim.")',
      answer: "to",
      acceptedAnswers: ["to"],
      explanation: "Doğru cevap **to**: I'd prefer tea to coffee. (prefer to)",
      speakText: "I'd prefer tea to coffee.",
    },
    {
      id: "test-111-fb-3",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'d _____ tea to coffee.** ("Kahveye göre çayı tercih ederim.")',
      answer: "prefer",
      acceptedAnswers: ["prefer"],
      explanation:
        "Doğru cevap **prefer**: I'd prefer tea to coffee. (prefer to)",
      speakText: "I'd prefer tea to coffee.",
    },
    {
      id: "test-111-fb-4",
      subtopicId: "111-1",
      type: "fill_blank",
      prompt:
        "Boşluğu doldur: **I'd _____ you didn't mention it.** (\"Bundan bahsetmesen daha iyi olur.\")",
      answer: "rather",
      acceptedAnswers: ["rather"],
      explanation:
        "Doğru cevap **rather**: I'd rather you didn't mention it. (rather + Past)",
      speakText: "I'd rather you didn't mention it.",
    },
    {
      id: "test-111-tf-1",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"He would rather not talk about it." cümlesi ("Bundan bahsetmemeyi tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He would rather not talk about it.** (rather not)",
      speakText: "He would rather not talk about it.",
    },
    {
      id: "test-111-tf-2",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"She would prefer to drives." cümlesi ("Araba kullanmayı tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to drives** yerine **to drive** gelmeli: She would prefer to drive.",
    },
    {
      id: "test-111-tf-3",
      subtopicId: "111-1",
      type: "true_false",
      prompt:
        '"We prefer eating at home." cümlesi ("Evde yemeyi tercih ederiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We prefer eating at home.** (prefer + -ing)",
      speakText: "We prefer eating at home.",
    },
    {
      id: "test-111-listen-1",
      subtopicId: "111-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I'd rather you didn't mention it.",
      answer: "I'd rather you didn't mention it.",
      acceptedAnswers: [
        "I'd rather you didn't mention it.",
        "I'd rather you didn't mention it",
        "I'd rather you did not mention it.",
        "I'd rather you did not mention it",
        "I would rather you didn't mention it.",
        "I would rather you didn't mention it",
        "I would rather you did not mention it.",
        "I would rather you did not mention it",
      ],
      explanation:
        "Duyulan cümle: **I'd rather you didn't mention it.** (\"Bundan bahsetmesen daha iyi olur.\")",
    },
    {
      id: "test-111-listen-2",
      subtopicId: "111-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I'd prefer tea to coffee.",
      answer: "I'd prefer tea to coffee.",
      acceptedAnswers: [
        "I'd prefer tea to coffee.",
        "I'd prefer tea to coffee",
        "I would prefer tea to coffee.",
        "I would prefer tea to coffee",
      ],
      explanation:
        'Duyulan cümle: **I\'d prefer tea to coffee.** ("Kahveye göre çayı tercih ederim.")',
    },
  ],
};
