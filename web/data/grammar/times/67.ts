import type { TopicContent } from "@/data/grammar/types";

export const topicContent67: TopicContent = {
  topicId: "67",
  level: "B1",
  title: "Geçmişte Devam Eden Zaman",
  titleEng: "Past Continuous",
  titleEx: "Was / Were + V-ing, While, When",
  intro:
    "**Past Continuous**, geçmişte belirli bir anda sürmekte olan eylemi anlatır ve Türkçedeki **-yordu** ekine karşılık gelir: **\\I was sleeping at midnight.\\** Kalıbı **\\was / were\\** + fiil + **\\-ing\\** şeklindedir. **\\While\\** sürmekte olan eylemi, **\\when\\** çoğunlukla araya giren kısa olayı tanıtır: **\\I was cooking when the phone rang.\\** Hikâyelerde arka planı ve atmosferi bu zaman kurar.",
  testIntro:
    "Bu test, **Geçmişte Devam Eden Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **15 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "67-1",
        title: "Geçmişte Devam Eden Zaman",
        titleEn: "Past Continuous",
        paragraphs: [
          "**\\Past Continuous\\**: **\\was/were + V-ing\\**. Geçmişte bir an veya süre içinde «o sırada oluyordu»: **\\I was cooking at seven.\\**",
          "**\\When\\** ile kesişen olaylarda uzun eylem **\\Continuous\\**, kısa kesen eylem **\\Past Simple\\**: **\\I was sleeping when the phone rang.\\**",
          "**\\While\\** genelde iki paralel **\\Continuous\\** eylemi bağlar: **\\While I was walking, it started to rain.\\**",
          "Dün akşamını anlat: bir **\\Past Continuous\\** arka plan, bir **\\Past Simple\\** kesen olay kullan.",
        ],
        examplesTitle: "Past Continuous örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\was watching\\ TV at nine.",
            tr: "Saat dokuzda televizyon izliyordum.",
            note: "belirli an",
          },
          {
            en: "They \\were playing\\ in the garden.",
            tr: "Bahçede oynuyorlardı.",
            note: "were + V-ing",
          },
          {
            en: "She \\was studying\\ while he \\was cooking\\.",
            tr: "O yemek yaparken o ders çalışıyordu.",
            note: "while",
          },
          {
            en: "I \\was sleeping\\ when you \\called\\.",
            tr: "Aradığında uyuyordum.",
            note: "when + Past Simple",
          },
          {
            en: "It \\was raining\\ all morning.",
            tr: "Bütün sabah yağmur yağıyordu.",
            note: "süre",
          },
          {
            en: "What \\were you doing\\ at midnight?",
            tr: "Gece yarısı ne yapıyordun?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "67-mc-1",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"They were playing in the garden." ifadesinin Türkçesi hangisidir?',
      options: [
        "Saat dokuzda televizyon izliyordum.",
        "Bahçede oynuyorlardı.",
        "Aradığında uyuyordum.",
        "Gece yarısı ne yapıyordun?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bahçede oynuyorlardı.**",
      speakText: "They were playing in the garden.",
    },
    {
      id: "67-mc-2",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"O yemek yaparken o ders çalışıyordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She was studies while he was cooking.",
        "She was studying while he was cook.",
        "She was studying while he was cooking.",
        "She was study while he was cooking.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She was studying while he was cooking.** (while)",
    },
    {
      id: "67-mc-3",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ while he was cooking.** ("O yemek yaparken o ders çalışıyordu.")',
      options: ["were studying", "was studies", "was study", "was studying"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was studying**: She was studying while he was cooking. (while)",
      speakText: "She was studying while he was cooking.",
    },
    {
      id: "67-mc-4",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt: '"I was watching TV at nine." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gece yarısı ne yapıyordun?",
        "Bütün sabah yağmur yağıyordu.",
        "Saat dokuzda televizyon izliyordum.",
        "O yemek yaparken o ders çalışıyordu.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Saat dokuzda televizyon izliyordum.**",
      speakText: "I was watching TV at nine.",
    },
    {
      id: "67-mc-5",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt: '"It was raining all morning." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gece yarısı ne yapıyordun?",
        "O yemek yaparken o ders çalışıyordu.",
        "Bütün sabah yağmur yağıyordu.",
        "Aradığında uyuyordum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bütün sabah yağmur yağıyordu.**",
      speakText: "It was raining all morning.",
    },
    {
      id: "67-mc-6",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ when you called.** ("Aradığında uyuyordum.")',
      options: ["were sleeping", "was sleeps", "was sleeping", "was sleep"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **was sleeping**: I was sleeping when you called. (when + Past Simple)",
      speakText: "I was sleeping when you called.",
    },
    {
      id: "67-mc-7",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"I was sleeping when you called." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün sabah yağmur yağıyordu.",
        "Aradığında uyuyordum.",
        "Bahçede oynuyorlardı.",
        "Saat dokuzda televizyon izliyordum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Aradığında uyuyordum.**",
      speakText: "I was sleeping when you called.",
    },
    {
      id: "67-mc-8",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"Gece yarısı ne yapıyordun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What was you doing at midnight?",
        "What were your doing at midnight?",
        "What were you doing at midnight?",
        "I was watching TV at nine.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **What were you doing at midnight?** (soru)",
    },
    {
      id: "67-mc-9",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"She was studying while he was cooking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün sabah yağmur yağıyordu.",
        "Gece yarısı ne yapıyordun?",
        "Bahçede oynuyorlardı.",
        "O yemek yaparken o ders çalışıyordu.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **O yemek yaparken o ders çalışıyordu.**",
      speakText: "She was studying while he was cooking.",
    },
    {
      id: "67-mc-10",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What _____ at midnight?** ("Gece yarısı ne yapıyordun?")',
      options: [
        "was you doing",
        "were your doing",
        "were you doing",
        "be you doing",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **were you doing**: What were you doing at midnight? (soru)",
      speakText: "What were you doing at midnight?",
    },
    {
      id: "67-mc-11",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"Saat dokuzda televizyon izliyordum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I was watching TV at nine.",
        "I was watch TV at nine.",
        "It was raining all morning.",
        "I was watches TV at nine.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **I was watching TV at nine.** (belirli an)",
    },
    {
      id: "67-mc-12",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"What were you doing at midnight?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bahçede oynuyorlardı.",
        "Bütün sabah yağmur yağıyordu.",
        "O yemek yaparken o ders çalışıyordu.",
        "Gece yarısı ne yapıyordun?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Gece yarısı ne yapıyordun?**",
      speakText: "What were you doing at midnight?",
    },
    {
      id: "67-mc-13",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"Aradığında uyuyordum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I was sleeping when you call.",
        "I was sleeps when you called.",
        "I was sleeping when you calling.",
        "I was sleeping when you called.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I was sleeping when you called.** (when + Past Simple)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "67-fb-1",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (play) in the garden.** ("Bahçede oynuyorlardı.")',
      answer: "were playing",
      acceptedAnswers: ["were playing"],
      explanation:
        "Doğru cevap **were playing**: They were playing in the garden. (were + V-ing)",
      speakText: "They were playing in the garden.",
    },
    {
      id: "67-fb-2",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (study) while he was cooking.** ("O yemek yaparken o ders çalışıyordu.")',
      answer: "was studying",
      acceptedAnswers: ["was studying"],
      explanation:
        "Doğru cevap **was studying**: She was studying while he was cooking. (while)",
      speakText: "She was studying while he was cooking.",
    },
    {
      id: "67-fb-3",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I was sleeping when you _____ (call).** ("Aradığında uyuyordum.")',
      answer: "called",
      acceptedAnswers: ["called"],
      explanation:
        "Doğru cevap **called**: I was sleeping when you called. (when + Past Simple)",
      speakText: "I was sleeping when you called.",
    },
    {
      id: "67-fb-4",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What _____ at midnight?** ("Gece yarısı ne yapıyordun?")',
      answer: "were you doing",
      acceptedAnswers: ["were you doing"],
      explanation:
        "Doğru cevap **were you doing**: What were you doing at midnight? (soru)",
      speakText: "What were you doing at midnight?",
    },
    {
      id: "67-fb-5",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (watch) TV at nine.** ("Saat dokuzda televizyon izliyordum.")',
      answer: "was watching",
      acceptedAnswers: ["was watching"],
      explanation:
        "Doğru cevap **was watching**: I was watching TV at nine. (belirli an)",
      speakText: "I was watching TV at nine.",
    },
    {
      id: "67-fb-6",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She was studying while he _____ (cook).** ("O yemek yaparken o ders çalışıyordu.")',
      answer: "was cooking",
      acceptedAnswers: ["was cooking"],
      explanation:
        "Doğru cevap **was cooking**: She was studying while he was cooking. (while)",
      speakText: "She was studying while he was cooking.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "67-tf-1",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"She was studying while he was cook." cümlesi ("O yemek yaparken o ders çalışıyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was cook** yerine **was cooking** gelmeli: She was studying while he was cooking.",
    },
    {
      id: "67-tf-2",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"I was sleeping when you calling." cümlesi ("Aradığında uyuyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **calling** yerine **called** gelmeli: I was sleeping when you called.",
    },
    {
      id: "67-tf-3",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"It was raining all morning." cümlesi ("Bütün sabah yağmur yağıyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It was raining all morning.** (süre)",
      speakText: "It was raining all morning.",
    },
    {
      id: "67-tf-4",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"I was watch TV at nine." cümlesi ("Saat dokuzda televizyon izliyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was watch** yerine **was watching** gelmeli: I was watching TV at nine.",
    },
    {
      id: "67-tf-5",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"What was you doing at midnight?" cümlesi ("Gece yarısı ne yapıyordun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was you doing** yerine **were you doing** gelmeli: What were you doing at midnight?",
    },
    {
      id: "67-tf-6",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"It was rain all morning." cümlesi ("Bütün sabah yağmur yağıyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was rain** yerine **was raining** gelmeli: It was raining all morning.",
    },
    {
      id: "67-tf-7",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"I was watching TV at nine." cümlesi ("Saat dokuzda televizyon izliyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I was watching TV at nine.** (belirli an)",
      speakText: "I was watching TV at nine.",
    },
    {
      id: "67-tf-8",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"They were playing in the garden." cümlesi ("Bahçede oynuyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They were playing in the garden.** (were + V-ing)",
      speakText: "They were playing in the garden.",
    },
  ],
  exercisesMatching: [
    {
      id: "67-match-1",
      subtopicId: "67-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
      ],
    },
    {
      id: "67-match-2",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
      ],
    },
    {
      id: "67-match-3",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
      ],
    },
    {
      id: "67-match-4",
      subtopicId: "67-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
      ],
    },
    {
      id: "67-match-5",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
      ],
    },
    {
      id: "67-match-6",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
      ],
    },
    {
      id: "67-match-7",
      subtopicId: "67-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
      ],
    },
    {
      id: "67-match-8",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
      ],
    },
    {
      id: "67-match-9",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
      ],
    },
    {
      id: "67-match-10",
      subtopicId: "67-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
      ],
    },
    {
      id: "67-match-11",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
      ],
    },
    {
      id: "67-match-12",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "What were you doing at midnight?",
          right: "Gece yarısı ne yapıyordun?",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
      ],
    },
    {
      id: "67-match-13",
      subtopicId: "67-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
      ],
    },
    {
      id: "67-match-14",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "They were playing in the garden.",
          right: "Bahçede oynuyorlardı.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
      ],
    },
    {
      id: "67-match-15",
      subtopicId: "67-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was raining all morning.",
          right: "Bütün sabah yağmur yağıyordu.",
        },
        {
          left: "I was sleeping when you called.",
          right: "Aradığında uyuyordum.",
        },
        {
          left: "I was watching TV at nine.",
          right: "Saat dokuzda televizyon izliyordum.",
        },
        {
          left: "She was studying while he was cooking.",
          right: "O yemek yaparken o ders çalışıyordu.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "67-listen-1",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "They were playing in the garden.",
      answer: "They were playing in the garden.",
      acceptedAnswers: [
        "They were playing in the garden.",
        "They were playing in the garden",
      ],
      explanation:
        'Duyulan cümle: **They were playing in the garden.** ("Bahçede oynuyorlardı.")',
    },
    {
      id: "67-listen-2",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I was sleeping when you called.",
      answer: "I was sleeping when you called.",
      acceptedAnswers: [
        "I was sleeping when you called.",
        "I was sleeping when you called",
      ],
      explanation:
        'Duyulan cümle: **I was sleeping when you called.** ("Aradığında uyuyordum.")',
    },
    {
      id: "67-listen-3",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I was watching TV at nine.",
      answer: "I was watching TV at nine.",
      acceptedAnswers: [
        "I was watching TV at nine.",
        "I was watching TV at nine",
      ],
      explanation:
        'Duyulan cümle: **I was watching TV at nine.** ("Saat dokuzda televizyon izliyordum.")',
    },
    {
      id: "67-listen-4",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She was studying while he was cooking.",
      answer: "She was studying while he was cooking.",
      acceptedAnswers: [
        "She was studying while he was cooking.",
        "She was studying while he was cooking",
      ],
      explanation:
        'Duyulan cümle: **She was studying while he was cooking.** ("O yemek yaparken o ders çalışıyordu.")',
    },
  ],
  test: [
    {
      id: "test-67-mc-1",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ TV at nine.** ("Saat dokuzda televizyon izliyordum.")',
      options: ["was watches", "was watch", "were watching", "was watching"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was watching**: I was watching TV at nine. (belirli an)",
      speakText: "I was watching TV at nine.",
    },
    {
      id: "test-67-mc-2",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"Bahçede oynuyorlardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They were play in the garden.",
        "They were playing in the garden.",
        "What were you doing at midnight?",
        "They were plays in the garden.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They were playing in the garden.** (were + V-ing)",
    },
    {
      id: "test-67-mc-3",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ all morning.** ("Bütün sabah yağmur yağıyordu.")',
      options: ["was rain", "was raining", "was rains", "were raining"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **was raining**: It was raining all morning. (süre)",
      speakText: "It was raining all morning.",
    },
    {
      id: "test-67-mc-4",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        '"Bütün sabah yağmur yağıyordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It was raining all morning.",
        "It was rain all morning.",
        "I was sleeping when you called.",
        "It was rains all morning.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **It was raining all morning.** (süre)",
    },
    {
      id: "test-67-mc-5",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She was studying while he _____.** ("O yemek yaparken o ders çalışıyordu.")',
      options: ["was cook", "was cooks", "were cooking", "was cooking"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was cooking**: She was studying while he was cooking. (while)",
      speakText: "She was studying while he was cooking.",
    },
    {
      id: "test-67-mc-6",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ in the garden.** ("Bahçede oynuyorlardı.")',
      options: ["were plays", "were playing", "was playing", "were play"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **were playing**: They were playing in the garden. (were + V-ing)",
      speakText: "They were playing in the garden.",
    },
    {
      id: "test-67-mc-7",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I was sleeping when you _____.** ("Aradığında uyuyordum.")',
      options: ["call", "called", "calling"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **called**: I was sleeping when you called. (when + Past Simple)",
      speakText: "I was sleeping when you called.",
    },
    {
      id: "test-67-fb-1",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (sleep) when you called.** ("Aradığında uyuyordum.")',
      answer: "was sleeping",
      acceptedAnswers: ["was sleeping"],
      explanation:
        "Doğru cevap **was sleeping**: I was sleeping when you called. (when + Past Simple)",
      speakText: "I was sleeping when you called.",
    },
    {
      id: "test-67-fb-2",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (rain) all morning.** ("Bütün sabah yağmur yağıyordu.")',
      answer: "was raining",
      acceptedAnswers: ["was raining"],
      explanation:
        "Doğru cevap **was raining**: It was raining all morning. (süre)",
      speakText: "It was raining all morning.",
    },
    {
      id: "test-67-tf-1",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"What were you doing at midnight?" cümlesi ("Gece yarısı ne yapıyordun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **What were you doing at midnight?** (soru)",
      speakText: "What were you doing at midnight?",
    },
    {
      id: "test-67-tf-2",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"She was studying while he was cooking." cümlesi ("O yemek yaparken o ders çalışıyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She was studying while he was cooking.** (while)",
      speakText: "She was studying while he was cooking.",
    },
    {
      id: "test-67-tf-3",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"I was sleeping when you called." cümlesi ("Aradığında uyuyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I was sleeping when you called.** (when + Past Simple)",
      speakText: "I was sleeping when you called.",
    },
    {
      id: "test-67-tf-4",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"They were play in the garden." cümlesi ("Bahçede oynuyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were play** yerine **were playing** gelmeli: They were playing in the garden.",
    },
    {
      id: "test-67-listen-1",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What were you doing at midnight?",
      answer: "What were you doing at midnight?",
      acceptedAnswers: [
        "What were you doing at midnight?",
        "What were you doing at midnight",
      ],
      explanation:
        'Duyulan cümle: **What were you doing at midnight?** ("Gece yarısı ne yapıyordun?")',
    },
    {
      id: "test-67-listen-2",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It was raining all morning.",
      answer: "It was raining all morning.",
      acceptedAnswers: [
        "It was raining all morning.",
        "It was raining all morning",
      ],
      explanation:
        'Duyulan cümle: **It was raining all morning.** ("Bütün sabah yağmur yağıyordu.")',
    },
  ],
};
