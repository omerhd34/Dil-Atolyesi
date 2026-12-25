import type { TopicContent } from "@/data/grammar/types";

export const topicContent75: TopicContent = {
  topicId: "75",
  level: "B1",
  title: "Koşul Cümlelerinin Karşılaştırılması",
  titleEng: "Zero, First, Second and Third Conditionals",
  titleEx: "Zero, First, Second, Third, Conditionals",
  intro:
    "Koşul cümlelerini birbirinden ayıran şey, şartın gerçeğe ne kadar yakın olduğudur. **Sıfırıncı** her zaman doğru olanı, **birinci** gelecekteki gerçek ihtimali, **ikinci** şimdiye dair hayali, **üçüncü** ise geçmişte kaçmış ihtimali anlatır. Aynı fikir dört ayrı biçimde söylenebilir: **\\If it rains, I stay.\\**, **\\If it rains, I will stay.\\**, **\\If it rained, I would stay.\\**, **\\If it had rained, I would have stayed.\\**",
  testIntro:
    "Bu test, **Koşul Cümlelerinin Karşılaştırılması** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "75-1",
        title: "Koşul Cümlelerinin Karşılaştırılması",
        titleEn: "Zero, First, Second and Third Conditionals",
        paragraphs: [
          "**\\Zero conditional\\**: genel gerçek, **\\if\\** + **\\Present\\**, sonuç **\\Present\\**: **\\If you heat ice, it melts.\\**",
          "**\\First conditional\\**: olası gelecek, **\\if\\** + **\\Present\\**, **\\will\\**: **\\If it rains, I will stay home.\\**",
          "**\\Second\\** hayal (şimdi); **\\Third\\** geçmiş pişmanlık. Aynı **\\if\\** cümlesi farklı sonuçla tamamen farklı anlam üretir.",
          "Dört koşul türü için aynı konuda (ör. sınav) birer örnek cümle yaz.",
        ],
        examplesTitle: "Koşul türleri karşılaştırması",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If you mix\\ red and blue, you \\get\\ purple.",
            tr: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
            note: "zero",
          },
          {
            en: "\\If I pass\\ the exam, I \\will celebrate\\.",
            tr: "Sınavı geçersem kutlarım.",
            note: "first",
          },
          {
            en: "\\If I passed\\ the exam, I \\would be\\ happy.",
            tr: "Sınavı geçsem mutlu olurdum.",
            note: "second",
          },
          {
            en: "\\If I had passed\\, I \\would have celebrated\\.",
            tr: "Geçmiş olsaydı kutlamış olurdum.",
            note: "third",
          },
          {
            en: "\\Unless\\ you \\hurry\\, you \\will miss\\ the bus.",
            tr: "Acele etmezsen otobüsü kaçırırsın.",
            note: "unless ≈ first",
          },
          {
            en: "\\If I were\\ richer, I \\would donate\\ more.",
            tr: "Daha zengin olsam daha çok bağış yapardım.",
            note: "second",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "75-mc-1",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"If you mix red and blue, you get purple." ifadesinin Türkçesi hangisidir?',
      options: [
        "Acele etmezsen otobüsü kaçırırsın.",
        "Daha zengin olsam daha çok bağış yapardım.",
        "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        "Geçmiş olsaydı kutlamış olurdum.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Kırmızı ile maviyi karıştırırsan mor elde edersin.**",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "75-mc-2",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I had passed, I _____.** ("Geçmiş olsaydı kutlamış olurdum.")',
      options: [
        "would to have celebrated",
        "would has celebrated",
        "would have celebrated",
        "woulds have celebrated",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would have celebrated**: If I had passed, I would have celebrated. (third)",
      speakText: "If I had passed, I would have celebrated.",
    },
    {
      id: "75-mc-3",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ richer, I would donate more.** ("Daha zengin olsam daha çok bağış yapardım.")',
      options: ["If I be", "If I were", "If I are", "If I been"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If I were**: If I were richer, I would donate more. (second)",
      speakText: "If I were richer, I would donate more.",
    },
    {
      id: "75-mc-4",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"If I passed the exam, I would be happy." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sınavı geçersem kutlarım.",
        "Sınavı geçsem mutlu olurdum.",
        "Acele etmezsen otobüsü kaçırırsın.",
        "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sınavı geçsem mutlu olurdum.**",
      speakText: "If I passed the exam, I would be happy.",
    },
    {
      id: "75-mc-5",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Geçmiş olsaydı kutlamış olurdum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I had passed, I would have celebrated.",
        "If I had pass, I would have celebrated.",
        "If I had passed, I would has celebrated.",
        "If I had passing, I would have celebrated.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If I had passed, I would have celebrated.** (third)",
    },
    {
      id: "75-mc-6",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the exam, I would be happy.** ("Sınavı geçsem mutlu olurdum.")',
      options: ["If I passing", "If I passed", "If I pass", "If Me passed"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If I passed**: If I passed the exam, I would be happy. (second)",
      speakText: "If I passed the exam, I would be happy.",
    },
    {
      id: "75-mc-7",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, I would have celebrated.** ("Geçmiş olsaydı kutlamış olurdum.")',
      options: [
        "If I had passing",
        "If I had passed",
        "If Me had passed",
        "If I had pass",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If I had passed**: If I had passed, I would have celebrated. (third)",
      speakText: "If I had passed, I would have celebrated.",
    },
    {
      id: "75-mc-8",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I were richer, I _____ more.** ("Daha zengin olsam daha çok bağış yapardım.")',
      options: [
        "does would donate",
        "would donate",
        "woulds donate",
        "would to donate",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would donate**: If I were richer, I would donate more. (second)",
      speakText: "If I were richer, I would donate more.",
    },
    {
      id: "75-mc-9",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I passed the exam, I _____ happy.** ("Sınavı geçsem mutlu olurdum.")',
      options: ["woulds be", "would to be", "would be", "does would be"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would be**: If I passed the exam, I would be happy. (second)",
      speakText: "If I passed the exam, I would be happy.",
    },
    {
      id: "75-mc-10",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Kırmızı ile maviyi karıştırırsan mor elde edersin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If your mix red and blue, you get purple.",
        "If you mix red and blue, you get purple.",
        "If you mix red and blue, you getting purple.",
        "If you mix red and blue, you gets purple.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **If you mix red and blue, you get purple.** (zero)",
    },
    {
      id: "75-mc-11",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"If I pass the exam, I will celebrate." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçmiş olsaydı kutlamış olurdum.",
        "Sınavı geçsem mutlu olurdum.",
        "Sınavı geçersem kutlarım.",
        "Daha zengin olsam daha çok bağış yapardım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sınavı geçersem kutlarım.**",
      speakText: "If I pass the exam, I will celebrate.",
    },
    {
      id: "75-mc-12",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"If I were richer, I would donate more." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha zengin olsam daha çok bağış yapardım.",
        "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        "Sınavı geçsem mutlu olurdum.",
        "Acele etmezsen otobüsü kaçırırsın.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Daha zengin olsam daha çok bağış yapardım.**",
      speakText: "If I were richer, I would donate more.",
    },
    {
      id: "75-mc-13",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Unless you _____, you will miss the bus.** ("Acele etmezsen otobüsü kaçırırsın.")',
      options: ["hurries", "to hurry", "hurry", "hurrying"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **hurry**: Unless you hurry, you will miss the bus. (unless ≈ first)",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "75-mc-14",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Unless you hurry, you will miss the bus." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha zengin olsam daha çok bağış yapardım.",
        "Geçmiş olsaydı kutlamış olurdum.",
        "Acele etmezsen otobüsü kaçırırsın.",
        "Sınavı geçersem kutlarım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Acele etmezsen otobüsü kaçırırsın.**",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "75-mc-15",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If you mix red and blue, you _____ purple.** ("Kırmızı ile maviyi karıştırırsan mor elde edersin.")',
      options: ["get", "gets", "getting", "to get"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **get**: If you mix red and blue, you get purple. (zero)",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "75-mc-16",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"If I had passed, I would have celebrated." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sınavı geçsem mutlu olurdum.",
        "Sınavı geçersem kutlarım.",
        "Daha zengin olsam daha çok bağış yapardım.",
        "Geçmiş olsaydı kutlamış olurdum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Geçmiş olsaydı kutlamış olurdum.**",
      speakText: "If I had passed, I would have celebrated.",
    },
    {
      id: "75-mc-17",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the exam, I will celebrate.** ("Sınavı geçersem kutlarım.")',
      options: ["If I passing", "If I to pass", "If I pass", "If I passes"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **If I pass**: If I pass the exam, I will celebrate. (first)",
      speakText: "If I pass the exam, I will celebrate.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "75-fb-1",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I pass the exam, I _____.** ("Sınavı geçersem kutlarım.")',
      answer: "will celebrate",
      acceptedAnswers: ["will celebrate"],
      explanation:
        "Doğru cevap **will celebrate**: If I pass the exam, I will celebrate. (first)",
      speakText: "If I pass the exam, I will celebrate.",
    },
    {
      id: "75-fb-2",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you hurry, you will miss the bus.** ("Acele etmezsen otobüsü kaçırırsın.")',
      answer: "Unless",
      acceptedAnswers: ["Unless"],
      explanation:
        "Doğru cevap **Unless**: Unless you hurry, you will miss the bus. (unless ≈ first)",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "75-fb-3",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (pass) the exam, I would be happy.** ("Sınavı geçsem mutlu olurdum.")',
      answer: "If I passed",
      acceptedAnswers: ["If I passed"],
      explanation:
        "Doğru cevap **If I passed**: If I passed the exam, I would be happy. (second)",
      speakText: "If I passed the exam, I would be happy.",
    },
    {
      id: "75-fb-4",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (pass) the exam, I will celebrate.** ("Sınavı geçersem kutlarım.")',
      answer: "If I pass",
      acceptedAnswers: ["If I pass"],
      explanation:
        "Doğru cevap **If I pass**: If I pass the exam, I will celebrate. (first)",
      speakText: "If I pass the exam, I will celebrate.",
    },
    {
      id: "75-fb-5",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If you mix red and blue, you _____ purple.** ("Kırmızı ile maviyi karıştırırsan mor elde edersin.")',
      answer: "get",
      acceptedAnswers: ["get"],
      explanation:
        "Doğru cevap **get**: If you mix red and blue, you get purple. (zero)",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "75-fb-6",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ red and blue, you get purple.** ("Kırmızı ile maviyi karıştırırsan mor elde edersin.")',
      answer: "If you mix",
      acceptedAnswers: ["If you mix"],
      explanation:
        "Doğru cevap **If you mix**: If you mix red and blue, you get purple. (zero)",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "75-fb-7",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I had passed, I _____.** ("Geçmiş olsaydı kutlamış olurdum.")',
      answer: "would have celebrated",
      acceptedAnswers: ["would have celebrated"],
      explanation:
        "Doğru cevap **would have celebrated**: If I had passed, I would have celebrated. (third)",
      speakText: "If I had passed, I would have celebrated.",
    },
    {
      id: "75-fb-8",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ richer, I would donate more.** ("Daha zengin olsam daha çok bağış yapardım.")',
      answer: "If I were",
      acceptedAnswers: ["If I were"],
      explanation:
        "Doğru cevap **If I were**: If I were richer, I would donate more. (second)",
      speakText: "If I were richer, I would donate more.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "75-tf-1",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I pass the exam, I will celebrate." cümlesi ("Sınavı geçersem kutlarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If I pass the exam, I will celebrate.** (first)",
      speakText: "If I pass the exam, I will celebrate.",
    },
    {
      id: "75-tf-2",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I pass the exam, I wills celebrate." cümlesi ("Sınavı geçersem kutlarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills celebrate** yerine **will celebrate** gelmeli: If I pass the exam, I will celebrate.",
    },
    {
      id: "75-tf-3",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I passed the exam, I woulds be happy." cümlesi ("Sınavı geçsem mutlu olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds be** yerine **would be** gelmeli: If I passed the exam, I would be happy.",
    },
    {
      id: "75-tf-4",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I passed the exam, I would be happy." cümlesi ("Sınavı geçsem mutlu olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I passed the exam, I would be happy.** (second)",
      speakText: "If I passed the exam, I would be happy.",
    },
    {
      id: "75-tf-5",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I were richer, I would donate more." cümlesi ("Daha zengin olsam daha çok bağış yapardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If I were richer, I would donate more.** (second)",
      speakText: "If I were richer, I would donate more.",
    },
    {
      id: "75-tf-6",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If you mix red and blue, you get purple." cümlesi ("Kırmızı ile maviyi karıştırırsan mor elde edersin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If you mix red and blue, you get purple.** (zero)",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "75-tf-7",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I had pass, I would have celebrated." cümlesi ("Geçmiş olsaydı kutlamış olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If I had pass** yerine **If I had passed** gelmeli: If I had passed, I would have celebrated.",
    },
    {
      id: "75-tf-8",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If your mix red and blue, you get purple." cümlesi ("Kırmızı ile maviyi karıştırırsan mor elde edersin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If your mix** yerine **If you mix** gelmeli: If you mix red and blue, you get purple.",
    },
  ],
  exercisesMatching: [
    {
      id: "75-match-1",
      subtopicId: "75-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
      ],
    },
    {
      id: "75-match-2",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
      ],
    },
    {
      id: "75-match-3",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
      ],
    },
    {
      id: "75-match-4",
      subtopicId: "75-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
      ],
    },
    {
      id: "75-match-5",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
      ],
    },
    {
      id: "75-match-6",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
      ],
    },
    {
      id: "75-match-7",
      subtopicId: "75-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
      ],
    },
    {
      id: "75-match-8",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
      ],
    },
    {
      id: "75-match-9",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
      ],
    },
    {
      id: "75-match-10",
      subtopicId: "75-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
      ],
    },
    {
      id: "75-match-11",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
      ],
    },
    {
      id: "75-match-12",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
      ],
    },
    {
      id: "75-match-13",
      subtopicId: "75-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
        {
          left: "If I were richer, I would donate more.",
          right: "Daha zengin olsam daha çok bağış yapardım.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
      ],
    },
    {
      id: "75-match-14",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
        {
          left: "Unless you hurry, you will miss the bus.",
          right: "Acele etmezsen otobüsü kaçırırsın.",
        },
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
      ],
    },
    {
      id: "75-match-15",
      subtopicId: "75-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If I passed the exam, I would be happy.",
          right: "Sınavı geçsem mutlu olurdum.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
        },
        {
          left: "If I pass the exam, I will celebrate.",
          right: "Sınavı geçersem kutlarım.",
        },
        {
          left: "If I had passed, I would have celebrated.",
          right: "Geçmiş olsaydı kutlamış olurdum.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "75-cw-1",
      subtopicId: "75-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'If you mix red and blue, you _____ purple. ("Kırmızı ile maviyi karıştırırsan mor elde edersin.")',
          answer: "GET",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Unless you _____, you will miss the bus. ("Acele etmezsen otobüsü kaçırırsın.")',
          answer: "HURRY",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ you hurry, you will miss the bus. ("Acele etmezsen otobüsü kaçırırsın.")',
          answer: "UNLESS",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "75-listen-1",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If I had passed, I would have celebrated.",
      answer: "If I had passed, I would have celebrated.",
      acceptedAnswers: [
        "If I had passed, I would have celebrated.",
        "If I had passed I would have celebrated.",
        "If I had passed, I would have celebrated",
        "If I had passed, I'd have celebrated.",
        "If I had passed I'd have celebrated.",
        "If I had passed, I'd have celebrated",
      ],
      explanation:
        'Duyulan cümle: **If I had passed, I would have celebrated.** ("Geçmiş olsaydı kutlamış olurdum.")',
    },
    {
      id: "75-listen-2",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If I passed the exam, I would be happy.",
      answer: "If I passed the exam, I would be happy.",
      acceptedAnswers: [
        "If I passed the exam, I would be happy.",
        "If I passed the exam I would be happy.",
        "If I passed the exam, I would be happy",
        "If I passed the exam, I'd be happy.",
        "If I passed the exam I'd be happy.",
        "If I passed the exam, I'd be happy",
      ],
      explanation:
        'Duyulan cümle: **If I passed the exam, I would be happy.** ("Sınavı geçsem mutlu olurdum.")',
    },
    {
      id: "75-listen-3",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If I pass the exam, I will celebrate.",
      answer: "If I pass the exam, I will celebrate.",
      acceptedAnswers: [
        "If I pass the exam, I will celebrate.",
        "If I pass the exam I will celebrate.",
        "If I pass the exam, I will celebrate",
        "If I pass the exam, I'll celebrate.",
        "If I pass the exam I'll celebrate.",
        "If I pass the exam, I'll celebrate",
      ],
      explanation:
        'Duyulan cümle: **If I pass the exam, I will celebrate.** ("Sınavı geçersem kutlarım.")',
    },
    {
      id: "75-listen-4",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Unless you hurry, you will miss the bus.",
      answer: "Unless you hurry, you will miss the bus.",
      acceptedAnswers: [
        "Unless you hurry, you will miss the bus.",
        "Unless you hurry you will miss the bus.",
        "Unless you hurry, you will miss the bus",
        "Unless you hurry, you'll miss the bus.",
        "Unless you hurry you'll miss the bus.",
        "Unless you hurry, you'll miss the bus",
      ],
      explanation:
        'Duyulan cümle: **Unless you hurry, you will miss the bus.** ("Acele etmezsen otobüsü kaçırırsın.")',
    },
  ],
  test: [
    {
      id: "test-75-mc-1",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Sınavı geçersem kutlarım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I passing the exam, I will celebrate.",
        "If I pass the exam, I wills celebrate.",
        "If I pass the exam, I will to celebrate.",
        "If I pass the exam, I will celebrate.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **If I pass the exam, I will celebrate.** (first)",
    },
    {
      id: "test-75-mc-2",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Daha zengin olsam daha çok bağış yapardım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I be richer, I would donate more.",
        "If I were richer, I woulds donate more.",
        "If I were richer, I would donate more.",
        "If I are richer, I would donate more.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If I were richer, I would donate more.** (second)",
    },
    {
      id: "test-75-mc-3",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Sınavı geçsem mutlu olurdum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I pass the exam, I would be happy.",
        "If I passed the exam, I woulds be happy.",
        "If I passed the exam, I would be happy.",
        "If I passing the exam, I would be happy.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If I passed the exam, I would be happy.** (second)",
    },
    {
      id: "test-75-mc-4",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Acele etmezsen otobüsü kaçırırsın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Unless you hurry, you will misses the bus.",
        "Unless you hurrying, you will miss the bus.",
        "Unless you hurry, you will to miss the bus.",
        "Unless you hurry, you will miss the bus.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Unless you hurry, you will miss the bus.** (unless ≈ first)",
    },
    {
      id: "test-75-mc-5",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I pass the exam, I _____.** ("Sınavı geçersem kutlarım.")',
      options: [
        "will celebrate",
        "does will celebrate",
        "will to celebrate",
        "wills celebrate",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will celebrate**: If I pass the exam, I will celebrate. (first)",
      speakText: "If I pass the exam, I will celebrate.",
    },
    {
      id: "test-75-mc-6",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ red and blue, you get purple.** ("Kırmızı ile maviyi karıştırırsan mor elde edersin.")',
      options: ["If yours mix", "If yourself mix", "If your mix", "If you mix"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **If you mix**: If you mix red and blue, you get purple. (zero)",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "test-75-mc-7",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Unless you hurry, you _____ the bus.** ("Acele etmezsen otobüsü kaçırırsın.")',
      options: ["will to miss", "will missing", "will miss", "will misses"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will miss**: Unless you hurry, you will miss the bus. (unless ≈ first)",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "test-75-fb-1",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Unless you hurry, you _____ (miss) the bus.** ("Acele etmezsen otobüsü kaçırırsın.")',
      answer: "will miss",
      acceptedAnswers: ["will miss"],
      explanation:
        "Doğru cevap **will miss**: Unless you hurry, you will miss the bus. (unless ≈ first)",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "test-75-fb-2",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I were richer, I _____ more.** ("Daha zengin olsam daha çok bağış yapardım.")',
      answer: "would donate",
      acceptedAnswers: ["would donate"],
      explanation:
        "Doğru cevap **would donate**: If I were richer, I would donate more. (second)",
      speakText: "If I were richer, I would donate more.",
    },
    {
      id: "test-75-fb-3",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I passed the exam, I _____ happy.** ("Sınavı geçsem mutlu olurdum.")',
      answer: "would be",
      acceptedAnswers: ["would be"],
      explanation:
        "Doğru cevap **would be**: If I passed the exam, I would be happy. (second)",
      speakText: "If I passed the exam, I would be happy.",
    },
    {
      id: "test-75-fb-4",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Unless you _____, you will miss the bus.** ("Acele etmezsen otobüsü kaçırırsın.")',
      answer: "hurry",
      acceptedAnswers: ["hurry"],
      explanation:
        "Doğru cevap **hurry**: Unless you hurry, you will miss the bus. (unless ≈ first)",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "test-75-tf-1",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"Unless you hurry, you will miss the bus." cümlesi ("Acele etmezsen otobüsü kaçırırsın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Unless you hurry, you will miss the bus.** (unless ≈ first)",
      speakText: "Unless you hurry, you will miss the bus.",
    },
    {
      id: "test-75-tf-2",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I were richer, I woulds donate more." cümlesi ("Daha zengin olsam daha çok bağış yapardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds donate** yerine **would donate** gelmeli: If I were richer, I would donate more.",
    },
    {
      id: "test-75-tf-3",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"Unless you hurry, you will to miss the bus." cümlesi ("Acele etmezsen otobüsü kaçırırsın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will to miss** yerine **will miss** gelmeli: Unless you hurry, you will miss the bus.",
    },
    {
      id: "test-75-tf-4",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"If I had passed, I would have celebrated." cümlesi ("Geçmiş olsaydı kutlamış olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I had passed, I would have celebrated.** (third)",
      speakText: "If I had passed, I would have celebrated.",
    },
    {
      id: "test-75-listen-1",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If I were richer, I would donate more.",
      answer: "If I were richer, I would donate more.",
      acceptedAnswers: [
        "If I were richer, I would donate more.",
        "If I were richer I would donate more.",
        "If I were richer, I would donate more",
        "If I were richer, I'd donate more.",
        "If I were richer I'd donate more.",
        "If I were richer, I'd donate more",
      ],
      explanation:
        'Duyulan cümle: **If I were richer, I would donate more.** ("Daha zengin olsam daha çok bağış yapardım.")',
    },
    {
      id: "test-75-listen-2",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If you mix red and blue, you get purple.",
      answer: "If you mix red and blue, you get purple.",
      acceptedAnswers: [
        "If you mix red and blue, you get purple.",
        "If you mix red and blue you get purple.",
        "If you mix red and blue, you get purple",
      ],
      explanation:
        'Duyulan cümle: **If you mix red and blue, you get purple.** ("Kırmızı ile maviyi karıştırırsan mor elde edersin.")',
    },
  ],
};
