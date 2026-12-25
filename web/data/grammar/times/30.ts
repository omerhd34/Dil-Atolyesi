import type { TopicContent } from "@/data/grammar/types";

export const topicContent30: TopicContent = {
  topicId: "30",
  level: "A2",
  title: "Di'li Geçmiş Zaman",
  titleEng: "Past Simple",
  titleEx: "Past Simple, Did, V2, Yesterday, Last Year",
  intro:
    "**Past Simple**, geçmişte olup bitmiş işleri anlatır ve Türkçedeki **-di** ekine karşılık gelir: **\\I watched a film yesterday.\\** Olumlu cümlede fiilin ikinci hâli (**V2**) kullanılır. Olumsuz ve soru cümlelerinde geçmiş anlamını **\\did\\** taşıdığı için fiil yalın hâline döner: **\\I didn't go.\\**, **\\Did you see it?\\** **\\Yesterday\\**, **\\last year\\** ve **\\two days ago\\** gibi ifadeler zamanı belirginleştirir.",
  testIntro:
    "Bu test, **Di'li Geçmiş Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **13 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (3), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "30-1",
        title: "Di'li Geçmiş Zaman",
        titleEn: "Past Simple",
        paragraphs: [
          "**Past Simple** geçmişte **bitmiş** eylemleri anlatır. Olumlu: **özne + V2**: **\\I visited Paris last year.\\** Düzenli fiillerde **\\-ed\\**; düzensizde V2 ezberlenir.",
          "Olumsuz ve soruda **\\did\\** yardımcı fiil gelir; asıl fiil **V1** kalır: **\\I didn't go.\\** **\\Did you see him?\\** — **\\Yes, I did.\\** **\\To be\\** geçmişi ayrı: **\\was / were\\**.",
          "Zaman ifadeleri: **\\yesterday\\**, **\\last week / month / year\\**, **\\two days ago\\**. Bunlar geçmiş zamanı işaret eder; şimdiki veya perfect ile karıştırma.",
          "Dünkü gününü beş cümleyle anlat; her cümlede V2 veya **\\did\\** yapısını kullan.",
        ],
        examplesTitle: "Past Simple",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\visited\\ my grandparents \\yesterday\\.",
            tr: "Dün büyükanne ve büyükbabamı ziyaret ettim.",
            note: "V2 + yesterday",
          },
          {
            en: "She \\didn't\\ \\call\\ me.",
            tr: "Beni aramadı.",
            note: "didn't + V1",
          },
          {
            en: "\\Did\\ they \\finish\\ the homework?",
            tr: "Ödevi bitirdiler mi?",
            note: "Did … V1?",
          },
          {
            en: "We \\were\\ at home \\last night\\.",
            tr: "Dün gece evdeydik.",
            note: "was/were",
          },
          {
            en: "He \\moved\\ here \\last year\\.",
            tr: "Geçen yıl buraya taşındı.",
            note: "last year",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "30-mc-1",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Beni aramadı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She didn't calls me.",
        "She didn't calling me.",
        "She don't call me.",
        "She didn't call me.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **She didn't call me.** (didn't + V1)",
    },
    {
      id: "30-mc-2",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ call me.** ("Beni aramadı.")',
      options: ["don't", "didn't", "doesn't", "wasn't"],
      correctIndex: 1,
      explanation: "Doğru cevap **didn't**: She didn't call me. (didn't + V1)",
      speakText: "She didn't call me.",
    },
    {
      id: "30-mc-3",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ at home last night.** ("Dün gece evdeydik.")',
      options: ["been", "were", "was", "be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **were**: We were at home last night. (was/were)",
      speakText: "We were at home last night.",
    },
    {
      id: "30-mc-4",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ they finish the homework?** ("Ödevi bitirdiler mi?")',
      options: ["Did", "Was", "Do", "Does"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Did**: Did they finish the homework? (Did … V1?)",
      speakText: "Did they finish the homework?",
    },
    {
      id: "30-mc-5",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Dün gece evdeydik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We were at home last night.",
        "We be at home last night.",
        "We was at home last night.",
        "She didn't call me.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We were at home last night.** (was/were)",
    },
    {
      id: "30-mc-6",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"She didn\'t call me." ifadesinin Türkçesi hangisidir?',
      options: [
        "Beni aramadı.",
        "Dün gece evdeydik.",
        "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        "Ödevi bitirdiler mi?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Beni aramadı.**",
      speakText: "She didn't call me.",
    },
    {
      id: "30-mc-7",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"He moved here last year." ifadesinin Türkçesi hangisidir?',
      options: [
        "Beni aramadı.",
        "Ödevi bitirdiler mi?",
        "Dün gece evdeydik.",
        "Geçen yıl buraya taşındı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Geçen yıl buraya taşındı.**",
      speakText: "He moved here last year.",
    },
    {
      id: "30-mc-8",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"We were at home last night." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl buraya taşındı.",
        "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        "Dün gece evdeydik.",
        "Ödevi bitirdiler mi?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Dün gece evdeydik.**",
      speakText: "We were at home last night.",
    },
    {
      id: "30-mc-9",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Did they finish the homework?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Beni aramadı.",
        "Ödevi bitirdiler mi?",
        "Geçen yıl buraya taşındı.",
        "Dün büyükanne ve büyükbabamı ziyaret ettim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ödevi bitirdiler mi?**",
      speakText: "Did they finish the homework?",
    },
    {
      id: "30-mc-10",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        '"Dün büyükanne ve büyükbabamı ziyaret ettim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I visiting my grandparents yesterday.",
        "I visited my grandparents yesterday.",
        "I visit my grandparents yesterday.",
        "Did they finish the homework?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I visited my grandparents yesterday.** (V2 + yesterday)",
    },
    {
      id: "30-mc-11",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        '"I visited my grandparents yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ödevi bitirdiler mi?",
        "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        "Beni aramadı.",
        "Dün gece evdeydik.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Dün büyükanne ve büyükbabamı ziyaret ettim.**",
      speakText: "I visited my grandparents yesterday.",
    },
    {
      id: "30-mc-12",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Ödevi bitirdiler mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Do they finish the homework?",
        "Does they finish the homework?",
        "Did they finish the homework?",
        "Did they finishing the homework?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Did they finish the homework?** (Did … V1?)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "30-fb-1",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He moved here _____.** ("Geçen yıl buraya taşındı.")',
      answer: "last year",
      acceptedAnswers: ["last year"],
      explanation:
        "Doğru cevap **last year**: He moved here last year. (last year)",
      speakText: "He moved here last year.",
    },
    {
      id: "30-fb-2",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Did they _____ the homework?** ("Ödevi bitirdiler mi?")',
      answer: "finish",
      acceptedAnswers: ["finish"],
      explanation:
        "Doğru cevap **finish**: Did they finish the homework? (Did … V1?)",
      speakText: "Did they finish the homework?",
    },
    {
      id: "30-fb-3",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We were at home _____.** ("Dün gece evdeydik.")',
      answer: "last night",
      acceptedAnswers: ["last night"],
      explanation:
        "Doğru cevap **last night**: We were at home last night. (was/were)",
      speakText: "We were at home last night.",
    },
    {
      id: "30-fb-4",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (be) at home last night.** ("Dün gece evdeydik.")',
      answer: "were",
      acceptedAnswers: ["were"],
      explanation:
        "Doğru cevap **were**: We were at home last night. (was/were)",
      speakText: "We were at home last night.",
    },
    {
      id: "30-fb-5",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She didn\'t _____ me.** ("Beni aramadı.")',
      answer: "call",
      acceptedAnswers: ["call"],
      explanation: "Doğru cevap **call**: She didn't call me. (didn't + V1)",
      speakText: "She didn't call me.",
    },
    {
      id: "30-fb-6",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She _____ call me.** ("Beni aramadı.")',
      answer: "didn't",
      acceptedAnswers: ["didn't", "did not"],
      explanation: "Doğru cevap **didn't**: She didn't call me. (didn't + V1)",
      speakText: "She didn't call me.",
    },
    {
      id: "30-fb-7",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ they finish the homework?** ("Ödevi bitirdiler mi?")',
      answer: "Did",
      acceptedAnswers: ["Did"],
      explanation:
        "Doğru cevap **Did**: Did they finish the homework? (Did … V1?)",
      speakText: "Did they finish the homework?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "30-tf-1",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"We were at home last night." cümlesi ("Dün gece evdeydik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We were at home last night.** (was/were)",
      speakText: "We were at home last night.",
    },
    {
      id: "30-tf-2",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"He moving here last year." cümlesi ("Geçen yıl buraya taşındı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **moving** yerine **moved** gelmeli: He moved here last year.",
    },
    {
      id: "30-tf-3",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"She didn\'t call me." cümlesi ("Beni aramadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She didn't call me.** (didn't + V1)",
      speakText: "She didn't call me.",
    },
    {
      id: "30-tf-4",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"Did they finish the homework?" cümlesi ("Ödevi bitirdiler mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Did they finish the homework?** (Did … V1?)",
      speakText: "Did they finish the homework?",
    },
    {
      id: "30-tf-5",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"We was at home last night." cümlesi ("Dün gece evdeydik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was** yerine **were** gelmeli: We were at home last night.",
    },
    {
      id: "30-tf-6",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"I visiting my grandparents yesterday." cümlesi ("Dün büyükanne ve büyükbabamı ziyaret ettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **visiting** yerine **visited** gelmeli: I visited my grandparents yesterday.",
    },
    {
      id: "30-tf-7",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"I visited my grandparents yesterday." cümlesi ("Dün büyükanne ve büyükbabamı ziyaret ettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I visited my grandparents yesterday.** (V2 + yesterday)",
      speakText: "I visited my grandparents yesterday.",
    },
  ],
  exercisesMatching: [
    {
      id: "30-match-1",
      subtopicId: "30-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Did they finish the homework?",
          right: "Ödevi bitirdiler mi?",
        },
        {
          left: "He moved here last year.",
          right: "Geçen yıl buraya taşındı.",
        },
        {
          left: "We were at home last night.",
          right: "Dün gece evdeydik.",
        },
        {
          left: "I visited my grandparents yesterday.",
          right: "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        },
      ],
    },
    {
      id: "30-match-2",
      subtopicId: "30-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Did they finish the homework?",
          right: "Ödevi bitirdiler mi?",
        },
        {
          left: "He moved here last year.",
          right: "Geçen yıl buraya taşındı.",
        },
        {
          left: "She didn't call me.",
          right: "Beni aramadı.",
        },
        {
          left: "We were at home last night.",
          right: "Dün gece evdeydik.",
        },
      ],
    },
    {
      id: "30-match-3",
      subtopicId: "30-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He moved here last year.",
          right: "Geçen yıl buraya taşındı.",
        },
        {
          left: "She didn't call me.",
          right: "Beni aramadı.",
        },
        {
          left: "I visited my grandparents yesterday.",
          right: "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        },
        {
          left: "Did they finish the homework?",
          right: "Ödevi bitirdiler mi?",
        },
      ],
    },
    {
      id: "30-match-4",
      subtopicId: "30-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He moved here last year.",
          right: "Geçen yıl buraya taşındı.",
        },
        {
          left: "I visited my grandparents yesterday.",
          right: "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        },
        {
          left: "We were at home last night.",
          right: "Dün gece evdeydik.",
        },
        {
          left: "She didn't call me.",
          right: "Beni aramadı.",
        },
      ],
    },
    {
      id: "30-match-5",
      subtopicId: "30-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We were at home last night.",
          right: "Dün gece evdeydik.",
        },
        {
          left: "She didn't call me.",
          right: "Beni aramadı.",
        },
        {
          left: "I visited my grandparents yesterday.",
          right: "Dün büyükanne ve büyükbabamı ziyaret ettim.",
        },
        {
          left: "Did they finish the homework?",
          right: "Ödevi bitirdiler mi?",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "30-cw-1",
      subtopicId: "30-1",
      type: "crossword",
      rows: 7,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I _____ (visit) my grandparents yesterday. ("Dün büyükanne ve büyükbabamı ziyaret ettim.")',
          answer: "VISITED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I visited my grandparents _____. ("Dün büyükanne ve büyükbabamı ziyaret ettim.")',
          answer: "YESTERDAY",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'We _____ (be) at home last night. ("Dün gece evdeydik.")',
          answer: "WERE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '_____ they finish the homework? ("Ödevi bitirdiler mi?")',
          answer: "DID",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'Did they _____ the homework? ("Ödevi bitirdiler mi?")',
          answer: "FINISH",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'She didn\'t _____ me. ("Beni aramadı.")',
          answer: "CALL",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'He _____ (move) here last year. ("Geçen yıl buraya taşındı.")',
          answer: "MOVED",
          row: 6,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "30-listen-1",
      subtopicId: "30-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Did they finish the homework?",
      answer: "Did they finish the homework?",
      acceptedAnswers: [
        "Did they finish the homework?",
        "Did they finish the homework",
      ],
      explanation:
        'Duyulan cümle: **Did they finish the homework?** ("Ödevi bitirdiler mi?")',
    },
    {
      id: "30-listen-2",
      subtopicId: "30-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He moved here last year.",
      answer: "He moved here last year.",
      acceptedAnswers: ["He moved here last year.", "He moved here last year"],
      explanation:
        'Duyulan cümle: **He moved here last year.** ("Geçen yıl buraya taşındı.")',
    },
    {
      id: "30-listen-3",
      subtopicId: "30-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We were at home last night.",
      answer: "We were at home last night.",
      acceptedAnswers: [
        "We were at home last night.",
        "We were at home last night",
      ],
      explanation:
        'Duyulan cümle: **We were at home last night.** ("Dün gece evdeydik.")',
    },
  ],
  test: [
    {
      id: "test-30-mc-1",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ here last year.** ("Geçen yıl buraya taşındı.")',
      options: ["moved", "move", "moving"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **moved**: He moved here last year. (last year)",
      speakText: "He moved here last year.",
    },
    {
      id: "test-30-mc-2",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Did they _____ the homework?** ("Ödevi bitirdiler mi?")',
      options: ["to finish", "finishes", "finishing", "finish"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **finish**: Did they finish the homework? (Did … V1?)",
      speakText: "Did they finish the homework?",
    },
    {
      id: "test-30-mc-3",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She didn\'t _____ me.** ("Beni aramadı.")',
      options: ["calls", "calling", "called", "call"],
      correctIndex: 3,
      explanation: "Doğru cevap **call**: She didn't call me. (didn't + V1)",
      speakText: "She didn't call me.",
    },
    {
      id: "test-30-mc-4",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        '"Geçen yıl buraya taşındı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He move here last year.",
        "He moved here last year.",
        "He moving here last year.",
        "She didn't call me.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **He moved here last year.** (last year)",
    },
    {
      id: "test-30-mc-5",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ my grandparents yesterday.** ("Dün büyükanne ve büyükbabamı ziyaret ettim.")',
      options: ["visit", "visiting", "visited"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **visited**: I visited my grandparents yesterday. (V2 + yesterday)",
      speakText: "I visited my grandparents yesterday.",
    },
    {
      id: "test-30-fb-1",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (move) here last year.** ("Geçen yıl buraya taşındı.")',
      answer: "moved",
      acceptedAnswers: ["moved"],
      explanation:
        "Doğru cevap **moved**: He moved here last year. (last year)",
      speakText: "He moved here last year.",
    },
    {
      id: "test-30-fb-2",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I visited my grandparents _____.** ("Dün büyükanne ve büyükbabamı ziyaret ettim.")',
      answer: "yesterday",
      acceptedAnswers: ["yesterday"],
      explanation:
        "Doğru cevap **yesterday**: I visited my grandparents yesterday. (V2 + yesterday)",
      speakText: "I visited my grandparents yesterday.",
    },
    {
      id: "test-30-fb-3",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (visit) my grandparents yesterday.** ("Dün büyükanne ve büyükbabamı ziyaret ettim.")',
      answer: "visited",
      acceptedAnswers: ["visited"],
      explanation:
        "Doğru cevap **visited**: I visited my grandparents yesterday. (V2 + yesterday)",
      speakText: "I visited my grandparents yesterday.",
    },
    {
      id: "test-30-tf-1",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"She doesn\'t call me." cümlesi ("Beni aramadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't** yerine **didn't** gelmeli: She didn't call me.",
    },
    {
      id: "test-30-tf-2",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"Did they finishes the homework?" cümlesi ("Ödevi bitirdiler mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finishes** yerine **finish** gelmeli: Did they finish the homework?",
    },
    {
      id: "test-30-tf-3",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"He moved here last year." cümlesi ("Geçen yıl buraya taşındı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He moved here last year.** (last year)",
      speakText: "He moved here last year.",
    },
    {
      id: "test-30-listen-1",
      subtopicId: "30-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She didn't call me.",
      answer: "She didn't call me.",
      acceptedAnswers: [
        "She didn't call me.",
        "She didn't call me",
        "She did not call me.",
        "She did not call me",
      ],
      explanation: 'Duyulan cümle: **She didn\'t call me.** ("Beni aramadı.")',
    },
    {
      id: "test-30-listen-2",
      subtopicId: "30-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I visited my grandparents yesterday.",
      answer: "I visited my grandparents yesterday.",
      acceptedAnswers: [
        "I visited my grandparents yesterday.",
        "I visited my grandparents yesterday",
      ],
      explanation:
        'Duyulan cümle: **I visited my grandparents yesterday.** ("Dün büyükanne ve büyükbabamı ziyaret ettim.")',
    },
  ],
};
