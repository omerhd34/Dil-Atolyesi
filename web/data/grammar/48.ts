import type { TopicContent } from "@/data/grammar/types";

export const topicContent48: TopicContent = {
  topicId: "48",
  level: "A2",
  title: "Seçim ve Birliktelik Yapıları",
  titleEng: "Structures for Selection and Combination",
  titleEx: "Both / Either / Neither",
  intro:
    "**\\Both\\**, **\\either\\** ve **\\neither\\**, iki kişi ya da iki şeyden söz ederken kullanılır. **\\Both\\** «her ikisi de», **\\either\\** «ikisinden biri», **\\neither\\** «ikisi de değil» demektir. **\\Both\\** çoğul isimle, diğer ikisi tekil isimle gelir: **\\both books\\**, **\\either book\\**, **\\neither book\\**. Eşleştirilmiş biçimleri de vardır: **\\both … and\\**, **\\either … or\\**, **\\neither … nor\\**.",
  testIntro:
    "Bu test, **Seçim ve Birliktelik Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "48-1",
        title: "Seçim ve Birliktelik Yapıları",
        titleEn: "Structures for Selection and Combination",
        paragraphs: [
          "**\\Both\\** = ikisi de: **\\Both answers are correct.\\** **\\Both of them\\** veya **\\both + plural noun\\**.",
          "**\\Either\\** = ikisinden biri (olumlu); **\\Either day is fine.\\** Soruda **\\Either … or …\\**.",
          "**\\Neither\\** = ikisi de değil: **\\Neither option is good.\\** **\\Neither … nor …\\** yapısı.",
          "İki seçenek sunan bir soruya **both / either / neither** ile cevap veren diyalog yaz.",
        ],
        examplesTitle: "Both / either / neither",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Both\\ sisters live in Ankara.",
            tr: "İki kız kardeş de Ankara'da.",
            note: "both",
          },
          {
            en: "You can take \\either\\ road.",
            tr: "İki yoldan birini seçebilirsin.",
            note: "either",
          },
          {
            en: "\\Neither\\ film was interesting.",
            tr: "İki film de ilginç değildi.",
            note: "neither",
          },
          {
            en: "\\Either\\ tea \\or\\ coffee is fine.",
            tr: "Çay ya da kahve olur.",
            note: "either … or",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "48-mc-1",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt: '"You can take either road." ifadesinin Türkçesi hangisidir?',
      options: [
        "İki film de ilginç değildi.",
        "İki yoldan birini seçebilirsin.",
        "Çay ya da kahve olur.",
        "İki kız kardeş de Ankara'da.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İki yoldan birini seçebilirsin.**",
      speakText: "You can take either road.",
    },
    {
      id: "48-mc-2",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You can take _____ road.** ("İki yoldan birini seçebilirsin.")',
      options: ["neither", "either"],
      correctIndex: 1,
      explanation: "Doğru cevap **either**: You can take either road. (either)",
      speakText: "You can take either road.",
    },
    {
      id: "48-mc-3",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        '"İki yoldan birini seçebilirsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Both sisters live in Ankara.",
        "You can take neither road.",
        "You can take either road.",
        "Neither film was interesting.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **You can take either road.** (either)",
    },
    {
      id: "48-mc-4",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt: '"Either tea or coffee is fine." ifadesinin Türkçesi hangisidir?',
      options: [
        "İki kız kardeş de Ankara'da.",
        "Çay ya da kahve olur.",
        "İki yoldan birini seçebilirsin.",
        "İki film de ilginç değildi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Çay ya da kahve olur.**",
      speakText: "Either tea or coffee is fine.",
    },
    {
      id: "48-mc-5",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt: '"Both sisters live in Ankara." ifadesinin Türkçesi hangisidir?',
      options: [
        "İki yoldan birini seçebilirsin.",
        "İki film de ilginç değildi.",
        "Çay ya da kahve olur.",
        "İki kız kardeş de Ankara'da.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İki kız kardeş de Ankara'da.**",
      speakText: "Both sisters live in Ankara.",
    },
    {
      id: "48-mc-6",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        '"Çay ya da kahve olur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Neither tea or coffee is fine.",
        "Either tea but coffee is fine.",
        "Either tea and coffee is fine.",
        "Either tea or coffee is fine.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Either tea or coffee is fine.** (either … or)",
    },
    {
      id: "48-mc-7",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt: '"Neither film was interesting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çay ya da kahve olur.",
        "İki yoldan birini seçebilirsin.",
        "İki film de ilginç değildi.",
        "İki kız kardeş de Ankara'da.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İki film de ilginç değildi.**",
      speakText: "Neither film was interesting.",
    },
    {
      id: "48-mc-8",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ film was interesting.** ("İki film de ilginç değildi.")',
      options: ["Either", "Neither"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Neither**: Neither film was interesting. (neither)",
      speakText: "Neither film was interesting.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "48-fb-1",
      subtopicId: "48-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Either tea _____ coffee is fine.** ("Çay ya da kahve olur.")',
      answer: "or",
      acceptedAnswers: ["or"],
      explanation:
        "Doğru cevap **or**: Either tea or coffee is fine. (either … or)",
      speakText: "Either tea or coffee is fine.",
    },
    {
      id: "48-fb-2",
      subtopicId: "48-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can take _____ road.** ("İki yoldan birini seçebilirsin.")',
      answer: "either",
      acceptedAnswers: ["either"],
      explanation: "Doğru cevap **either**: You can take either road. (either)",
      speakText: "You can take either road.",
    },
    {
      id: "48-fb-3",
      subtopicId: "48-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ film was interesting.** ("İki film de ilginç değildi.")',
      answer: "Neither",
      acceptedAnswers: ["Neither"],
      explanation:
        "Doğru cevap **Neither**: Neither film was interesting. (neither)",
      speakText: "Neither film was interesting.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "48-tf-1",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"You can take neither road." cümlesi ("İki yoldan birini seçebilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **neither** yerine **either** gelmeli: You can take either road.",
    },
    {
      id: "48-tf-2",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"Either tea and coffee is fine." cümlesi ("Çay ya da kahve olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **and** yerine **or** gelmeli: Either tea or coffee is fine.",
    },
    {
      id: "48-tf-3",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"Either film was interesting." cümlesi ("İki film de ilginç değildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Either** yerine **Neither** gelmeli: Neither film was interesting.",
    },
    {
      id: "48-tf-4",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"You can take either road." cümlesi ("İki yoldan birini seçebilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You can take either road.** (either)",
      speakText: "You can take either road.",
    },
    {
      id: "48-tf-5",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"Neither film was interesting." cümlesi ("İki film de ilginç değildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Neither film was interesting.** (neither)",
      speakText: "Neither film was interesting.",
    },
  ],
  exercisesMatching: [
    {
      id: "48-match-1",
      subtopicId: "48-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Neither film was interesting.",
          right: "İki film de ilginç değildi.",
        },
        {
          left: "Either tea or coffee is fine.",
          right: "Çay ya da kahve olur.",
        },
        {
          left: "Both sisters live in Ankara.",
          right: "İki kız kardeş de Ankara'da.",
        },
        {
          left: "You can take either road.",
          right: "İki yoldan birini seçebilirsin.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "48-cw-1",
      subtopicId: "48-1",
      type: "crossword",
      rows: 4,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ sisters live in Ankara. ("İki kız kardeş de Ankara\'da.")',
          answer: "BOTH",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Either tea _____ coffee is fine. ("Çay ya da kahve olur.")',
          answer: "OR",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ film was interesting. ("İki film de ilginç değildi.")',
          answer: "NEITHER",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'You can take _____ road. ("İki yoldan birini seçebilirsin.")',
          answer: "EITHER",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "48-listen-1",
      subtopicId: "48-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Either tea or coffee is fine.",
      answer: "Either tea or coffee is fine.",
      acceptedAnswers: [
        "Either tea or coffee is fine.",
        "Either tea or coffee is fine",
      ],
      explanation:
        'Duyulan cümle: **Either tea or coffee is fine.** ("Çay ya da kahve olur.")',
    },
    {
      id: "48-listen-2",
      subtopicId: "48-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Both sisters live in Ankara.",
      answer: "Both sisters live in Ankara.",
      acceptedAnswers: [
        "Both sisters live in Ankara.",
        "Both sisters live in Ankara",
      ],
      explanation:
        'Duyulan cümle: **Both sisters live in Ankara.** ("İki kız kardeş de Ankara\'da.")',
    },
  ],
  test: [
    {
      id: "test-48-mc-1",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Either tea _____ coffee is fine.** ("Çay ya da kahve olur.")',
      options: ["or", "but", "and"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **or**: Either tea or coffee is fine. (either … or)",
      speakText: "Either tea or coffee is fine.",
    },
    {
      id: "test-48-mc-2",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        '"İki film de ilginç değildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You can take either road.",
        "Both sisters live in Ankara.",
        "Neither film was interesting.",
        "Either film was interesting.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Neither film was interesting.** (neither)",
    },
    {
      id: "test-48-mc-3",
      subtopicId: "48-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ tea or coffee is fine.** ("Çay ya da kahve olur.")',
      options: ["Either", "Neither"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Either**: Either tea or coffee is fine. (either … or)",
      speakText: "Either tea or coffee is fine.",
    },
    {
      id: "test-48-fb-1",
      subtopicId: "48-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ sisters live in Ankara.** ("İki kız kardeş de Ankara\'da.")',
      answer: "Both",
      acceptedAnswers: ["Both"],
      explanation: "Doğru cevap **Both**: Both sisters live in Ankara. (both)",
      speakText: "Both sisters live in Ankara.",
    },
    {
      id: "test-48-fb-2",
      subtopicId: "48-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ tea or coffee is fine.** ("Çay ya da kahve olur.")',
      answer: "Either",
      acceptedAnswers: ["Either"],
      explanation:
        "Doğru cevap **Either**: Either tea or coffee is fine. (either … or)",
      speakText: "Either tea or coffee is fine.",
    },
    {
      id: "test-48-tf-1",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"Either tea or coffee is fine." cümlesi ("Çay ya da kahve olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Either tea or coffee is fine.** (either … or)",
      speakText: "Either tea or coffee is fine.",
    },
    {
      id: "test-48-tf-2",
      subtopicId: "48-1",
      type: "true_false",
      prompt:
        '"Both sisters live in Ankara." cümlesi ("İki kız kardeş de Ankara\'da.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Both sisters live in Ankara.** (both)",
      speakText: "Both sisters live in Ankara.",
    },
    {
      id: "test-48-listen-1",
      subtopicId: "48-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Neither film was interesting.",
      answer: "Neither film was interesting.",
      acceptedAnswers: [
        "Neither film was interesting.",
        "Neither film was interesting",
      ],
      explanation:
        'Duyulan cümle: **Neither film was interesting.** ("İki film de ilginç değildi.")',
    },
    {
      id: "test-48-listen-2",
      subtopicId: "48-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You can take either road.",
      answer: "You can take either road.",
      acceptedAnswers: [
        "You can take either road.",
        "You can take either road",
      ],
      explanation:
        'Duyulan cümle: **You can take either road.** ("İki yoldan birini seçebilirsin.")',
    },
  ],
};
