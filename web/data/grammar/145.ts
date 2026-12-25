import type { TopicContent } from "@/data/grammar/types";

export const topicContent145: TopicContent = {
  topicId: "145",
  level: "C1",
  title: "İleri Gelecek Zaman İfadeleri",
  titleEng: "Advanced Future Expressions",
  titleEx: "By Then, By The Time, Within",
  intro:
    "Geleceği kesinleştiren şey çoğu zaman fiil değil, zaman ifadesidir. **\\By then\\** «o zamana kadar», **\\by the time\\** «-diğinde artık», **\\within\\** ise «içinde, süre dolmadan» demektir: **\\We will reply within two days.\\** **\\By\\** ile tamamlanma vurgulandığı için **Future Perfect** sık eşlik eder. **\\By the time\\** ardından gelen cümlecikte ise **\\will\\** yerine geniş zaman kullanılır.",
  testIntro:
    "Bu test, **İleri Gelecek Zaman İfadeleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "145-1",
        title: "İleri Gelecek Zaman İfadeleri",
        titleEn: "Advanced Future Expressions",
        paragraphs: [
          "**İleri Gelecek Zaman İfadeleri** **\\By Then\\**, **\\By The Time\\**, **\\Within\\** gelecek zamanı zaman zarflarıyla netleştirir.",
          "**\\By Then\\** belirli gelecek ana kadar tamamlanmayı ima eder. **\\By The Time\\** iki eylemin kesişimini kurar.",
          "**\\Within\\** süre sınırı verir: **\\within two weeks\\**. Perfect formlarla sık eşleşir.",
          "Plan cümlesi yaz: **\\By Then\\** ve **\\By The Time\\** ile iki farklı son tarih ifade et.",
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
            en: "\\By then\\, the conference will already have started.",
            tr: "O zamana kadar konferans çoktan başlamış olacak.",
            note: "By Then",
          },
          {
            en: "I hope to finish \\by then\\.",
            tr: "Umarım o zamana kadar bitiririm.",
            note: "By Then",
          },
          {
            en: "\\By the time\\ we arrived, the film had begun.",
            tr: "Vardığımızda film başlamıştı.",
            note: "By The Time",
          },
          {
            en: "\\By the time\\ she calls, I will have left.",
            tr: "O arayana kadar gitmiş olacağım.",
            note: "By The Time",
          },
          {
            en: "We must respond \\within\\ 48 hours.",
            tr: "48 saat içinde yanıt vermeliyiz.",
            note: "Within",
          },
          {
            en: "The pain faded \\within\\ minutes.",
            tr: "Ağrı dakikalar içinde geçti.",
            note: "Within",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "145-mc-1",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"We must respond within 48 hours." ifadesinin Türkçesi hangisidir?',
      options: [
        "Vardığımızda film başlamıştı.",
        "O zamana kadar konferans çoktan başlamış olacak.",
        "O arayana kadar gitmiş olacağım.",
        "48 saat içinde yanıt vermeliyiz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **48 saat içinde yanıt vermeliyiz.**",
      speakText: "We must respond within 48 hours.",
    },
    {
      id: "145-mc-2",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt: '"I hope to finish by then." ifadesinin Türkçesi hangisidir?',
      options: [
        "O arayana kadar gitmiş olacağım.",
        "48 saat içinde yanıt vermeliyiz.",
        "Ağrı dakikalar içinde geçti.",
        "Umarım o zamana kadar bitiririm.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Umarım o zamana kadar bitiririm.**",
      speakText: "I hope to finish by then.",
    },
    {
      id: "145-mc-3",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"The pain faded within minutes." ifadesinin Türkçesi hangisidir?',
      options: [
        "O arayana kadar gitmiş olacağım.",
        "Ağrı dakikalar içinde geçti.",
        "Umarım o zamana kadar bitiririm.",
        "O zamana kadar konferans çoktan başlamış olacak.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ağrı dakikalar içinde geçti.**",
      speakText: "The pain faded within minutes.",
    },
    {
      id: "145-mc-4",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"By then, the conference will already have started." ifadesinin Türkçesi hangisidir?',
      options: [
        "48 saat içinde yanıt vermeliyiz.",
        "Ağrı dakikalar içinde geçti.",
        "Vardığımızda film başlamıştı.",
        "O zamana kadar konferans çoktan başlamış olacak.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **O zamana kadar konferans çoktan başlamış olacak.**",
      speakText: "By then, the conference will already have started.",
    },
    {
      id: "145-mc-5",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"By the time we arrived, the film had begun." ifadesinin Türkçesi hangisidir?',
      options: [
        "48 saat içinde yanıt vermeliyiz.",
        "Vardığımızda film başlamıştı.",
        "O zamana kadar konferans çoktan başlamış olacak.",
        "Umarım o zamana kadar bitiririm.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Vardığımızda film başlamıştı.**",
      speakText: "By the time we arrived, the film had begun.",
    },
    {
      id: "145-mc-6",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"By the time she calls, I will have left." ifadesinin Türkçesi hangisidir?',
      options: [
        "O arayana kadar gitmiş olacağım.",
        "Umarım o zamana kadar bitiririm.",
        "Ağrı dakikalar içinde geçti.",
        "Vardığımızda film başlamıştı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **O arayana kadar gitmiş olacağım.**",
      speakText: "By the time she calls, I will have left.",
    },
    {
      id: "145-mc-7",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ she calls, I will have left.** ("O arayana kadar gitmiş olacağım.")',
      options: ["By the time", "By an time"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **By the time**: By the time she calls, I will have left. (By The Time)",
      speakText: "By the time she calls, I will have left.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "145-fb-1",
      subtopicId: "145-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We must respond _____ 48 hours.** ("48 saat içinde yanıt vermeliyiz.")',
      answer: "within",
      acceptedAnswers: ["within"],
      explanation:
        "Doğru cevap **within**: We must respond within 48 hours. (Within)",
      speakText: "We must respond within 48 hours.",
    },
    {
      id: "145-fb-2",
      subtopicId: "145-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, the conference will already have started.** ("O zamana kadar konferans çoktan başlamış olacak.")',
      answer: "By then",
      acceptedAnswers: ["By then"],
      explanation:
        "Doğru cevap **By then**: By then, the conference will already have started. (By Then)",
      speakText: "By then, the conference will already have started.",
    },
    {
      id: "145-fb-3",
      subtopicId: "145-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The pain faded _____ minutes.** ("Ağrı dakikalar içinde geçti.")',
      answer: "within",
      acceptedAnswers: ["within"],
      explanation:
        "Doğru cevap **within**: The pain faded within minutes. (Within)",
      speakText: "The pain faded within minutes.",
    },
    {
      id: "145-fb-4",
      subtopicId: "145-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we arrived, the film had begun.** ("Vardığımızda film başlamıştı.")',
      answer: "By the time",
      acceptedAnswers: ["By the time"],
      explanation:
        "Doğru cevap **By the time**: By the time we arrived, the film had begun. (By The Time)",
      speakText: "By the time we arrived, the film had begun.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "145-tf-1",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"By an time she calls, I will have left." cümlesi ("O arayana kadar gitmiş olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **By an time** yerine **By the time** gelmeli: By the time she calls, I will have left.",
    },
    {
      id: "145-tf-2",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"By the time we arrived, the film had begun." cümlesi ("Vardığımızda film başlamıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By the time we arrived, the film had begun.** (By The Time)",
      speakText: "By the time we arrived, the film had begun.",
    },
    {
      id: "145-tf-3",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"By the time she calls, I will have left." cümlesi ("O arayana kadar gitmiş olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By the time she calls, I will have left.** (By The Time)",
      speakText: "By the time she calls, I will have left.",
    },
    {
      id: "145-tf-4",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"By an time we arrived, the film had begun." cümlesi ("Vardığımızda film başlamıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **By an time** yerine **By the time** gelmeli: By the time we arrived, the film had begun.",
    },
    {
      id: "145-tf-5",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"We must respond within 48 hours." cümlesi ("48 saat içinde yanıt vermeliyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We must respond within 48 hours.** (Within)",
      speakText: "We must respond within 48 hours.",
    },
    {
      id: "145-tf-6",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"By then, the conference will already have started." cümlesi ("O zamana kadar konferans çoktan başlamış olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By then, the conference will already have started.** (By Then)",
      speakText: "By then, the conference will already have started.",
    },
  ],
  exercisesMatching: [
    {
      id: "145-match-1",
      subtopicId: "145-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
      ],
    },
    {
      id: "145-match-2",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
      ],
    },
    {
      id: "145-match-3",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
      ],
    },
    {
      id: "145-match-4",
      subtopicId: "145-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
      ],
    },
    {
      id: "145-match-5",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
      ],
    },
    {
      id: "145-match-6",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
      ],
    },
    {
      id: "145-match-7",
      subtopicId: "145-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
      ],
    },
    {
      id: "145-match-8",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
      ],
    },
    {
      id: "145-match-9",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
      ],
    },
    {
      id: "145-match-10",
      subtopicId: "145-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
      ],
    },
    {
      id: "145-match-11",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
      ],
    },
    {
      id: "145-match-12",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
      ],
    },
    {
      id: "145-match-13",
      subtopicId: "145-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By then, the conference will already have started.",
          right: "O zamana kadar konferans çoktan başlamış olacak.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
      ],
    },
    {
      id: "145-match-14",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "By the time she calls, I will have left.",
          right: "O arayana kadar gitmiş olacağım.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
      ],
    },
    {
      id: "145-match-15",
      subtopicId: "145-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We must respond within 48 hours.",
          right: "48 saat içinde yanıt vermeliyiz.",
        },
        {
          left: "I hope to finish by then.",
          right: "Umarım o zamana kadar bitiririm.",
        },
        {
          left: "The pain faded within minutes.",
          right: "Ağrı dakikalar içinde geçti.",
        },
        {
          left: "By the time we arrived, the film had begun.",
          right: "Vardığımızda film başlamıştı.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "145-listen-1",
      subtopicId: "145-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I hope to finish by then.",
      answer: "I hope to finish by then.",
      acceptedAnswers: [
        "I hope to finish by then.",
        "I hope to finish by then",
      ],
      explanation:
        'Duyulan cümle: **I hope to finish by then.** ("Umarım o zamana kadar bitiririm.")',
    },
    {
      id: "145-listen-2",
      subtopicId: "145-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "By the time we arrived, the film had begun.",
      answer: "By the time we arrived, the film had begun.",
      acceptedAnswers: [
        "By the time we arrived, the film had begun.",
        "By the time we arrived the film had begun.",
        "By the time we arrived, the film had begun",
      ],
      explanation:
        'Duyulan cümle: **By the time we arrived, the film had begun.** ("Vardığımızda film başlamıştı.")',
    },
    {
      id: "145-listen-3",
      subtopicId: "145-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By the time she calls, I will have left.",
      answer: "By the time she calls, I will have left.",
      acceptedAnswers: [
        "By the time she calls, I will have left.",
        "By the time she calls I will have left.",
        "By the time she calls, I will have left",
        "By the time she calls, I'll have left.",
        "By the time she calls I'll have left.",
        "By the time she calls, I'll have left",
      ],
      explanation:
        'Duyulan cümle: **By the time she calls, I will have left.** ("O arayana kadar gitmiş olacağım.")',
    },
    {
      id: "145-listen-4",
      subtopicId: "145-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The pain faded within minutes.",
      answer: "The pain faded within minutes.",
      acceptedAnswers: [
        "The pain faded within minutes.",
        "The pain faded within minutes",
      ],
      explanation:
        'Duyulan cümle: **The pain faded within minutes.** ("Ağrı dakikalar içinde geçti.")',
    },
  ],
  test: [
    {
      id: "test-145-mc-1",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"Vardığımızda film başlamıştı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By an time we arrived, the film had begun.",
        "By the time she calls, I will have left.",
        "By the time we arrived, the film had begun.",
        "The pain faded within minutes.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **By the time we arrived, the film had begun.** (By The Time)",
    },
    {
      id: "test-145-mc-2",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        '"O arayana kadar gitmiş olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We must respond within 48 hours.",
        "By the time we arrived, the film had begun.",
        "By the time she calls, I will have left.",
        "By an time she calls, I will have left.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **By the time she calls, I will have left.** (By The Time)",
    },
    {
      id: "test-145-mc-3",
      subtopicId: "145-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we arrived, the film had begun.** ("Vardığımızda film başlamıştı.")',
      options: ["By an time", "By the time"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **By the time**: By the time we arrived, the film had begun. (By The Time)",
      speakText: "By the time we arrived, the film had begun.",
    },
    {
      id: "test-145-fb-1",
      subtopicId: "145-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I hope to finish _____.** ("Umarım o zamana kadar bitiririm.")',
      answer: "by then",
      acceptedAnswers: ["by then"],
      explanation:
        "Doğru cevap **by then**: I hope to finish by then. (By Then)",
      speakText: "I hope to finish by then.",
    },
    {
      id: "test-145-fb-2",
      subtopicId: "145-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ she calls, I will have left.** ("O arayana kadar gitmiş olacağım.")',
      answer: "By the time",
      acceptedAnswers: ["By the time"],
      explanation:
        "Doğru cevap **By the time**: By the time she calls, I will have left. (By The Time)",
      speakText: "By the time she calls, I will have left.",
    },
    {
      id: "test-145-tf-1",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"I hope to finish by then." cümlesi ("Umarım o zamana kadar bitiririm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I hope to finish by then.** (By Then)",
      speakText: "I hope to finish by then.",
    },
    {
      id: "test-145-tf-2",
      subtopicId: "145-1",
      type: "true_false",
      prompt:
        '"The pain faded within minutes." cümlesi ("Ağrı dakikalar içinde geçti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The pain faded within minutes.** (Within)",
      speakText: "The pain faded within minutes.",
    },
    {
      id: "test-145-listen-1",
      subtopicId: "145-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By then, the conference will already have started.",
      answer: "By then, the conference will already have started.",
      acceptedAnswers: [
        "By then, the conference will already have started.",
        "By then the conference will already have started.",
        "By then, the conference will already have started",
      ],
      explanation:
        'Duyulan cümle: **By then, the conference will already have started.** ("O zamana kadar konferans çoktan başlamış olacak.")',
    },
    {
      id: "test-145-listen-2",
      subtopicId: "145-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We must respond within 48 hours.",
      answer: "We must respond within 48 hours.",
      acceptedAnswers: [
        "We must respond within 48 hours.",
        "We must respond within 48 hours",
      ],
      explanation:
        'Duyulan cümle: **We must respond within 48 hours.** ("48 saat içinde yanıt vermeliyiz.")',
    },
  ],
};
