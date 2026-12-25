import type { TopicContent } from "@/data/grammar/types";

export const topicContent71: TopicContent = {
  topicId: "71",
  level: "B1",
  title: "Gelecekte Devam Eden Zaman",
  titleEng: "Future Continuous",
  titleEx: "Will Be + V-ing, This Time Tomorrow",
  intro:
    "**Future Continuous**, gelecekte belirli bir anda sürüyor olacak eylemi anlatır: **\\This time tomorrow, I will be flying to London.\\** (Yarın bu saatlerde Londra'ya uçuyor olacağım.) Kalıbı **\\will be\\** + fiil + **\\-ing\\** şeklindedir. Birinin planını baskı hissettirmeden sormak için de kullanılır: **\\Will you be using the car tonight?\\**",
  testIntro:
    "Bu test, **Gelecekte Devam Eden Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **15 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "71-1",
        title: "Gelecekte Devam Eden Zaman",
        titleEn: "Future Continuous",
        paragraphs: [
          "**\\Future Continuous\\**: **\\will be + V-ing\\**. Gelecekte bir zaman diliminde devam eden eylem: **\\This time tomorrow I will be flying to Paris.\\**",
          "Planlanmış randevular ve «o sırada ne yapıyor olacağım» sorularında kullanılır: **\\Will you be working at six?\\**",
          "**\\Will\\** + yüklemin kökü ile basit gelecek karşılaştır: **\\I will call you\\** (tek eylem) / **\\I will be calling you\\** (süreç veya kesintisiz faaliyet).",
          "Yarın aynı saatte kendini hayal et; üç cümle **\\Future Continuous\\** ile yaz.",
        ],
        examplesTitle: "Future Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\This time next week\\ I \\will be lying\\ on the beach.",
            tr: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
            note: "this time",
          },
          {
            en: "She \\will be studying\\ at eight.",
            tr: "Saat sekizde ders çalışıyor olacak.",
            note: "belirli saat",
          },
          {
            en: "\\Will you be using\\ the car tonight?",
            tr: "Bu gece arabayı kullanıyor olacak mısın?",
            note: "soru",
          },
          {
            en: "They \\will be waiting\\ when we \\arrive\\.",
            tr: "Biz vardığımızda bekliyor olacaklar.",
            note: "bekleyen süreç",
          },
          {
            en: "I \\won't be working\\ on Friday afternoon.",
            tr: "Cuma öğleden sonra çalışıyor olmayacağım.",
            note: "olumsuz",
          },
          {
            en: "While you \\are travelling\\, I \\will be working\\.",
            tr: "Sen seyahat ederken ben çalışıyor olacağım.",
            note: "while",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "71-mc-1",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"I won\'t be working on Friday afternoon." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cuma öğleden sonra çalışıyor olmayacağım.",
        "Saat sekizde ders çalışıyor olacak.",
        "Sen seyahat ederken ben çalışıyor olacağım.",
        "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Cuma öğleden sonra çalışıyor olmayacağım.**",
      speakText: "I won't be working on Friday afternoon.",
    },
    {
      id: "71-mc-2",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"They will be waiting when we arrive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cuma öğleden sonra çalışıyor olmayacağım.",
        "Biz vardığımızda bekliyor olacaklar.",
        "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        "Saat sekizde ders çalışıyor olacak.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Biz vardığımızda bekliyor olacaklar.**",
      speakText: "They will be waiting when we arrive.",
    },
    {
      id: "71-mc-3",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Will you be using the car tonight?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu gece arabayı kullanıyor olacak mısın?",
        "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        "Biz vardığımızda bekliyor olacaklar.",
        "Cuma öğleden sonra çalışıyor olmayacağım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu gece arabayı kullanıyor olacak mısın?**",
      speakText: "Will you be using the car tonight?",
    },
    {
      id: "71-mc-4",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Biz vardığımızda bekliyor olacaklar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They will be waiting when we arrives.",
        "They will be waiting when we arriving.",
        "They will be waits when we arrive.",
        "They will be waiting when we arrive.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **They will be waiting when we arrive.** (bekleyen süreç)",
    },
    {
      id: "71-mc-5",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"This time next week I will be lying on the beach." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        "Bu gece arabayı kullanıyor olacak mısın?",
        "Biz vardığımızda bekliyor olacaklar.",
        "Saat sekizde ders çalışıyor olacak.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Gelecek hafta bu saatte plajda uzanıyor olacağım.**",
      speakText: "This time next week I will be lying on the beach.",
    },
    {
      id: "71-mc-6",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Bu gece arabayı kullanıyor olacak mısın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Will you be use the car tonight?",
        "She will be studying at eight.",
        "Will you be using the car tonight?",
        "Will you be uses the car tonight?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Will you be using the car tonight?** (soru)",
    },
    {
      id: "71-mc-7",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"She will be studying at eight." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cuma öğleden sonra çalışıyor olmayacağım.",
        "Biz vardığımızda bekliyor olacaklar.",
        "Saat sekizde ders çalışıyor olacak.",
        "Bu gece arabayı kullanıyor olacak mısın?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Saat sekizde ders çalışıyor olacak.**",
      speakText: "She will be studying at eight.",
    },
    {
      id: "71-mc-8",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ on Friday afternoon.** ("Cuma öğleden sonra çalışıyor olmayacağım.")',
      options: [
        "won't be work",
        "won't be works",
        "won't be working",
        "don't will be working",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **won't be working**: I won't be working on Friday afternoon. (olumsuz)",
      speakText: "I won't be working on Friday afternoon.",
    },
    {
      id: "71-mc-9",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek hafta bu saatte plajda uzanıyor olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This time next week I will be lying on the beach.",
        "This time next week I will be lies on the beach.",
        "This time next week I will be lie on the beach.",
        "She will be studying at eight.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **This time next week I will be lying on the beach.** (this time)",
    },
    {
      id: "71-mc-10",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"While you are travelling, I will be working." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        "Sen seyahat ederken ben çalışıyor olacağım.",
        "Saat sekizde ders çalışıyor olacak.",
        "Bu gece arabayı kullanıyor olacak mısın?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Sen seyahat ederken ben çalışıyor olacağım.**",
      speakText: "While you are travelling, I will be working.",
    },
    {
      id: "71-mc-11",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This time next week I _____ on the beach.** ("Gelecek hafta bu saatte plajda uzanıyor olacağım.")',
      options: ["will be lay", "will be lies", "will be lying", "will be lie"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will be lying**: This time next week I will be lying on the beach. (this time)",
      speakText: "This time next week I will be lying on the beach.",
    },
    {
      id: "71-mc-12",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They will be waiting when we _____.** ("Biz vardığımızda bekliyor olacaklar.")',
      options: ["arriving", "arrives", "arrive", "to arrive"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **arrive**: They will be waiting when we arrive. (bekleyen süreç)",
      speakText: "They will be waiting when we arrive.",
    },
    {
      id: "71-mc-13",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **While you are travelling, I _____.** ("Sen seyahat ederken ben çalışıyor olacağım.")',
      options: [
        "will be work",
        "wills be working",
        "will be works",
        "will be working",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will be working**: While you are travelling, I will be working. (while)",
      speakText: "While you are travelling, I will be working.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "71-fb-1",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This time next week I _____ (lie) on the beach.** ("Gelecek hafta bu saatte plajda uzanıyor olacağım.")',
      answer: "will be lying",
      acceptedAnswers: ["will be lying"],
      explanation:
        "Doğru cevap **will be lying**: This time next week I will be lying on the beach. (this time)",
      speakText: "This time next week I will be lying on the beach.",
    },
    {
      id: "71-fb-2",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **While you _____, I will be working.** ("Sen seyahat ederken ben çalışıyor olacağım.")',
      answer: "are travelling",
      acceptedAnswers: ["are travelling"],
      explanation:
        "Doğru cevap **are travelling**: While you are travelling, I will be working. (while)",
      speakText: "While you are travelling, I will be working.",
    },
    {
      id: "71-fb-3",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **While you are travelling, I _____ (work).** ("Sen seyahat ederken ben çalışıyor olacağım.")',
      answer: "will be working",
      acceptedAnswers: ["will be working"],
      explanation:
        "Doğru cevap **will be working**: While you are travelling, I will be working. (while)",
      speakText: "While you are travelling, I will be working.",
    },
    {
      id: "71-fb-4",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (wait) when we arrive.** ("Biz vardığımızda bekliyor olacaklar.")',
      answer: "will be waiting",
      acceptedAnswers: ["will be waiting"],
      explanation:
        "Doğru cevap **will be waiting**: They will be waiting when we arrive. (bekleyen süreç)",
      speakText: "They will be waiting when we arrive.",
    },
    {
      id: "71-fb-5",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (work) on Friday afternoon.** ("Cuma öğleden sonra çalışıyor olmayacağım.")',
      answer: "won't be working",
      acceptedAnswers: ["won't be working", "will not be working"],
      explanation:
        "Doğru cevap **won't be working**: I won't be working on Friday afternoon. (olumsuz)",
      speakText: "I won't be working on Friday afternoon.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "71-tf-1",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"She will be studying at eight." cümlesi ("Saat sekizde ders çalışıyor olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She will be studying at eight.** (belirli saat)",
      speakText: "She will be studying at eight.",
    },
    {
      id: "71-tf-2",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"I won\'t be working on Friday afternoon." cümlesi ("Cuma öğleden sonra çalışıyor olmayacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I won't be working on Friday afternoon.** (olumsuz)",
      speakText: "I won't be working on Friday afternoon.",
    },
    {
      id: "71-tf-3",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"They will be waiting when we arrives." cümlesi ("Biz vardığımızda bekliyor olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **arrives** yerine **arrive** gelmeli: They will be waiting when we arrive.",
    },
    {
      id: "71-tf-4",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"This time next week I will be lie on the beach." cümlesi ("Gelecek hafta bu saatte plajda uzanıyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will be lie** yerine **will be lying** gelmeli: This time next week I will be lying on the beach.",
    },
    {
      id: "71-tf-5",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"While you am travelling, I will be working." cümlesi ("Sen seyahat ederken ben çalışıyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am travelling** yerine **are travelling** gelmeli: While you are travelling, I will be working.",
    },
    {
      id: "71-tf-6",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"They will be waiting when we arrive." cümlesi ("Biz vardığımızda bekliyor olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They will be waiting when we arrive.** (bekleyen süreç)",
      speakText: "They will be waiting when we arrive.",
    },
    {
      id: "71-tf-7",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"She will be study at eight." cümlesi ("Saat sekizde ders çalışıyor olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will be study** yerine **will be studying** gelmeli: She will be studying at eight.",
    },
    {
      id: "71-tf-8",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"Will you be using the car tonight?" cümlesi ("Bu gece arabayı kullanıyor olacak mısın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Will you be using the car tonight?** (soru)",
      speakText: "Will you be using the car tonight?",
    },
  ],
  exercisesMatching: [
    {
      id: "71-match-1",
      subtopicId: "71-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
      ],
    },
    {
      id: "71-match-2",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
      ],
    },
    {
      id: "71-match-3",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
      ],
    },
    {
      id: "71-match-4",
      subtopicId: "71-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
      ],
    },
    {
      id: "71-match-5",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
      ],
    },
    {
      id: "71-match-6",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
      ],
    },
    {
      id: "71-match-7",
      subtopicId: "71-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
      ],
    },
    {
      id: "71-match-8",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
      ],
    },
    {
      id: "71-match-9",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
      ],
    },
    {
      id: "71-match-10",
      subtopicId: "71-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
      ],
    },
    {
      id: "71-match-11",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
      ],
    },
    {
      id: "71-match-12",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
      ],
    },
    {
      id: "71-match-13",
      subtopicId: "71-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
      ],
    },
    {
      id: "71-match-14",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I won't be working on Friday afternoon.",
          right: "Cuma öğleden sonra çalışıyor olmayacağım.",
        },
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
        {
          left: "She will be studying at eight.",
          right: "Saat sekizde ders çalışıyor olacak.",
        },
      ],
    },
    {
      id: "71-match-15",
      subtopicId: "71-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "While you are travelling, I will be working.",
          right: "Sen seyahat ederken ben çalışıyor olacağım.",
        },
        {
          left: "This time next week I will be lying on the beach.",
          right: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
        },
        {
          left: "Will you be using the car tonight?",
          right: "Bu gece arabayı kullanıyor olacak mısın?",
        },
        {
          left: "They will be waiting when we arrive.",
          right: "Biz vardığımızda bekliyor olacaklar.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "71-listen-1",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She will be studying at eight.",
      answer: "She will be studying at eight.",
      acceptedAnswers: [
        "She will be studying at eight.",
        "She will be studying at eight",
        "She'll be studying at eight.",
        "She'll be studying at eight",
      ],
      explanation:
        'Duyulan cümle: **She will be studying at eight.** ("Saat sekizde ders çalışıyor olacak.")',
    },
    {
      id: "71-listen-2",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They will be waiting when we arrive.",
      answer: "They will be waiting when we arrive.",
      acceptedAnswers: [
        "They will be waiting when we arrive.",
        "They will be waiting when we arrive",
        "They'll be waiting when we arrive.",
        "They'll be waiting when we arrive",
      ],
      explanation:
        'Duyulan cümle: **They will be waiting when we arrive.** ("Biz vardığımızda bekliyor olacaklar.")',
    },
    {
      id: "71-listen-3",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "While you are travelling, I will be working.",
      answer: "While you are travelling, I will be working.",
      acceptedAnswers: [
        "While you are travelling, I will be working.",
        "While you are travelling I will be working.",
        "While you are travelling, I will be working",
        "While you're travelling, I will be working.",
        "While you're travelling I will be working.",
        "While you're travelling, I will be working",
        "While you are travelling, I'll be working.",
        "While you are travelling I'll be working.",
        "While you are travelling, I'll be working",
        "While you're travelling, I'll be working.",
        "While you're travelling I'll be working.",
        "While you're travelling, I'll be working",
      ],
      explanation:
        'Duyulan cümle: **While you are travelling, I will be working.** ("Sen seyahat ederken ben çalışıyor olacağım.")',
    },
    {
      id: "71-listen-4",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I won't be working on Friday afternoon.",
      answer: "I won't be working on Friday afternoon.",
      acceptedAnswers: [
        "I won't be working on Friday afternoon.",
        "I won't be working on Friday afternoon",
        "I will not be working on Friday afternoon.",
        "I will not be working on Friday afternoon",
        "I'll not be working on Friday afternoon.",
        "I'll not be working on Friday afternoon",
      ],
      explanation:
        'Duyulan cümle: **I won\'t be working on Friday afternoon.** ("Cuma öğleden sonra çalışıyor olmayacağım.")',
    },
  ],
  test: [
    {
      id: "test-71-mc-1",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Sen seyahat ederken ben çalışıyor olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "While you are travelling, I will be working.",
        "While you are travelling, I will be work.",
        "While you am travelling, I will be working.",
        "While you is travelling, I will be working.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **While you are travelling, I will be working.** (while)",
    },
    {
      id: "test-71-mc-2",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Saat sekizde ders çalışıyor olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will be study at eight.",
        "Will you be using the car tonight?",
        "She will be studying at eight.",
        "She will be studies at eight.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She will be studying at eight.** (belirli saat)",
    },
    {
      id: "test-71-mc-3",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **While you _____, I will be working.** ("Sen seyahat ederken ben çalışıyor olacağım.")',
      options: [
        "is travelling",
        "are travelling",
        "am travelling",
        "be travelling",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **are travelling**: While you are travelling, I will be working. (while)",
      speakText: "While you are travelling, I will be working.",
    },
    {
      id: "test-71-mc-4",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the car tonight?** ("Bu gece arabayı kullanıyor olacak mısın?")',
      options: [
        "Will you be uses",
        "Will you be use",
        "Wills you be using",
        "Will you be using",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **Will you be using**: Will you be using the car tonight? (soru)",
      speakText: "Will you be using the car tonight?",
    },
    {
      id: "test-71-mc-5",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ at eight.** ("Saat sekizde ders çalışıyor olacak.")',
      options: [
        "will be study",
        "will be studies",
        "will be studying",
        "wills be studying",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will be studying**: She will be studying at eight. (belirli saat)",
      speakText: "She will be studying at eight.",
    },
    {
      id: "test-71-mc-6",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ when we arrive.** ("Biz vardığımızda bekliyor olacaklar.")',
      options: [
        "will be waits",
        "wills be waiting",
        "will be waiting",
        "will be wait",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will be waiting**: They will be waiting when we arrive. (bekleyen süreç)",
      speakText: "They will be waiting when we arrive.",
    },
    {
      id: "test-71-mc-7",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Cuma öğleden sonra çalışıyor olmayacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I won't be works on Friday afternoon.",
        "I won't be working on Friday afternoon.",
        "I won't be work on Friday afternoon.",
        "While you are travelling, I will be working.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I won't be working on Friday afternoon.** (olumsuz)",
    },
    {
      id: "test-71-fb-1",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They will be waiting when we _____.** ("Biz vardığımızda bekliyor olacaklar.")',
      answer: "arrive",
      acceptedAnswers: ["arrive"],
      explanation:
        "Doğru cevap **arrive**: They will be waiting when we arrive. (bekleyen süreç)",
      speakText: "They will be waiting when we arrive.",
    },
    {
      id: "test-71-fb-2",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (study) at eight.** ("Saat sekizde ders çalışıyor olacak.")',
      answer: "will be studying",
      acceptedAnswers: ["will be studying"],
      explanation:
        "Doğru cevap **will be studying**: She will be studying at eight. (belirli saat)",
      speakText: "She will be studying at eight.",
    },
    {
      id: "test-71-tf-1",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"While you are travelling, I will be working." cümlesi ("Sen seyahat ederken ben çalışıyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **While you are travelling, I will be working.** (while)",
      speakText: "While you are travelling, I will be working.",
    },
    {
      id: "test-71-tf-2",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"Will you be use the car tonight?" cümlesi ("Bu gece arabayı kullanıyor olacak mısın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Will you be use** yerine **Will you be using** gelmeli: Will you be using the car tonight?",
    },
    {
      id: "test-71-tf-3",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"I won\'t be work on Friday afternoon." cümlesi ("Cuma öğleden sonra çalışıyor olmayacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **won't be work** yerine **won't be working** gelmeli: I won't be working on Friday afternoon.",
    },
    {
      id: "test-71-tf-4",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"This time next week I will be lying on the beach." cümlesi ("Gelecek hafta bu saatte plajda uzanıyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **This time next week I will be lying on the beach.** (this time)",
      speakText: "This time next week I will be lying on the beach.",
    },
    {
      id: "test-71-listen-1",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Will you be using the car tonight?",
      answer: "Will you be using the car tonight?",
      acceptedAnswers: [
        "Will you be using the car tonight?",
        "Will you be using the car tonight",
      ],
      explanation:
        'Duyulan cümle: **Will you be using the car tonight?** ("Bu gece arabayı kullanıyor olacak mısın?")',
    },
    {
      id: "test-71-listen-2",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "This time next week I will be lying on the beach.",
      answer: "This time next week I will be lying on the beach.",
      acceptedAnswers: [
        "This time next week I will be lying on the beach.",
        "This time next week I will be lying on the beach",
        "This time next week I'll be lying on the beach.",
        "This time next week I'll be lying on the beach",
      ],
      explanation:
        'Duyulan cümle: **This time next week I will be lying on the beach.** ("Gelecek hafta bu saatte plajda uzanıyor olacağım.")',
    },
  ],
};
