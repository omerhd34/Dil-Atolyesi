import type { TopicContent } from "@/data/grammar/types";

export const topicContent68: TopicContent = {
  topicId: "68",
  level: "B1",
  title: "Past Simple vs Past Continuous",
  titleEng: "Past Simple vs Past Continuous",
  titleEx: "Past Simple, Past Continuous, When, While",
  intro:
    "**Past Simple** olup biten olayı, **Past Continuous** o sırada devam eden sahneyi anlatır. İkisi aynı cümlede buluştuğunda uzun eylem arka planda kalır, kısa eylem onu böler: **\\I was walking home when it started to rain.\\** Zaman seçimi anlamı da değiştirir: **\\When she arrived, we ate.\\** o geldikten sonra yediğimizi, **\\When she arrived, we were eating.\\** o geldiğinde zaten yemekte olduğumuzu söyler.",
  testIntro:
    "Bu test, **Past Simple vs Past Continuous** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "68-1",
        title: "Past Simple vs Past Continuous",
        titleEn: "Past Simple vs Past Continuous",
        paragraphs: [
          "**\\Past Simple\\** tek seferlik tamamlanmış geçmiş: **\\I met her last year.\\** **\\Past Continuous\\** o anda süren geçmiş: **\\I was meeting clients all day.\\** (gün boyu süren faaliyet)",
          "Klasik kalıp: **\\Past Continuous\\** + **\\when\\** + **\\Past Simple\\**. Uzun eylem kesilir: **\\We were talking when the boss arrived.\\**",
          "**\\While\\** + **\\Past Continuous\\** iki eşzamanlı süreci anlatır. Özne değişince her iki yan cümle de **\\Continuous\\** olabilir.",
          "Kısa bir hikâye yaz (3–4 cümle): en az bir **\\when\\** ve bir **\\while\\** cümlesi içersin.",
        ],
        examplesTitle: "Past Simple vs Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\walked\\ to work yesterday.",
            tr: "Dün işe yürüdüm.",
            note: "Past Simple",
          },
          {
            en: "I \\was walking\\ when it \\started\\ to snow.",
            tr: "Kar yağmaya başladığında yürüyordum.",
            note: "when",
          },
          {
            en: "\\While\\ she \\was cooking\\, he \\set\\ the table.",
            tr: "O yemek yaparken o masayı kurdu.",
            note: "while + Simple",
          },
          {
            en: "They \\were laughing\\ \\while\\ we \\were waiting\\.",
            tr: "Biz beklerken onlar gülüyordu.",
            note: "iki Continuous",
          },
          {
            en: "He \\broke\\ his arm \\while\\ he \\was skiing\\.",
            tr: "Kayak yaparken kolunu kırdı.",
            note: "kısa + uzun",
          },
          {
            en: "What \\were you doing\\ when the alarm \\went off\\?",
            tr: "Alarm çaldığında ne yapıyordun?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "68-mc-1",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ when it started to snow.** ("Kar yağmaya başladığında yürüyordum.")',
      options: ["was walk", "were walking", "was walks", "was walking"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was walking**: I was walking when it started to snow. (when)",
      speakText: "I was walking when it started to snow.",
    },
    {
      id: "68-mc-2",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I was walking when it _____ to snow.** ("Kar yağmaya başladığında yürüyordum.")',
      options: ["starting", "start", "started"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **started**: I was walking when it started to snow. (when)",
      speakText: "I was walking when it started to snow.",
    },
    {
      id: "68-mc-3",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"Alarm çaldığında ne yapıyordun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What were your doing when the alarm went off?",
        "What were you doing when the alarm went off?",
        "What were you doing when the alarm went into?",
        "What was you doing when the alarm went off?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **What were you doing when the alarm went off?** (soru)",
    },
    {
      id: "68-mc-4",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ to work yesterday.** ("Dün işe yürüdüm.")',
      options: ["walk", "walking", "walked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **walked**: I walked to work yesterday. (Past Simple)",
      speakText: "I walked to work yesterday.",
    },
    {
      id: "68-mc-5",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"What were you doing when the alarm went off?" ifadesinin Türkçesi hangisidir?',
      options: [
        "O yemek yaparken o masayı kurdu.",
        "Kar yağmaya başladığında yürüyordum.",
        "Kayak yaparken kolunu kırdı.",
        "Alarm çaldığında ne yapıyordun?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Alarm çaldığında ne yapıyordun?**",
      speakText: "What were you doing when the alarm went off?",
    },
    {
      id: "68-mc-6",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"Kar yağmaya başladığında yürüyordum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I was walk when it started to snow.",
        "I was walking when it started to snow.",
        "I was walking when it start to snow.",
        "I was walking when it starting to snow.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I was walking when it started to snow.** (when)",
    },
    {
      id: "68-mc-7",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"Biz beklerken onlar gülüyordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They were laughs while we were waiting.",
        "They were laughing while we were waiting.",
        "They were laugh while we were waiting.",
        "They were laughing while we were wait.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They were laughing while we were waiting.** (iki Continuous)",
    },
    {
      id: "68-mc-8",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt: '"I walked to work yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Biz beklerken onlar gülüyordu.",
        "Alarm çaldığında ne yapıyordun?",
        "O yemek yaparken o masayı kurdu.",
        "Dün işe yürüdüm.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Dün işe yürüdüm.**",
      speakText: "I walked to work yesterday.",
    },
    {
      id: "68-mc-9",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He broke his arm while he _____.** ("Kayak yaparken kolunu kırdı.")',
      options: ["was skiing", "been skiing", "were skiing", "be skiing"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was skiing**: He broke his arm while he was skiing. (kısa + uzun)",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "68-mc-10",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt: '"Dün işe yürüdüm." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I walked to work yesterday.",
        "What were you doing when the alarm went off?",
        "I walking to work yesterday.",
        "I walk to work yesterday.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **I walked to work yesterday.** (Past Simple)",
    },
    {
      id: "68-mc-11",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What were you doing when the alarm _____?** ("Alarm çaldığında ne yapıyordun?")',
      options: ["went into", "went off", "went out", "went on"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **went off**: What were you doing when the alarm went off? (soru)",
      speakText: "What were you doing when the alarm went off?",
    },
    {
      id: "68-mc-12",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"While she was cooking, he set the table." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kayak yaparken kolunu kırdı.",
        "Alarm çaldığında ne yapıyordun?",
        "O yemek yaparken o masayı kurdu.",
        "Dün işe yürüdüm.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **O yemek yaparken o masayı kurdu.**",
      speakText: "While she was cooking, he set the table.",
    },
    {
      id: "68-mc-13",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"I was walking when it started to snow." ifadesinin Türkçesi hangisidir?',
      options: [
        "Biz beklerken onlar gülüyordu.",
        "Kayak yaparken kolunu kırdı.",
        "Alarm çaldığında ne yapıyordun?",
        "Kar yağmaya başladığında yürüyordum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kar yağmaya başladığında yürüyordum.**",
      speakText: "I was walking when it started to snow.",
    },
    {
      id: "68-mc-14",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"He broke his arm while he was skiing." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kayak yaparken kolunu kırdı.",
        "Dün işe yürüdüm.",
        "Kar yağmaya başladığında yürüyordum.",
        "Biz beklerken onlar gülüyordu.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kayak yaparken kolunu kırdı.**",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "68-mc-15",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"They were laughing while we were waiting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Alarm çaldığında ne yapıyordun?",
        "Biz beklerken onlar gülüyordu.",
        "O yemek yaparken o masayı kurdu.",
        "Dün işe yürüdüm.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Biz beklerken onlar gülüyordu.**",
      speakText: "They were laughing while we were waiting.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "68-fb-1",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (laugh) while we were waiting.** ("Biz beklerken onlar gülüyordu.")',
      answer: "were laughing",
      acceptedAnswers: ["were laughing"],
      explanation:
        "Doğru cevap **were laughing**: They were laughing while we were waiting. (iki Continuous)",
      speakText: "They were laughing while we were waiting.",
    },
    {
      id: "68-fb-2",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I was walking when it _____ (start) to snow.** ("Kar yağmaya başladığında yürüyordum.")',
      answer: "started",
      acceptedAnswers: ["started"],
      explanation:
        "Doğru cevap **started**: I was walking when it started to snow. (when)",
      speakText: "I was walking when it started to snow.",
    },
    {
      id: "68-fb-3",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What were you doing when the alarm _____ (go)?** ("Alarm çaldığında ne yapıyordun?")',
      answer: "went off",
      acceptedAnswers: ["went off"],
      explanation:
        "Doğru cevap **went off**: What were you doing when the alarm went off? (soru)",
      speakText: "What were you doing when the alarm went off?",
    },
    {
      id: "68-fb-4",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (break) his arm while he was skiing.** ("Kayak yaparken kolunu kırdı.")',
      answer: "broke",
      acceptedAnswers: ["broke"],
      explanation:
        "Doğru cevap **broke**: He broke his arm while he was skiing. (kısa + uzun)",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "68-fb-5",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They were laughing _____ we were waiting.** ("Biz beklerken onlar gülüyordu.")',
      answer: "while",
      acceptedAnswers: ["while"],
      explanation:
        "Doğru cevap **while**: They were laughing while we were waiting. (iki Continuous)",
      speakText: "They were laughing while we were waiting.",
    },
    {
      id: "68-fb-6",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What _____ when the alarm went off?** ("Alarm çaldığında ne yapıyordun?")',
      answer: "were you doing",
      acceptedAnswers: ["were you doing"],
      explanation:
        "Doğru cevap **were you doing**: What were you doing when the alarm went off? (soru)",
      speakText: "What were you doing when the alarm went off?",
    },
    {
      id: "68-fb-7",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **While she _____ (cook), he set the table.** ("O yemek yaparken o masayı kurdu.")',
      answer: "was cooking",
      acceptedAnswers: ["was cooking"],
      explanation:
        "Doğru cevap **was cooking**: While she was cooking, he set the table. (while + Simple)",
      speakText: "While she was cooking, he set the table.",
    },
    {
      id: "68-fb-8",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They were laughing while we _____ (wait).** ("Biz beklerken onlar gülüyordu.")',
      answer: "were waiting",
      acceptedAnswers: ["were waiting"],
      explanation:
        "Doğru cevap **were waiting**: They were laughing while we were waiting. (iki Continuous)",
      speakText: "They were laughing while we were waiting.",
    },
    {
      id: "68-fb-9",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **While she was cooking, he _____ the table.** ("O yemek yaparken o masayı kurdu.")',
      answer: "set",
      acceptedAnswers: ["set"],
      explanation:
        "Doğru cevap **set**: While she was cooking, he set the table. (while + Simple)",
      speakText: "While she was cooking, he set the table.",
    },
    {
      id: "68-fb-10",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (walk) when it started to snow.** ("Kar yağmaya başladığında yürüyordum.")',
      answer: "was walking",
      acceptedAnswers: ["was walking"],
      explanation:
        "Doğru cevap **was walking**: I was walking when it started to snow. (when)",
      speakText: "I was walking when it started to snow.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "68-tf-1",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"I was walking when it starting to snow." cümlesi ("Kar yağmaya başladığında yürüyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **starting** yerine **started** gelmeli: I was walking when it started to snow.",
    },
    {
      id: "68-tf-2",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"They were laugh while we were waiting." cümlesi ("Biz beklerken onlar gülüyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were laugh** yerine **were laughing** gelmeli: They were laughing while we were waiting.",
    },
    {
      id: "68-tf-3",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"While she was cook, he set the table." cümlesi ("O yemek yaparken o masayı kurdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was cook** yerine **was cooking** gelmeli: While she was cooking, he set the table.",
    },
    {
      id: "68-tf-4",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"I was walking when it started to snow." cümlesi ("Kar yağmaya başladığında yürüyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I was walking when it started to snow.** (when)",
      speakText: "I was walking when it started to snow.",
    },
    {
      id: "68-tf-5",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"What were you doing when the alarm went off?" cümlesi ("Alarm çaldığında ne yapıyordun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What were you doing when the alarm went off?** (soru)",
      speakText: "What were you doing when the alarm went off?",
    },
    {
      id: "68-tf-6",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"He broke his arm while he were skiing." cümlesi ("Kayak yaparken kolunu kırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were skiing** yerine **was skiing** gelmeli: He broke his arm while he was skiing.",
    },
    {
      id: "68-tf-7",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"I walked to work yesterday." cümlesi ("Dün işe yürüdüm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I walked to work yesterday.** (Past Simple)",
      speakText: "I walked to work yesterday.",
    },
    {
      id: "68-tf-8",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"While she was cooking, he set the table." cümlesi ("O yemek yaparken o masayı kurdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **While she was cooking, he set the table.** (while + Simple)",
      speakText: "While she was cooking, he set the table.",
    },
  ],
  exercisesMatching: [
    {
      id: "68-match-1",
      subtopicId: "68-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
      ],
    },
    {
      id: "68-match-2",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
      ],
    },
    {
      id: "68-match-3",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
      ],
    },
    {
      id: "68-match-4",
      subtopicId: "68-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
      ],
    },
    {
      id: "68-match-5",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
      ],
    },
    {
      id: "68-match-6",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
      ],
    },
    {
      id: "68-match-7",
      subtopicId: "68-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
      ],
    },
    {
      id: "68-match-8",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
      ],
    },
    {
      id: "68-match-9",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
      ],
    },
    {
      id: "68-match-10",
      subtopicId: "68-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
      ],
    },
    {
      id: "68-match-11",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
      ],
    },
    {
      id: "68-match-12",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "I walked to work yesterday.",
          right: "Dün işe yürüdüm.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
      ],
    },
    {
      id: "68-match-13",
      subtopicId: "68-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
      ],
    },
    {
      id: "68-match-14",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I was walking when it started to snow.",
          right: "Kar yağmaya başladığında yürüyordum.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
      ],
    },
    {
      id: "68-match-15",
      subtopicId: "68-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They were laughing while we were waiting.",
          right: "Biz beklerken onlar gülüyordu.",
        },
        {
          left: "What were you doing when the alarm went off?",
          right: "Alarm çaldığında ne yapıyordun?",
        },
        {
          left: "While she was cooking, he set the table.",
          right: "O yemek yaparken o masayı kurdu.",
        },
        {
          left: "He broke his arm while he was skiing.",
          right: "Kayak yaparken kolunu kırdı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "68-cw-1",
      subtopicId: "68-1",
      type: "crossword",
      rows: 5,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'He _____ (break) his arm while he was skiing. ("Kayak yaparken kolunu kırdı.")',
          answer: "BROKE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'While she was cooking, he _____ the table. ("O yemek yaparken o masayı kurdu.")',
          answer: "SET",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I was walking when it _____ (start) to snow. ("Kar yağmaya başladığında yürüyordum.")',
          answer: "STARTED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I _____ (walk) to work yesterday. ("Dün işe yürüdüm.")',
          answer: "WALKED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '_____ she was cooking, he set the table. ("O yemek yaparken o masayı kurdu.")',
          answer: "WHILE",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "68-listen-1",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "While she was cooking, he set the table.",
      answer: "While she was cooking, he set the table.",
      acceptedAnswers: [
        "While she was cooking, he set the table.",
        "While she was cooking he set the table.",
        "While she was cooking, he set the table",
      ],
      explanation:
        'Duyulan cümle: **While she was cooking, he set the table.** ("O yemek yaparken o masayı kurdu.")',
    },
    {
      id: "68-listen-2",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What were you doing when the alarm went off?",
      answer: "What were you doing when the alarm went off?",
      acceptedAnswers: [
        "What were you doing when the alarm went off?",
        "What were you doing when the alarm went off",
      ],
      explanation:
        'Duyulan cümle: **What were you doing when the alarm went off?** ("Alarm çaldığında ne yapıyordun?")',
    },
    {
      id: "68-listen-3",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They were laughing while we were waiting.",
      answer: "They were laughing while we were waiting.",
      acceptedAnswers: [
        "They were laughing while we were waiting.",
        "They were laughing while we were waiting",
      ],
      explanation:
        'Duyulan cümle: **They were laughing while we were waiting.** ("Biz beklerken onlar gülüyordu.")',
    },
    {
      id: "68-listen-4",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I was walking when it started to snow.",
      answer: "I was walking when it started to snow.",
      acceptedAnswers: [
        "I was walking when it started to snow.",
        "I was walking when it started to snow",
      ],
      explanation:
        'Duyulan cümle: **I was walking when it started to snow.** ("Kar yağmaya başladığında yürüyordum.")',
    },
  ],
  test: [
    {
      id: "test-68-mc-1",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"Kayak yaparken kolunu kırdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He broke his arm while he was skiing.",
        "He breaked his arm while he was skiing.",
        "He broke his arm while he be skiing.",
        "He broken his arm while he was skiing.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He broke his arm while he was skiing.** (kısa + uzun)",
    },
    {
      id: "test-68-mc-2",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What _____ when the alarm went off?** ("Alarm çaldığında ne yapıyordun?")',
      options: [
        "were you doing",
        "be you doing",
        "were your doing",
        "was you doing",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **were you doing**: What were you doing when the alarm went off? (soru)",
      speakText: "What were you doing when the alarm went off?",
    },
    {
      id: "test-68-mc-3",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ his arm while he was skiing.** ("Kayak yaparken kolunu kırdı.")',
      options: ["broken", "breaked", "breaking", "broke"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **broke**: He broke his arm while he was skiing. (kısa + uzun)",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "test-68-mc-4",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"O yemek yaparken o masayı kurdu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "While she was cooks, he set the table.",
        "While she was cook, he set the table.",
        "While she was cooking, he set the table.",
        "I was walking when it started to snow.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **While she was cooking, he set the table.** (while + Simple)",
    },
    {
      id: "test-68-mc-5",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **While she _____, he set the table.** ("O yemek yaparken o masayı kurdu.")',
      options: ["was cook", "was cooking", "were cooking", "was cooks"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **was cooking**: While she was cooking, he set the table. (while + Simple)",
      speakText: "While she was cooking, he set the table.",
    },
    {
      id: "test-68-mc-6",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ while we were waiting.** ("Biz beklerken onlar gülüyordu.")',
      options: ["were laughs", "were laugh", "was laughing", "were laughing"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **were laughing**: They were laughing while we were waiting. (iki Continuous)",
      speakText: "They were laughing while we were waiting.",
    },
    {
      id: "test-68-mc-7",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They were laughing while we _____.** ("Biz beklerken onlar gülüyordu.")',
      options: ["were waits", "were waiting", "were wait", "was waiting"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **were waiting**: They were laughing while we were waiting. (iki Continuous)",
      speakText: "They were laughing while we were waiting.",
    },
    {
      id: "test-68-fb-1",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He broke his arm while he _____.** ("Kayak yaparken kolunu kırdı.")',
      answer: "was skiing",
      acceptedAnswers: ["was skiing"],
      explanation:
        "Doğru cevap **was skiing**: He broke his arm while he was skiing. (kısa + uzun)",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "test-68-fb-2",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (walk) to work yesterday.** ("Dün işe yürüdüm.")',
      answer: "walked",
      acceptedAnswers: ["walked"],
      explanation:
        "Doğru cevap **walked**: I walked to work yesterday. (Past Simple)",
      speakText: "I walked to work yesterday.",
    },
    {
      id: "test-68-fb-3",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ she was cooking, he set the table.** ("O yemek yaparken o masayı kurdu.")',
      answer: "While",
      acceptedAnswers: ["While"],
      explanation:
        "Doğru cevap **While**: While she was cooking, he set the table. (while + Simple)",
      speakText: "While she was cooking, he set the table.",
    },
    {
      id: "test-68-fb-4",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He broke his arm _____ he was skiing.** ("Kayak yaparken kolunu kırdı.")',
      answer: "while",
      acceptedAnswers: ["while"],
      explanation:
        "Doğru cevap **while**: He broke his arm while he was skiing. (kısa + uzun)",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "test-68-tf-1",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"They were laughing while we were waiting." cümlesi ("Biz beklerken onlar gülüyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They were laughing while we were waiting.** (iki Continuous)",
      speakText: "They were laughing while we were waiting.",
    },
    {
      id: "test-68-tf-2",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"I walking to work yesterday." cümlesi ("Dün işe yürüdüm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **walking** yerine **walked** gelmeli: I walked to work yesterday.",
    },
    {
      id: "test-68-tf-3",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"He broke his arm while he was skiing." cümlesi ("Kayak yaparken kolunu kırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He broke his arm while he was skiing.** (kısa + uzun)",
      speakText: "He broke his arm while he was skiing.",
    },
    {
      id: "test-68-tf-4",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"What were you doing when the alarm went on?" cümlesi ("Alarm çaldığında ne yapıyordun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **went on** yerine **went off** gelmeli: What were you doing when the alarm went off?",
    },
    {
      id: "test-68-listen-1",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He broke his arm while he was skiing.",
      answer: "He broke his arm while he was skiing.",
      acceptedAnswers: [
        "He broke his arm while he was skiing.",
        "He broke his arm while he was skiing",
      ],
      explanation:
        'Duyulan cümle: **He broke his arm while he was skiing.** ("Kayak yaparken kolunu kırdı.")',
    },
    {
      id: "test-68-listen-2",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I walked to work yesterday.",
      answer: "I walked to work yesterday.",
      acceptedAnswers: [
        "I walked to work yesterday.",
        "I walked to work yesterday",
      ],
      explanation:
        'Duyulan cümle: **I walked to work yesterday.** ("Dün işe yürüdüm.")',
    },
  ],
};
