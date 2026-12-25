import type { TopicContent } from "@/data/grammar/types";

export const topicContent57: TopicContent = {
  topicId: "57",
  level: "A2",
  title: "Geçmiş Alışkanlıklar",
  titleEng: "Past Habits",
  titleEx: "Used To",
  intro:
    "**\\Used to\\**, geçmişte düzenli yapılan ya da bir süre doğru olan ama artık sürmeyen şeyleri anlatır: **\\I used to live in Izmir.\\** (Eskiden İzmir'de yaşardım.) Türkçedeki «eskiden …-erdim» anlamına karşılık gelir ve bugünle bir karşıtlık kurar. Ardından yalın fiil gelir. **\\Did\\** kullanıldığında **d** harfi düşer: **\\I didn't use to like coffee.\\**, **\\Did you use to play?\\**",
  testIntro:
    "Bu test, **Geçmiş Alışkanlıklar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "57-1",
        title: "Geçmiş Alışkanlıklar",
        titleEn: "Past Habits",
        paragraphs: [
          "**\\Used to + V1\\** = eskiden (artık değil): **\\I used to smoke.\\** Olumsuz **\\didn't use to\\**, soru **\\Did you use to…?\\**",
          "Şimdiki alışkanlık için **\\usually\\** kullanılır; **\\used to\\** yalnızca **geçmiş** contrast verir.",
          "**\\Be used to + -ing\\** farklı kalıp = «alışkın olmak»; **\\used to\\** ile karıştırılmamalıdır.",
          "Çocukluk veya beş yıl önceki hayatından üç **used to** cümlesi yaz.",
        ],
        examplesTitle: "Used to",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\used to\\ play football every day.",
            tr: "Eskiden her gün futbol oynardım.",
            note: "used to",
          },
          {
            en: "She \\didn't use to\\ like coffee.",
            tr: "Eskiden kahveyi sevmezdi.",
            note: "didn't use to",
          },
          {
            en: "\\Did\\ you \\use to\\ live here?",
            tr: "Burada mı yaşardın?",
            note: "soru",
          },
          {
            en: "There \\used to\\ be a cinema here.",
            tr: "Burada bir sinema vardı (artık yok).",
            note: "geçmiş durum",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "57-mc-1",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ like coffee.** ("Eskiden kahveyi sevmezdi.")',
      options: [
        "didn't uses to",
        "don't use to",
        "didn't use to",
        "doesn't use to",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **didn't use to**: She didn't use to like coffee. (didn't use to)",
      speakText: "She didn't use to like coffee.",
    },
    {
      id: "57-mc-2",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        '"Burada bir sinema vardı (artık yok)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There used to be a cinema here.",
        "I used to play football every day.",
        "There use to be a cinema here.",
        "There using to be a cinema here.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **There used to be a cinema here.** (geçmiş durum)",
    },
    {
      id: "57-mc-3",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt: '"Burada mı yaşardın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Do you use to live here?",
        "Does you use to live here?",
        "Did you use to live here?",
        "Did you uses to live here?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Did you use to live here?** (soru)",
    },
    {
      id: "57-mc-4",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There _____ be a cinema here.** ("Burada bir sinema vardı (artık yok).")',
      options: ["using to", "use to", "used to"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **used to**: There used to be a cinema here. (geçmiş durum)",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "57-mc-5",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        '"She didn\'t use to like coffee." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada mı yaşardın?",
        "Burada bir sinema vardı (artık yok).",
        "Eskiden her gün futbol oynardım.",
        "Eskiden kahveyi sevmezdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Eskiden kahveyi sevmezdi.**",
      speakText: "She didn't use to like coffee.",
    },
    {
      id: "57-mc-6",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ play football every day.** ("Eskiden her gün futbol oynardım.")',
      options: ["used to", "use to", "using to"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **used to**: I used to play football every day. (used to)",
      speakText: "I used to play football every day.",
    },
    {
      id: "57-mc-7",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        '"I used to play football every day." ifadesinin Türkçesi hangisidir?',
      options: [
        "Eskiden her gün futbol oynardım.",
        "Eskiden kahveyi sevmezdi.",
        "Burada mı yaşardın?",
        "Burada bir sinema vardı (artık yok).",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Eskiden her gün futbol oynardım.**",
      speakText: "I used to play football every day.",
    },
    {
      id: "57-mc-8",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        '"There used to be a cinema here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada bir sinema vardı (artık yok).",
        "Eskiden her gün futbol oynardım.",
        "Eskiden kahveyi sevmezdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Burada bir sinema vardı (artık yok).**",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "57-mc-9",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt: '"Did you use to live here?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Eskiden kahveyi sevmezdi.",
        "Burada mı yaşardın?",
        "Eskiden her gün futbol oynardım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Burada mı yaşardın?**",
      speakText: "Did you use to live here?",
    },
  ],
  exercisesFillBlank: [
    {
      id: "57-fb-1",
      subtopicId: "57-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Did you _____ (use) live here?** ("Burada mı yaşardın?")',
      answer: "use to",
      acceptedAnswers: ["use to"],
      explanation: "Doğru cevap **use to**: Did you use to live here? (soru)",
      speakText: "Did you use to live here?",
    },
    {
      id: "57-fb-2",
      subtopicId: "57-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (use) like coffee.** ("Eskiden kahveyi sevmezdi.")',
      answer: "didn't use to",
      acceptedAnswers: ["didn't use to", "did not use to"],
      explanation:
        "Doğru cevap **didn't use to**: She didn't use to like coffee. (didn't use to)",
      speakText: "She didn't use to like coffee.",
    },
    {
      id: "57-fb-3",
      subtopicId: "57-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you use to live here?** ("Burada mı yaşardın?")',
      answer: "Did",
      acceptedAnswers: ["Did"],
      explanation: "Doğru cevap **Did**: Did you use to live here? (soru)",
      speakText: "Did you use to live here?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "57-tf-1",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"I use to play football every day." cümlesi ("Eskiden her gün futbol oynardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **use to** yerine **used to** gelmeli: I used to play football every day.",
    },
    {
      id: "57-tf-2",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"Did you use to live here?" cümlesi ("Burada mı yaşardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Did you use to live here?** (soru)",
      speakText: "Did you use to live here?",
    },
    {
      id: "57-tf-3",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"She doesn\'t use to like coffee." cümlesi ("Eskiden kahveyi sevmezdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't use to** yerine **didn't use to** gelmeli: She didn't use to like coffee.",
    },
    {
      id: "57-tf-4",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"There use to be a cinema here." cümlesi ("Burada bir sinema vardı (artık yok).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **use to** yerine **used to** gelmeli: There used to be a cinema here.",
    },
    {
      id: "57-tf-5",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"I used to play football every day." cümlesi ("Eskiden her gün futbol oynardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I used to play football every day.** (used to)",
      speakText: "I used to play football every day.",
    },
    {
      id: "57-tf-6",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"There used to be a cinema here." cümlesi ("Burada bir sinema vardı (artık yok).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **There used to be a cinema here.** (geçmiş durum)",
      speakText: "There used to be a cinema here.",
    },
  ],
  exercisesMatching: [
    {
      id: "57-match-1",
      subtopicId: "57-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I used to play football every day.",
          right: "Eskiden her gün futbol oynardım.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (artık yok).",
        },
        {
          left: "She didn't use to like coffee.",
          right: "Eskiden kahveyi sevmezdi.",
        },
        {
          left: "Did you use to live here?",
          right: "Burada mı yaşardın?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "57-listen-1",
      subtopicId: "57-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She didn't use to like coffee.",
      answer: "She didn't use to like coffee.",
      acceptedAnswers: [
        "She didn't use to like coffee.",
        "She didn't use to like coffee",
        "She did not use to like coffee.",
        "She did not use to like coffee",
      ],
      explanation:
        'Duyulan cümle: **She didn\'t use to like coffee.** ("Eskiden kahveyi sevmezdi.")',
    },
    {
      id: "57-listen-2",
      subtopicId: "57-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Did you use to live here?",
      answer: "Did you use to live here?",
      acceptedAnswers: [
        "Did you use to live here?",
        "Did you use to live here",
      ],
      explanation:
        'Duyulan cümle: **Did you use to live here?** ("Burada mı yaşardın?")',
    },
  ],
  test: [
    {
      id: "test-57-mc-1",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        '"Eskiden her gün futbol oynardım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I use to play football every day.",
        "Did you use to live here?",
        "I using to play football every day.",
        "I used to play football every day.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I used to play football every day.** (used to)",
    },
    {
      id: "test-57-mc-2",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Did you _____ live here?** ("Burada mı yaşardın?")',
      options: ["using to", "uses to", "used to", "use to"],
      correctIndex: 3,
      explanation: "Doğru cevap **use to**: Did you use to live here? (soru)",
      speakText: "Did you use to live here?",
    },
    {
      id: "test-57-mc-3",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you use to live here?** ("Burada mı yaşardın?")',
      options: ["Does", "Do", "Did", "Was"],
      correctIndex: 2,
      explanation: "Doğru cevap **Did**: Did you use to live here? (soru)",
      speakText: "Did you use to live here?",
    },
    {
      id: "test-57-mc-4",
      subtopicId: "57-1",
      type: "multiple_choice",
      prompt:
        '"Eskiden kahveyi sevmezdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She didn't uses to like coffee.",
        "She doesn't use to like coffee.",
        "She didn't use to like coffee.",
        "There used to be a cinema here.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She didn't use to like coffee.** (didn't use to)",
    },
    {
      id: "test-57-fb-1",
      subtopicId: "57-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (use) play football every day.** ("Eskiden her gün futbol oynardım.")',
      answer: "used to",
      acceptedAnswers: ["used to"],
      explanation:
        "Doğru cevap **used to**: I used to play football every day. (used to)",
      speakText: "I used to play football every day.",
    },
    {
      id: "test-57-fb-2",
      subtopicId: "57-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **There _____ (use) be a cinema here.** ("Burada bir sinema vardı (artık yok).")',
      answer: "used to",
      acceptedAnswers: ["used to"],
      explanation:
        "Doğru cevap **used to**: There used to be a cinema here. (geçmiş durum)",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "test-57-tf-1",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"She didn\'t use to like coffee." cümlesi ("Eskiden kahveyi sevmezdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She didn't use to like coffee.** (didn't use to)",
      speakText: "She didn't use to like coffee.",
    },
    {
      id: "test-57-tf-2",
      subtopicId: "57-1",
      type: "true_false",
      prompt:
        '"Does you use to live here?" cümlesi ("Burada mı yaşardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Does** yerine **Did** gelmeli: Did you use to live here?",
    },
    {
      id: "test-57-listen-1",
      subtopicId: "57-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "There used to be a cinema here.",
      answer: "There used to be a cinema here.",
      acceptedAnswers: [
        "There used to be a cinema here.",
        "There used to be a cinema here",
      ],
      explanation:
        'Duyulan cümle: **There used to be a cinema here.** ("Burada bir sinema vardı (artık yok).")',
    },
    {
      id: "test-57-listen-2",
      subtopicId: "57-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I used to play football every day.",
      answer: "I used to play football every day.",
      acceptedAnswers: [
        "I used to play football every day.",
        "I used to play football every day",
      ],
      explanation:
        'Duyulan cümle: **I used to play football every day.** ("Eskiden her gün futbol oynardım.")',
    },
  ],
};
