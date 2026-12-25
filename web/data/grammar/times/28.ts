import type { TopicContent } from "@/data/grammar/types";

export const topicContent28: TopicContent = {
  topicId: "28",
  level: "A2",
  title: "Geniş Zaman & Şimdiki Zaman",
  titleEng: "Present Simple vs. Present Continuous",
  titleEx: "Present Simple, Present Continuous, Always, Now",
  intro:
    "Geniş zaman her zaman geçerli olanı, şimdiki zaman ise şu an ya da geçici olarak süreni anlatır: **\\I work in a bank.\\** kalıcı bir işi, **\\I am working from home this week.\\** geçici bir durumu bildirir. Türkçede «her gün gidiyorum» diyebiliriz, ama İngilizcede alışkanlıklar için **\\I go every day\\** kullanılır. **\\Always, usually, every day\\** geniş zamana, **\\now, at the moment\\** şimdiki zamana işaret eder.",
  testIntro:
    "Bu test, **Geniş Zaman & Şimdiki Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "28-1",
        title: "Geniş Zaman & Şimdiki Zaman",
        titleEn: "Present Simple vs. Present Continuous",
        paragraphs: [
          "**Present Simple** düzenli tekrar, alışkanlık ve genel doğrular: **\\I drink tea every morning.\\** **Present Continuous** konuşma anındaki eylem: **\\I'm drinking tea now.\\**",
          "**\\Always\\** çoğu zaman geniş zamanla gelir; şimdiki zamanla birleşince «sürekli oluyor, can sıkıcı» nuansı verebilir (**\\He's always complaining.\\** — ileri nüans). A1–A2'de önce temel ayrımı öğren.",
          "Zaman ipuçları: **\\every day\\**, **\\usually\\** → geniş zaman; **\\now\\**, **\\at the moment\\** → şimdiki zaman. «Bugün» bağlama göre her iki zaman da olabilir; cümledeki diğer kelimelere bak.",
          "Aynı fiille iki cümle yaz: biri alışkanlık, biri şu an. Sesli okuyup farkı hisset.",
        ],
        examplesTitle: "Karşılaştırma",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\work\\ in a bank. (habit)",
            tr: "Bir bankada çalışırım.",
            note: "Present Simple",
          },
          {
            en: "I \\am working\\ on a report \\now\\.",
            tr: "Şu an bir rapor üzerinde çalışıyorum.",
            note: "Present Continuous",
          },
          {
            en: "She \\usually\\ \\walks\\ to school.",
            tr: "Genelde okula yürüyerek gider.",
            note: "always / usually + Simple",
          },
          {
            en: "Look! It \\is raining\\.",
            tr: "Bak! Yağmur yağıyor.",
            note: "şu an + Continuous",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "28-mc-1",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"She usually walks to school." ifadesinin Türkçesi hangisidir?',
      options: [
        "Şu an bir rapor üzerinde çalışıyorum.",
        "Bir bankada çalışırım.",
        "Genelde okula yürüyerek gider.",
        "Bak! Yağmur yağıyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Genelde okula yürüyerek gider.**",
      speakText: "She usually walks to school.",
    },
    {
      id: "28-mc-2",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Look! It _____.** ("Bak! Yağmur yağıyor.")',
      options: ["is raining", "am raining", "is rains", "is rain"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is raining**: Look! It is raining. (şu an + Continuous)",
      speakText: "Look! It is raining.",
    },
    {
      id: "28-mc-3",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        '"Bir bankada çalışırım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I working in a bank. (habit)",
        "I works in a bank. (habit)",
        "I work in a bank. (habit)",
        "She usually walks to school.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I work in a bank. (habit)** (Present Simple)",
    },
    {
      id: "28-mc-4",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"Bak! Yağmur yağıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Look! It is rain.",
        "I work in a bank. (habit)",
        "Look! It is rains.",
        "Look! It is raining.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Look! It is raining.** (şu an + Continuous)",
    },
    {
      id: "28-mc-5",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"Look! It is raining." ifadesinin Türkçesi hangisidir?',
      options: [
        "Genelde okula yürüyerek gider.",
        "Şu an bir rapor üzerinde çalışıyorum.",
        "Bir bankada çalışırım.",
        "Bak! Yağmur yağıyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bak! Yağmur yağıyor.**",
      speakText: "Look! It is raining.",
    },
    {
      id: "28-mc-6",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She usually _____ to school.** ("Genelde okula yürüyerek gider.")',
      options: ["walking", "walk", "is walk", "walks"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **walks**: She usually walks to school. (always / usually + Simple)",
      speakText: "She usually walks to school.",
    },
    {
      id: "28-mc-7",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"I work in a bank. (habit)" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir bankada çalışırım.",
        "Bak! Yağmur yağıyor.",
        "Genelde okula yürüyerek gider.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bir bankada çalışırım.**",
      speakText: "I work in a bank. (habit)",
    },
    {
      id: "28-mc-8",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"I am working on a report now." ifadesinin Türkçesi hangisidir?',
      options: [
        "Şu an bir rapor üzerinde çalışıyorum.",
        "Genelde okula yürüyerek gider.",
        "Bak! Yağmur yağıyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Şu an bir rapor üzerinde çalışıyorum.**",
      speakText: "I am working on a report now.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "28-fb-1",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (work) on a report now.** ("Şu an bir rapor üzerinde çalışıyorum.")',
      answer: "am working",
      acceptedAnswers: ["am working"],
      explanation:
        "Doğru cevap **am working**: I am working on a report now. (Present Continuous)",
      speakText: "I am working on a report now.",
    },
    {
      id: "28-fb-2",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ walks to school.** ("Genelde okula yürüyerek gider.")',
      answer: "usually",
      acceptedAnswers: ["usually"],
      explanation:
        "Doğru cevap **usually**: She usually walks to school. (always / usually + Simple)",
      speakText: "She usually walks to school.",
    },
    {
      id: "28-fb-3",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ in a bank. (habit)** ("Bir bankada çalışırım.")',
      answer: "work",
      acceptedAnswers: ["work"],
      explanation:
        "Doğru cevap **work**: I work in a bank. (habit) (Present Simple)",
      speakText: "I work in a bank. (habit)",
    },
    {
      id: "28-fb-4",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She usually _____ (walk) to school.** ("Genelde okula yürüyerek gider.")',
      answer: "walks",
      acceptedAnswers: ["walks"],
      explanation:
        "Doğru cevap **walks**: She usually walks to school. (always / usually + Simple)",
      speakText: "She usually walks to school.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "28-tf-1",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"I work in a bank. (habit)" cümlesi ("Bir bankada çalışırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I work in a bank. (habit)** (Present Simple)",
      speakText: "I work in a bank. (habit)",
    },
    {
      id: "28-tf-2",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"Look! It is rain." cümlesi ("Bak! Yağmur yağıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **is rain** yerine **is raining** gelmeli: Look! It is raining.",
    },
    {
      id: "28-tf-3",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"She usually walk to school." cümlesi ("Genelde okula yürüyerek gider.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **walk** yerine **walks** gelmeli: She usually walks to school.",
    },
    {
      id: "28-tf-4",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"She usually walks to school." cümlesi ("Genelde okula yürüyerek gider.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She usually walks to school.** (always / usually + Simple)",
      speakText: "She usually walks to school.",
    },
    {
      id: "28-tf-5",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"I works in a bank. (habit)" cümlesi ("Bir bankada çalışırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **works** yerine **work** gelmeli: I work in a bank. (habit)",
    },
    {
      id: "28-tf-6",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"I am working on a report now." cümlesi ("Şu an bir rapor üzerinde çalışıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I am working on a report now.** (Present Continuous)",
      speakText: "I am working on a report now.",
    },
  ],
  exercisesMatching: [
    {
      id: "28-match-1",
      subtopicId: "28-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Look! It is raining.",
          right: "Bak! Yağmur yağıyor.",
        },
        {
          left: "I am working on a report now.",
          right: "Şu an bir rapor üzerinde çalışıyorum.",
        },
        {
          left: "I work in a bank. (habit)",
          right: "Bir bankada çalışırım.",
        },
        {
          left: "She usually walks to school.",
          right: "Genelde okula yürüyerek gider.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "28-cw-1",
      subtopicId: "28-1",
      type: "crossword",
      rows: 4,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She usually _____ (walk) to school. ("Genelde okula yürüyerek gider.")',
          answer: "WALKS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I am working on a report _____. ("Şu an bir rapor üzerinde çalışıyorum.")',
          answer: "NOW",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ walks to school. ("Genelde okula yürüyerek gider.")',
          answer: "USUALLY",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I _____ in a bank. (habit) ("Bir bankada çalışırım.")',
          answer: "WORK",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "28-listen-1",
      subtopicId: "28-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I work in a bank. (habit)",
      answer: "I work in a bank. (habit)",
      acceptedAnswers: ["I work in a bank. (habit)"],
      explanation:
        'Duyulan cümle: **I work in a bank. (habit)** ("Bir bankada çalışırım.")',
    },
    {
      id: "28-listen-2",
      subtopicId: "28-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Look! It is raining.",
      answer: "Look! It is raining.",
      acceptedAnswers: [
        "Look! It is raining.",
        "Look! It is raining",
        "Look! It's raining.",
        "Look! It's raining",
      ],
      explanation:
        'Duyulan cümle: **Look! It is raining.** ("Bak! Yağmur yağıyor.")',
    },
  ],
  test: [
    {
      id: "test-28-mc-1",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        '"Şu an bir rapor üzerinde çalışıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I am work on a report now.",
        "She usually walks to school.",
        "I am working on a report now.",
        "I am works on a report now.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I am working on a report now.** (Present Continuous)",
    },
    {
      id: "test-28-mc-2",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        '"Genelde okula yürüyerek gider." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Look! It is raining.",
        "She usually walking to school.",
        "She usually walk to school.",
        "She usually walks to school.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She usually walks to school.** (always / usually + Simple)",
    },
    {
      id: "test-28-mc-3",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ in a bank. (habit)** ("Bir bankada çalışırım.")',
      options: ["working", "to work", "works", "work"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **work**: I work in a bank. (habit) (Present Simple)",
      speakText: "I work in a bank. (habit)",
    },
    {
      id: "test-28-mc-4",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ on a report now.** ("Şu an bir rapor üzerinde çalışıyorum.")',
      options: ["is working", "am working", "am work", "am works"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **am working**: I am working on a report now. (Present Continuous)",
      speakText: "I am working on a report now.",
    },
    {
      id: "test-28-fb-1",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Look! It _____ (rain).** ("Bak! Yağmur yağıyor.")',
      answer: "is raining",
      acceptedAnswers: ["is raining"],
      explanation:
        "Doğru cevap **is raining**: Look! It is raining. (şu an + Continuous)",
      speakText: "Look! It is raining.",
    },
    {
      id: "test-28-fb-2",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I am working on a report _____.** ("Şu an bir rapor üzerinde çalışıyorum.")',
      answer: "now",
      acceptedAnswers: ["now"],
      explanation:
        "Doğru cevap **now**: I am working on a report now. (Present Continuous)",
      speakText: "I am working on a report now.",
    },
    {
      id: "test-28-tf-1",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"I am work on a report now." cümlesi ("Şu an bir rapor üzerinde çalışıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am work** yerine **am working** gelmeli: I am working on a report now.",
    },
    {
      id: "test-28-tf-2",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"Look! It is raining." cümlesi ("Bak! Yağmur yağıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Look! It is raining.** (şu an + Continuous)",
      speakText: "Look! It is raining.",
    },
    {
      id: "test-28-listen-1",
      subtopicId: "28-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I am working on a report now.",
      answer: "I am working on a report now.",
      acceptedAnswers: [
        "I am working on a report now.",
        "I am working on a report now",
        "I'm working on a report now.",
        "I'm working on a report now",
      ],
      explanation:
        'Duyulan cümle: **I am working on a report now.** ("Şu an bir rapor üzerinde çalışıyorum.")',
    },
    {
      id: "test-28-listen-2",
      subtopicId: "28-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She usually walks to school.",
      answer: "She usually walks to school.",
      acceptedAnswers: [
        "She usually walks to school.",
        "She usually walks to school",
      ],
      explanation:
        'Duyulan cümle: **She usually walks to school.** ("Genelde okula yürüyerek gider.")',
    },
  ],
};
