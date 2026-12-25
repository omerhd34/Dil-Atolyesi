import type { TopicContent } from "@/data/grammar/types";

export const topicContent104: TopicContent = {
  topicId: "104",
  level: "B2",
  title: "Gelecekte Süreklilik Bildiren Zaman",
  titleEng: "Future Perfect Continuous",
  titleEx: "Will Have Been + V-ing, For Ten Years",
  intro:
    "**Future Perfect Continuous**, bir eylemin gelecekteki bir ana gelindiğinde ne kadar süredir devam ediyor olacağını anlatır: **\\Next month, I will have been working here for ten years.\\** Kalıbı **\\will have been\\** + fiil + **\\-ing\\** şeklindedir. Ağırlık noktası süredir, bu yüzden **\\for\\** ifadesi neredeyse hep yanındadır. **Future Perfect** ise süreye değil, tamamlanmaya odaklanır.",
  testIntro:
    "Bu test, **Gelecekte Süreklilik Bildiren Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "104-1",
        title: "Gelecekte Süreklilik Bildiren Zaman",
        titleEn: "Future Perfect Continuous",
        paragraphs: [
          "**\\Will have been + V-ing\\**: **\\By next year, I will have been working here for five years.\\**",
          "Süre vurgusu **\\for\\** ile gelir; **\\by\\** bitiş anını işaret eder.",
          "**\\Future Perfect\\** bitmiş iş; **\\Future Perfect Continuous\\** o ana kadar süren faaliyet.",
          "**\\for\\** + süre içeren bir **\\Future Perfect Continuous\\** cümlesi kur.",
        ],
        examplesTitle: "Future Perfect Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\By July\\, I \\will have been studying\\ English \\for three years\\.",
            tr: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
            note: "for + by",
          },
          {
            en: "She \\will have been waiting\\ \\for two hours\\ \\by then\\.",
            tr: "O zamana kadar iki saattir bekliyor olacak.",
            note: "süre",
          },
          {
            en: "They \\will have been travelling\\ \\for a month\\ \\by Christmas\\.",
            tr: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
            note: "by Christmas",
          },
          {
            en: "He \\will have been living\\ in Berlin \\for a decade\\ next spring.",
            tr: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
            note: "decade",
          },
          {
            en: "We \\will have been repairing\\ the roof \\all week\\.",
            tr: "Bütün hafta çatıyı onarıyor olacağız.",
            note: "all week",
          },
          {
            en: "\\How long\\ will you \\have been working\\ \\by\\ retirement?",
            tr: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "104-mc-1",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek bahar on yıldır Berlin\'de yaşıyor olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He will have been living in Berlin since a decade next spring.",
        "He will have been living in Berlin for a decade next spring.",
        "He will have been live in Berlin for a decade next spring.",
        "He will have been living in Berlin for an decade next spring.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **He will have been living in Berlin for a decade next spring.** (decade)",
    },
    {
      id: "104-mc-2",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He will have been living in Berlin _____ next spring.** ("Gelecek bahar on yıldır Berlin\'de yaşıyor olacak.")',
      options: ["since a decade", "for a decade", "for an decade"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **for a decade**: He will have been living in Berlin for a decade next spring. (decade)",
      speakText: "He will have been living in Berlin for a decade next spring.",
    },
    {
      id: "104-mc-3",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"We will have been repairing the roof all week." ifadesinin Türkçesi hangisidir?',
      options: [
        "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        "O zamana kadar iki saattir bekliyor olacak.",
        "Bütün hafta çatıyı onarıyor olacağız.",
        "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bütün hafta çatıyı onarıyor olacağız.**",
      speakText: "We will have been repairing the roof all week.",
    },
    {
      id: "104-mc-4",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"How long will you have been working by retirement?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        "O zamana kadar iki saattir bekliyor olacak.",
        "Bütün hafta çatıyı onarıyor olacağız.",
        "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Emekli olana kadar ne kadar süre çalışmış olacaksın?**",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "104-mc-5",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"O zamana kadar iki saattir bekliyor olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will have been waits for two hours by then.",
        "She will have been waiting for two hour by then.",
        "She will have been waiting for two hours by then.",
        "She will have been wait for two hours by then.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She will have been waiting for two hours by then.** (süre)",
    },
    {
      id: "104-mc-6",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She will have been waiting _____ by then.** ("O zamana kadar iki saattir bekliyor olacak.")',
      options: [
        "since two hours",
        "for two hours",
        "for two houres",
        "for two hour",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **for two hours**: She will have been waiting for two hours by then. (süre)",
      speakText: "She will have been waiting for two hours by then.",
    },
    {
      id: "104-mc-7",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ for two hours by then.** ("O zamana kadar iki saattir bekliyor olacak.")',
      options: [
        "will have been waits",
        "will have been wait",
        "will have been waiting",
        "wills have been waiting",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will have been waiting**: She will have been waiting for two hours by then. (süre)",
      speakText: "She will have been waiting for two hours by then.",
    },
    {
      id: "104-mc-8",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ the roof all week.** ("Bütün hafta çatıyı onarıyor olacağız.")',
      options: [
        "will have been repairing",
        "will have been repair",
        "will have been repairs",
        "wills have been repairing",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will have been repairing**: We will have been repairing the roof all week. (all week)",
      speakText: "We will have been repairing the roof all week.",
    },
    {
      id: "104-mc-9",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They will have been travelling _____ by Christmas.** ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.")',
      options: ["for an month", "since a month", "for a month"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **for a month**: They will have been travelling for a month by Christmas. (by Christmas)",
      speakText: "They will have been travelling for a month by Christmas.",
    },
    {
      id: "104-mc-10",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **How long will you _____ by retirement?** ("Emekli olana kadar ne kadar süre çalışmış olacaksın?")',
      options: [
        "have been working",
        "have been works",
        "have been work",
        "has been working",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **have been working**: How long will you have been working by retirement? (soru)",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "104-mc-11",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"By July, I will have been studying English for three years." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün hafta çatıyı onarıyor olacağız.",
        "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.**",
      speakText: "By July, I will have been studying English for three years.",
    },
    {
      id: "104-mc-12",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"She will have been waiting for two hours by then." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        "O zamana kadar iki saattir bekliyor olacak.",
        "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **O zamana kadar iki saattir bekliyor olacak.**",
      speakText: "She will have been waiting for two hours by then.",
    },
    {
      id: "104-mc-13",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By July, I _____ English for three years.** ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.")',
      options: [
        "will have been studies",
        "will have been studying",
        "wills have been studying",
        "will have been study",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **will have been studying**: By July, I will have been studying English for three years. (for + by)",
      speakText: "By July, I will have been studying English for three years.",
    },
    {
      id: "104-mc-14",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"They will have been travelling for a month by Christmas." ifadesinin Türkçesi hangisidir?',
      options: [
        "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        "Bütün hafta çatıyı onarıyor olacağız.",
        "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Noel'e kadar bir aydır seyahat ediyor olacaklar.**",
      speakText: "They will have been travelling for a month by Christmas.",
    },
    {
      id: "104-mc-15",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"He will have been living in Berlin for a decade next spring." ifadesinin Türkçesi hangisidir?',
      options: [
        "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        "Bütün hafta çatıyı onarıyor olacağız.",
        "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Gelecek bahar on yıldır Berlin'de yaşıyor olacak.**",
      speakText: "He will have been living in Berlin for a decade next spring.",
    },
    {
      id: "104-mc-16",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ for a month by Christmas.** ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.")',
      options: [
        "will to have been travelling",
        "will has been travelling",
        "wills have been travelling",
        "will have been travelling",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will have been travelling**: They will have been travelling for a month by Christmas. (by Christmas)",
      speakText: "They will have been travelling for a month by Christmas.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "104-fb-1",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By July, I will have been studying English _____.** ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.")',
      answer: "for three years",
      acceptedAnswers: ["for three years"],
      explanation:
        "Doğru cevap **for three years**: By July, I will have been studying English for three years. (for + by)",
      speakText: "By July, I will have been studying English for three years.",
    },
    {
      id: "104-fb-2",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **How long will you have been working _____ retirement?** ("Emekli olana kadar ne kadar süre çalışmış olacaksın?")',
      answer: "by",
      acceptedAnswers: ["by"],
      explanation:
        "Doğru cevap **by**: How long will you have been working by retirement? (soru)",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "104-fb-3",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They will have been travelling for a month _____.** ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.")',
      answer: "by Christmas",
      acceptedAnswers: ["by Christmas"],
      explanation:
        "Doğru cevap **by Christmas**: They will have been travelling for a month by Christmas. (by Christmas)",
      speakText: "They will have been travelling for a month by Christmas.",
    },
    {
      id: "104-fb-4",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **How long will you _____ (work) by retirement?** ("Emekli olana kadar ne kadar süre çalışmış olacaksın?")',
      answer: "have been working",
      acceptedAnswers: ["have been working"],
      explanation:
        "Doğru cevap **have been working**: How long will you have been working by retirement? (soru)",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "104-fb-5",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will have been waiting _____ by then.** ("O zamana kadar iki saattir bekliyor olacak.")',
      answer: "for two hours",
      acceptedAnswers: ["for two hours"],
      explanation:
        "Doğru cevap **for two hours**: She will have been waiting for two hours by then. (süre)",
      speakText: "She will have been waiting for two hours by then.",
    },
    {
      id: "104-fb-6",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We will have been repairing the roof _____.** ("Bütün hafta çatıyı onarıyor olacağız.")',
      answer: "all week",
      acceptedAnswers: ["all week"],
      explanation:
        "Doğru cevap **all week**: We will have been repairing the roof all week. (all week)",
      speakText: "We will have been repairing the roof all week.",
    },
    {
      id: "104-fb-7",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ will you have been working by retirement?** ("Emekli olana kadar ne kadar süre çalışmış olacaksın?")',
      answer: "How long",
      acceptedAnswers: ["How long"],
      explanation:
        "Doğru cevap **How long**: How long will you have been working by retirement? (soru)",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "104-fb-8",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They will have been travelling _____ by Christmas.** ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.")',
      answer: "for a month",
      acceptedAnswers: ["for a month"],
      explanation:
        "Doğru cevap **for a month**: They will have been travelling for a month by Christmas. (by Christmas)",
      speakText: "They will have been travelling for a month by Christmas.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "104-tf-1",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"We will have been repairing the roof all week." cümlesi ("Bütün hafta çatıyı onarıyor olacağız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We will have been repairing the roof all week.** (all week)",
      speakText: "We will have been repairing the roof all week.",
    },
    {
      id: "104-tf-2",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"They will have been travelling for a month by Christmas." cümlesi ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They will have been travelling for a month by Christmas.** (by Christmas)",
      speakText: "They will have been travelling for a month by Christmas.",
    },
    {
      id: "104-tf-3",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"By July, I will have been studying English for three year." cümlesi ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **for three year** yerine **for three years** gelmeli: By July, I will have been studying English for three years.",
    },
    {
      id: "104-tf-4",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"By July, I will have been studying English for three years." cümlesi ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By July, I will have been studying English for three years.** (for + by)",
      speakText: "By July, I will have been studying English for three years.",
    },
    {
      id: "104-tf-5",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"How long will you have been working by retirement?" cümlesi ("Emekli olana kadar ne kadar süre çalışmış olacaksın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **How long will you have been working by retirement?** (soru)",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "104-tf-6",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"We will have been repair the roof all week." cümlesi ("Bütün hafta çatıyı onarıyor olacağız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will have been repair** yerine **will have been repairing** gelmeli: We will have been repairing the roof all week.",
    },
    {
      id: "104-tf-7",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"She will have been wait for two hours by then." cümlesi ("O zamana kadar iki saattir bekliyor olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will have been wait** yerine **will have been waiting** gelmeli: She will have been waiting for two hours by then.",
    },
    {
      id: "104-tf-8",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"They wills have been travelling for a month by Christmas." cümlesi ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills have been travelling** yerine **will have been travelling** gelmeli: They will have been travelling for a month by Christmas.",
    },
  ],
  exercisesMatching: [
    {
      id: "104-match-1",
      subtopicId: "104-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
      ],
    },
    {
      id: "104-match-2",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
      ],
    },
    {
      id: "104-match-3",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
      ],
    },
    {
      id: "104-match-4",
      subtopicId: "104-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
      ],
    },
    {
      id: "104-match-5",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
      ],
    },
    {
      id: "104-match-6",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
      ],
    },
    {
      id: "104-match-7",
      subtopicId: "104-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
      ],
    },
    {
      id: "104-match-8",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
      ],
    },
    {
      id: "104-match-9",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
      ],
    },
    {
      id: "104-match-10",
      subtopicId: "104-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
      ],
    },
    {
      id: "104-match-11",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
      ],
    },
    {
      id: "104-match-12",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
      ],
    },
    {
      id: "104-match-13",
      subtopicId: "104-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "How long will you have been working by retirement?",
          right: "Emekli olana kadar ne kadar süre çalışmış olacaksın?",
        },
      ],
    },
    {
      id: "104-match-14",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
        {
          left: "We will have been repairing the roof all week.",
          right: "Bütün hafta çatıyı onarıyor olacağız.",
        },
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
      ],
    },
    {
      id: "104-match-15",
      subtopicId: "104-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She will have been waiting for two hours by then.",
          right: "O zamana kadar iki saattir bekliyor olacak.",
        },
        {
          left: "They will have been travelling for a month by Christmas.",
          right: "Noel'e kadar bir aydır seyahat ediyor olacaklar.",
        },
        {
          left: "He will have been living in Berlin for a decade next spring.",
          right: "Gelecek bahar on yıldır Berlin'de yaşıyor olacak.",
        },
        {
          left: "By July, I will have been studying English for three years.",
          right: "Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "104-listen-1",
      subtopicId: "104-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She will have been waiting for two hours by then.",
      answer: "She will have been waiting for two hours by then.",
      acceptedAnswers: [
        "She will have been waiting for two hours by then.",
        "She will have been waiting for two hours by then",
        "She'll have been waiting for two hours by then.",
        "She'll have been waiting for two hours by then",
      ],
      explanation:
        'Duyulan cümle: **She will have been waiting for two hours by then.** ("O zamana kadar iki saattir bekliyor olacak.")',
    },
    {
      id: "104-listen-2",
      subtopicId: "104-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By July, I will have been studying English for three years.",
      answer: "By July, I will have been studying English for three years.",
      acceptedAnswers: [
        "By July, I will have been studying English for three years.",
        "By July I will have been studying English for three years.",
        "By July, I will have been studying English for three years",
        "By July, I'll have been studying English for three years.",
        "By July I'll have been studying English for three years.",
        "By July, I'll have been studying English for three years",
      ],
      explanation:
        'Duyulan cümle: **By July, I will have been studying English for three years.** ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.")',
    },
    {
      id: "104-listen-3",
      subtopicId: "104-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "How long will you have been working by retirement?",
      answer: "How long will you have been working by retirement?",
      acceptedAnswers: [
        "How long will you have been working by retirement?",
        "How long will you have been working by retirement",
        "How long will you've been working by retirement?",
        "How long will you've been working by retirement",
      ],
      explanation:
        'Duyulan cümle: **How long will you have been working by retirement?** ("Emekli olana kadar ne kadar süre çalışmış olacaksın?")',
    },
    {
      id: "104-listen-4",
      subtopicId: "104-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We will have been repairing the roof all week.",
      answer: "We will have been repairing the roof all week.",
      acceptedAnswers: [
        "We will have been repairing the roof all week.",
        "We will have been repairing the roof all week",
        "We'll have been repairing the roof all week.",
        "We'll have been repairing the roof all week",
      ],
      explanation:
        'Duyulan cümle: **We will have been repairing the roof all week.** ("Bütün hafta çatıyı onarıyor olacağız.")',
    },
  ],
  test: [
    {
      id: "test-104-mc-1",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By July, I will have been studying English _____.** ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.")',
      options: [
        "for three years",
        "for three year",
        "since three years",
        "for three yeares",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **for three years**: By July, I will have been studying English for three years. (for + by)",
      speakText: "By July, I will have been studying English for three years.",
    },
    {
      id: "test-104-mc-2",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"Noel\'e kadar bir aydır seyahat ediyor olacaklar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They will has been travelling for a month by Christmas.",
        "They will have been travelling since a month by Christmas.",
        "They will have been travelling for an month by Christmas.",
        "They will have been travelling for a month by Christmas.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **They will have been travelling for a month by Christmas.** (by Christmas)",
    },
    {
      id: "test-104-mc-3",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"Bütün hafta çatıyı onarıyor olacağız." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We will have been repair the roof all week.",
        "We will have been repairs the roof all week.",
        "We will have been repairing the roof all week.",
        "They will have been travelling for a month by Christmas.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We will have been repairing the roof all week.** (all week)",
    },
    {
      id: "test-104-mc-4",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"Temmuza kadar üç yıldır İngilizce öğreniyor olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By July, I will have been studies English for three years.",
        "By July, I will have been study English for three years.",
        "By July, I will have been studying English for three years.",
        "By July, I will have been studying English for three yeares.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **By July, I will have been studying English for three years.** (for + by)",
    },
    {
      id: "test-104-mc-5",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ will you have been working by retirement?** ("Emekli olana kadar ne kadar süre çalışmış olacaksın?")',
      options: ["What long", "How long", "Which long"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **How long**: How long will you have been working by retirement? (soru)",
      speakText: "How long will you have been working by retirement?",
    },
    {
      id: "test-104-mc-6",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ in Berlin for a decade next spring.** ("Gelecek bahar on yıldır Berlin\'de yaşıyor olacak.")',
      options: [
        "wills have been living",
        "will have been living",
        "will have been lives",
        "will have been live",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **will have been living**: He will have been living in Berlin for a decade next spring. (decade)",
      speakText: "He will have been living in Berlin for a decade next spring.",
    },
    {
      id: "test-104-mc-7",
      subtopicId: "104-1",
      type: "multiple_choice",
      prompt:
        '"Emekli olana kadar ne kadar süre çalışmış olacaksın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Which long will you have been working by retirement?",
        "How long will you have been work by retirement?",
        "How long will you have been works by retirement?",
        "How long will you have been working by retirement?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **How long will you have been working by retirement?** (soru)",
    },
    {
      id: "test-104-fb-1",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will have been waiting for two hours _____.** ("O zamana kadar iki saattir bekliyor olacak.")',
      answer: "by then",
      acceptedAnswers: ["by then"],
      explanation:
        "Doğru cevap **by then**: She will have been waiting for two hours by then. (süre)",
      speakText: "She will have been waiting for two hours by then.",
    },
    {
      id: "test-104-fb-2",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, I will have been studying English for three years.** ("Temmuza kadar üç yıldır İngilizce öğreniyor olacağım.")',
      answer: "By July",
      acceptedAnswers: ["By July"],
      explanation:
        "Doğru cevap **By July**: By July, I will have been studying English for three years. (for + by)",
      speakText: "By July, I will have been studying English for three years.",
    },
    {
      id: "test-104-fb-3",
      subtopicId: "104-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He will have been living in Berlin _____ next spring.** ("Gelecek bahar on yıldır Berlin\'de yaşıyor olacak.")',
      answer: "for a decade",
      acceptedAnswers: ["for a decade"],
      explanation:
        "Doğru cevap **for a decade**: He will have been living in Berlin for a decade next spring. (decade)",
      speakText: "He will have been living in Berlin for a decade next spring.",
    },
    {
      id: "test-104-tf-1",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"What long will you have been working by retirement?" cümlesi ("Emekli olana kadar ne kadar süre çalışmış olacaksın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What long** yerine **How long** gelmeli: How long will you have been working by retirement?",
    },
    {
      id: "test-104-tf-2",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"She will have been waiting for two hours by then." cümlesi ("O zamana kadar iki saattir bekliyor olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She will have been waiting for two hours by then.** (süre)",
      speakText: "She will have been waiting for two hours by then.",
    },
    {
      id: "test-104-tf-3",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"He will have been living in Berlin since a decade next spring." cümlesi ("Gelecek bahar on yıldır Berlin\'de yaşıyor olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **since a decade** yerine **for a decade** gelmeli: He will have been living in Berlin for a decade next spring.",
    },
    {
      id: "test-104-tf-4",
      subtopicId: "104-1",
      type: "true_false",
      prompt:
        '"He will have been living in Berlin for a decade next spring." cümlesi ("Gelecek bahar on yıldır Berlin\'de yaşıyor olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He will have been living in Berlin for a decade next spring.** (decade)",
      speakText: "He will have been living in Berlin for a decade next spring.",
    },
    {
      id: "test-104-listen-1",
      subtopicId: "104-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They will have been travelling for a month by Christmas.",
      answer: "They will have been travelling for a month by Christmas.",
      acceptedAnswers: [
        "They will have been travelling for a month by Christmas.",
        "They will have been travelling for a month by Christmas",
        "They'll have been travelling for a month by Christmas.",
        "They'll have been travelling for a month by Christmas",
      ],
      explanation:
        'Duyulan cümle: **They will have been travelling for a month by Christmas.** ("Noel\'e kadar bir aydır seyahat ediyor olacaklar.")',
    },
    {
      id: "test-104-listen-2",
      subtopicId: "104-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He will have been living in Berlin for a decade next spring.",
      answer: "He will have been living in Berlin for a decade next spring.",
      acceptedAnswers: [
        "He will have been living in Berlin for a decade next spring.",
        "He will have been living in Berlin for a decade next spring",
        "He'll have been living in Berlin for a decade next spring.",
        "He'll have been living in Berlin for a decade next spring",
      ],
      explanation:
        'Duyulan cümle: **He will have been living in Berlin for a decade next spring.** ("Gelecek bahar on yıldır Berlin\'de yaşıyor olacak.")',
    },
  ],
};
