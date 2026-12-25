import type { TopicContent } from "@/data/grammar/types";

export const topicContent66: TopicContent = {
  topicId: "66",
  level: "B1",
  title: "Present Perfect Simple vs Continuous",
  titleEng: "Present Perfect Simple vs Continuous",
  titleEx: "Have Done, Have Been Doing, How Long",
  intro:
    "**Present Perfect Simple** sonuca ve miktara, **Continuous** ise sürece ve süreye odaklanır: **\\I have written three emails.\\** ne kadar iş bittiğini, **\\I have been writing emails all morning.\\** zamanın neyle geçtiğini anlatır. **\\How many\\** genellikle ilkini, **\\how long\\** çoğunlukla ikincisini çağırır. **\\Know\\** ve **\\like\\** gibi durum fiilleri ise süre belirtilse bile Simple biçimde kalır: **\\I have known her for years.\\**",
  testIntro:
    "Bu test, **Present Perfect Simple vs Continuous** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "66-1",
        title: "Present Perfect Simple vs Continuous",
        titleEn: "Present Perfect Simple vs Continuous",
        paragraphs: [
          "**\\Simple\\** (*have done*) tamamlanan iş veya sayılabilir sonuç: **\\I have written five emails.\\** **\\Continuous\\** (*have been doing*) süreci veya geçen süreyi vurgular: **\\I have been writing emails all morning.\\**",
          "**\\How long\\** çoğu zaman **\\Continuous\\** ile gelir: **\\How long have you been living here?\\** Tekrarlanan veya kalıcı durumda bazen **\\Simple\\** de mümkündür: **\\I have lived here for ten years.\\**",
          "Aynı fiille iki zamanı karşılaştır: bitmiş iş → **\\Simple\\**; devam eden veya yorucu süreç → **\\Continuous\\**.",
          "«Ne kadar süredir…?» anlamında iki soru kur: biri **\\Simple\\**, biri **\\Continuous\\**; cevaplarını yaz.",
        ],
        examplesTitle: "Simple vs Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\have read\\ the whole book.",
            tr: "Kitabın tamamını okudum.",
            note: "tamamlanan iş",
          },
          {
            en: "I \\have been reading\\ all day.",
            tr: "Bütün gün okuyorum.",
            note: "süren süreç",
          },
          {
            en: "She \\has painted\\ three rooms.",
            tr: "Üç odayı boyadı.",
            note: "sayılabilir sonuç",
          },
          {
            en: "She \\has been painting\\ the kitchen.",
            tr: "Mutfağı boyuyor (bir süredir).",
            note: "devam eden iş",
          },
          {
            en: "\\How long have you known\\ Ömer?",
            tr: "Ömer'i ne kadar zamandır tanıyorsun?",
            note: "Simple + know",
          },
          {
            en: "\\How long have you been studying\\?",
            tr: "Ne kadar süredir ders çalışıyorsun?",
            note: "Continuous",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "66-mc-1",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt: '"Üç odayı boyadı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has painted three rooms.",
        "I have been reading all day.",
        "She has paint three rooms.",
        "She has painting three rooms.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She has painted three rooms.** (sayılabilir sonuç)",
    },
    {
      id: "66-mc-2",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt: '"I have been reading all day." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün gün okuyorum.",
        "Kitabın tamamını okudum.",
        "Üç odayı boyadı.",
        "Mutfağı boyuyor (bir süredir).",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bütün gün okuyorum.**",
      speakText: "I have been reading all day.",
    },
    {
      id: "66-mc-3",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt: '"She has painted three rooms." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mutfağı boyuyor (bir süredir).",
        "Ne kadar süredir ders çalışıyorsun?",
        "Ömer'i ne kadar zamandır tanıyorsun?",
        "Üç odayı boyadı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üç odayı boyadı.**",
      speakText: "She has painted three rooms.",
    },
    {
      id: "66-mc-4",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"She has been painting the kitchen." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mutfağı boyuyor (bir süredir).",
        "Ömer'i ne kadar zamandır tanıyorsun?",
        "Ne kadar süredir ders çalışıyorsun?",
        "Kitabın tamamını okudum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Mutfağı boyuyor (bir süredir).**",
      speakText: "She has been painting the kitchen.",
    },
    {
      id: "66-mc-5",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt: '"I have read the whole book." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç odayı boyadı.",
        "Kitabın tamamını okudum.",
        "Bütün gün okuyorum.",
        "Ne kadar süredir ders çalışıyorsun?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Kitabın tamamını okudum.**",
      speakText: "I have read the whole book.",
    },
    {
      id: "66-mc-6",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"Mutfağı boyuyor (bir süredir)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has painted three rooms.",
        "She has been painting the kitchen.",
        "She has been paint the kitchen.",
        "She has been paints the kitchen.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She has been painting the kitchen.** (devam eden iş)",
    },
    {
      id: "66-mc-7",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ all day.** ("Bütün gün okuyorum.")',
      options: [
        "has been reading",
        "have been read",
        "have been reads",
        "have been reading",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **have been reading**: I have been reading all day. (süren süreç)",
      speakText: "I have been reading all day.",
    },
    {
      id: "66-mc-8",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"How long have you been studying?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne kadar süredir ders çalışıyorsun?",
        "Kitabın tamamını okudum.",
        "Bütün gün okuyorum.",
        "Ömer'i ne kadar zamandır tanıyorsun?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ne kadar süredir ders çalışıyorsun?**",
      speakText: "How long have you been studying?",
    },
    {
      id: "66-mc-9",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt: '"How long have you known Ömer?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Mutfağı boyuyor (bir süredir).",
        "Ömer'i ne kadar zamandır tanıyorsun?",
        "Kitabın tamamını okudum.",
        "Ne kadar süredir ders çalışıyorsun?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ömer'i ne kadar zamandır tanıyorsun?**",
      speakText: "How long have you known Ömer?",
    },
    {
      id: "66-mc-10",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt: '"Bütün gün okuyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have been read all day.",
        "I have been reading all day.",
        "I have been reads all day.",
        "How long have you been studying?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I have been reading all day.** (süren süreç)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "66-fb-1",
      subtopicId: "66-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (read) the whole book.** ("Kitabın tamamını okudum.")',
      answer: "have read",
      acceptedAnswers: ["have read"],
      explanation:
        "Doğru cevap **have read**: I have read the whole book. (tamamlanan iş)",
      speakText: "I have read the whole book.",
    },
    {
      id: "66-fb-2",
      subtopicId: "66-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (paint) three rooms.** ("Üç odayı boyadı.")',
      answer: "has painted",
      acceptedAnswers: ["has painted"],
      explanation:
        "Doğru cevap **has painted**: She has painted three rooms. (sayılabilir sonuç)",
      speakText: "She has painted three rooms.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "66-tf-1",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"She has painted three rooms." cümlesi ("Üç odayı boyadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She has painted three rooms.** (sayılabilir sonuç)",
      speakText: "She has painted three rooms.",
    },
    {
      id: "66-tf-2",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"I has read the whole book." cümlesi ("Kitabın tamamını okudum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has read** yerine **have read** gelmeli: I have read the whole book.",
    },
    {
      id: "66-tf-3",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"I have been read all day." cümlesi ("Bütün gün okuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have been read** yerine **have been reading** gelmeli: I have been reading all day.",
    },
    {
      id: "66-tf-4",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"She has been painting the kitchen." cümlesi ("Mutfağı boyuyor (bir süredir).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She has been painting the kitchen.** (devam eden iş)",
      speakText: "She has been painting the kitchen.",
    },
    {
      id: "66-tf-5",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"How long have you known Ömer?" cümlesi ("Ömer\'i ne kadar zamandır tanıyorsun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **How long have you known Ömer?** (Simple + know)",
      speakText: "How long have you known Ömer?",
    },
    {
      id: "66-tf-6",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"She has paint three rooms." cümlesi ("Üç odayı boyadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has paint** yerine **has painted** gelmeli: She has painted three rooms.",
    },
    {
      id: "66-tf-7",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"She has been paint the kitchen." cümlesi ("Mutfağı boyuyor (bir süredir).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has been paint** yerine **has been painting** gelmeli: She has been painting the kitchen.",
    },
  ],
  exercisesMatching: [
    {
      id: "66-match-1",
      subtopicId: "66-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
      ],
    },
    {
      id: "66-match-2",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
      ],
    },
    {
      id: "66-match-3",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
      ],
    },
    {
      id: "66-match-4",
      subtopicId: "66-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
      ],
    },
    {
      id: "66-match-5",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
      ],
    },
    {
      id: "66-match-6",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
      ],
    },
    {
      id: "66-match-7",
      subtopicId: "66-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
      ],
    },
    {
      id: "66-match-8",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
      ],
    },
    {
      id: "66-match-9",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
      ],
    },
    {
      id: "66-match-10",
      subtopicId: "66-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
      ],
    },
    {
      id: "66-match-11",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
      ],
    },
    {
      id: "66-match-12",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
      ],
    },
    {
      id: "66-match-13",
      subtopicId: "66-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
      ],
    },
    {
      id: "66-match-14",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
        {
          left: "She has painted three rooms.",
          right: "Üç odayı boyadı.",
        },
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "I have read the whole book.",
          right: "Kitabın tamamını okudum.",
        },
      ],
    },
    {
      id: "66-match-15",
      subtopicId: "66-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "How long have you known Ömer?",
          right: "Ömer'i ne kadar zamandır tanıyorsun?",
        },
        {
          left: "I have been reading all day.",
          right: "Bütün gün okuyorum.",
        },
        {
          left: "How long have you been studying?",
          right: "Ne kadar süredir ders çalışıyorsun?",
        },
        {
          left: "She has been painting the kitchen.",
          right: "Mutfağı boyuyor (bir süredir).",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "66-listen-1",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She has been painting the kitchen.",
      answer: "She has been painting the kitchen.",
      acceptedAnswers: [
        "She has been painting the kitchen.",
        "She has been painting the kitchen",
      ],
      explanation:
        'Duyulan cümle: **She has been painting the kitchen.** ("Mutfağı boyuyor (bir süredir).")',
    },
    {
      id: "66-listen-2",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have read the whole book.",
      answer: "I have read the whole book.",
      acceptedAnswers: [
        "I have read the whole book.",
        "I have read the whole book",
        "I've read the whole book.",
        "I've read the whole book",
      ],
      explanation:
        'Duyulan cümle: **I have read the whole book.** ("Kitabın tamamını okudum.")',
    },
    {
      id: "66-listen-3",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "How long have you been studying?",
      answer: "How long have you been studying?",
      acceptedAnswers: [
        "How long have you been studying?",
        "How long have you been studying",
      ],
      explanation:
        'Duyulan cümle: **How long have you been studying?** ("Ne kadar süredir ders çalışıyorsun?")',
    },
    {
      id: "66-listen-4",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "How long have you known Ömer?",
      answer: "How long have you known Ömer?",
      acceptedAnswers: [
        "How long have you known Ömer?",
        "How long have you known Omer?",
        "How long have you known Ömer",
      ],
      explanation:
        'Duyulan cümle: **How long have you known Ömer?** ("Ömer\'i ne kadar zamandır tanıyorsun?")',
    },
  ],
  test: [
    {
      id: "test-66-mc-1",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"Kitabın tamamını okudum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I has read the whole book.",
        "I having read the whole book.",
        "How long have you known Ömer?",
        "I have read the whole book.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I have read the whole book.** (tamamlanan iş)",
    },
    {
      id: "test-66-mc-2",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ the kitchen.** ("Mutfağı boyuyor (bir süredir).")',
      options: [
        "has been paint",
        "have been painting",
        "has been painting",
        "has been paints",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **has been painting**: She has been painting the kitchen. (devam eden iş)",
      speakText: "She has been painting the kitchen.",
    },
    {
      id: "test-66-mc-3",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ three rooms.** ("Üç odayı boyadı.")',
      options: ["has painting", "has paint", "has painted", "have painted"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **has painted**: She has painted three rooms. (sayılabilir sonuç)",
      speakText: "She has painted three rooms.",
    },
    {
      id: "test-66-mc-4",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ the whole book.** ("Kitabın tamamını okudum.")',
      options: ["is read", "having read", "have read", "has read"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **have read**: I have read the whole book. (tamamlanan iş)",
      speakText: "I have read the whole book.",
    },
    {
      id: "test-66-fb-1",
      subtopicId: "66-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (paint) the kitchen.** ("Mutfağı boyuyor (bir süredir).")',
      answer: "has been painting",
      acceptedAnswers: ["has been painting"],
      explanation:
        "Doğru cevap **has been painting**: She has been painting the kitchen. (devam eden iş)",
      speakText: "She has been painting the kitchen.",
    },
    {
      id: "test-66-fb-2",
      subtopicId: "66-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (read) all day.** ("Bütün gün okuyorum.")',
      answer: "have been reading",
      acceptedAnswers: ["have been reading"],
      explanation:
        "Doğru cevap **have been reading**: I have been reading all day. (süren süreç)",
      speakText: "I have been reading all day.",
    },
    {
      id: "test-66-tf-1",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"How long have you been studying?" cümlesi ("Ne kadar süredir ders çalışıyorsun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **How long have you been studying?** (Continuous)",
      speakText: "How long have you been studying?",
    },
    {
      id: "test-66-tf-2",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"I have read the whole book." cümlesi ("Kitabın tamamını okudum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have read the whole book.** (tamamlanan iş)",
      speakText: "I have read the whole book.",
    },
    {
      id: "test-66-tf-3",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"I have been reading all day." cümlesi ("Bütün gün okuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have been reading all day.** (süren süreç)",
      speakText: "I have been reading all day.",
    },
    {
      id: "test-66-listen-1",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I have been reading all day.",
      answer: "I have been reading all day.",
      acceptedAnswers: [
        "I have been reading all day.",
        "I have been reading all day",
        "I've been reading all day.",
        "I've been reading all day",
      ],
      explanation:
        'Duyulan cümle: **I have been reading all day.** ("Bütün gün okuyorum.")',
    },
    {
      id: "test-66-listen-2",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She has painted three rooms.",
      answer: "She has painted three rooms.",
      acceptedAnswers: [
        "She has painted three rooms.",
        "She has painted three rooms",
      ],
      explanation:
        'Duyulan cümle: **She has painted three rooms.** ("Üç odayı boyadı.")',
    },
  ],
};
