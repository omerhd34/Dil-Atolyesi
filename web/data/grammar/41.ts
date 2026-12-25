import type { TopicContent } from "@/data/grammar/types";

export const topicContent41: TopicContent = {
  topicId: "41",
  level: "A2",
  title: "Olasılık",
  titleEng: "Probability",
  titleEx: "May / Might",
  intro:
    "**\\May\\** ve **\\might\\**, bir şeyin olabileceğini ama kesin olmadığını anlatır; Türkçedeki «-ebilir, belki» anlamına karşılık gelir: **\\It may rain.\\**, **\\She might be at home.\\** **\\Might\\** çoğu zaman biraz daha zayıf bir ihtimal hissettirir. **\\Can\\** yeteneği veya genel olarak mümkün olanı anlatırken **\\may / might\\** belirli bir durum hakkındaki tahmini bildirir. İkisinden sonra da fiil yalın kalır.",
  testIntro:
    "Bu test, **Olasılık** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "41-1",
        title: "Olasılık",
        titleEn: "Probability",
        paragraphs: [
          "**\\May\\** ve **\\might\\** + **V1** «belki …-er / olur» anlatır. **\\It may rain.\\** / **\\It might rain.\\** **\\Might\\** çoğu zaman biraz daha zayıf olasılık duygusu verir.",
          "Olumsuz **\\may not\\**, **\\might not\\** mümkün. Soruda **\\May I…?\\** resmî **izin** ister (**\\May I come in?\\**).",
          "**\\Can\\** yetenek ve günlük izin içindir; **\\may / might\\** tahmin içindir.",
          "Yarın için üç olasılık cümlesi yaz; en az birinde **\\might\\** kullan.",
        ],
        examplesTitle: "May / might",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She \\may\\ be late.",
            tr: "Geç kalabilir.",
            note: "may — olasılık",
          },
          {
            en: "We \\might\\ go to the beach.",
            tr: "Plaja gidebiliriz (belki).",
            note: "might",
          },
          {
            en: "It \\might not\\ work.",
            tr: "İşe yaramayabilir.",
            note: "might not",
          },
          {
            en: "\\May\\ I ask a question?",
            tr: "Bir soru sorabilir miyim?",
            note: "may — izin",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "41-mc-1",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt:
        '"Bir soru sorabilir miyim?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Mays I ask a question?",
        "She may be late.",
        "May I ask a question?",
        "May to I ask a question?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **May I ask a question?** (may — izin)",
    },
    {
      id: "41-mc-2",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt: '"She may be late." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir soru sorabilir miyim?",
        "İşe yaramayabilir.",
        "Plaja gidebiliriz (belki).",
        "Geç kalabilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Geç kalabilir.**",
      speakText: "She may be late.",
    },
    {
      id: "41-mc-3",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ I ask a question?** ("Bir soru sorabilir miyim?")',
      options: ["Mays", "May to", "May", "Does may"],
      correctIndex: 2,
      explanation: "Doğru cevap **May**: May I ask a question? (may — izin)",
      speakText: "May I ask a question?",
    },
    {
      id: "41-mc-4",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt: '"We might go to the beach." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşe yaramayabilir.",
        "Geç kalabilir.",
        "Plaja gidebiliriz (belki).",
        "Bir soru sorabilir miyim?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Plaja gidebiliriz (belki).**",
      speakText: "We might go to the beach.",
    },
    {
      id: "41-mc-5",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt: '"It might not work." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşe yaramayabilir.",
        "Geç kalabilir.",
        "Bir soru sorabilir miyim?",
        "Plaja gidebiliriz (belki).",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **İşe yaramayabilir.**",
      speakText: "It might not work.",
    },
    {
      id: "41-mc-6",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt: '"İşe yaramayabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It might to not work.",
        "May I ask a question?",
        "It mights not work.",
        "It might not work.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **It might not work.** (might not)",
    },
    {
      id: "41-mc-7",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt: '"May I ask a question?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Plaja gidebiliriz (belki).",
        "Bir soru sorabilir miyim?",
        "Geç kalabilir.",
        "İşe yaramayabilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bir soru sorabilir miyim?**",
      speakText: "May I ask a question?",
    },
    {
      id: "41-mc-8",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ be late.** ("Geç kalabilir.")',
      options: ["mays", "does may", "may to", "may"],
      correctIndex: 3,
      explanation: "Doğru cevap **may**: She may be late. (may — olasılık)",
      speakText: "She may be late.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "41-fb-1",
      subtopicId: "41-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ go to the beach.** ("Plaja gidebiliriz (belki).")',
      answer: "might",
      acceptedAnswers: ["might"],
      explanation: "Doğru cevap **might**: We might go to the beach. (might)",
      speakText: "We might go to the beach.",
    },
    {
      id: "41-fb-2",
      subtopicId: "41-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She _____ be late.** ("Geç kalabilir.")',
      answer: "may",
      acceptedAnswers: ["may"],
      explanation: "Doğru cevap **may**: She may be late. (may — olasılık)",
      speakText: "She may be late.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "41-tf-1",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"It might not work." cümlesi ("İşe yaramayabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It might not work.** (might not)",
      speakText: "It might not work.",
    },
    {
      id: "41-tf-2",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"We might go to the beach." cümlesi ("Plaja gidebiliriz (belki).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We might go to the beach.** (might)",
      speakText: "We might go to the beach.",
    },
    {
      id: "41-tf-3",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"We mights go to the beach." cümlesi ("Plaja gidebiliriz (belki).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **mights** yerine **might** gelmeli: We might go to the beach.",
    },
    {
      id: "41-tf-4",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"Mays I ask a question?" cümlesi ("Bir soru sorabilir miyim?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Mays** yerine **May** gelmeli: May I ask a question?",
    },
    {
      id: "41-tf-5",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"She may be late." cümlesi ("Geç kalabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She may be late.** (may — olasılık)",
      speakText: "She may be late.",
    },
    {
      id: "41-tf-6",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"It mights not work." cümlesi ("İşe yaramayabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **mights not** yerine **might not** gelmeli: It might not work.",
    },
  ],
  exercisesMatching: [
    {
      id: "41-match-1",
      subtopicId: "41-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It might not work.",
          right: "İşe yaramayabilir.",
        },
        {
          left: "We might go to the beach.",
          right: "Plaja gidebiliriz (belki).",
        },
        {
          left: "She may be late.",
          right: "Geç kalabilir.",
        },
        {
          left: "May I ask a question?",
          right: "Bir soru sorabilir miyim?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "41-listen-1",
      subtopicId: "41-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She may be late.",
      answer: "She may be late.",
      acceptedAnswers: ["She may be late.", "She may be late"],
      explanation: 'Duyulan cümle: **She may be late.** ("Geç kalabilir.")',
    },
    {
      id: "41-listen-2",
      subtopicId: "41-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We might go to the beach.",
      answer: "We might go to the beach.",
      acceptedAnswers: [
        "We might go to the beach.",
        "We might go to the beach",
      ],
      explanation:
        'Duyulan cümle: **We might go to the beach.** ("Plaja gidebiliriz (belki).")',
    },
  ],
  test: [
    {
      id: "test-41-mc-1",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ work.** ("İşe yaramayabilir.")',
      options: ["might not", "might to not", "mights not", "does might not"],
      correctIndex: 0,
      explanation: "Doğru cevap **might not**: It might not work. (might not)",
      speakText: "It might not work.",
    },
    {
      id: "test-41-mc-2",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ go to the beach.** ("Plaja gidebiliriz (belki).")',
      options: ["mights", "does might", "might to", "might"],
      correctIndex: 3,
      explanation: "Doğru cevap **might**: We might go to the beach. (might)",
      speakText: "We might go to the beach.",
    },
    {
      id: "test-41-mc-3",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt: '"Geç kalabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It might not work.",
        "She may be late.",
        "She mays be late.",
        "She may to be late.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She may be late.** (may — olasılık)",
    },
    {
      id: "test-41-mc-4",
      subtopicId: "41-1",
      type: "multiple_choice",
      prompt:
        '"Plaja gidebiliriz (belki)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We might go to the beach.",
        "We might to go to the beach.",
        "We mights go to the beach.",
        "She may be late.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We might go to the beach.** (might)",
    },
    {
      id: "test-41-fb-1",
      subtopicId: "41-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I ask a question?** ("Bir soru sorabilir miyim?")',
      answer: "May",
      acceptedAnswers: ["May"],
      explanation: "Doğru cevap **May**: May I ask a question? (may — izin)",
      speakText: "May I ask a question?",
    },
    {
      id: "test-41-fb-2",
      subtopicId: "41-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **It _____ work.** ("İşe yaramayabilir.")',
      answer: "might not",
      acceptedAnswers: ["might not"],
      explanation: "Doğru cevap **might not**: It might not work. (might not)",
      speakText: "It might not work.",
    },
    {
      id: "test-41-tf-1",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"May I ask a question?" cümlesi ("Bir soru sorabilir miyim?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **May I ask a question?** (may — izin)",
      speakText: "May I ask a question?",
    },
    {
      id: "test-41-tf-2",
      subtopicId: "41-1",
      type: "true_false",
      prompt:
        '"She mays be late." cümlesi ("Geç kalabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **mays** yerine **may** gelmeli: She may be late.",
    },
    {
      id: "test-41-listen-1",
      subtopicId: "41-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "May I ask a question?",
      answer: "May I ask a question?",
      acceptedAnswers: ["May I ask a question?", "May I ask a question"],
      explanation:
        'Duyulan cümle: **May I ask a question?** ("Bir soru sorabilir miyim?")',
    },
    {
      id: "test-41-listen-2",
      subtopicId: "41-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "It might not work.",
      answer: "It might not work.",
      acceptedAnswers: ["It might not work.", "It might not work"],
      explanation:
        'Duyulan cümle: **It might not work.** ("İşe yaramayabilir.")',
    },
  ],
};
