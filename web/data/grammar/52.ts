import type { TopicContent } from "@/data/grammar/types";

export const topicContent52: TopicContent = {
  topicId: "52",
  level: "A2",
  title: "Fiil Kalıpları",
  titleEng: "Verb Patterns",
  titleEx: "Enjoy Doing, Decide To, Stop -ing, Verb Patterns",
  intro:
    "Her fiil, kendisinden sonra gelecek yapıyı da beraberinde getirir. **\\Enjoy, finish, avoid\\** fiillerinden sonra **\\-ing\\**, **\\decide, hope, plan\\** fiillerinden sonra **\\to\\** gelir: **\\They finished working.\\**, **\\She decided to leave.\\** **\\Stop\\** gibi bazı fiillerde seçim anlamı değiştirir: **\\stop smoking\\** sigarayı bırakmak, **\\stop to smoke\\** sigara içmek için durmaktır. Fiilleri kalıplarıyla birlikte öğrenmek bu yüzden önemlidir.",
  testIntro:
    "Bu test, **Fiil Kalıpları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "52-1",
        title: "Fiil Kalıpları",
        titleEn: "Verb Patterns",
        paragraphs: [
          "Fiil kalıbı ezberlenir; **\\enjoy\\** ardından **\\-ing\\** gelir, **\\decide\\** ardından **\\to\\**.",
          "**\\Stop + -ing\\** = bir şeyi yapmayı bırakma: **\\stop smoking\\**. **\\Stop + to\\** = bir şey yapmak için durmak: **\\stopped to rest\\**.",
          "**\\Remember / forget + -ing\\** geçmişteki eylemi; **\\+ to\\** gelecekteki görevi işaret eder (ileri seviyede ayrılır).",
          "Üç farklı kalıp fiille kısa diyalog yaz.",
        ],
        examplesTitle: "Verb patterns",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I enjoy \\playing\\ tennis.",
            tr: "Tenis oynamaktan hoşlanırım.",
            note: "enjoy + -ing",
          },
          {
            en: "We decided \\to leave\\ early.",
            tr: "Erken ayrılmaya karar verdik.",
            note: "decide + to",
          },
          {
            en: "She stopped \\talking\\.",
            tr: "Konuşmayı kesti.",
            note: "stop + -ing",
          },
          {
            en: "He stopped \\to buy\\ milk.",
            tr: "Süt almak için durdu.",
            note: "stop + to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "52-mc-1",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"She stopped talking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Konuşmayı kesti.",
        "Tenis oynamaktan hoşlanırım.",
        "Süt almak için durdu.",
        "Erken ayrılmaya karar verdik.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Konuşmayı kesti.**",
      speakText: "She stopped talking.",
    },
    {
      id: "52-mc-2",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        '"Süt almak için durdu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He stopped to buy milk.",
        "He stopped to buys milk.",
        "I enjoy playing tennis.",
        "He stopped to bought milk.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He stopped to buy milk.** (stop + to)",
    },
    {
      id: "52-mc-3",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"He stopped to buy milk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılmaya karar verdik.",
        "Süt almak için durdu.",
        "Tenis oynamaktan hoşlanırım.",
        "Konuşmayı kesti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Süt almak için durdu.**",
      speakText: "He stopped to buy milk.",
    },
    {
      id: "52-mc-4",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        '"Tenis oynamaktan hoşlanırım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I enjoy to play tennis.",
        "I enjoy playing tennis.",
        "He stopped to buy milk.",
        "I enjoy play tennis.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I enjoy playing tennis.** (enjoy + -ing)",
    },
    {
      id: "52-mc-5",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        '"Erken ayrılmaya karar verdik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He stopped to buy milk.",
        "We decided leaving early.",
        "We decided to leave early.",
        "We decided leave early.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **We decided to leave early.** (decide + to)",
    },
    {
      id: "52-mc-6",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"I enjoy playing tennis." ifadesinin Türkçesi hangisidir?',
      options: [
        "Süt almak için durdu.",
        "Konuşmayı kesti.",
        "Erken ayrılmaya karar verdik.",
        "Tenis oynamaktan hoşlanırım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Tenis oynamaktan hoşlanırım.**",
      speakText: "I enjoy playing tennis.",
    },
    {
      id: "52-mc-7",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"We decided to leave early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tenis oynamaktan hoşlanırım.",
        "Erken ayrılmaya karar verdik.",
        "Konuşmayı kesti.",
        "Süt almak için durdu.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Erken ayrılmaya karar verdik.**",
      speakText: "We decided to leave early.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "52-fb-1",
      subtopicId: "52-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We decided _____ (leave) early.** ("Erken ayrılmaya karar verdik.")',
      answer: "to leave",
      acceptedAnswers: ["to leave"],
      explanation:
        "Doğru cevap **to leave**: We decided to leave early. (decide + to)",
      speakText: "We decided to leave early.",
    },
    {
      id: "52-fb-2",
      subtopicId: "52-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I enjoy _____ (play) tennis.** ("Tenis oynamaktan hoşlanırım.")',
      answer: "playing",
      acceptedAnswers: ["playing"],
      explanation:
        "Doğru cevap **playing**: I enjoy playing tennis. (enjoy + -ing)",
      speakText: "I enjoy playing tennis.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "52-tf-1",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"He stopped to buys milk." cümlesi ("Süt almak için durdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to buys** yerine **to buy** gelmeli: He stopped to buy milk.",
    },
    {
      id: "52-tf-2",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"We decided to leave early." cümlesi ("Erken ayrılmaya karar verdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We decided to leave early.** (decide + to)",
      speakText: "We decided to leave early.",
    },
    {
      id: "52-tf-3",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"I enjoy playing tennis." cümlesi ("Tenis oynamaktan hoşlanırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I enjoy playing tennis.** (enjoy + -ing)",
      speakText: "I enjoy playing tennis.",
    },
    {
      id: "52-tf-4",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"She stopped talking." cümlesi ("Konuşmayı kesti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She stopped talking.** (stop + -ing)",
      speakText: "She stopped talking.",
    },
    {
      id: "52-tf-5",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"I enjoy to play tennis." cümlesi ("Tenis oynamaktan hoşlanırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to play** yerine **playing** gelmeli: I enjoy playing tennis.",
    },
  ],
  exercisesMatching: [
    {
      id: "52-match-1",
      subtopicId: "52-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I enjoy playing tennis.",
          right: "Tenis oynamaktan hoşlanırım.",
        },
        {
          left: "He stopped to buy milk.",
          right: "Süt almak için durdu.",
        },
        {
          left: "She stopped talking.",
          right: "Konuşmayı kesti.",
        },
        {
          left: "We decided to leave early.",
          right: "Erken ayrılmaya karar verdik.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "52-listen-1",
      subtopicId: "52-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She stopped talking.",
      answer: "She stopped talking.",
      acceptedAnswers: ["She stopped talking.", "She stopped talking"],
      explanation:
        'Duyulan cümle: **She stopped talking.** ("Konuşmayı kesti.")',
    },
    {
      id: "52-listen-2",
      subtopicId: "52-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He stopped to buy milk.",
      answer: "He stopped to buy milk.",
      acceptedAnswers: ["He stopped to buy milk.", "He stopped to buy milk"],
      explanation:
        'Duyulan cümle: **He stopped to buy milk.** ("Süt almak için durdu.")',
    },
  ],
  test: [
    {
      id: "test-52-mc-1",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We decided _____ early.** ("Erken ayrılmaya karar verdik.")',
      options: ["to leave", "leave", "to leaving", "leaving"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **to leave**: We decided to leave early. (decide + to)",
      speakText: "We decided to leave early.",
    },
    {
      id: "test-52-mc-2",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I enjoy _____ tennis.** ("Tenis oynamaktan hoşlanırım.")',
      options: ["to play", "play", "playing", "played"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **playing**: I enjoy playing tennis. (enjoy + -ing)",
      speakText: "I enjoy playing tennis.",
    },
    {
      id: "test-52-mc-3",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He stopped _____ milk.** ("Süt almak için durdu.")',
      options: ["to buying", "to bought", "to buys", "to buy"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **to buy**: He stopped to buy milk. (stop + to)",
      speakText: "He stopped to buy milk.",
    },
    {
      id: "test-52-fb-1",
      subtopicId: "52-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She stopped _____ (talk).** ("Konuşmayı kesti.")',
      answer: "talking",
      acceptedAnswers: ["talking"],
      explanation:
        "Doğru cevap **talking**: She stopped talking. (stop + -ing)",
      speakText: "She stopped talking.",
    },
    {
      id: "test-52-fb-2",
      subtopicId: "52-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He stopped _____ (buy) milk.** ("Süt almak için durdu.")',
      answer: "to buy",
      acceptedAnswers: ["to buy"],
      explanation:
        "Doğru cevap **to buy**: He stopped to buy milk. (stop + to)",
      speakText: "He stopped to buy milk.",
    },
    {
      id: "test-52-tf-1",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"He stopped to buy milk." cümlesi ("Süt almak için durdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He stopped to buy milk.** (stop + to)",
      speakText: "He stopped to buy milk.",
    },
    {
      id: "test-52-tf-2",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"We decided leaving early." cümlesi ("Erken ayrılmaya karar verdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **leaving** yerine **to leave** gelmeli: We decided to leave early.",
    },
    {
      id: "test-52-listen-1",
      subtopicId: "52-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I enjoy playing tennis.",
      answer: "I enjoy playing tennis.",
      acceptedAnswers: ["I enjoy playing tennis.", "I enjoy playing tennis"],
      explanation:
        'Duyulan cümle: **I enjoy playing tennis.** ("Tenis oynamaktan hoşlanırım.")',
    },
    {
      id: "test-52-listen-2",
      subtopicId: "52-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We decided to leave early.",
      answer: "We decided to leave early.",
      acceptedAnswers: [
        "We decided to leave early.",
        "We decided to leave early",
      ],
      explanation:
        'Duyulan cümle: **We decided to leave early.** ("Erken ayrılmaya karar verdik.")',
    },
  ],
};
