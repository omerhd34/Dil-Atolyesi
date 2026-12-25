import type { TopicContent } from "@/data/grammar/types";

export const topicContent132: TopicContent = {
  topicId: "132",
  level: "B2",
  title: "İleri Soru Eklentileri",
  titleEng: "Advanced Question Tags",
  titleEx: "Question Tags, Aren't I, I Am Aren't I",
  intro:
    "Soru eklentilerinin temel kuralı basittir, ama bazı durumlar özel biçim ister. **\\I am\\** ile **\\aren't I\\** kullanılır: **\\I'm late, aren't I?\\** **\\Let's\\** sonrası **\\shall we\\**, emirlerden sonra **\\will you\\** gelir; **\\nobody\\** gibi olumsuz öznelerde eklenti olumlu olur. Ses tonu da anlam taşır: ses yükselirse gerçekten soruyorsundur, düşerse yalnızca onay bekliyorsundur.",
  testIntro:
    "Bu test, **İleri Soru Eklentileri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "132-1",
        title: "İleri Soru Eklentileri",
        titleEn: "Advanced Question Tags",
        paragraphs: [
          "**İleri Soru Eklentileri** **\\Question Tags\\**, **\\Aren't I\\**, **\\I Am Aren't I\\** ile konuşma tonunu yumuşatır veya onay ister; yardımcı fiil ve özne ilgili ana cümleden alınır.",
          "Olumlu cümlede olumsuz tag gelir: **\\You're coming, aren't you?\\** Olumsuzda tag olumludur. **\\Question Tags\\** zaman ve kişi uyumunu korur.",
          "**\\Aren't I\\** ve **\\I Am Aren't I\\** **\\I\\** öznesi için standart tag formudur; **\\amn't I\\** doğal değildir.",
          "Dört kısa cümle yaz: ikisinde **\\Question Tags\\**, ikisinde **\\Aren't I\\** kullan; tonun (eminlik / sorma) değişimini dinle.",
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
            en: "You're tired, \\aren't you\\?",
            tr: "Yorgunsun, değil mi?",
            note: "olumlu cümle → olumsuz tag",
          },
          {
            en: "She doesn't smoke, \\does she\\?",
            tr: "Sigara içmiyor, değil mi?",
            note: "olumsuz → olumlu tag",
          },
          {
            en: "\\I'm\\ next, \\aren't I\\?",
            tr: "Sırada benim, değil mi?",
            note: "I am → aren't I (standart tag)",
          },
          {
            en: "\\I'm\\ right, \\aren't I\\?",
            tr: "Haklıyım, değil mi?",
            note: "informal ama yaygın",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "132-mc-1",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        '"Sigara içmiyor, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'm next, aren't I?",
        "She doesn't smoke, does her?",
        "She doesn't smoke, does hers?",
        "She doesn't smoke, does she?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She doesn't smoke, does she?** (olumsuz → olumlu tag)",
    },
    {
      id: "132-mc-2",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'m right, _____?** ("Haklıyım, değil mi?")',
      options: ["aren't I", "aren't Mine", "aren't My", "aren't Me"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **aren't I**: I'm right, aren't I? (informal ama yaygın)",
      speakText: "I'm right, aren't I?",
    },
    {
      id: "132-mc-3",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt: '"Yorgunsun, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You're tired, aren't your?",
        "You're tired, aren't yours?",
        "You're tired, aren't you?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **You're tired, aren't you?** (olumlu cümle → olumsuz tag)",
    },
    {
      id: "132-mc-4",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt: '"Haklıyım, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'm right, aren't I?",
        "I'm right, aren't Me?",
        "I'm right, aren't My?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I'm right, aren't I?** (informal ama yaygın)",
    },
    {
      id: "132-mc-5",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'m next, _____?** ("Sırada benim, değil mi?")',
      options: ["aren't Mine", "aren't My", "aren't I", "aren't Me"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **aren't I**: I'm next, aren't I? (I am → aren't I (standart tag))",
      speakText: "I'm next, aren't I?",
    },
    {
      id: "132-mc-6",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        '"Sırada benim, değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'm next, aren't Me?",
        "I'm next, aren't My?",
        "I'm next, aren't I?",
        "She doesn't smoke, does she?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I'm next, aren't I?** (I am → aren't I (standart tag))",
    },
  ],
  exercisesFillBlank: [
    {
      id: "132-fb-1",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'m next, _____?** ("Sırada benim, değil mi?")',
      answer: "aren't I",
      acceptedAnswers: ["aren't I", "are not I"],
      explanation:
        "Doğru cevap **aren't I**: I'm next, aren't I? (I am → aren't I (standart tag))",
      speakText: "I'm next, aren't I?",
    },
    {
      id: "132-fb-2",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You\'re tired, _____?** ("Yorgunsun, değil mi?")',
      answer: "aren't you",
      acceptedAnswers: ["aren't you", "are not you"],
      explanation:
        "Doğru cevap **aren't you**: You're tired, aren't you? (olumlu cümle → olumsuz tag)",
      speakText: "You're tired, aren't you?",
    },
    {
      id: "132-fb-3",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ right, aren\'t I?** ("Haklıyım, değil mi?")',
      answer: "I'm",
      acceptedAnswers: ["I'm", "I am"],
      explanation:
        "Doğru cevap **I'm**: I'm right, aren't I? (informal ama yaygın)",
      speakText: "I'm right, aren't I?",
    },
    {
      id: "132-fb-4",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She doesn\'t smoke, _____?** ("Sigara içmiyor, değil mi?")',
      answer: "does she",
      acceptedAnswers: ["does she"],
      explanation:
        "Doğru cevap **does she**: She doesn't smoke, does she? (olumsuz → olumlu tag)",
      speakText: "She doesn't smoke, does she?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "132-tf-1",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"You\'re tired, aren\'t you?" cümlesi ("Yorgunsun, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **You're tired, aren't you?** (olumlu cümle → olumsuz tag)",
      speakText: "You're tired, aren't you?",
    },
    {
      id: "132-tf-2",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"I\'m next, aren\'t I?" cümlesi ("Sırada benim, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I'm next, aren't I?** (I am → aren't I (standart tag))",
      speakText: "I'm next, aren't I?",
    },
    {
      id: "132-tf-3",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"She doesn\'t smoke, does her?" cümlesi ("Sigara içmiyor, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does her** yerine **does she** gelmeli: She doesn't smoke, does she?",
    },
    {
      id: "132-tf-4",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"I\'m right, aren\'t Me?" cümlesi ("Haklıyım, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **aren't Me** yerine **aren't I** gelmeli: I'm right, aren't I?",
    },
    {
      id: "132-tf-5",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"You\'re tired, aren\'t your?" cümlesi ("Yorgunsun, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **aren't your** yerine **aren't you** gelmeli: You're tired, aren't you?",
    },
    {
      id: "132-tf-6",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"I\'m next, aren\'t Me?" cümlesi ("Sırada benim, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **aren't Me** yerine **aren't I** gelmeli: I'm next, aren't I?",
    },
  ],
  exercisesMatching: [
    {
      id: "132-match-1",
      subtopicId: "132-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'm next, aren't I?",
          right: "Sırada benim, değil mi?",
        },
        {
          left: "You're tired, aren't you?",
          right: "Yorgunsun, değil mi?",
        },
        {
          left: "I'm right, aren't I?",
          right: "Haklıyım, değil mi?",
        },
        {
          left: "She doesn't smoke, does she?",
          right: "Sigara içmiyor, değil mi?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "132-listen-1",
      subtopicId: "132-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I'm right, aren't I?",
      answer: "I'm right, aren't I?",
      acceptedAnswers: [
        "I'm right, aren't I?",
        "I'm right aren't I?",
        "I'm right, aren't I",
        "I'm right, are not I?",
        "I'm right are not I?",
        "I'm right, are not I",
        "I am right, aren't I?",
        "I am right aren't I?",
        "I am right, aren't I",
        "I am right, are not I?",
        "I am right are not I?",
        "I am right, are not I",
      ],
      explanation:
        "Duyulan cümle: **I'm right, aren't I?** (\"Haklıyım, değil mi?\")",
    },
    {
      id: "132-listen-2",
      subtopicId: "132-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I'm next, aren't I?",
      answer: "I'm next, aren't I?",
      acceptedAnswers: [
        "I'm next, aren't I?",
        "I'm next aren't I?",
        "I'm next, aren't I",
        "I'm next, are not I?",
        "I'm next are not I?",
        "I'm next, are not I",
        "I am next, aren't I?",
        "I am next aren't I?",
        "I am next, aren't I",
        "I am next, are not I?",
        "I am next are not I?",
        "I am next, are not I",
      ],
      explanation:
        "Duyulan cümle: **I'm next, aren't I?** (\"Sırada benim, değil mi?\")",
    },
  ],
  test: [
    {
      id: "test-132-mc-1",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She doesn\'t smoke, _____?** ("Sigara içmiyor, değil mi?")',
      options: ["does her", "does herself", "does hers", "does she"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **does she**: She doesn't smoke, does she? (olumsuz → olumlu tag)",
      speakText: "She doesn't smoke, does she?",
    },
    {
      id: "test-132-mc-2",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You\'re tired, _____?** ("Yorgunsun, değil mi?")',
      options: ["aren't yours", "aren't you", "aren't yourself", "aren't your"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **aren't you**: You're tired, aren't you? (olumlu cümle → olumsuz tag)",
      speakText: "You're tired, aren't you?",
    },
    {
      id: "test-132-fb-1",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ next, aren\'t I?** ("Sırada benim, değil mi?")',
      answer: "I'm",
      acceptedAnswers: ["I'm", "I am"],
      explanation:
        "Doğru cevap **I'm**: I'm next, aren't I? (I am → aren't I (standart tag))",
      speakText: "I'm next, aren't I?",
    },
    {
      id: "test-132-fb-2",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I\'m right, _____?** ("Haklıyım, değil mi?")',
      answer: "aren't I",
      acceptedAnswers: ["aren't I", "are not I"],
      explanation:
        "Doğru cevap **aren't I**: I'm right, aren't I? (informal ama yaygın)",
      speakText: "I'm right, aren't I?",
    },
    {
      id: "test-132-tf-1",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"She doesn\'t smoke, does she?" cümlesi ("Sigara içmiyor, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She doesn't smoke, does she?** (olumsuz → olumlu tag)",
      speakText: "She doesn't smoke, does she?",
    },
    {
      id: "test-132-tf-2",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"I\'m right, aren\'t I?" cümlesi ("Haklıyım, değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I'm right, aren't I?** (informal ama yaygın)",
      speakText: "I'm right, aren't I?",
    },
    {
      id: "test-132-listen-1",
      subtopicId: "132-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You're tired, aren't you?",
      answer: "You're tired, aren't you?",
      acceptedAnswers: [
        "You're tired, aren't you?",
        "You're tired aren't you?",
        "You're tired, aren't you",
        "You're tired, are not you?",
        "You're tired are not you?",
        "You're tired, are not you",
        "You are tired, aren't you?",
        "You are tired aren't you?",
        "You are tired, aren't you",
        "You are tired, are not you?",
        "You are tired are not you?",
        "You are tired, are not you",
      ],
      explanation:
        "Duyulan cümle: **You're tired, aren't you?** (\"Yorgunsun, değil mi?\")",
    },
    {
      id: "test-132-listen-2",
      subtopicId: "132-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She doesn't smoke, does she?",
      answer: "She doesn't smoke, does she?",
      acceptedAnswers: [
        "She doesn't smoke, does she?",
        "She doesn't smoke does she?",
        "She doesn't smoke, does she",
        "She does not smoke, does she?",
        "She does not smoke does she?",
        "She does not smoke, does she",
      ],
      explanation:
        'Duyulan cümle: **She doesn\'t smoke, does she?** ("Sigara içmiyor, değil mi?")',
    },
  ],
};
