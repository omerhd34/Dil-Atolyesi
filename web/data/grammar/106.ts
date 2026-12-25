import type { TopicContent } from "@/data/grammar/types";

export const topicContent106: TopicContent = {
  topicId: "106",
  level: "B2",
  title: "Karma Koşul Cümleleri",
  titleEng: "Mixed Conditionals",
  titleEx: "If I Had, I Would Be, Mixed Types",
  intro:
    "Şart ile sonuç her zaman aynı zamana ait değildir; karma koşul bu iki farklı zamanı tek cümlede birleştirir. Geçmişteki bir şartın bugünkü sonucu için: **\\If I had taken that job, I would be rich now.\\** Genel bir durumun geçmişteki sonucu için: **\\If I were braver, I would have spoken.\\** Her iki tarafın biçimi, anlattığı zamana göre ayrı ayrı seçilir.",
  testIntro:
    "Bu test, **Karma Koşul Cümleleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "106-1",
        title: "Karma Koşul Cümleleri",
        titleEn: "Mixed Conditionals",
        paragraphs: [
          "Klasik karma: geçmiş koşul + şimdiki sonuç **\\If I had studied medicine, I would be a doctor now.\\**",
          "Tersi: şimdiki koşul + geçmiş sonuç **\\If I were braver, I would have asked her out.\\**",
          "Zaman çizgisi karışık olsa da anlam net olmalı.",
          "Bir karma koşul cümlesi yaz ve Türkçe karşılığını kontrol et.",
        ],
        examplesTitle: "Karma koşullar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I had taken\\ the job, I \\would be\\ richer now.",
            tr: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
            note: "past → present",
          },
          {
            en: "\\If I were\\ better at maths, I \\would have passed\\.",
            tr: "Matematikte daha iyi olsaydım geçerdim.",
            note: "present → past",
          },
          {
            en: "\\If she hadn't missed\\ the train, she \\would be\\ here.",
            tr: "Treni kaçırmasaydı burada olurdu.",
            note: "karma",
          },
          {
            en: "\\If I spoke\\ French, I \\would have understood\\.",
            tr: "Fransızca konuşsaydım anlardım.",
            note: "second + third sonuç",
          },
          {
            en: "\\If he had saved\\ money, he \\could buy\\ a car now.",
            tr: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
            note: "could",
          },
          {
            en: "\\If they were\\ more careful, they \\wouldn't have lost\\ it.",
            tr: "Daha dikkatli olsalardı kaybetmezlerdi.",
            note: "karma zıtlık",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "106-mc-1",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi hangisidir?',
      options: [
        "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        "Fransızca konuşsaydım anlardım.",
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İşi kabul etmiş olsaydım şimdi daha zengin olurdum.**",
      speakText: "If I had taken the job, I would be richer now.",
    },
    {
      id: "106-mc-2",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Treni kaçırmasaydı burada olurdu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If she hadn't missed the train, she would be here.",
        "If she hadn't missing the train, she would be here.",
        "If she hadn't miss the train, she would be here.",
        "If she hadn't missed the train, she would to be here.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If she hadn't missed the train, she would be here.** (karma)",
    },
    {
      id: "106-mc-3",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If I were better at maths, I would have passed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fransızca konuşsaydım anlardım.",
        "Matematikte daha iyi olsaydım geçerdim.",
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Matematikte daha iyi olsaydım geçerdim.**",
      speakText: "If I were better at maths, I would have passed.",
    },
    {
      id: "106-mc-4",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Daha dikkatli olsalardı kaybetmezlerdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If they be more careful, they wouldn't have lost it.",
        "If they were more careful, they wouldn't have lose it.",
        "If they were more careful, they wouldn't have losing it.",
        "If they were more careful, they wouldn't have lost it.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **If they were more careful, they wouldn't have lost it.** (karma zıtlık)",
    },
    {
      id: "106-mc-5",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the job, I would be richer now.** ("İşi kabul etmiş olsaydım şimdi daha zengin olurdum.")',
      options: [
        "If I had take",
        "If I had taken",
        "If I had taking",
        "If I had took",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If I had taken**: If I had taken the job, I would be richer now. (past → present)",
      speakText: "If I had taken the job, I would be richer now.",
    },
    {
      id: "106-mc-6",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Treni kaçırmasaydı burada olurdu.",
        "Matematikte daha iyi olsaydım geçerdim.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Treni kaçırmasaydı burada olurdu.**",
      speakText: "If she hadn't missed the train, she would be here.",
    },
    {
      id: "106-mc-7",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the train, she would be here.** ("Treni kaçırmasaydı burada olurdu.")',
      options: [
        "If she hadn't missing",
        "If her hadn't missed",
        "If she hadn't miss",
        "If she hadn't missed",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **If she hadn't missed**: If she hadn't missed the train, she would be here. (karma)",
      speakText: "If she hadn't missed the train, she would be here.",
    },
    {
      id: "106-mc-8",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ more careful, they wouldn\'t have lost it.** ("Daha dikkatli olsalardı kaybetmezlerdi.")',
      options: ["If they been", "If they were", "If they are", "If they be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If they were**: If they were more careful, they wouldn't have lost it. (karma zıtlık)",
      speakText: "If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "106-mc-9",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I had taken the job, I woulds be richer now.",
        "If I had taken the job, I would to be richer now.",
        "If I had take the job, I would be richer now.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **If I had taken the job, I would be richer now.** (past → present)",
    },
    {
      id: "106-mc-10",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ better at maths, I would have passed.** ("Matematikte daha iyi olsaydım geçerdim.")',
      options: ["If I were", "If I are", "If I been", "If I be"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **If I were**: If I were better at maths, I would have passed. (present → past)",
      speakText: "If I were better at maths, I would have passed.",
    },
    {
      id: "106-mc-11",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If he had saved money, he _____ a car now.** ("Para biriktirmiş olsaydı şimdi araba alabilirdi.")',
      options: ["could buying", "could to buy", "could buys", "could buy"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **could buy**: If he had saved money, he could buy a car now. (could)",
      speakText: "If he had saved money, he could buy a car now.",
    },
    {
      id: "106-mc-12",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ French, I would have understood.** ("Fransızca konuşsaydım anlardım.")',
      options: ["If I spoke", "If I speaking", "If I spoken", "If I speaked"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **If I spoke**: If I spoke French, I would have understood. (second + third sonuç)",
      speakText: "If I spoke French, I would have understood.",
    },
    {
      id: "106-mc-13",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If he had saved money, he could buy a car now." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fransızca konuşsaydım anlardım.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
        "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        "Treni kaçırmasaydı burada olurdu.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Para biriktirmiş olsaydı şimdi araba alabilirdi.**",
      speakText: "If he had saved money, he could buy a car now.",
    },
    {
      id: "106-mc-14",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Matematikte daha iyi olsaydım geçerdim.",
        "Fransızca konuşsaydım anlardım.",
        "Treni kaçırmasaydı burada olurdu.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Daha dikkatli olsalardı kaybetmezlerdi.**",
      speakText: "If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "106-mc-15",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Para biriktirmiş olsaydı şimdi araba alabilirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If he had saved money, he could buy a car now.",
        "If he had save money, he could buy a car now.",
        "If he had saving money, he could buy a car now.",
        "If he had saved money, he could to buy a car now.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If he had saved money, he could buy a car now.** (could)",
    },
    {
      id: "106-mc-16",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If I spoke French, I would have understood." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Fransızca konuşsaydım anlardım.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
        "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Fransızca konuşsaydım anlardım.**",
      speakText: "If I spoke French, I would have understood.",
    },
    {
      id: "106-mc-17",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I spoke French, I _____.** ("Fransızca konuşsaydım anlardım.")',
      options: [
        "would have understood",
        "would have understand",
        "would have understanding",
        "would have understanded",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would have understood**: If I spoke French, I would have understood. (second + third sonuç)",
      speakText: "If I spoke French, I would have understood.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "106-fb-1",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I spoke French, I _____ (understand).** ("Fransızca konuşsaydım anlardım.")',
      answer: "would have understood",
      acceptedAnswers: ["would have understood"],
      explanation:
        "Doğru cevap **would have understood**: If I spoke French, I would have understood. (second + third sonuç)",
      speakText: "If I spoke French, I would have understood.",
    },
    {
      id: "106-fb-2",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ more careful, they wouldn\'t have lost it.** ("Daha dikkatli olsalardı kaybetmezlerdi.")',
      answer: "If they were",
      acceptedAnswers: ["If they were"],
      explanation:
        "Doğru cevap **If they were**: If they were more careful, they wouldn't have lost it. (karma zıtlık)",
      speakText: "If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "106-fb-3",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If he had saved money, he _____ (buy) a car now.** ("Para biriktirmiş olsaydı şimdi araba alabilirdi.")',
      answer: "could buy",
      acceptedAnswers: ["could buy"],
      explanation:
        "Doğru cevap **could buy**: If he had saved money, he could buy a car now. (could)",
      speakText: "If he had saved money, he could buy a car now.",
    },
    {
      id: "106-fb-4",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If they were more careful, they _____ (lose) it.** ("Daha dikkatli olsalardı kaybetmezlerdi.")',
      answer: "wouldn't have lost",
      acceptedAnswers: ["wouldn't have lost", "would not have lost"],
      explanation:
        "Doğru cevap **wouldn't have lost**: If they were more careful, they wouldn't have lost it. (karma zıtlık)",
      speakText: "If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "106-fb-5",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ better at maths, I would have passed.** ("Matematikte daha iyi olsaydım geçerdim.")',
      answer: "If I were",
      acceptedAnswers: ["If I were"],
      explanation:
        "Doğru cevap **If I were**: If I were better at maths, I would have passed. (present → past)",
      speakText: "If I were better at maths, I would have passed.",
    },
    {
      id: "106-fb-6",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I were better at maths, I _____ (pass).** ("Matematikte daha iyi olsaydım geçerdim.")',
      answer: "would have passed",
      acceptedAnswers: ["would have passed"],
      explanation:
        "Doğru cevap **would have passed**: If I were better at maths, I would have passed. (present → past)",
      speakText: "If I were better at maths, I would have passed.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "106-tf-1",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." cümlesi ("İşi kabul etmiş olsaydım şimdi daha zengin olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I had taken the job, I would be richer now.** (past → present)",
      speakText: "If I had taken the job, I would be richer now.",
    },
    {
      id: "106-tf-2",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I are better at maths, I would have passed." cümlesi ("Matematikte daha iyi olsaydım geçerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If I are** yerine **If I were** gelmeli: If I were better at maths, I would have passed.",
    },
    {
      id: "106-tf-3",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understood." cümlesi ("Fransızca konuşsaydım anlardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I spoke French, I would have understood.** (second + third sonuç)",
      speakText: "If I spoke French, I would have understood.",
    },
    {
      id: "106-tf-4",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I were better at maths, I would have passed." cümlesi ("Matematikte daha iyi olsaydım geçerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I were better at maths, I would have passed.** (present → past)",
      speakText: "If I were better at maths, I would have passed.",
    },
    {
      id: "106-tf-5",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had took the job, I would be richer now." cümlesi ("İşi kabul etmiş olsaydım şimdi daha zengin olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If I had took** yerine **If I had taken** gelmeli: If I had taken the job, I would be richer now.",
    },
    {
      id: "106-tf-6",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could buy a car now." cümlesi ("Para biriktirmiş olsaydı şimdi araba alabilirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If he had saved money, he could buy a car now.** (could)",
      speakText: "If he had saved money, he could buy a car now.",
    },
    {
      id: "106-tf-7",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." cümlesi ("Daha dikkatli olsalardı kaybetmezlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If they were more careful, they wouldn't have lost it.** (karma zıtlık)",
      speakText: "If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "106-tf-8",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could to buy a car now." cümlesi ("Para biriktirmiş olsaydı şimdi araba alabilirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **could to buy** yerine **could buy** gelmeli: If he had saved money, he could buy a car now.",
    },
  ],
  exercisesMatching: [
    {
      id: "106-match-1",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
      ],
    },
    {
      id: "106-match-2",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-3",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-4",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
      ],
    },
    {
      id: "106-match-5",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
      ],
    },
    {
      id: "106-match-6",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-7",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
      ],
    },
    {
      id: "106-match-8",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
      ],
    },
    {
      id: "106-match-9",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
      ],
    },
    {
      id: "106-match-10",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
      ],
    },
    {
      id: "106-match-11",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-12",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-13",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdim.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-14",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-15",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "106-listen-1",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If he had saved money, he could buy a car now.",
      answer: "If he had saved money, he could buy a car now.",
      acceptedAnswers: [
        "If he had saved money, he could buy a car now.",
        "If he had saved money he could buy a car now.",
        "If he had saved money, he could buy a car now",
      ],
      explanation:
        'Duyulan cümle: **If he had saved money, he could buy a car now.** ("Para biriktirmiş olsaydı şimdi araba alabilirdi.")',
    },
    {
      id: "106-listen-2",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If she hadn't missed the train, she would be here.",
      answer: "If she hadn't missed the train, she would be here.",
      acceptedAnswers: [
        "If she hadn't missed the train, she would be here.",
        "If she hadn't missed the train she would be here.",
        "If she hadn't missed the train, she would be here",
        "If she had not missed the train, she would be here.",
        "If she had not missed the train she would be here.",
        "If she had not missed the train, she would be here",
      ],
      explanation:
        'Duyulan cümle: **If she hadn\'t missed the train, she would be here.** ("Treni kaçırmasaydı burada olurdu.")',
    },
    {
      id: "106-listen-3",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If I were better at maths, I would have passed.",
      answer: "If I were better at maths, I would have passed.",
      acceptedAnswers: [
        "If I were better at maths, I would have passed.",
        "If I were better at maths I would have passed.",
        "If I were better at maths, I would have passed",
        "If I were better at maths, I'd have passed.",
        "If I were better at maths I'd have passed.",
        "If I were better at maths, I'd have passed",
      ],
      explanation:
        'Duyulan cümle: **If I were better at maths, I would have passed.** ("Matematikte daha iyi olsaydım geçerdim.")',
    },
    {
      id: "106-listen-4",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If I spoke French, I would have understood.",
      answer: "If I spoke French, I would have understood.",
      acceptedAnswers: [
        "If I spoke French, I would have understood.",
        "If I spoke French I would have understood.",
        "If I spoke French, I would have understood",
        "If I spoke French, I'd have understood.",
        "If I spoke French I'd have understood.",
        "If I spoke French, I'd have understood",
      ],
      explanation:
        'Duyulan cümle: **If I spoke French, I would have understood.** ("Fransızca konuşsaydım anlardım.")',
    },
  ],
  test: [
    {
      id: "test-106-mc-1",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If they were more careful, they _____ it.** ("Daha dikkatli olsalardı kaybetmezlerdi.")',
      options: [
        "wouldn't have lost",
        "wouldn't have losing",
        "wouldn't have losed",
        "wouldn't have lose",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **wouldn't have lost**: If they were more careful, they wouldn't have lost it. (karma zıtlık)",
      speakText: "If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "test-106-mc-2",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If she hadn\'t missed the train, she _____ here.** ("Treni kaçırmasaydı burada olurdu.")',
      options: ["would to be", "woulds be", "would be", "does would be"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would be**: If she hadn't missed the train, she would be here. (karma)",
      speakText: "If she hadn't missed the train, she would be here.",
    },
    {
      id: "test-106-mc-3",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Fransızca konuşsaydım anlardım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I spoken French, I would have understood.",
        "If I spoke French, I would have understood.",
        "If I speaked French, I would have understood.",
        "If I spoke French, I would have understand.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **If I spoke French, I would have understood.** (second + third sonuç)",
    },
    {
      id: "test-106-mc-4",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I had taken the job, I _____ richer now.** ("İşi kabul etmiş olsaydım şimdi daha zengin olurdum.")',
      options: ["would to be", "woulds be", "does would be", "would be"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would be**: If I had taken the job, I would be richer now. (past → present)",
      speakText: "If I had taken the job, I would be richer now.",
    },
    {
      id: "test-106-mc-5",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Matematikte daha iyi olsaydım geçerdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I are better at maths, I would have passed.",
        "If I were better at maths, I would have pass.",
        "If I were better at maths, I would have passed.",
        "If I were better at maths, I would have passing.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If I were better at maths, I would have passed.** (present → past)",
    },
    {
      id: "test-106-mc-6",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I were better at maths, I _____.** ("Matematikte daha iyi olsaydım geçerdim.")',
      options: [
        "woulds have passed",
        "would have passed",
        "would have passing",
        "would have pass",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would have passed**: If I were better at maths, I would have passed. (present → past)",
      speakText: "If I were better at maths, I would have passed.",
    },
    {
      id: "test-106-mc-7",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ money, he could buy a car now.** ("Para biriktirmiş olsaydı şimdi araba alabilirdi.")',
      options: [
        "If him had saved",
        "If he had saved",
        "If he had save",
        "If he had saving",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If he had saved**: If he had saved money, he could buy a car now. (could)",
      speakText: "If he had saved money, he could buy a car now.",
    },
    {
      id: "test-106-fb-1",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If she hadn\'t missed the train, she _____ here.** ("Treni kaçırmasaydı burada olurdu.")',
      answer: "would be",
      acceptedAnswers: ["would be"],
      explanation:
        "Doğru cevap **would be**: If she hadn't missed the train, she would be here. (karma)",
      speakText: "If she hadn't missed the train, she would be here.",
    },
    {
      id: "test-106-fb-2",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (speak) French, I would have understood.** ("Fransızca konuşsaydım anlardım.")',
      answer: "If I spoke",
      acceptedAnswers: ["If I spoke"],
      explanation:
        "Doğru cevap **If I spoke**: If I spoke French, I would have understood. (second + third sonuç)",
      speakText: "If I spoke French, I would have understood.",
    },
    {
      id: "test-106-fb-3",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I had taken the job, I _____ richer now.** ("İşi kabul etmiş olsaydım şimdi daha zengin olurdum.")',
      answer: "would be",
      acceptedAnswers: ["would be"],
      explanation:
        "Doğru cevap **would be**: If I had taken the job, I would be richer now. (past → present)",
      speakText: "If I had taken the job, I would be richer now.",
    },
    {
      id: "test-106-tf-1",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she woulds be here." cümlesi ("Treni kaçırmasaydı burada olurdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds be** yerine **would be** gelmeli: If she hadn't missed the train, she would be here.",
    },
    {
      id: "test-106-tf-2",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understand." cümlesi ("Fransızca konuşsaydım anlardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would have understand** yerine **would have understood** gelmeli: If I spoke French, I would have understood.",
    },
    {
      id: "test-106-tf-3",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they are more careful, they wouldn\'t have lost it." cümlesi ("Daha dikkatli olsalardı kaybetmezlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If they are** yerine **If they were** gelmeli: If they were more careful, they wouldn't have lost it.",
    },
    {
      id: "test-106-tf-4",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she would be here." cümlesi ("Treni kaçırmasaydı burada olurdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If she hadn't missed the train, she would be here.** (karma)",
      speakText: "If she hadn't missed the train, she would be here.",
    },
    {
      id: "test-106-listen-1",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "If I had taken the job I would be richer now.",
        "If I had taken the job, I would be richer now",
        "If I had taken the job, I'd be richer now.",
        "If I had taken the job I'd be richer now.",
        "If I had taken the job, I'd be richer now",
      ],
      explanation:
        'Duyulan cümle: **If I had taken the job, I would be richer now.** ("İşi kabul etmiş olsaydım şimdi daha zengin olurdum.")',
    },
    {
      id: "test-106-listen-2",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If they were more careful, they wouldn't have lost it.",
      answer: "If they were more careful, they wouldn't have lost it.",
      acceptedAnswers: [
        "If they were more careful, they wouldn't have lost it.",
        "If they were more careful they wouldn't have lost it.",
        "If they were more careful, they wouldn't have lost it",
        "If they were more careful, they would not have lost it.",
        "If they were more careful they would not have lost it.",
        "If they were more careful, they would not have lost it",
      ],
      explanation:
        'Duyulan cümle: **If they were more careful, they wouldn\'t have lost it.** ("Daha dikkatli olsalardı kaybetmezlerdi.")',
    },
  ],
};
