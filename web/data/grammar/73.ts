import type { TopicContent } from "@/data/grammar/types";

export const topicContent73: TopicContent = {
  topicId: "73",
  level: "B1",
  title: "İkinci Koşul",
  titleEng: "Second Conditional",
  titleEx: "If + Past Simple, Would + Verb",
  intro:
    "İkinci koşul, şu an gerçek olmayan ya da gerçekleşmesi pek beklenmeyen durumları hayal eder: **\\If I had more time, I would travel.\\** (Daha çok vaktim olsa seyahat ederdim.) **\\If\\** tarafında **Past Simple**, sonuç tarafında **\\would\\** + yalın fiil kullanılır. Fiil geçmiş biçimindedir ama anlam şimdiye veya geleceğe aittir. **\\If I were you\\** kalıbı ise tavsiye vermenin klasik yoludur.",
  testIntro:
    "Bu test, **İkinci Koşul** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "73-1",
        title: " ",
        titleEn: "Second Conditional",
        paragraphs: [
          "**\\Second conditional\\** hayali veya düşük olasılıklı durumlar: **\\If I had money, I would buy a car.\\** (şu an parası yok). **\\If\\** kısmı **\\Past Simple\\**, sonuç **\\would + V1\\**.",
          "**\\Were\\** tüm özneler için resmi yazımda tercih edilebilir: **\\If I were you, I would rest.\\**",
          "Asıl cümle **\\If\\** ile başlayabilir; virgül kullanımına dikkat et. Ters çevrilmiş düzen de yaygındır: **\\I would travel more if I had time.\\**",
          "İki gerçek dışı durum hayal et; biri tavsiye (**\\If I were you\\**), biri istek biçiminde yaz.",
        ],
        examplesTitle: "Second conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I won\\ the lottery, I \\would travel\\ the world.",
            tr: "Piyangoyu kazansam dünyayı gezerdim.",
            note: "hayal",
          },
          {
            en: "If she \\were\\ here, she \\would help\\ us.",
            tr: "Burada olsaydı bize yardım ederdi.",
            note: "were",
          },
          {
            en: "I \\would buy\\ a house \\if I had\\ enough savings.",
            tr: "Yeterli birikimim olsa ev alırdım.",
            note: "ters düzen",
          },
          {
            en: "\\If it didn't rain\\, we \\could\\ have a picnic.",
            tr: "Yağmur yağmasa piknik yapabilirdik.",
            note: "could",
          },
          {
            en: "What \\would you do\\ \\if you lost\\ your job?",
            tr: "İşini kaybetsen ne yapardın?",
            note: "soru",
          },
          {
            en: "\\If I were you\\, I \\wouldn't worry\\.",
            tr: "Senin yerinde olsam endişelenmezdim.",
            note: "tavsiye",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "73-mc-1",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam endişelenmezdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I were yours, I wouldn't worry.",
        "If I were you, I wouldn't to worry.",
        "If I were you, I wouldn't worry.",
        "If I were your, I wouldn't worry.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If I were you, I wouldn't worry.** (tavsiye)",
    },
    {
      id: "73-mc-2",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"If I were you, I wouldn\'t worry." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada olsaydı bize yardım ederdi.",
        "Senin yerinde olsam endişelenmezdim.",
        "Piyangoyu kazansam dünyayı gezerdim.",
        "Yağmur yağmasa piknik yapabilirdik.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Senin yerinde olsam endişelenmezdim.**",
      speakText: "If I were you, I wouldn't worry.",
    },
    {
      id: "73-mc-3",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, we could have a picnic.** ("Yağmur yağmasa piknik yapabilirdik.")',
      options: [
        "If it didn't rains",
        "If it didn't raining",
        "If it didn't rain",
        "If it didn't rained",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **If it didn't rain**: If it didn't rain, we could have a picnic. (could)",
      speakText: "If it didn't rain, we could have a picnic.",
    },
    {
      id: "73-mc-4",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If she were here, she _____ us.** ("Burada olsaydı bize yardım ederdi.")',
      options: ["would helping", "would to help", "would help", "would helps"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would help**: If she were here, she would help us. (were)",
      speakText: "If she were here, she would help us.",
    },
    {
      id: "73-mc-5",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the lottery, I would travel the world.** ("Piyangoyu kazansam dünyayı gezerdim.")',
      options: ["If I win", "If I won", "If I winning", "If I winned"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If I won**: If I won the lottery, I would travel the world. (hayal)",
      speakText: "If I won the lottery, I would travel the world.",
    },
    {
      id: "73-mc-6",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"If she were here, she would help us." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada olsaydı bize yardım ederdi.",
        "Piyangoyu kazansam dünyayı gezerdim.",
        "Senin yerinde olsam endişelenmezdim.",
        "İşini kaybetsen ne yapardın?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Burada olsaydı bize yardım ederdi.**",
      speakText: "If she were here, she would help us.",
    },
    {
      id: "73-mc-7",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"What would you do if you lost your job?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeterli birikimim olsa ev alırdım.",
        "Yağmur yağmasa piknik yapabilirdik.",
        "Piyangoyu kazansam dünyayı gezerdim.",
        "İşini kaybetsen ne yapardın?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İşini kaybetsen ne yapardın?**",
      speakText: "What would you do if you lost your job?",
    },
    {
      id: "73-mc-8",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I were you, I _____.** ("Senin yerinde olsam endişelenmezdim.")',
      options: [
        "wouldn't worries",
        "wouldn't to worry",
        "wouldn't worry",
        "wouldn't worrying",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **wouldn't worry**: If I were you, I wouldn't worry. (tavsiye)",
      speakText: "If I were you, I wouldn't worry.",
    },
    {
      id: "73-mc-9",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If she _____ here, she would help us.** ("Burada olsaydı bize yardım ederdi.")',
      options: ["been", "were", "are", "be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **were**: If she were here, she would help us. (were)",
      speakText: "If she were here, she would help us.",
    },
    {
      id: "73-mc-10",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağmasa piknik yapabilirdik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If it didn't rain, we could have a picnic.",
        "If it didn't raining, we could have a picnic.",
        "If it didn't rains, we could have a picnic.",
        "If it didn't rain, we could to have a picnic.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If it didn't rain, we could have a picnic.** (could)",
    },
    {
      id: "73-mc-11",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"If it didn\'t rain, we could have a picnic." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağmasa piknik yapabilirdik.",
        "Yeterli birikimim olsa ev alırdım.",
        "Burada olsaydı bize yardım ederdi.",
        "Piyangoyu kazansam dünyayı gezerdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yağmur yağmasa piknik yapabilirdik.**",
      speakText: "If it didn't rain, we could have a picnic.",
    },
    {
      id: "73-mc-12",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What would you do _____ your job?** ("İşini kaybetsen ne yapardın?")',
      options: ["if you lost", "if you losing", "if you losed", "if you lose"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **if you lost**: What would you do if you lost your job? (soru)",
      speakText: "What would you do if you lost your job?",
    },
    {
      id: "73-mc-13",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"I would buy a house if I had enough savings." ifadesinin Türkçesi hangisidir?',
      options: [
        "Piyangoyu kazansam dünyayı gezerdim.",
        "Yeterli birikimim olsa ev alırdım.",
        "Burada olsaydı bize yardım ederdi.",
        "İşini kaybetsen ne yapardın?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yeterli birikimim olsa ev alırdım.**",
      speakText: "I would buy a house if I had enough savings.",
    },
    {
      id: "73-mc-14",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"İşini kaybetsen ne yapardın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What would you are if you lost your job?",
        "What would you do if you losed your job?",
        "What would you do if you losing your job?",
        "What would you do if you lost your job?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **What would you do if you lost your job?** (soru)",
    },
    {
      id: "73-mc-15",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If it didn\'t rain, we _____ have a picnic.** ("Yağmur yağmasa piknik yapabilirdik.")',
      options: ["could", "does could", "could to", "coulds"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **could**: If it didn't rain, we could have a picnic. (could)",
      speakText: "If it didn't rain, we could have a picnic.",
    },
    {
      id: "73-mc-16",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"If I won the lottery, I would travel the world." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağmasa piknik yapabilirdik.",
        "İşini kaybetsen ne yapardın?",
        "Senin yerinde olsam endişelenmezdim.",
        "Piyangoyu kazansam dünyayı gezerdim.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Piyangoyu kazansam dünyayı gezerdim.**",
      speakText: "If I won the lottery, I would travel the world.",
    },
    {
      id: "73-mc-17",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, I wouldn\'t worry.** ("Senin yerinde olsam endişelenmezdim.")',
      options: [
        "If I were you",
        "If I were yourself",
        "If I were your",
        "If I were yours",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **If I were you**: If I were you, I wouldn't worry. (tavsiye)",
      speakText: "If I were you, I wouldn't worry.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "73-fb-1",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If she were here, she _____ (help) us.** ("Burada olsaydı bize yardım ederdi.")',
      answer: "would help",
      acceptedAnswers: ["would help"],
      explanation:
        "Doğru cevap **would help**: If she were here, she would help us. (were)",
      speakText: "If she were here, she would help us.",
    },
    {
      id: "73-fb-2",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What would you do _____ (lose) your job?** ("İşini kaybetsen ne yapardın?")',
      answer: "if you lost",
      acceptedAnswers: ["if you lost"],
      explanation:
        "Doğru cevap **if you lost**: What would you do if you lost your job? (soru)",
      speakText: "What would you do if you lost your job?",
    },
    {
      id: "73-fb-3",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If it didn\'t rain, we _____ have a picnic.** ("Yağmur yağmasa piknik yapabilirdik.")',
      answer: "could",
      acceptedAnswers: ["could"],
      explanation:
        "Doğru cevap **could**: If it didn't rain, we could have a picnic. (could)",
      speakText: "If it didn't rain, we could have a picnic.",
    },
    {
      id: "73-fb-4",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I were you, I _____ (worry).** ("Senin yerinde olsam endişelenmezdim.")',
      answer: "wouldn't worry",
      acceptedAnswers: ["wouldn't worry", "would not worry"],
      explanation:
        "Doğru cevap **wouldn't worry**: If I were you, I wouldn't worry. (tavsiye)",
      speakText: "If I were you, I wouldn't worry.",
    },
    {
      id: "73-fb-5",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I won the lottery, I _____ (travel) the world.** ("Piyangoyu kazansam dünyayı gezerdim.")',
      answer: "would travel",
      acceptedAnswers: ["would travel"],
      explanation:
        "Doğru cevap **would travel**: If I won the lottery, I would travel the world. (hayal)",
      speakText: "If I won the lottery, I would travel the world.",
    },
    {
      id: "73-fb-6",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (buy) a house if I had enough savings.** ("Yeterli birikimim olsa ev alırdım.")',
      answer: "would buy",
      acceptedAnswers: ["would buy"],
      explanation:
        "Doğru cevap **would buy**: I would buy a house if I had enough savings. (ters düzen)",
      speakText: "I would buy a house if I had enough savings.",
    },
    {
      id: "73-fb-7",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What _____ if you lost your job?** ("İşini kaybetsen ne yapardın?")',
      answer: "would you do",
      acceptedAnswers: ["would you do"],
      explanation:
        "Doğru cevap **would you do**: What would you do if you lost your job? (soru)",
      speakText: "What would you do if you lost your job?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "73-tf-1",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If I were you, I wouldn\'t worry." cümlesi ("Senin yerinde olsam endişelenmezdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If I were you, I wouldn't worry.** (tavsiye)",
      speakText: "If I were you, I wouldn't worry.",
    },
    {
      id: "73-tf-2",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If I won the lottery, I would travel the world." cümlesi ("Piyangoyu kazansam dünyayı gezerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I won the lottery, I would travel the world.** (hayal)",
      speakText: "If I won the lottery, I would travel the world.",
    },
    {
      id: "73-tf-3",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If she were here, she would help us." cümlesi ("Burada olsaydı bize yardım ederdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If she were here, she would help us.** (were)",
      speakText: "If she were here, she would help us.",
    },
    {
      id: "73-tf-4",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If it didn\'t rains, we could have a picnic." cümlesi ("Yağmur yağmasa piknik yapabilirdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If it didn't rains** yerine **If it didn't rain** gelmeli: If it didn't rain, we could have a picnic.",
    },
    {
      id: "73-tf-5",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If it didn\'t rain, we could have a picnic." cümlesi ("Yağmur yağmasa piknik yapabilirdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If it didn't rain, we could have a picnic.** (could)",
      speakText: "If it didn't rain, we could have a picnic.",
    },
    {
      id: "73-tf-6",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"I would buy a house if I had enough savings." cümlesi ("Yeterli birikimim olsa ev alırdım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I would buy a house if I had enough savings.** (ters düzen)",
      speakText: "I would buy a house if I had enough savings.",
    },
    {
      id: "73-tf-7",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"What would you does if you lost your job?" cümlesi ("İşini kaybetsen ne yapardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would you does** yerine **would you do** gelmeli: What would you do if you lost your job?",
    },
    {
      id: "73-tf-8",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If I winned the lottery, I would travel the world." cümlesi ("Piyangoyu kazansam dünyayı gezerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If I winned** yerine **If I won** gelmeli: If I won the lottery, I would travel the world.",
    },
  ],
  exercisesMatching: [
    {
      id: "73-match-1",
      subtopicId: "73-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
      ],
    },
    {
      id: "73-match-2",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
      ],
    },
    {
      id: "73-match-3",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
      ],
    },
    {
      id: "73-match-4",
      subtopicId: "73-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
      ],
    },
    {
      id: "73-match-5",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
      ],
    },
    {
      id: "73-match-6",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
      ],
    },
    {
      id: "73-match-7",
      subtopicId: "73-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
      ],
    },
    {
      id: "73-match-8",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
      ],
    },
    {
      id: "73-match-9",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
      ],
    },
    {
      id: "73-match-10",
      subtopicId: "73-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
      ],
    },
    {
      id: "73-match-11",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
      ],
    },
    {
      id: "73-match-12",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
      ],
    },
    {
      id: "73-match-13",
      subtopicId: "73-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
      ],
    },
    {
      id: "73-match-14",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "What would you do if you lost your job?",
          right: "İşini kaybetsen ne yapardın?",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If she were here, she would help us.",
          right: "Burada olsaydı bize yardım ederdi.",
        },
      ],
    },
    {
      id: "73-match-15",
      subtopicId: "73-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If I were you, I wouldn't worry.",
          right: "Senin yerinde olsam endişelenmezdim.",
        },
        {
          left: "I would buy a house if I had enough savings.",
          right: "Yeterli birikimim olsa ev alırdım.",
        },
        {
          left: "If I won the lottery, I would travel the world.",
          right: "Piyangoyu kazansam dünyayı gezerdim.",
        },
        {
          left: "If it didn't rain, we could have a picnic.",
          right: "Yağmur yağmasa piknik yapabilirdik.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "73-listen-1",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If it didn't rain, we could have a picnic.",
      answer: "If it didn't rain, we could have a picnic.",
      acceptedAnswers: [
        "If it didn't rain, we could have a picnic.",
        "If it didn't rain we could have a picnic.",
        "If it didn't rain, we could have a picnic",
        "If it did not rain, we could have a picnic.",
        "If it did not rain we could have a picnic.",
        "If it did not rain, we could have a picnic",
      ],
      explanation:
        'Duyulan cümle: **If it didn\'t rain, we could have a picnic.** ("Yağmur yağmasa piknik yapabilirdik.")',
    },
    {
      id: "73-listen-2",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I would buy a house if I had enough savings.",
      answer: "I would buy a house if I had enough savings.",
      acceptedAnswers: [
        "I would buy a house if I had enough savings.",
        "I would buy a house if I had enough savings",
        "I'd buy a house if I had enough savings.",
        "I'd buy a house if I had enough savings",
      ],
      explanation:
        'Duyulan cümle: **I would buy a house if I had enough savings.** ("Yeterli birikimim olsa ev alırdım.")',
    },
    {
      id: "73-listen-3",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If I won the lottery, I would travel the world.",
      answer: "If I won the lottery, I would travel the world.",
      acceptedAnswers: [
        "If I won the lottery, I would travel the world.",
        "If I won the lottery I would travel the world.",
        "If I won the lottery, I would travel the world",
        "If I won the lottery, I'd travel the world.",
        "If I won the lottery I'd travel the world.",
        "If I won the lottery, I'd travel the world",
      ],
      explanation:
        'Duyulan cümle: **If I won the lottery, I would travel the world.** ("Piyangoyu kazansam dünyayı gezerdim.")',
    },
    {
      id: "73-listen-4",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If she were here, she would help us.",
      answer: "If she were here, she would help us.",
      acceptedAnswers: [
        "If she were here, she would help us.",
        "If she were here she would help us.",
        "If she were here, she would help us",
      ],
      explanation:
        'Duyulan cümle: **If she were here, she would help us.** ("Burada olsaydı bize yardım ederdi.")',
    },
  ],
  test: [
    {
      id: "test-73-mc-1",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I won the lottery, I _____ the world.** ("Piyangoyu kazansam dünyayı gezerdim.")',
      options: [
        "would travels",
        "would traveling",
        "would to travel",
        "would travel",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would travel**: If I won the lottery, I would travel the world. (hayal)",
      speakText: "If I won the lottery, I would travel the world.",
    },
    {
      id: "test-73-mc-2",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What _____ if you lost your job?** ("İşini kaybetsen ne yapardın?")',
      options: [
        "would you are",
        "would you do",
        "woulds you do",
        "would you does",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would you do**: What would you do if you lost your job? (soru)",
      speakText: "What would you do if you lost your job?",
    },
    {
      id: "test-73-mc-3",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"Yeterli birikimim olsa ev alırdım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I would buys a house if I had enough savings.",
        "I would buy a house if I had enough savings.",
        "I would buy a house if I have enough savings.",
        "I would to buy a house if I had enough savings.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I would buy a house if I had enough savings.** (ters düzen)",
    },
    {
      id: "test-73-mc-4",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I would buy a house _____ enough savings.** ("Yeterli birikimim olsa ev alırdım.")',
      options: ["if I having", "if I have", "if I had", "if I has"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **if I had**: I would buy a house if I had enough savings. (ters düzen)",
      speakText: "I would buy a house if I had enough savings.",
    },
    {
      id: "test-73-mc-5",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"Burada olsaydı bize yardım ederdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If she be here, she would help us.",
        "If she were here, she would to help us.",
        "If she were here, she would helps us.",
        "If she were here, she would help us.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **If she were here, she would help us.** (were)",
    },
    {
      id: "test-73-mc-6",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        '"Piyangoyu kazansam dünyayı gezerdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I winned the lottery, I would travel the world.",
        "If I won the lottery, I would travel the world.",
        "If I won the lottery, I would travels the world.",
        "If I won the lottery, I would to travel the world.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **If I won the lottery, I would travel the world.** (hayal)",
    },
    {
      id: "test-73-mc-7",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ a house if I had enough savings.** ("Yeterli birikimim olsa ev alırdım.")',
      options: ["would buy", "would to buy", "would buys", "would buying"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would buy**: I would buy a house if I had enough savings. (ters düzen)",
      speakText: "I would buy a house if I had enough savings.",
    },
    {
      id: "test-73-fb-1",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (win) the lottery, I would travel the world.** ("Piyangoyu kazansam dünyayı gezerdim.")',
      answer: "If I won",
      acceptedAnswers: ["If I won"],
      explanation:
        "Doğru cevap **If I won**: If I won the lottery, I would travel the world. (hayal)",
      speakText: "If I won the lottery, I would travel the world.",
    },
    {
      id: "test-73-fb-2",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If she _____ (be) here, she would help us.** ("Burada olsaydı bize yardım ederdi.")',
      answer: "were",
      acceptedAnswers: ["were"],
      explanation:
        "Doğru cevap **were**: If she were here, she would help us. (were)",
      speakText: "If she were here, she would help us.",
    },
    {
      id: "test-73-fb-3",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I would buy a house _____ enough savings.** ("Yeterli birikimim olsa ev alırdım.")',
      answer: "if I had",
      acceptedAnswers: ["if I had"],
      explanation:
        "Doğru cevap **if I had**: I would buy a house if I had enough savings. (ters düzen)",
      speakText: "I would buy a house if I had enough savings.",
    },
    {
      id: "test-73-tf-1",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"I would buy a house if I has enough savings." cümlesi ("Yeterli birikimim olsa ev alırdım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **if I has** yerine **if I had** gelmeli: I would buy a house if I had enough savings.",
    },
    {
      id: "test-73-tf-2",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If she are here, she would help us." cümlesi ("Burada olsaydı bize yardım ederdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are** yerine **were** gelmeli: If she were here, she would help us.",
    },
    {
      id: "test-73-tf-3",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"If I were your, I wouldn\'t worry." cümlesi ("Senin yerinde olsam endişelenmezdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If I were your** yerine **If I were you** gelmeli: If I were you, I wouldn't worry.",
    },
    {
      id: "test-73-tf-4",
      subtopicId: "73-1",
      type: "true_false",
      prompt:
        '"What would you do if you lost your job?" cümlesi ("İşini kaybetsen ne yapardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **What would you do if you lost your job?** (soru)",
      speakText: "What would you do if you lost your job?",
    },
    {
      id: "test-73-listen-1",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "What would you do if you lost your job?",
      answer: "What would you do if you lost your job?",
      acceptedAnswers: [
        "What would you do if you lost your job?",
        "What would you do if you lost your job",
      ],
      explanation:
        'Duyulan cümle: **What would you do if you lost your job?** ("İşini kaybetsen ne yapardın?")',
    },
    {
      id: "test-73-listen-2",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If I were you, I wouldn't worry.",
      answer: "If I were you, I wouldn't worry.",
      acceptedAnswers: [
        "If I were you, I wouldn't worry.",
        "If I were you I wouldn't worry.",
        "If I were you, I wouldn't worry",
        "If I were you, I would not worry.",
        "If I were you I would not worry.",
        "If I were you, I would not worry",
        "If I were you, I'd not worry.",
        "If I were you I'd not worry.",
        "If I were you, I'd not worry",
      ],
      explanation:
        'Duyulan cümle: **If I were you, I wouldn\'t worry.** ("Senin yerinde olsam endişelenmezdim.")',
    },
  ],
};
