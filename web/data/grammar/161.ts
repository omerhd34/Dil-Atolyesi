import type { TopicContent } from "@/data/grammar/types";

export const topicContent161: TopicContent = {
  topicId: "161",
  level: "C1",
  title: "İleri Infinitive Cümlecikleri",
  titleEng: "Advanced Infinitive Clauses",
  titleEx: "For Her To Leave, Infinitive Clause",
  intro:
    "Infinitive cümlecikleri amaç, sonuç, gereklilik ve değerlendirme bildirebilir. Eylemi yapan kişi **\\for\\** ile eklenir: **\\It is time for her to leave.\\**, **\\The box was too heavy for me to lift.\\** **\\Only to\\** beklenmedik bir sonucu anlatır: **\\He ran to the station, only to find the train gone.\\** Infinitive cümlenin öznesi de olabilir, ama uzun olduğunda yerini **\\it\\** alır: **\\It is hard to explain.\\**",
  testIntro:
    "Bu test, **İleri Infinitive Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **7 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (1), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "161-1",
        title: "İleri Infinitive Cümlecikleri",
        titleEn: "Advanced Infinitive Clauses",
        paragraphs: [
          "**İleri Infinitive Cümlecikleri** **\\For Her To Leave\\**, **\\Infinitive Clause\\** fiilden sonra hangi tamamlayıcının geleceğini belirler.",
          "**\\For Her To Leave\\** / **\\Infinitive Clause\\** özne farkı olan infinitive öbekleri kurar.",
          "**\\Having Done\\** / **\\To Have Done\\** perfect gerund ve infinitive geçmişi öne çeker.",
          "**\\Verb Complementation\\** sözlük notlarıyla öğrenilir; **\\Patterns\\** listene her fiili kaydet.",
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
            en: "It is time \\for her to leave\\.",
            tr: "Gitme zamanı geldi.",
            note: "For Her To Leave",
          },
          {
            en: "There is no reason \\for her to leave\\ early.",
            tr: "Erken ayrılması için bir neden yok.",
            note: "For Her To Leave",
          },
          {
            en: "His plan, to expand abroad, shocked the board.",
            tr: "Yurtdışına açılma planı yönetim kurulunu şoke etti.",
            note: "Infinitive Clause",
          },
          {
            en: "The aim, to reduce waste, guides every decision.",
            tr: "Atığı azaltma hedefi her karara yön verir.",
            note: "Infinitive Clause",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "161-mc-1",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt:
        '"There is no reason for her to leave early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Atığı azaltma hedefi her karara yön verir.",
        "Erken ayrılması için bir neden yok.",
        "Yurtdışına açılma planı yönetim kurulunu şoke etti.",
        "Gitme zamanı geldi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Erken ayrılması için bir neden yok.**",
      speakText: "There is no reason for her to leave early.",
    },
    {
      id: "161-mc-2",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It is time _____.** ("Gitme zamanı geldi.")',
      options: [
        "for her to leaving",
        "for her to leave",
        "for her to left",
        "for her to leaves",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **for her to leave**: It is time for her to leave. (For Her To Leave)",
      speakText: "It is time for her to leave.",
    },
    {
      id: "161-mc-3",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt:
        '"His plan, to expand abroad, shocked the board." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gitme zamanı geldi.",
        "Atığı azaltma hedefi her karara yön verir.",
        "Erken ayrılması için bir neden yok.",
        "Yurtdışına açılma planı yönetim kurulunu şoke etti.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Yurtdışına açılma planı yönetim kurulunu şoke etti.**",
      speakText: "His plan, to expand abroad, shocked the board.",
    },
    {
      id: "161-mc-4",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt:
        '"The aim, to reduce waste, guides every decision." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılması için bir neden yok.",
        "Atığı azaltma hedefi her karara yön verir.",
        "Yurtdışına açılma planı yönetim kurulunu şoke etti.",
        "Gitme zamanı geldi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Atığı azaltma hedefi her karara yön verir.**",
      speakText: "The aim, to reduce waste, guides every decision.",
    },
    {
      id: "161-mc-5",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt: '"It is time for her to leave." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışına açılma planı yönetim kurulunu şoke etti.",
        "Atığı azaltma hedefi her karara yön verir.",
        "Gitme zamanı geldi.",
        "Erken ayrılması için bir neden yok.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gitme zamanı geldi.**",
      speakText: "It is time for her to leave.",
    },
    {
      id: "161-mc-6",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt: '"Gitme zamanı geldi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "His plan, to expand abroad, shocked the board.",
        "It is time for her to leaves.",
        "It is time for her to leave.",
        "It is time for her to leaving.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **It is time for her to leave.** (For Her To Leave)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "161-fb-1",
      subtopicId: "161-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **His _____, to expand abroad, shocked the board.** ("Yurtdışına açılma planı yönetim kurulunu şoke etti.")',
      answer: "plan",
      acceptedAnswers: ["plan"],
      explanation:
        "Doğru cevap **plan**: His plan, to expand abroad, shocked the board. (Infinitive Clause)",
      speakText: "His plan, to expand abroad, shocked the board.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "161-tf-1",
      subtopicId: "161-1",
      type: "true_false",
      prompt:
        '"The aim, to reduce waste, guides every decision." cümlesi ("Atığı azaltma hedefi her karara yön verir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The aim, to reduce waste, guides every decision.** (Infinitive Clause)",
      speakText: "The aim, to reduce waste, guides every decision.",
    },
    {
      id: "161-tf-2",
      subtopicId: "161-1",
      type: "true_false",
      prompt:
        '"It is time for her to leaves." cümlesi ("Gitme zamanı geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **for her to leaves** yerine **for her to leave** gelmeli: It is time for her to leave.",
    },
    {
      id: "161-tf-3",
      subtopicId: "161-1",
      type: "true_false",
      prompt:
        '"There is no reason for her to leave early." cümlesi ("Erken ayrılması için bir neden yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There is no reason for her to leave early.** (For Her To Leave)",
      speakText: "There is no reason for her to leave early.",
    },
    {
      id: "161-tf-4",
      subtopicId: "161-1",
      type: "true_false",
      prompt:
        '"There is no reason for her to leaves early." cümlesi ("Erken ayrılması için bir neden yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **for her to leaves** yerine **for her to leave** gelmeli: There is no reason for her to leave early.",
    },
  ],
  exercisesMatching: [
    {
      id: "161-match-1",
      subtopicId: "161-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The aim, to reduce waste, guides every decision.",
          right: "Atığı azaltma hedefi her karara yön verir.",
        },
        {
          left: "It is time for her to leave.",
          right: "Gitme zamanı geldi.",
        },
        {
          left: "There is no reason for her to leave early.",
          right: "Erken ayrılması için bir neden yok.",
        },
        {
          left: "His plan, to expand abroad, shocked the board.",
          right: "Yurtdışına açılma planı yönetim kurulunu şoke etti.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "161-listen-1",
      subtopicId: "161-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The aim, to reduce waste, guides every decision.",
      answer: "The aim, to reduce waste, guides every decision.",
      acceptedAnswers: [
        "The aim, to reduce waste, guides every decision.",
        "The aim to reduce waste guides every decision.",
        "The aim, to reduce waste, guides every decision",
      ],
      explanation:
        'Duyulan cümle: **The aim, to reduce waste, guides every decision.** ("Atığı azaltma hedefi her karara yön verir.")',
    },
    {
      id: "161-listen-2",
      subtopicId: "161-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "His plan, to expand abroad, shocked the board.",
      answer: "His plan, to expand abroad, shocked the board.",
      acceptedAnswers: [
        "His plan, to expand abroad, shocked the board.",
        "His plan to expand abroad shocked the board.",
        "His plan, to expand abroad, shocked the board",
      ],
      explanation:
        'Duyulan cümle: **His plan, to expand abroad, shocked the board.** ("Yurtdışına açılma planı yönetim kurulunu şoke etti.")',
    },
  ],
  test: [
    {
      id: "test-161-mc-1",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt:
        '"Erken ayrılması için bir neden yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It is time for her to leave.",
        "There is no reason for her to leaves early.",
        "There is no reason for her to leave early.",
        "There is no reason for her to leaving early.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **There is no reason for her to leave early.** (For Her To Leave)",
    },
    {
      id: "test-161-mc-2",
      subtopicId: "161-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There is no reason _____ early.** ("Erken ayrılması için bir neden yok.")',
      options: [
        "for her to leaving",
        "for her to leave",
        "for her to leaves",
        "for her to left",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **for her to leave**: There is no reason for her to leave early. (For Her To Leave)",
      speakText: "There is no reason for her to leave early.",
    },
    {
      id: "test-161-tf-1",
      subtopicId: "161-1",
      type: "true_false",
      prompt:
        '"It is time for her to leave." cümlesi ("Gitme zamanı geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It is time for her to leave.** (For Her To Leave)",
      speakText: "It is time for her to leave.",
    },
    {
      id: "test-161-tf-2",
      subtopicId: "161-1",
      type: "true_false",
      prompt:
        '"His plan, to expand abroad, shocked the board." cümlesi ("Yurtdışına açılma planı yönetim kurulunu şoke etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **His plan, to expand abroad, shocked the board.** (Infinitive Clause)",
      speakText: "His plan, to expand abroad, shocked the board.",
    },
    {
      id: "test-161-listen-1",
      subtopicId: "161-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It is time for her to leave.",
      answer: "It is time for her to leave.",
      acceptedAnswers: [
        "It is time for her to leave.",
        "It is time for her to leave",
        "It's time for her to leave.",
        "It's time for her to leave",
      ],
      explanation:
        'Duyulan cümle: **It is time for her to leave.** ("Gitme zamanı geldi.")',
    },
    {
      id: "test-161-listen-2",
      subtopicId: "161-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "There is no reason for her to leave early.",
      answer: "There is no reason for her to leave early.",
      acceptedAnswers: [
        "There is no reason for her to leave early.",
        "There is no reason for her to leave early",
      ],
      explanation:
        'Duyulan cümle: **There is no reason for her to leave early.** ("Erken ayrılması için bir neden yok.")',
    },
  ],
};
