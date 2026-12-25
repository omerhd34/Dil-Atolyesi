import type { TopicContent } from "@/data/grammar/types";

export const topicContent77: TopicContent = {
  topicId: "77",
  level: "B1",
  title: "Çıkarım Bildiren Modallar",
  titleEng: "Modals Expressing Deduction",
  titleEx: "Must, Can't, May, Might, Could",
  intro:
    "Bir şeyi kesin bilmediğimizde elimizdeki ipuçlarından sonuç çıkarırız; İngilizcede bunun derecesini modal fiiller gösterir. **\\Must\\** «kesin öyledir», **\\can't\\** «öyle olamaz», **\\may / might / could\\** ise «olabilir» anlamı verir: **\\She must be tired.\\**, **\\He can't be serious.\\** Olumsuz çıkarımda **\\mustn't\\** değil **\\can't\\** kullanılır. Bu cümlelerde **\\must\\** zorunluluk değil, güçlü bir tahmin bildirir.",
  testIntro:
    "Bu test, **Çıkarım Bildiren Modallar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "77-1",
        title: "Çıkarım Bildiren Modallar",
        titleEn: "Modals Expressing Deduction",
        paragraphs: [
          "Kanıta dayalı güçlü çıkarım: **\\must\\** (kesinlikle): **\\He must be tired.\\** Olumsuz güçlü red: **\\can't\\** / **\\cannot\\**: **\\She can't be at home; the lights are off.\\**",
          "Zayıf olasılık: **\\may\\**, **\\might\\**, **\\could\\**: **\\It might rain later.\\** Hepsi şimdiki tahmin için kullanılır.",
          "Anlam kayması: **\\must\\** zorunluluk değil, **kanıt → sonuç** bağı kurar. Bağlamdan hangi anlamın geçerli olduğunu seç.",
          "Kapıdaki ayakkabılara bakıp üç tahmin cümlesi yaz: biri **\\must\\**, biri **\\can't\\**, biri **\\might\\**.",
        ],
        examplesTitle: "Çıkarım modalları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\must be\\ the manager — everyone listens to him.",
            tr: "Kesin müdür — herkes onu dinliyor.",
            note: "must (çıkarım)",
          },
          {
            en: "She \\can't be\\ asleep; I hear her typing.",
            tr: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
            note: "can't",
          },
          {
            en: "They \\might be\\ stuck in traffic.",
            tr: "Trafikte sıkışmış olabilirler.",
            note: "might",
          },
          {
            en: "It \\could rain\\ this evening.",
            tr: "Bu akşam yağmur yağabilir.",
            note: "could",
          },
          {
            en: "He \\may know\\ the answer.",
            tr: "Cevabı biliyor olabilir.",
            note: "may",
          },
          {
            en: "You \\must be\\ joking!",
            tr: "Şaka yapıyor olmalısın!",
            note: "must + şaşkınlık",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "77-mc-1",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"It could rain this evening." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cevabı biliyor olabilir.",
        "Şaka yapıyor olmalısın!",
        "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        "Bu akşam yağmur yağabilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bu akşam yağmur yağabilir.**",
      speakText: "It could rain this evening.",
    },
    {
      id: "77-mc-2",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"You must be joking!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Cevabı biliyor olabilir.",
        "Bu akşam yağmur yağabilir.",
        "Şaka yapıyor olmalısın!",
        "Uyuyor olamaz; yazı yazdığını duyuyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Şaka yapıyor olmalısın!**",
      speakText: "You must be joking!",
    },
    {
      id: "77-mc-3",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"She can\'t be asleep; I hear her typing." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu akşam yağmur yağabilir.",
        "Trafikte sıkışmış olabilirler.",
        "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        "Şaka yapıyor olmalısın!",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Uyuyor olamaz; yazı yazdığını duyuyorum.**",
      speakText: "She can't be asleep; I hear her typing.",
    },
    {
      id: "77-mc-4",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"Cevabı biliyor olabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He may knows the answer.",
        "She can't be asleep; I hear her typing.",
        "He may to know the answer.",
        "He may know the answer.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **He may know the answer.** (may)",
    },
    {
      id: "77-mc-5",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"He may know the answer." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cevabı biliyor olabilir.",
        "Trafikte sıkışmış olabilirler.",
        "Kesin müdür — herkes onu dinliyor.",
        "Şaka yapıyor olmalısın!",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Cevabı biliyor olabilir.**",
      speakText: "He may know the answer.",
    },
    {
      id: "77-mc-6",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"He must be the manager — everyone listens to him." ifadesinin Türkçesi hangisidir?',
      options: [
        "Trafikte sıkışmış olabilirler.",
        "Şaka yapıyor olmalısın!",
        "Kesin müdür — herkes onu dinliyor.",
        "Cevabı biliyor olabilir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kesin müdür — herkes onu dinliyor.**",
      speakText: "He must be the manager — everyone listens to him.",
    },
    {
      id: "77-mc-7",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"Uyuyor olamaz; yazı yazdığını duyuyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She can't be asleep; I hear her typing.",
        "They might be stuck in traffic.",
        "She don't ca be asleep; I hear her typing.",
        "She can't to be asleep; I hear her typing.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She can't be asleep; I hear her typing.** (can't)",
    },
    {
      id: "77-mc-8",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"Şaka yapıyor olmalısın!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You must be joking!",
        "You musts be joking!",
        "You must to be joking!",
        "She can't be asleep; I hear her typing.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **You must be joking!** (must + şaşkınlık)",
    },
    {
      id: "77-mc-9",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ stuck in traffic.** ("Trafikte sıkışmış olabilirler.")',
      options: ["mights be", "might to be", "does might be", "might be"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **might be**: They might be stuck in traffic. (might)",
      speakText: "They might be stuck in traffic.",
    },
    {
      id: "77-mc-10",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"They might be stuck in traffic." ifadesinin Türkçesi hangisidir?',
      options: [
        "Trafikte sıkışmış olabilirler.",
        "Kesin müdür — herkes onu dinliyor.",
        "Bu akşam yağmur yağabilir.",
        "Cevabı biliyor olabilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Trafikte sıkışmış olabilirler.**",
      speakText: "They might be stuck in traffic.",
    },
    {
      id: "77-mc-11",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"Bu akşam yağmur yağabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It could to rain this evening.",
        "It could rains this evening.",
        "She can't be asleep; I hear her typing.",
        "It could rain this evening.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **It could rain this evening.** (could)",
    },
    {
      id: "77-mc-12",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ joking!** ("Şaka yapıyor olmalısın!")',
      options: ["must be", "musts be", "does must be", "must to be"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must be**: You must be joking! (must + şaşkınlık)",
      speakText: "You must be joking!",
    },
  ],
  exercisesFillBlank: [
    {
      id: "77-fb-1",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ joking!** ("Şaka yapıyor olmalısın!")',
      answer: "must be",
      acceptedAnswers: ["must be"],
      explanation:
        "Doğru cevap **must be**: You must be joking! (must + şaşkınlık)",
      speakText: "You must be joking!",
    },
    {
      id: "77-fb-2",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ the manager — everyone listens to him.** ("Kesin müdür — herkes onu dinliyor.")',
      answer: "must be",
      acceptedAnswers: ["must be"],
      explanation:
        "Doğru cevap **must be**: He must be the manager — everyone listens to him. (must (çıkarım))",
      speakText: "He must be the manager — everyone listens to him.",
    },
    {
      id: "77-fb-3",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ stuck in traffic.** ("Trafikte sıkışmış olabilirler.")',
      answer: "might be",
      acceptedAnswers: ["might be"],
      explanation:
        "Doğru cevap **might be**: They might be stuck in traffic. (might)",
      speakText: "They might be stuck in traffic.",
    },
    {
      id: "77-fb-4",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (know) the answer.** ("Cevabı biliyor olabilir.")',
      answer: "may know",
      acceptedAnswers: ["may know"],
      explanation: "Doğru cevap **may know**: He may know the answer. (may)",
      speakText: "He may know the answer.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "77-tf-1",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"She don\'t ca be asleep; I hear her typing." cümlesi ("Uyuyor olamaz; yazı yazdığını duyuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't ca be** yerine **can't be** gelmeli: She can't be asleep; I hear her typing.",
    },
    {
      id: "77-tf-2",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"It could rain this evening." cümlesi ("Bu akşam yağmur yağabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It could rain this evening.** (could)",
      speakText: "It could rain this evening.",
    },
    {
      id: "77-tf-3",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"They mights be stuck in traffic." cümlesi ("Trafikte sıkışmış olabilirler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **mights be** yerine **might be** gelmeli: They might be stuck in traffic.",
    },
    {
      id: "77-tf-4",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"You must be joking!" cümlesi ("Şaka yapıyor olmalısın!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You must be joking!** (must + şaşkınlık)",
      speakText: "You must be joking!",
    },
    {
      id: "77-tf-5",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"You musts be joking!" cümlesi ("Şaka yapıyor olmalısın!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **musts be** yerine **must be** gelmeli: You must be joking!",
    },
    {
      id: "77-tf-6",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"He musts be the manager — everyone listens to him." cümlesi ("Kesin müdür — herkes onu dinliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **musts be** yerine **must be** gelmeli: He must be the manager — everyone listens to him.",
    },
    {
      id: "77-tf-7",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"They might be stuck in traffic." cümlesi ("Trafikte sıkışmış olabilirler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They might be stuck in traffic.** (might)",
      speakText: "They might be stuck in traffic.",
    },
    {
      id: "77-tf-8",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"She can\'t be asleep; I hear her typing." cümlesi ("Uyuyor olamaz; yazı yazdığını duyuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She can't be asleep; I hear her typing.** (can't)",
      speakText: "She can't be asleep; I hear her typing.",
    },
  ],
  exercisesMatching: [
    {
      id: "77-match-1",
      subtopicId: "77-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
      ],
    },
    {
      id: "77-match-2",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
      ],
    },
    {
      id: "77-match-3",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
      ],
    },
    {
      id: "77-match-4",
      subtopicId: "77-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
      ],
    },
    {
      id: "77-match-5",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
      ],
    },
    {
      id: "77-match-6",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
      ],
    },
    {
      id: "77-match-7",
      subtopicId: "77-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
      ],
    },
    {
      id: "77-match-8",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
      ],
    },
    {
      id: "77-match-9",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
      ],
    },
    {
      id: "77-match-10",
      subtopicId: "77-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
      ],
    },
    {
      id: "77-match-11",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
      ],
    },
    {
      id: "77-match-12",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
      ],
    },
    {
      id: "77-match-13",
      subtopicId: "77-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
      ],
    },
    {
      id: "77-match-14",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "She can't be asleep; I hear her typing.",
          right: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
        },
        {
          left: "He may know the answer.",
          right: "Cevabı biliyor olabilir.",
        },
      ],
    },
    {
      id: "77-match-15",
      subtopicId: "77-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They might be stuck in traffic.",
          right: "Trafikte sıkışmış olabilirler.",
        },
        {
          left: "It could rain this evening.",
          right: "Bu akşam yağmur yağabilir.",
        },
        {
          left: "You must be joking!",
          right: "Şaka yapıyor olmalısın!",
        },
        {
          left: "He must be the manager — everyone listens to him.",
          right: "Kesin müdür — herkes onu dinliyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "77-listen-1",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He must be the manager — everyone listens to him.",
      answer: "He must be the manager — everyone listens to him.",
      acceptedAnswers: [
        "He must be the manager — everyone listens to him.",
        "He must be the manager — everyone listens to him",
      ],
      explanation:
        'Duyulan cümle: **He must be the manager — everyone listens to him.** ("Kesin müdür — herkes onu dinliyor.")',
    },
    {
      id: "77-listen-2",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She can't be asleep; I hear her typing.",
      answer: "She can't be asleep; I hear her typing.",
      acceptedAnswers: [
        "She can't be asleep; I hear her typing.",
        "She can't be asleep I hear her typing.",
        "She can't be asleep; I hear her typing",
        "She cannot be asleep; I hear her typing.",
        "She cannot be asleep I hear her typing.",
        "She cannot be asleep; I hear her typing",
      ],
      explanation:
        'Duyulan cümle: **She can\'t be asleep; I hear her typing.** ("Uyuyor olamaz; yazı yazdığını duyuyorum.")',
    },
    {
      id: "77-listen-3",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They might be stuck in traffic.",
      answer: "They might be stuck in traffic.",
      acceptedAnswers: [
        "They might be stuck in traffic.",
        "They might be stuck in traffic",
      ],
      explanation:
        'Duyulan cümle: **They might be stuck in traffic.** ("Trafikte sıkışmış olabilirler.")',
    },
    {
      id: "77-listen-4",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It could rain this evening.",
      answer: "It could rain this evening.",
      acceptedAnswers: [
        "It could rain this evening.",
        "It could rain this evening",
      ],
      explanation:
        'Duyulan cümle: **It could rain this evening.** ("Bu akşam yağmur yağabilir.")',
    },
  ],
  test: [
    {
      id: "test-77-mc-1",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ asleep; I hear her typing.** ("Uyuyor olamaz; yazı yazdığını duyuyorum.")',
      options: ["can't to be", "can't be", "don't ca be", "doesn't ca be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **can't be**: She can't be asleep; I hear her typing. (can't)",
      speakText: "She can't be asleep; I hear her typing.",
    },
    {
      id: "test-77-mc-2",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"Trafikte sıkışmış olabilirler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He must be the manager — everyone listens to him.",
        "They mights be stuck in traffic.",
        "They might be stuck in traffic.",
        "They might to be stuck in traffic.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **They might be stuck in traffic.** (might)",
    },
    {
      id: "test-77-mc-3",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ the answer.** ("Cevabı biliyor olabilir.")',
      options: ["may know", "may knowing", "may to know", "may knows"],
      correctIndex: 0,
      explanation: "Doğru cevap **may know**: He may know the answer. (may)",
      speakText: "He may know the answer.",
    },
    {
      id: "test-77-mc-4",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ this evening.** ("Bu akşam yağmur yağabilir.")',
      options: ["could rain", "could to rain", "could rains", "could raining"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **could rain**: It could rain this evening. (could)",
      speakText: "It could rain this evening.",
    },
    {
      id: "test-77-mc-5",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        '"Kesin müdür — herkes onu dinliyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He musts be the manager — everyone listens to him.",
        "He must be the manager — everyone listens to him.",
        "He must to be the manager — everyone listens to him.",
        "They might be stuck in traffic.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **He must be the manager — everyone listens to him.** (must (çıkarım))",
    },
    {
      id: "test-77-mc-6",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ the manager — everyone listens to him.** ("Kesin müdür — herkes onu dinliyor.")',
      options: ["must be", "must to be", "musts be", "does must be"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must be**: He must be the manager — everyone listens to him. (must (çıkarım))",
      speakText: "He must be the manager — everyone listens to him.",
    },
    {
      id: "test-77-fb-1",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ asleep; I hear her typing.** ("Uyuyor olamaz; yazı yazdığını duyuyorum.")',
      answer: "can't be",
      acceptedAnswers: ["can't be", "cannot be"],
      explanation:
        "Doğru cevap **can't be**: She can't be asleep; I hear her typing. (can't)",
      speakText: "She can't be asleep; I hear her typing.",
    },
    {
      id: "test-77-fb-2",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (rain) this evening.** ("Bu akşam yağmur yağabilir.")',
      answer: "could rain",
      acceptedAnswers: ["could rain"],
      explanation:
        "Doğru cevap **could rain**: It could rain this evening. (could)",
      speakText: "It could rain this evening.",
    },
    {
      id: "test-77-tf-1",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"He may to know the answer." cümlesi ("Cevabı biliyor olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **may to know** yerine **may know** gelmeli: He may know the answer.",
    },
    {
      id: "test-77-tf-2",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"He may know the answer." cümlesi ("Cevabı biliyor olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He may know the answer.** (may)",
      speakText: "He may know the answer.",
    },
    {
      id: "test-77-tf-3",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"It could to rain this evening." cümlesi ("Bu akşam yağmur yağabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **could to rain** yerine **could rain** gelmeli: It could rain this evening.",
    },
    {
      id: "test-77-tf-4",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"He must be the manager — everyone listens to him." cümlesi ("Kesin müdür — herkes onu dinliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He must be the manager — everyone listens to him.** (must (çıkarım))",
      speakText: "He must be the manager — everyone listens to him.",
    },
    {
      id: "test-77-listen-1",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "You must be joking!",
      answer: "You must be joking!",
      acceptedAnswers: ["You must be joking!", "You must be joking"],
      explanation:
        'Duyulan cümle: **You must be joking!** ("Şaka yapıyor olmalısın!")',
    },
    {
      id: "test-77-listen-2",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He may know the answer.",
      answer: "He may know the answer.",
      acceptedAnswers: ["He may know the answer.", "He may know the answer"],
      explanation:
        'Duyulan cümle: **He may know the answer.** ("Cevabı biliyor olabilir.")',
    },
  ],
};
