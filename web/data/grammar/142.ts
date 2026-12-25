import type { TopicContent } from "@/data/grammar/types";

export const topicContent142: TopicContent = {
  topicId: "142",
  level: "B2",
  title: "Paralel Yapılar",
  titleEng: "Parallel Structures",
  titleEx: "Parallelism, Not Only But Also, Either Or",
  intro:
    "Paralel yapı, aynı görevdeki ögelerin aynı dilbilgisel biçimde verilmesidir: **\\She likes reading, writing and swimming.\\** Listeye **\\to swim\\** gibi farklı bir biçim girerse denge bozulur. **\\Not only … but also\\**, **\\either … or\\** ve **\\both … and\\** gibi ikili bağlaçların iki yanında da aynı tür yapı bulunmalıdır. Paralellik cümleyi hem okunur hem de akılda kalıcı yapar.",
  testIntro:
    "Bu test, **Paralel Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "142-1",
        title: "Paralel Yapılar",
        titleEn: "Parallel Structures",
        paragraphs: [
          "**Paralel Yapılar** **\\Parallelism\\**, **\\Not Only But Also\\**, **\\Either Or\\** liste ve bağlı cümlelerde aynı dilbilgisel biçimi tekrarlar.",
          "**\\Parallelism\\** öğeleri aynı türde tutar (-ing, to-inf, noun). **\\Not Only But Also\\** devrik başlayabilir.",
          "**\\Either Or\\** zorunlu seçim sunar; paralel yapı bozulursa anlam belirsizleşir.",
          "Üç maddelik slogan yaz: **\\Parallelism\\** kuralına uyarak aynı formu sürdür.",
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
            en: "She likes \\reading, swimming, and cycling\\.",
            tr: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
            note: "paralel -ing listesi",
          },
          {
            en: "The job requires planning, organising, and leading.",
            tr: "İş planlama, organize etme ve yönetme gerektirir.",
            note: "Parallelism",
          },
          {
            en: "\\Not only\\ is he smart, \\but he is also\\ kind.",
            tr: "Sadece zeki değil, aynı zamanda nazik.",
            note: "devrik not only",
          },
          {
            en: "Not only did he win, but he also broke the record.",
            tr: "Sadece kazanmadı, rekoru da kırdı.",
            note: "Not Only But Also",
          },
          {
            en: "You can \\either\\ stay \\or\\ leave.",
            tr: "Ya kal ya git.",
            note: "either … or",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "142-mc-1",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Not only is he smart, _____ kind.** ("Sadece zeki değil, aynı zamanda nazik.")',
      options: [
        "but him is also",
        "and he is also",
        "but he is also",
        "but he am also",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **but he is also**: Not only is he smart, but he is also kind. (devrik not only)",
      speakText: "Not only is he smart, but he is also kind.",
    },
    {
      id: "142-mc-2",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt: '"Ya kal ya git." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You can either stay but leave.",
        "You can neither stay or leave.",
        "You can either stay and leave.",
        "You can either stay or leave.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **You can either stay or leave.** (either … or)",
    },
    {
      id: "142-mc-3",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"Sadece kazanmadı, rekoru da kırdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She likes reading, swimming, and cycling.",
        "Not only do he win, but he also broke the record.",
        "Not only does he win, but he also broke the record.",
        "Not only did he win, but he also broke the record.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Not only did he win, but he also broke the record.** (Not Only But Also)",
    },
    {
      id: "142-mc-4",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"Not only did he win, but he also broke the record." ifadesinin Türkçesi hangisidir?',
      options: [
        "İş planlama, organize etme ve yönetme gerektirir.",
        "Sadece kazanmadı, rekoru da kırdı.",
        "Ya kal ya git.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sadece kazanmadı, rekoru da kırdı.**",
      speakText: "Not only did he win, but he also broke the record.",
    },
    {
      id: "142-mc-5",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt: '"You can either stay or leave." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sadece kazanmadı, rekoru da kırdı.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        "Ya kal ya git.",
        "Sadece zeki değil, aynı zamanda nazik.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Ya kal ya git.**",
      speakText: "You can either stay or leave.",
    },
    {
      id: "142-mc-6",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"Not only is he smart, but he is also kind." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sadece zeki değil, aynı zamanda nazik.",
        "Sadece kazanmadı, rekoru da kırdı.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        "İş planlama, organize etme ve yönetme gerektirir.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Sadece zeki değil, aynı zamanda nazik.**",
      speakText: "Not only is he smart, but he is also kind.",
    },
    {
      id: "142-mc-7",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sadece zeki değil, aynı zamanda nazik.",
        "Sadece kazanmadı, rekoru da kırdı.",
        "Ya kal ya git.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Okumayı, yüzmeyi ve bisiklete binmeyi sever.**",
      speakText: "She likes reading, swimming, and cycling.",
    },
    {
      id: "142-mc-8",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"Okumayı, yüzmeyi ve bisiklete binmeyi sever." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She likes reading, swimming, or cycling.",
        "Not only did he win, but he also broke the record.",
        "She likes reading, swimming, but cycling.",
        "She likes reading, swimming, and cycling.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She likes reading, swimming, and cycling.** (paralel -ing listesi)",
    },
    {
      id: "142-mc-9",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"The job requires planning, organising, and leading." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sadece zeki değil, aynı zamanda nazik.",
        "Sadece kazanmadı, rekoru da kırdı.",
        "Ya kal ya git.",
        "İş planlama, organize etme ve yönetme gerektirir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İş planlama, organize etme ve yönetme gerektirir.**",
      speakText: "The job requires planning, organising, and leading.",
    },
    {
      id: "142-mc-10",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She likes _____.** ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.")',
      options: [
        "reading, swimming, and cycling",
        "reading, swimming, but cycling",
        "reading, swimming, or cycling",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **reading, swimming, and cycling**: She likes reading, swimming, and cycling. (paralel -ing listesi)",
      speakText: "She likes reading, swimming, and cycling.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "142-fb-1",
      subtopicId: "142-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The job requires _____ (plan), organising, and leading.** ("İş planlama, organize etme ve yönetme gerektirir.")',
      answer: "planning",
      acceptedAnswers: ["planning"],
      explanation:
        "Doğru cevap **planning**: The job requires planning, organising, and leading. (Parallelism)",
      speakText: "The job requires planning, organising, and leading.",
    },
    {
      id: "142-fb-2",
      subtopicId: "142-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can _____ stay or leave.** ("Ya kal ya git.")',
      answer: "either",
      acceptedAnswers: ["either"],
      explanation:
        "Doğru cevap **either**: You can either stay or leave. (either … or)",
      speakText: "You can either stay or leave.",
    },
    {
      id: "142-fb-3",
      subtopicId: "142-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is he smart, but he is also kind.** ("Sadece zeki değil, aynı zamanda nazik.")',
      answer: "Not only",
      acceptedAnswers: ["Not only"],
      explanation:
        "Doğru cevap **Not only**: Not only is he smart, but he is also kind. (devrik not only)",
      speakText: "Not only is he smart, but he is also kind.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "142-tf-1",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"Not only does he win, but he also broke the record." cümlesi ("Sadece kazanmadı, rekoru da kırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: Not only did he win, but he also broke the record.",
    },
    {
      id: "142-tf-2",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"The job requires planning, organising, and leading." cümlesi ("İş planlama, organize etme ve yönetme gerektirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The job requires planning, organising, and leading.** (Parallelism)",
      speakText: "The job requires planning, organising, and leading.",
    },
    {
      id: "142-tf-3",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, but cycling." cümlesi ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **reading, swimming, but cycling** yerine **reading, swimming, and cycling** gelmeli: She likes reading, swimming, and cycling.",
    },
    {
      id: "142-tf-4",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"Not only did he win, but he also broke the record." cümlesi ("Sadece kazanmadı, rekoru da kırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Not only did he win, but he also broke the record.** (Not Only But Also)",
      speakText: "Not only did he win, but he also broke the record.",
    },
    {
      id: "142-tf-5",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"Not only is he smart, but he is also kind." cümlesi ("Sadece zeki değil, aynı zamanda nazik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Not only is he smart, but he is also kind.** (devrik not only)",
      speakText: "Not only is he smart, but he is also kind.",
    },
    {
      id: "142-tf-6",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." cümlesi ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She likes reading, swimming, and cycling.** (paralel -ing listesi)",
      speakText: "She likes reading, swimming, and cycling.",
    },
  ],
  exercisesMatching: [
    {
      id: "142-match-1",
      subtopicId: "142-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Not only is he smart, but he is also kind.",
          right: "Sadece zeki değil, aynı zamanda nazik.",
        },
        {
          left: "Not only did he win, but he also broke the record.",
          right: "Sadece kazanmadı, rekoru da kırdı.",
        },
        {
          left: "You can either stay or leave.",
          right: "Ya kal ya git.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
      ],
    },
    {
      id: "142-match-2",
      subtopicId: "142-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Not only did he win, but he also broke the record.",
          right: "Sadece kazanmadı, rekoru da kırdı.",
        },
        {
          left: "Not only is he smart, but he is also kind.",
          right: "Sadece zeki değil, aynı zamanda nazik.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "142-match-3",
      subtopicId: "142-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Not only did he win, but he also broke the record.",
          right: "Sadece kazanmadı, rekoru da kırdı.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "You can either stay or leave.",
          right: "Ya kal ya git.",
        },
      ],
    },
    {
      id: "142-match-4",
      subtopicId: "142-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You can either stay or leave.",
          right: "Ya kal ya git.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Not only did he win, but he also broke the record.",
          right: "Sadece kazanmadı, rekoru da kırdı.",
        },
        {
          left: "Not only is he smart, but he is also kind.",
          right: "Sadece zeki değil, aynı zamanda nazik.",
        },
      ],
    },
    {
      id: "142-match-5",
      subtopicId: "142-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Not only is he smart, but he is also kind.",
          right: "Sadece zeki değil, aynı zamanda nazik.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "You can either stay or leave.",
          right: "Ya kal ya git.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "142-cw-1",
      subtopicId: "142-1",
      type: "crossword",
      rows: 4,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'You can _____ stay or leave. ("Ya kal ya git.")',
          answer: "EITHER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'You can either stay _____ leave. ("Ya kal ya git.")',
          answer: "OR",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Not only _____ he win, but he also broke the record. ("Sadece kazanmadı, rekoru da kırdı.")',
          answer: "DID",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The job requires _____ (plan), organising, and leading. ("İş planlama, organize etme ve yönetme gerektirir.")',
          answer: "PLANNING",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "142-listen-1",
      subtopicId: "142-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You can either stay or leave.",
      answer: "You can either stay or leave.",
      acceptedAnswers: [
        "You can either stay or leave.",
        "You can either stay or leave",
      ],
      explanation:
        'Duyulan cümle: **You can either stay or leave.** ("Ya kal ya git.")',
    },
    {
      id: "142-listen-2",
      subtopicId: "142-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Not only is he smart, but he is also kind.",
      answer: "Not only is he smart, but he is also kind.",
      acceptedAnswers: [
        "Not only is he smart, but he is also kind.",
        "Not only is he smart but he is also kind.",
        "Not only is he smart, but he is also kind",
        "Not only is he smart, but he's also kind.",
        "Not only is he smart but he's also kind.",
        "Not only is he smart, but he's also kind",
      ],
      explanation:
        'Duyulan cümle: **Not only is he smart, but he is also kind.** ("Sadece zeki değil, aynı zamanda nazik.")',
    },
    {
      id: "142-listen-3",
      subtopicId: "142-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Not only did he win, but he also broke the record.",
      answer: "Not only did he win, but he also broke the record.",
      acceptedAnswers: [
        "Not only did he win, but he also broke the record.",
        "Not only did he win but he also broke the record.",
        "Not only did he win, but he also broke the record",
      ],
      explanation:
        'Duyulan cümle: **Not only did he win, but he also broke the record.** ("Sadece kazanmadı, rekoru da kırdı.")',
    },
  ],
  test: [
    {
      id: "test-142-mc-1",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You can either stay _____ leave.** ("Ya kal ya git.")',
      options: ["but", "and", "or"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **or**: You can either stay or leave. (either … or)",
      speakText: "You can either stay or leave.",
    },
    {
      id: "test-142-mc-2",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You can _____ stay or leave.** ("Ya kal ya git.")',
      options: ["either", "neither"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **either**: You can either stay or leave. (either … or)",
      speakText: "You can either stay or leave.",
    },
    {
      id: "test-142-mc-3",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        '"Sadece zeki değil, aynı zamanda nazik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Not only is he smart, but him is also kind.",
        "Not only is he smart, but he is also kind.",
        "Not only is he smart, and he is also kind.",
        "The job requires planning, organising, and leading.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Not only is he smart, but he is also kind.** (devrik not only)",
    },
    {
      id: "test-142-mc-4",
      subtopicId: "142-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Not only _____ he win, but he also broke the record.** ("Sadece kazanmadı, rekoru da kırdı.")',
      options: ["did", "was", "do", "does"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **did**: Not only did he win, but he also broke the record. (Not Only But Also)",
      speakText: "Not only did he win, but he also broke the record.",
    },
    {
      id: "test-142-fb-1",
      subtopicId: "142-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Not only _____ he win, but he also broke the record.** ("Sadece kazanmadı, rekoru da kırdı.")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation:
        "Doğru cevap **did**: Not only did he win, but he also broke the record. (Not Only But Also)",
      speakText: "Not only did he win, but he also broke the record.",
    },
    {
      id: "test-142-fb-2",
      subtopicId: "142-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can either stay _____ leave.** ("Ya kal ya git.")',
      answer: "or",
      acceptedAnswers: ["or"],
      explanation:
        "Doğru cevap **or**: You can either stay or leave. (either … or)",
      speakText: "You can either stay or leave.",
    },
    {
      id: "test-142-tf-1",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"You can neither stay or leave." cümlesi ("Ya kal ya git.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **neither** yerine **either** gelmeli: You can either stay or leave.",
    },
    {
      id: "test-142-tf-2",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"You can either stay or leave." cümlesi ("Ya kal ya git.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You can either stay or leave.** (either … or)",
      speakText: "You can either stay or leave.",
    },
    {
      id: "test-142-tf-3",
      subtopicId: "142-1",
      type: "true_false",
      prompt:
        '"Not only is he smart, and he is also kind." cümlesi ("Sadece zeki değil, aynı zamanda nazik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **and he is also** yerine **but he is also** gelmeli: Not only is he smart, but he is also kind.",
    },
    {
      id: "test-142-listen-1",
      subtopicId: "142-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading swimming and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation:
        'Duyulan cümle: **She likes reading, swimming, and cycling.** ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.")',
    },
    {
      id: "test-142-listen-2",
      subtopicId: "142-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The job requires planning, organising, and leading.",
      answer: "The job requires planning, organising, and leading.",
      acceptedAnswers: [
        "The job requires planning, organising, and leading.",
        "The job requires planning organising and leading.",
        "The job requires planning, organising, and leading",
      ],
      explanation:
        'Duyulan cümle: **The job requires planning, organising, and leading.** ("İş planlama, organize etme ve yönetme gerektirir.")',
    },
  ],
};
