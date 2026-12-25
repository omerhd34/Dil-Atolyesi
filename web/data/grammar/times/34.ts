import type { TopicContent } from "@/data/grammar/types";

export const topicContent34: TopicContent = {
  topicId: "34",
  level: "A2",
  title: "Gelecek Zaman",
  titleEng: "Future with Will",
  titleEx: "Will, Won't, I'll, Predictions, Promises",
  intro:
    "**\\Will\\**, geleceği anlatmanın en temel yollarından biridir ve Türkçedeki **-ecek** ekine yakındır. Konuşma anında verilen kararlarda, tahminlerde ve sözlerde kullanılır: **\\I'll help you.\\**, **\\It will rain.\\**, **\\I will call you, I promise.\\** Bütün öznelerde aynı kalır ve ardından yalın fiil gelir. Olumsuzu **\\won't\\**, sorusu **\\Will you…?\\** biçimindedir.",
  testIntro:
    "Bu test, **Gelecek Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "34-1",
        title: "Gelecek Zaman",
        titleEn: "Future with Will",
        paragraphs: [
          "Olumlu: **özne + will + V1**. **\\I'll call you later.\\** — **\\I'll\\** = **\\I will\\** kısaltmasıdır. **\\He will help\\** / **\\She'll help\\** aynı yapıdadır.",
          "Olumsuz **\\will not\\** → **\\won't\\**: **\\It won't rain tomorrow.\\** Soruda **\\will\\** başa gelir: **\\Will they arrive on time?\\** — **\\Yes, they will.\\**",
          "**\\Will\\** çoğu zaman **henüz kesinleşmemiş tahmin** veya konuşma anında verilen **karar / söz** için kullanılır; önceden düşünülmüş planlar için çoğu zaman **\\be going to\\** tercih edilir (sonraki konular).",
          "Hava, spor veya günlük hayattan üç **tahmin** ve bir **söz** cümlesi kur; her birinde **\\will\\** veya **\\won't\\** olsun.",
        ],
        examplesTitle: "Gelecek zaman örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I think it \\will\\ be sunny.",
            tr: "Sanırım güneşli olacak.",
            note: "tahmin",
          },
          {
            en: "\\I'll\\ help you.",
            tr: "Sana yardım edeceğim.",
            note: "spontan söz",
          },
          {
            en: "She \\won't\\ be late.",
            tr: "Geç kalmayacak.",
            note: "won't",
          },
          {
            en: "\\Will\\ you come?",
            tr: "Gelecek misin?",
            note: "Will … ?",
          },
          {
            en: "Don't worry — I \\will\\ call the doctor.",
            tr: "Merak etme — doktoru arayacağım.",
            note: "anlık karar",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "34-mc-1",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt: '"I\'ll help you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sanırım güneşli olacak.",
        "Sana yardım edeceğim.",
        "Gelecek misin?",
        "Geç kalmayacak.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sana yardım edeceğim.**",
      speakText: "I'll help you.",
    },
    {
      id: "34-mc-2",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt: '"Will you come?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Sanırım güneşli olacak.",
        "Geç kalmayacak.",
        "Gelecek misin?",
        "Merak etme — doktoru arayacağım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gelecek misin?**",
      speakText: "Will you come?",
    },
    {
      id: "34-mc-3",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt: '"I think it will be sunny." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geç kalmayacak.",
        "Gelecek misin?",
        "Merak etme — doktoru arayacağım.",
        "Sanırım güneşli olacak.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sanırım güneşli olacak.**",
      speakText: "I think it will be sunny.",
    },
    {
      id: "34-mc-4",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        '"Don\'t worry — I will call the doctor." ifadesinin Türkçesi hangisidir?',
      options: [
        "Merak etme — doktoru arayacağım.",
        "Geç kalmayacak.",
        "Sanırım güneşli olacak.",
        "Sana yardım edeceğim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Merak etme — doktoru arayacağım.**",
      speakText: "Don't worry — I will call the doctor.",
    },
    {
      id: "34-mc-5",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you come?** ("Gelecek misin?")',
      options: ["Does will", "Will", "Will to", "Wills"],
      correctIndex: 1,
      explanation: "Doğru cevap **Will**: Will you come? (Will … ?)",
      speakText: "Will you come?",
    },
    {
      id: "34-mc-6",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        '"Merak etme — doktoru arayacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Don't worry — I will call the doctor.",
        "Don't worry — I will to call the doctor.",
        "Don't worry — I wills call the doctor.",
        "I think it will be sunny.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Don't worry — I will call the doctor.** (anlık karar)",
    },
    {
      id: "34-mc-7",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ be late.** ("Geç kalmayacak.")',
      options: ["don't will", "doesn't will", "won't", "won't to"],
      correctIndex: 2,
      explanation: "Doğru cevap **won't**: She won't be late. (won't)",
      speakText: "She won't be late.",
    },
    {
      id: "34-mc-8",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt: '"Gelecek misin?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Don't worry — I will call the doctor.",
        "Wills you come?",
        "Will you come?",
        "Will to you come?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Will you come?** (Will … ?)",
    },
    {
      id: "34-mc-9",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt: '"She won\'t be late." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sanırım güneşli olacak.",
        "Merak etme — doktoru arayacağım.",
        "Geç kalmayacak.",
        "Sana yardım edeceğim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Geç kalmayacak.**",
      speakText: "She won't be late.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "34-fb-1",
      subtopicId: "34-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She _____ be late.** ("Geç kalmayacak.")',
      answer: "won't",
      acceptedAnswers: ["won't", "will not"],
      explanation: "Doğru cevap **won't**: She won't be late. (won't)",
      speakText: "She won't be late.",
    },
    {
      id: "34-fb-2",
      subtopicId: "34-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Don\'t worry — I _____ call the doctor.** ("Merak etme — doktoru arayacağım.")',
      answer: "will",
      acceptedAnswers: ["will"],
      explanation:
        "Doğru cevap **will**: Don't worry — I will call the doctor. (anlık karar)",
      speakText: "Don't worry — I will call the doctor.",
    },
    {
      id: "34-fb-3",
      subtopicId: "34-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I think it _____ be sunny.** ("Sanırım güneşli olacak.")',
      answer: "will",
      acceptedAnswers: ["will"],
      explanation: "Doğru cevap **will**: I think it will be sunny. (tahmin)",
      speakText: "I think it will be sunny.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "34-tf-1",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"Wills you come?" cümlesi ("Gelecek misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Wills** yerine **Will** gelmeli: Will you come?",
    },
    {
      id: "34-tf-2",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"I\'ll help you." cümlesi ("Sana yardım edeceğim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I'll help you.** (spontan söz)",
      speakText: "I'll help you.",
    },
    {
      id: "34-tf-3",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"Don\'t worry — I will call the doctor." cümlesi ("Merak etme — doktoru arayacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Don't worry — I will call the doctor.** (anlık karar)",
      speakText: "Don't worry — I will call the doctor.",
    },
    {
      id: "34-tf-4",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"Don\'t worry — I wills call the doctor." cümlesi ("Merak etme — doktoru arayacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills** yerine **will** gelmeli: Don't worry — I will call the doctor.",
    },
    {
      id: "34-tf-5",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"She won\'t be late." cümlesi ("Geç kalmayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She won't be late.** (won't)",
      speakText: "She won't be late.",
    },
    {
      id: "34-tf-6",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"She don\'t will be late." cümlesi ("Geç kalmayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't will** yerine **won't** gelmeli: She won't be late.",
    },
  ],
  exercisesMatching: [
    {
      id: "34-match-1",
      subtopicId: "34-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I think it will be sunny.",
          right: "Sanırım güneşli olacak.",
        },
        {
          left: "Don't worry — I will call the doctor.",
          right: "Merak etme — doktoru arayacağım.",
        },
        {
          left: "I'll help you.",
          right: "Sana yardım edeceğim.",
        },
        {
          left: "She won't be late.",
          right: "Geç kalmayacak.",
        },
      ],
    },
    {
      id: "34-match-2",
      subtopicId: "34-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I think it will be sunny.",
          right: "Sanırım güneşli olacak.",
        },
        {
          left: "Will you come?",
          right: "Gelecek misin?",
        },
        {
          left: "Don't worry — I will call the doctor.",
          right: "Merak etme — doktoru arayacağım.",
        },
        {
          left: "I'll help you.",
          right: "Sana yardım edeceğim.",
        },
      ],
    },
    {
      id: "34-match-3",
      subtopicId: "34-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Don't worry — I will call the doctor.",
          right: "Merak etme — doktoru arayacağım.",
        },
        {
          left: "She won't be late.",
          right: "Geç kalmayacak.",
        },
        {
          left: "I'll help you.",
          right: "Sana yardım edeceğim.",
        },
        {
          left: "Will you come?",
          right: "Gelecek misin?",
        },
      ],
    },
    {
      id: "34-match-4",
      subtopicId: "34-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'll help you.",
          right: "Sana yardım edeceğim.",
        },
        {
          left: "I think it will be sunny.",
          right: "Sanırım güneşli olacak.",
        },
        {
          left: "Will you come?",
          right: "Gelecek misin?",
        },
        {
          left: "She won't be late.",
          right: "Geç kalmayacak.",
        },
      ],
    },
    {
      id: "34-match-5",
      subtopicId: "34-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Don't worry — I will call the doctor.",
          right: "Merak etme — doktoru arayacağım.",
        },
        {
          left: "She won't be late.",
          right: "Geç kalmayacak.",
        },
        {
          left: "Will you come?",
          right: "Gelecek misin?",
        },
        {
          left: "I think it will be sunny.",
          right: "Sanırım güneşli olacak.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "34-listen-1",
      subtopicId: "34-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Will you come?",
      answer: "Will you come?",
      acceptedAnswers: ["Will you come?", "Will you come"],
      explanation: 'Duyulan cümle: **Will you come?** ("Gelecek misin?")',
    },
    {
      id: "34-listen-2",
      subtopicId: "34-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I think it will be sunny.",
      answer: "I think it will be sunny.",
      acceptedAnswers: [
        "I think it will be sunny.",
        "I think it will be sunny",
        "I think it'll be sunny.",
        "I think it'll be sunny",
      ],
      explanation:
        'Duyulan cümle: **I think it will be sunny.** ("Sanırım güneşli olacak.")',
    },
    {
      id: "34-listen-3",
      subtopicId: "34-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I'll help you.",
      answer: "I'll help you.",
      acceptedAnswers: [
        "I'll help you.",
        "I'll help you",
        "I will help you.",
        "I will help you",
      ],
      explanation:
        'Duyulan cümle: **I\'ll help you.** ("Sana yardım edeceğim.")',
    },
  ],
  test: [
    {
      id: "test-34-mc-1",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt: '"Geç kalmayacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She don't will be late.",
        "She won't to be late.",
        "Don't worry — I will call the doctor.",
        "She won't be late.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **She won't be late.** (won't)",
    },
    {
      id: "test-34-mc-2",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Don\'t worry — I _____ call the doctor.** ("Merak etme — doktoru arayacağım.")',
      options: ["will", "will to", "wills", "does will"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will**: Don't worry — I will call the doctor. (anlık karar)",
      speakText: "Don't worry — I will call the doctor.",
    },
    {
      id: "test-34-mc-3",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        '"Sanırım güneşli olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I think it will be sunny.",
        "Will you come?",
        "I think it wills be sunny.",
        "I think it will to be sunny.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **I think it will be sunny.** (tahmin)",
    },
    {
      id: "test-34-mc-4",
      subtopicId: "34-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I think it _____ be sunny.** ("Sanırım güneşli olacak.")',
      options: ["will", "will to", "wills", "does will"],
      correctIndex: 0,
      explanation: "Doğru cevap **will**: I think it will be sunny. (tahmin)",
      speakText: "I think it will be sunny.",
    },
    {
      id: "test-34-fb-1",
      subtopicId: "34-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ you come?** ("Gelecek misin?")',
      answer: "Will",
      acceptedAnswers: ["Will"],
      explanation: "Doğru cevap **Will**: Will you come? (Will … ?)",
      speakText: "Will you come?",
    },
    {
      id: "test-34-fb-2",
      subtopicId: "34-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ help you.** ("Sana yardım edeceğim.")',
      answer: "I'll",
      acceptedAnswers: ["I'll", "I will"],
      explanation: "Doğru cevap **I'll**: I'll help you. (spontan söz)",
      speakText: "I'll help you.",
    },
    {
      id: "test-34-tf-1",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"Will you come?" cümlesi ("Gelecek misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Will you come?** (Will … ?)",
      speakText: "Will you come?",
    },
    {
      id: "test-34-tf-2",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"I think it wills be sunny." cümlesi ("Sanırım güneşli olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills** yerine **will** gelmeli: I think it will be sunny.",
    },
    {
      id: "test-34-tf-3",
      subtopicId: "34-1",
      type: "true_false",
      prompt:
        '"I think it will be sunny." cümlesi ("Sanırım güneşli olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I think it will be sunny.** (tahmin)",
      speakText: "I think it will be sunny.",
    },
    {
      id: "test-34-listen-1",
      subtopicId: "34-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She won't be late.",
      answer: "She won't be late.",
      acceptedAnswers: [
        "She won't be late.",
        "She won't be late",
        "She will not be late.",
        "She will not be late",
        "She'll not be late.",
        "She'll not be late",
      ],
      explanation: 'Duyulan cümle: **She won\'t be late.** ("Geç kalmayacak.")',
    },
    {
      id: "test-34-listen-2",
      subtopicId: "34-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Don't worry — I will call the doctor.",
      answer: "Don't worry — I will call the doctor.",
      acceptedAnswers: [
        "Don't worry — I will call the doctor.",
        "Don't worry — I will call the doctor",
        "Do not worry — I will call the doctor.",
        "Do not worry — I will call the doctor",
        "Don't worry — I'll call the doctor.",
        "Don't worry — I'll call the doctor",
        "Do not worry — I'll call the doctor.",
        "Do not worry — I'll call the doctor",
      ],
      explanation:
        'Duyulan cümle: **Don\'t worry — I will call the doctor.** ("Merak etme — doktoru arayacağım.")',
    },
  ],
};
