import type { TopicContent } from "@/data/grammar/types";

export const topicContent15: TopicContent = {
  topicId: "15",
  level: "A1",
  title: "Kipler: Yapabilmek & İzin",
  titleEng: "Modals: To be able to & Permission",
  titleEx: "Can / Can't",
  intro:
    "**\\Can\\**, Türkçedeki **-ebilmek** ekinin karşılığıdır; yetenek ve izin bildirir: **\\I can swim.\\** (Yüzebilirim.) Olumsuzu **\\can't\\** biçimindedir ve hem yapamamayı hem de izin verilmediğini anlatır. **\\Can\\** hiçbir öznede değişmez, ardından gelen fiil de her zaman yalın kalır: **\\She can drive.\\** Soru sormak için başa geçer: **\\Can I sit here?\\**",
  testIntro:
    "Bu test, **Kipler: Yapabilmek & İzin** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **13 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "15-1",
        title: "Kipler: Yapabilmek & İzin",
        titleEn: "Modals: To be able to & Permission",
        paragraphs: [
          "**\\Can\\** ve **\\can't\\** yardımcı fiil gibi çekimlenir: tüm öznelerle **\\can\\** aynı kalır; olumsuz **\\cannot\\** / **\\can't\\**, soruda **\\Can\\** başa gelir. Arkasından **mastar (V1)** gelir: **\\I can swim.\\** — Yüzebilirim.",
          "**\\Can\\** iki ana anlam taşır: **yetenek** (şu an yapabilmek) ve **izin** (yapmana izin var). **\\Nisa can speak English.\\** yetenek; **\\You can leave now.\\** izin. **\\Can't\\** karşıtı: **\\I can't drive.\\** — Araba kullanamam.",
          "İzin istemek için **\\Can I…?\\** kullanılır: **\\Can I open the window?\\** Kibar cevap: **\\Yes, you can.\\** / **\\No, you can't.\\** veya **\\Of course.\\** **\\Could I…?\\** daha kibar (ileri seviye); A1'de **\\Can I…?\\** yeterlidir.",
          "**\\Can\\** geçmiş zaman değildir; geçmiş yetenek için ileride **\\could\\** görürsün. Karttaki cümleleri kendi becerilerinle değiştir.",
        ],
        examplesTitle: "Can / Can't",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\can\\ swim.",
            tr: "Yüzebilirim.",
            note: "yetenek",
          },
          {
            en: "Ömer \\can't\\ drive.",
            tr: "Araba kullanamaz.",
            note: "can't",
          },
          {
            en: "\\Can\\ I sit here?",
            tr: "Buraya oturabilir miyim?",
            note: "izin sorusu",
          },
          {
            en: "Yes, you \\can\\.",
            tr: "Evet, oturabilirsin.",
            note: "kısa cevap",
          },
          {
            en: "We \\can\\ help you.",
            tr: "Sana yardım edebiliriz.",
            note: "can + all subjects",
          },
          {
            en: "\\Can\\ she play the guitar?",
            tr: "Gitar çalabilir mi?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "15-mc-1",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Yes, you can." ifadesinin Türkçesi hangisidir?',
      options: [
        "Evet, oturabilirsin.",
        "Sana yardım edebiliriz.",
        "Gitar çalabilir mi?",
        "Yüzebilirim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Evet, oturabilirsin.**",
      speakText: "Yes, you can.",
    },
    {
      id: "15-mc-2",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Can she play the guitar?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Buraya oturabilir miyim?",
        "Sana yardım edebiliriz.",
        "Gitar çalabilir mi?",
        "Araba kullanamaz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gitar çalabilir mi?**",
      speakText: "Can she play the guitar?",
    },
    {
      id: "15-mc-3",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        '"Buraya oturabilir miyim?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Ömer can't drive.",
        "Can I sit here?",
        "Cans I sit here?",
        "Can to I sit here?",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Can I sit here?** (izin sorusu)",
    },
    {
      id: "15-mc-4",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Ömer can\'t drive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sana yardım edebiliriz.",
        "Yüzebilirim.",
        "Araba kullanamaz.",
        "Evet, oturabilirsin.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Araba kullanamaz.**",
      speakText: "Ömer can't drive.",
    },
    {
      id: "15-mc-5",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"I can swim." ifadesinin Türkçesi hangisidir?',
      options: [
        "Buraya oturabilir miyim?",
        "Gitar çalabilir mi?",
        "Yüzebilirim.",
        "Evet, oturabilirsin.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yüzebilirim.**",
      speakText: "I can swim.",
    },
    {
      id: "15-mc-6",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Can I sit here?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Gitar çalabilir mi?",
        "Araba kullanamaz.",
        "Sana yardım edebiliriz.",
        "Buraya oturabilir miyim?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Buraya oturabilir miyim?**",
      speakText: "Can I sit here?",
    },
    {
      id: "15-mc-7",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Araba kullanamaz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Yes, you can.",
        "Ömer don't ca drive.",
        "Ömer can't drive.",
        "Ömer can't to drive.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Ömer can't drive.** (can't)",
    },
    {
      id: "15-mc-8",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **I _____ swim.** ("Yüzebilirim.")',
      options: ["can", "can to", "does can", "cans"],
      correctIndex: 0,
      explanation: "Doğru cevap **can**: I can swim. (yetenek)",
      speakText: "I can swim.",
    },
    {
      id: "15-mc-9",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Evet, oturabilirsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I can swim.",
        "Yes, you cans.",
        "Yes, you can to.",
        "Yes, you can.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Yes, you can.** (kısa cevap)",
    },
    {
      id: "15-mc-10",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"We can help you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Araba kullanamaz.",
        "Sana yardım edebiliriz.",
        "Yüzebilirim.",
        "Gitar çalabilir mi?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sana yardım edebiliriz.**",
      speakText: "We can help you.",
    },
    {
      id: "15-mc-11",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Yüzebilirim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I cans swim.",
        "I can to swim.",
        "I can swim.",
        "Yes, you can.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I can swim.** (yetenek)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "15-fb-1",
      subtopicId: "15-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ help you.** ("Sana yardım edebiliriz.")',
      answer: "can",
      acceptedAnswers: ["can"],
      explanation: "Doğru cevap **can**: We can help you. (can + all subjects)",
      speakText: "We can help you.",
    },
    {
      id: "15-fb-2",
      subtopicId: "15-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ she play the guitar?** ("Gitar çalabilir mi?")',
      answer: "Can",
      acceptedAnswers: ["Can"],
      explanation: "Doğru cevap **Can**: Can she play the guitar? (soru)",
      speakText: "Can she play the guitar?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "15-tf-1",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"We can help you." cümlesi ("Sana yardım edebiliriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We can help you.** (can + all subjects)",
      speakText: "We can help you.",
    },
    {
      id: "15-tf-2",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Yes, you cans." cümlesi ("Evet, oturabilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **cans** yerine **can** gelmeli: Yes, you can.",
    },
    {
      id: "15-tf-3",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Ömer don\'t ca drive." cümlesi ("Araba kullanamaz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't ca** yerine **can't** gelmeli: Ömer can't drive.",
    },
    {
      id: "15-tf-4",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Ömer can\'t drive." cümlesi ("Araba kullanamaz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Ömer can't drive.** (can't)",
      speakText: "Ömer can't drive.",
    },
    {
      id: "15-tf-5",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Yes, you can." cümlesi ("Evet, oturabilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Yes, you can.** (kısa cevap)",
      speakText: "Yes, you can.",
    },
    {
      id: "15-tf-6",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Can she play the guitar?" cümlesi ("Gitar çalabilir mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Can she play the guitar?** (soru)",
      speakText: "Can she play the guitar?",
    },
    {
      id: "15-tf-7",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"We cans help you." cümlesi ("Sana yardım edebiliriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **cans** yerine **can** gelmeli: We can help you.",
    },
    {
      id: "15-tf-8",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Can I sit here?" cümlesi ("Buraya oturabilir miyim?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Can I sit here?** (izin sorusu)",
      speakText: "Can I sit here?",
    },
  ],
  exercisesMatching: [
    {
      id: "15-match-1",
      subtopicId: "15-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
      ],
    },
    {
      id: "15-match-2",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
      ],
    },
    {
      id: "15-match-3",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
      ],
    },
    {
      id: "15-match-4",
      subtopicId: "15-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
      ],
    },
    {
      id: "15-match-5",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
      ],
    },
    {
      id: "15-match-6",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
      ],
    },
    {
      id: "15-match-7",
      subtopicId: "15-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
      ],
    },
    {
      id: "15-match-8",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
      ],
    },
    {
      id: "15-match-9",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
      ],
    },
    {
      id: "15-match-10",
      subtopicId: "15-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
      ],
    },
    {
      id: "15-match-11",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
      ],
    },
    {
      id: "15-match-12",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
      ],
    },
    {
      id: "15-match-13",
      subtopicId: "15-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We can help you.",
          right: "Sana yardım edebiliriz.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
      ],
    },
    {
      id: "15-match-14",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
        {
          left: "Can I sit here?",
          right: "Buraya oturabilir miyim?",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
      ],
    },
    {
      id: "15-match-15",
      subtopicId: "15-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Can she play the guitar?",
          right: "Gitar çalabilir mi?",
        },
        {
          left: "Ömer can't drive.",
          right: "Araba kullanamaz.",
        },
        {
          left: "Yes, you can.",
          right: "Evet, oturabilirsin.",
        },
        {
          left: "I can swim.",
          right: "Yüzebilirim.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "15-listen-1",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Yes, you can.",
      answer: "Yes, you can.",
      acceptedAnswers: ["Yes, you can.", "Yes you can.", "Yes, you can"],
      explanation: 'Duyulan cümle: **Yes, you can.** ("Evet, oturabilirsin.")',
    },
    {
      id: "15-listen-2",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Can she play the guitar?",
      answer: "Can she play the guitar?",
      acceptedAnswers: ["Can she play the guitar?", "Can she play the guitar"],
      explanation:
        'Duyulan cümle: **Can she play the guitar?** ("Gitar çalabilir mi?")',
    },
    {
      id: "15-listen-3",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I can swim.",
      answer: "I can swim.",
      acceptedAnswers: ["I can swim.", "I can swim"],
      explanation: 'Duyulan cümle: **I can swim.** ("Yüzebilirim.")',
    },
    {
      id: "15-listen-4",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Ömer can't drive.",
      answer: "Ömer can't drive.",
      acceptedAnswers: [
        "Ömer can't drive.",
        "Omer can't drive.",
        "Ömer can't drive",
        "Ömer cannot drive.",
        "Omer cannot drive.",
        "Ömer cannot drive",
      ],
      explanation:
        'Duyulan cümle: **Ömer can\'t drive.** ("Araba kullanamaz.")',
    },
  ],
  test: [
    {
      id: "test-15-mc-1",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Gitar çalabilir mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Cans she play the guitar?",
        "Can to she play the guitar?",
        "Can she play the guitar?",
        "We can help you.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Can she play the guitar?** (soru)",
    },
    {
      id: "test-15-mc-2",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Yes, you _____.** ("Evet, oturabilirsin.")',
      options: ["does can", "can to", "cans", "can"],
      correctIndex: 3,
      explanation: "Doğru cevap **can**: Yes, you can. (kısa cevap)",
      speakText: "Yes, you can.",
    },
    {
      id: "test-15-mc-3",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ I sit here?** ("Buraya oturabilir miyim?")',
      options: ["Can to", "Does can", "Can", "Cans"],
      correctIndex: 2,
      explanation: "Doğru cevap **Can**: Can I sit here? (izin sorusu)",
      speakText: "Can I sit here?",
    },
    {
      id: "test-15-mc-4",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Ömer _____ drive.** ("Araba kullanamaz.")',
      options: ["can't to", "doesn't ca", "can't", "don't ca"],
      correctIndex: 2,
      explanation: "Doğru cevap **can't**: Ömer can't drive. (can't)",
      speakText: "Ömer can't drive.",
    },
    {
      id: "test-15-mc-5",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        '"Sana yardım edebiliriz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Ömer can't drive.",
        "We cans help you.",
        "We can to help you.",
        "We can help you.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **We can help you.** (can + all subjects)",
    },
    {
      id: "test-15-fb-1",
      subtopicId: "15-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ swim.** ("Yüzebilirim.")',
      answer: "can",
      acceptedAnswers: ["can"],
      explanation: "Doğru cevap **can**: I can swim. (yetenek)",
      speakText: "I can swim.",
    },
    {
      id: "test-15-fb-2",
      subtopicId: "15-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **Ömer _____ drive.** ("Araba kullanamaz.")',
      answer: "can't",
      acceptedAnswers: ["can't", "cannot"],
      explanation: "Doğru cevap **can't**: Ömer can't drive. (can't)",
      speakText: "Ömer can't drive.",
    },
    {
      id: "test-15-tf-1",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Cans she play the guitar?" cümlesi ("Gitar çalabilir mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Cans** yerine **Can** gelmeli: Can she play the guitar?",
    },
    {
      id: "test-15-tf-2",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"I can swim." cümlesi ("Yüzebilirim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I can swim.** (yetenek)",
      speakText: "I can swim.",
    },
    {
      id: "test-15-tf-3",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Cans I sit here?" cümlesi ("Buraya oturabilir miyim?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Cans** yerine **Can** gelmeli: Can I sit here?",
    },
    {
      id: "test-15-tf-4",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"I cans swim." cümlesi ("Yüzebilirim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **cans** yerine **can** gelmeli: I can swim.",
    },
    {
      id: "test-15-listen-1",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Can I sit here?",
      answer: "Can I sit here?",
      acceptedAnswers: ["Can I sit here?", "Can I sit here"],
      explanation:
        'Duyulan cümle: **Can I sit here?** ("Buraya oturabilir miyim?")',
    },
    {
      id: "test-15-listen-2",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We can help you.",
      answer: "We can help you.",
      acceptedAnswers: ["We can help you.", "We can help you"],
      explanation:
        'Duyulan cümle: **We can help you.** ("Sana yardım edebiliriz.")',
    },
  ],
};
