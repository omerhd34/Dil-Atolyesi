import type { TopicContent } from "@/data/grammar/types";

export const topicContent37: TopicContent = {
  topicId: "37",
  level: "A2",
  title: "Yetenek ve İzin Bildiren Modallar",
  titleEng: "Modals Expressing Ability and Permission",
  titleEx: "Can / Could",
  intro:
    "**\\Can\\** şu anki yeteneği ve gündelik izni anlatır: **\\I can cook.\\**, **\\You can go now.\\** **\\Could\\** ise geçmişteki yetenek için kullanılır: **\\I could swim when I was five.\\** Aynı kelime rica cümlesinde geçmiş anlamı taşımaz, yalnızca daha kibar bir ton verir: **\\Could you help me?\\** Her ikisinden sonra da fiil yalın hâlde gelir.",
  testIntro:
    "Bu test, **Yetenek ve İzin Bildiren Modallar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "37-1",
        title: "Yetenek ve İzin Bildiren Modallar",
        titleEn: "Modals Expressing Ability and Permission",
        paragraphs: [
          "**\\Can\\** + **V1**: **\\I can swim.\\** = Yüzebilirim. İzin: **\\Can I sit here?\\** — **\\Yes, you can.\\**",
          "Olumsuz **\\can't\\**: **\\She can't drive.\\** Soru: **\\Can you help me?\\** Modalden sonra asıl fiil **V1** kalır.",
          "**\\Could\\** geçmiş yetenek: **\\When I was young, I could run fast.\\** Rica için **\\Could you…?\\** **\\Can you…?\\**den daha kibar duyulur.",
          "Dört cümle yaz: yetenek, izin sorusu, geçmiş yetenek, kibar rica.",
        ],
        examplesTitle: "Can / could",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\can\\ speak German.",
            tr: "Almanca konuşabilirim.",
            note: "can — yetenek",
          },
          {
            en: "\\Can\\ we leave early?",
            tr: "Erken çıkabilir miyiz?",
            note: "can — izin",
          },
          {
            en: "He \\couldn't\\ read \\at five\\.",
            tr: "Beş yaşındayken okuyamazdı.",
            note: "couldn't — geçmiş",
          },
          {
            en: "\\Could\\ you open the door?",
            tr: "Kapıyı açar mısınız?",
            note: "could — rica",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "37-mc-1",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        '"Almanca konuşabilirim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I can to speak German.",
        "I can speak German.",
        "I cans speak German.",
        "He couldn't read at five.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I can speak German.** (can — yetenek)",
    },
    {
      id: "37-mc-2",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we leave early?** ("Erken çıkabilir miyiz?")',
      options: ["Does can", "Can to", "Cans", "Can"],
      correctIndex: 3,
      explanation: "Doğru cevap **Can**: Can we leave early? (can — izin)",
      speakText: "Can we leave early?",
    },
    {
      id: "37-mc-3",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt: '"Could you open the door?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Beş yaşındayken okuyamazdı.",
        "Almanca konuşabilirim.",
        "Erken çıkabilir miyiz?",
        "Kapıyı açar mısınız?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kapıyı açar mısınız?**",
      speakText: "Could you open the door?",
    },
    {
      id: "37-mc-4",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt: '"He couldn\'t read at five." ifadesinin Türkçesi hangisidir?',
      options: [
        "Almanca konuşabilirim.",
        "Erken çıkabilir miyiz?",
        "Beş yaşındayken okuyamazdı.",
        "Kapıyı açar mısınız?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Beş yaşındayken okuyamazdı.**",
      speakText: "He couldn't read at five.",
    },
    {
      id: "37-mc-5",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt: '"I can speak German." ifadesinin Türkçesi hangisidir?',
      options: [
        "Almanca konuşabilirim.",
        "Erken çıkabilir miyiz?",
        "Beş yaşındayken okuyamazdı.",
        "Kapıyı açar mısınız?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Almanca konuşabilirim.**",
      speakText: "I can speak German.",
    },
    {
      id: "37-mc-6",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt: '"Can we leave early?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Beş yaşındayken okuyamazdı.",
        "Almanca konuşabilirim.",
        "Erken çıkabilir miyiz?",
        "Kapıyı açar mısınız?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Erken çıkabilir miyiz?**",
      speakText: "Can we leave early?",
    },
    {
      id: "37-mc-7",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt: '"Kapıyı açar mısınız?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I can speak German.",
        "Coulds you open the door?",
        "Could to you open the door?",
        "Could you open the door?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Could you open the door?** (could — rica)",
    },
    {
      id: "37-mc-8",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ read at five.** ("Beş yaşındayken okuyamazdı.")',
      options: ["don't could", "doesn't could", "couldn't", "couldn't to"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **couldn't**: He couldn't read at five. (couldn't — geçmiş)",
      speakText: "He couldn't read at five.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "37-fb-1",
      subtopicId: "37-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He couldn\'t read _____.** ("Beş yaşındayken okuyamazdı.")',
      answer: "at five",
      acceptedAnswers: ["at five"],
      explanation:
        "Doğru cevap **at five**: He couldn't read at five. (couldn't — geçmiş)",
      speakText: "He couldn't read at five.",
    },
    {
      id: "37-fb-2",
      subtopicId: "37-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we leave early?** ("Erken çıkabilir miyiz?")',
      answer: "Can",
      acceptedAnswers: ["Can"],
      explanation: "Doğru cevap **Can**: Can we leave early? (can — izin)",
      speakText: "Can we leave early?",
    },
    {
      id: "37-fb-3",
      subtopicId: "37-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you open the door?** ("Kapıyı açar mısınız?")',
      answer: "Could",
      acceptedAnswers: ["Could"],
      explanation:
        "Doğru cevap **Could**: Could you open the door? (could — rica)",
      speakText: "Could you open the door?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "37-tf-1",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"I can speak German." cümlesi ("Almanca konuşabilirim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I can speak German.** (can — yetenek)",
      speakText: "I can speak German.",
    },
    {
      id: "37-tf-2",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"I cans speak German." cümlesi ("Almanca konuşabilirim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **cans** yerine **can** gelmeli: I can speak German.",
    },
    {
      id: "37-tf-3",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"Cans we leave early?" cümlesi ("Erken çıkabilir miyiz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Cans** yerine **Can** gelmeli: Can we leave early?",
    },
    {
      id: "37-tf-4",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"Coulds you open the door?" cümlesi ("Kapıyı açar mısınız?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Coulds** yerine **Could** gelmeli: Could you open the door?",
    },
    {
      id: "37-tf-5",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"Can we leave early?" cümlesi ("Erken çıkabilir miyiz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Can we leave early?** (can — izin)",
      speakText: "Can we leave early?",
    },
    {
      id: "37-tf-6",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"He don\'t could read at five." cümlesi ("Beş yaşındayken okuyamazdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't could** yerine **couldn't** gelmeli: He couldn't read at five.",
    },
  ],
  exercisesMatching: [
    {
      id: "37-match-1",
      subtopicId: "37-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I can speak German.",
          right: "Almanca konuşabilirim.",
        },
        {
          left: "Could you open the door?",
          right: "Kapıyı açar mısınız?",
        },
        {
          left: "He couldn't read at five.",
          right: "Beş yaşındayken okuyamazdı.",
        },
        {
          left: "Can we leave early?",
          right: "Erken çıkabilir miyiz?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "37-listen-1",
      subtopicId: "37-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He couldn't read at five.",
      answer: "He couldn't read at five.",
      acceptedAnswers: [
        "He couldn't read at five.",
        "He couldn't read at five",
        "He could not read at five.",
        "He could not read at five",
      ],
      explanation:
        'Duyulan cümle: **He couldn\'t read at five.** ("Beş yaşındayken okuyamazdı.")',
    },
    {
      id: "37-listen-2",
      subtopicId: "37-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I can speak German.",
      answer: "I can speak German.",
      acceptedAnswers: ["I can speak German.", "I can speak German"],
      explanation:
        'Duyulan cümle: **I can speak German.** ("Almanca konuşabilirim.")',
    },
  ],
  test: [
    {
      id: "test-37-mc-1",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        '"Beş yaşındayken okuyamazdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He couldn't to read at five.",
        "Can we leave early?",
        "He don't could read at five.",
        "He couldn't read at five.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He couldn't read at five.** (couldn't — geçmiş)",
    },
    {
      id: "test-37-mc-2",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you open the door?** ("Kapıyı açar mısınız?")',
      options: ["Could", "Coulds", "Could to", "Does could"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Could**: Could you open the door? (could — rica)",
      speakText: "Could you open the door?",
    },
    {
      id: "test-37-mc-3",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        '"Erken çıkabilir miyiz?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Could you open the door?",
        "Cans we leave early?",
        "Can we leave early?",
        "Can to we leave early?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Can we leave early?** (can — izin)",
    },
    {
      id: "test-37-mc-4",
      subtopicId: "37-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ speak German.** ("Almanca konuşabilirim.")',
      options: ["can to", "cans", "does can", "can"],
      correctIndex: 3,
      explanation: "Doğru cevap **can**: I can speak German. (can — yetenek)",
      speakText: "I can speak German.",
    },
    {
      id: "test-37-fb-1",
      subtopicId: "37-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ speak German.** ("Almanca konuşabilirim.")',
      answer: "can",
      acceptedAnswers: ["can"],
      explanation: "Doğru cevap **can**: I can speak German. (can — yetenek)",
      speakText: "I can speak German.",
    },
    {
      id: "test-37-fb-2",
      subtopicId: "37-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ read at five.** ("Beş yaşındayken okuyamazdı.")',
      answer: "couldn't",
      acceptedAnswers: ["couldn't", "could not"],
      explanation:
        "Doğru cevap **couldn't**: He couldn't read at five. (couldn't — geçmiş)",
      speakText: "He couldn't read at five.",
    },
    {
      id: "test-37-tf-1",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"He couldn\'t read at five." cümlesi ("Beş yaşındayken okuyamazdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He couldn't read at five.** (couldn't — geçmiş)",
      speakText: "He couldn't read at five.",
    },
    {
      id: "test-37-tf-2",
      subtopicId: "37-1",
      type: "true_false",
      prompt:
        '"Could you open the door?" cümlesi ("Kapıyı açar mısınız?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Could you open the door?** (could — rica)",
      speakText: "Could you open the door?",
    },
    {
      id: "test-37-listen-1",
      subtopicId: "37-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Could you open the door?",
      answer: "Could you open the door?",
      acceptedAnswers: ["Could you open the door?", "Could you open the door"],
      explanation:
        'Duyulan cümle: **Could you open the door?** ("Kapıyı açar mısınız?")',
    },
    {
      id: "test-37-listen-2",
      subtopicId: "37-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Can we leave early?",
      answer: "Can we leave early?",
      acceptedAnswers: ["Can we leave early?", "Can we leave early"],
      explanation:
        'Duyulan cümle: **Can we leave early?** ("Erken çıkabilir miyiz?")',
    },
  ],
};
