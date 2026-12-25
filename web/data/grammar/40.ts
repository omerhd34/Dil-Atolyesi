import type { TopicContent } from "@/data/grammar/types";

export const topicContent40: TopicContent = {
  topicId: "40",
  level: "A2",
  title: "Tavsiye",
  titleEng: "Advice",
  titleEx: "Should / Shouldn't",
  intro:
    "**\\Should\\**, tavsiye vermenin en yaygın yoludur ve «-se iyi olur, -meli» anlamına gelir: **\\You should drink more water.\\** **\\Must\\** kadar güçlü değildir; zorlamaz, önerir. **\\Shouldn't\\** ise yapılmaması daha doğru olan şeyi söyler: **\\You shouldn't drive so fast.\\** Fikir sormak için **\\Should I…?\\**, tavsiyeyi yumuşatmak için **\\I think you should…\\** kullanılır.",
  testIntro:
    "Bu test, **Tavsiye** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "40-1",
        title: "Tavsiye",
        titleEn: "Advice",
        paragraphs: [
          "**\\Should\\** + **V1**: **\\You should see a doctor.\\** = Doktora gitmelisin (tavsiye). **\\Shouldn't\\** olumsuz öneri: **\\You shouldn't eat so much sugar.\\**",
          "Soru **\\Should I…?\\** karar ararken kullanılır: **\\Should I call him?\\** Kısa cevap: **\\Yes, you should.\\**",
          "**\\Must\\** zorunluluktan daha yumuşaktır; **\\should\\** «iyi olur» anlamı taşır.",
          "Sağlık, çalışma veya arkadaşlık konusunda dört **\\should / shouldn't\\** cümlesi kur.",
        ],
        examplesTitle: "Should",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You \\should\\ drink more water.",
            tr: "Daha çok su içmelisin.",
            note: "should",
          },
          {
            en: "He \\shouldn't\\ drive so fast.",
            tr: "Bu kadar hızlı sürmemeli.",
            note: "shouldn't",
          },
          {
            en: "\\Should\\ we wait?",
            tr: "Beklemeli miyiz?",
            note: "soru",
          },
          {
            en: "They \\should\\ be more polite.",
            tr: "Daha kibar olmalılar.",
            note: "tavsiye",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "40-mc-1",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ drink more water.** ("Daha çok su içmelisin.")',
      options: ["should to", "does should", "should", "shoulds"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **should**: You should drink more water. (should)",
      speakText: "You should drink more water.",
    },
    {
      id: "40-mc-2",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt: '"Should we wait?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha kibar olmalılar.",
        "Daha çok su içmelisin.",
        "Bu kadar hızlı sürmemeli.",
        "Beklemeli miyiz?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Beklemeli miyiz?**",
      speakText: "Should we wait?",
    },
    {
      id: "40-mc-3",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt: '"He shouldn\'t drive so fast." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu kadar hızlı sürmemeli.",
        "Daha kibar olmalılar.",
        "Beklemeli miyiz?",
        "Daha çok su içmelisin.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu kadar hızlı sürmemeli.**",
      speakText: "He shouldn't drive so fast.",
    },
    {
      id: "40-mc-4",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        '"Bu kadar hızlı sürmemeli." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He shouldn't to drive so fast.",
        "He don't should drive so fast.",
        "You should drink more water.",
        "He shouldn't drive so fast.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **He shouldn't drive so fast.** (shouldn't)",
    },
    {
      id: "40-mc-5",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        '"Daha çok su içmelisin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Should we wait?",
        "You shoulds drink more water.",
        "You should drink more water.",
        "You should to drink more water.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **You should drink more water.** (should)",
    },
    {
      id: "40-mc-6",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt: '"You should drink more water." ifadesinin Türkçesi hangisidir?',
      options: [
        "Beklemeli miyiz?",
        "Bu kadar hızlı sürmemeli.",
        "Daha çok su içmelisin.",
        "Daha kibar olmalılar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Daha çok su içmelisin.**",
      speakText: "You should drink more water.",
    },
    {
      id: "40-mc-7",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we wait?** ("Beklemeli miyiz?")',
      options: ["Does should", "Should", "Should to", "Shoulds"],
      correctIndex: 1,
      explanation: "Doğru cevap **Should**: Should we wait? (soru)",
      speakText: "Should we wait?",
    },
    {
      id: "40-mc-8",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt: '"They should be more polite." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha kibar olmalılar.",
        "Daha çok su içmelisin.",
        "Bu kadar hızlı sürmemeli.",
        "Beklemeli miyiz?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Daha kibar olmalılar.**",
      speakText: "They should be more polite.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "40-fb-1",
      subtopicId: "40-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ drive so fast.** ("Bu kadar hızlı sürmemeli.")',
      answer: "shouldn't",
      acceptedAnswers: ["shouldn't", "should not"],
      explanation:
        "Doğru cevap **shouldn't**: He shouldn't drive so fast. (shouldn't)",
      speakText: "He shouldn't drive so fast.",
    },
    {
      id: "40-fb-2",
      subtopicId: "40-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ we wait?** ("Beklemeli miyiz?")',
      answer: "Should",
      acceptedAnswers: ["Should"],
      explanation: "Doğru cevap **Should**: Should we wait? (soru)",
      speakText: "Should we wait?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "40-tf-1",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"He shouldn\'t drive so fast." cümlesi ("Bu kadar hızlı sürmemeli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He shouldn't drive so fast.** (shouldn't)",
      speakText: "He shouldn't drive so fast.",
    },
    {
      id: "40-tf-2",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"Should we wait?" cümlesi ("Beklemeli miyiz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Should we wait?** (soru)",
      speakText: "Should we wait?",
    },
    {
      id: "40-tf-3",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"They shoulds be more polite." cümlesi ("Daha kibar olmalılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **shoulds** yerine **should** gelmeli: They should be more polite.",
    },
    {
      id: "40-tf-4",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"He don\'t should drive so fast." cümlesi ("Bu kadar hızlı sürmemeli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't should** yerine **shouldn't** gelmeli: He shouldn't drive so fast.",
    },
    {
      id: "40-tf-5",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"They should be more polite." cümlesi ("Daha kibar olmalılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They should be more polite.** (tavsiye)",
      speakText: "They should be more polite.",
    },
    {
      id: "40-tf-6",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"You should drink more water." cümlesi ("Daha çok su içmelisin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You should drink more water.** (should)",
      speakText: "You should drink more water.",
    },
  ],
  exercisesMatching: [
    {
      id: "40-match-1",
      subtopicId: "40-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He shouldn't drive so fast.",
          right: "Bu kadar hızlı sürmemeli.",
        },
        {
          left: "They should be more polite.",
          right: "Daha kibar olmalılar.",
        },
        {
          left: "You should drink more water.",
          right: "Daha çok su içmelisin.",
        },
        {
          left: "Should we wait?",
          right: "Beklemeli miyiz?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "40-listen-1",
      subtopicId: "40-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He shouldn't drive so fast.",
      answer: "He shouldn't drive so fast.",
      acceptedAnswers: [
        "He shouldn't drive so fast.",
        "He shouldn't drive so fast",
        "He should not drive so fast.",
        "He should not drive so fast",
      ],
      explanation:
        'Duyulan cümle: **He shouldn\'t drive so fast.** ("Bu kadar hızlı sürmemeli.")',
    },
    {
      id: "40-listen-2",
      subtopicId: "40-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You should drink more water.",
      answer: "You should drink more water.",
      acceptedAnswers: [
        "You should drink more water.",
        "You should drink more water",
      ],
      explanation:
        'Duyulan cümle: **You should drink more water.** ("Daha çok su içmelisin.")',
    },
  ],
  test: [
    {
      id: "test-40-mc-1",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ drive so fast.** ("Bu kadar hızlı sürmemeli.")',
      options: ["doesn't should", "don't should", "shouldn't to", "shouldn't"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **shouldn't**: He shouldn't drive so fast. (shouldn't)",
      speakText: "He shouldn't drive so fast.",
    },
    {
      id: "test-40-mc-2",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt: '"Beklemeli miyiz?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He shouldn't drive so fast.",
        "Should to we wait?",
        "Shoulds we wait?",
        "Should we wait?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Should we wait?** (soru)",
    },
    {
      id: "test-40-mc-3",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ be more polite.** ("Daha kibar olmalılar.")',
      options: ["should to", "should", "does should", "shoulds"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **should**: They should be more polite. (tavsiye)",
      speakText: "They should be more polite.",
    },
    {
      id: "test-40-mc-4",
      subtopicId: "40-1",
      type: "multiple_choice",
      prompt:
        '"Daha kibar olmalılar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They should to be more polite.",
        "They should be more polite.",
        "They shoulds be more polite.",
        "You should drink more water.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **They should be more polite.** (tavsiye)",
    },
    {
      id: "test-40-fb-1",
      subtopicId: "40-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ drink more water.** ("Daha çok su içmelisin.")',
      answer: "should",
      acceptedAnswers: ["should"],
      explanation:
        "Doğru cevap **should**: You should drink more water. (should)",
      speakText: "You should drink more water.",
    },
    {
      id: "test-40-fb-2",
      subtopicId: "40-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ be more polite.** ("Daha kibar olmalılar.")',
      answer: "should",
      acceptedAnswers: ["should"],
      explanation:
        "Doğru cevap **should**: They should be more polite. (tavsiye)",
      speakText: "They should be more polite.",
    },
    {
      id: "test-40-tf-1",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"Shoulds we wait?" cümlesi ("Beklemeli miyiz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Shoulds** yerine **Should** gelmeli: Should we wait?",
    },
    {
      id: "test-40-tf-2",
      subtopicId: "40-1",
      type: "true_false",
      prompt:
        '"You shoulds drink more water." cümlesi ("Daha çok su içmelisin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **shoulds** yerine **should** gelmeli: You should drink more water.",
    },
    {
      id: "test-40-listen-1",
      subtopicId: "40-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Should we wait?",
      answer: "Should we wait?",
      acceptedAnswers: ["Should we wait?", "Should we wait"],
      explanation: 'Duyulan cümle: **Should we wait?** ("Beklemeli miyiz?")',
    },
    {
      id: "test-40-listen-2",
      subtopicId: "40-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They should be more polite.",
      answer: "They should be more polite.",
      acceptedAnswers: [
        "They should be more polite.",
        "They should be more polite",
      ],
      explanation:
        'Duyulan cümle: **They should be more polite.** ("Daha kibar olmalılar.")',
    },
  ],
};
