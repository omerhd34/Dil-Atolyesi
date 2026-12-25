import type { TopicContent } from "@/data/grammar/types";

export const topicContent105: TopicContent = {
  topicId: "105",
  level: "B2",
  title: "Geçmişten Bakılan Gelecek",
  titleEng: "Future in the Past",
  titleEx: "Was / Were To, Was Going To, Would, Was About To",
  intro:
    "Bazen geçmişte dururken geleceğe bakarız: o an henüz olmamış, planlanan ya da olmak üzere olan şeylerden söz ederiz. **\\I was going to call you\\** gerçekleşmemiş bir niyeti, **\\She was about to leave\\** olmak üzere olan bir eylemi anlatır. **\\Would\\** sonradan olacakları, **\\was / were to\\** ise özellikle anlatılarda kaderin getirdiğini bildirir: **\\He was to become a famous writer.\\**",
  testIntro:
    "Bu test, **Geçmişten Bakılan Gelecek** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "105-1",
        title: "Geçmişten Bakılan Gelecek",
        titleEn: "Future in the Past",
        paragraphs: [
          "Geçmişteki gelecek plan: **\\I was going to call you.\\** (aramayı planlamıştım)",
          "Dolaylı anlatımda **\\will\\** → **\\would\\**: **\\He said he would help.\\**",
          "**\\Was/were to\\** resmi plan: **\\The president was to visit next week.\\**",
          "Bir iptal olmuş planı **\\was going to\\** ile anlat.",
        ],
        examplesTitle: "Gelecek geçmişte",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\was going to\\ buy milk, but the shop \\was closed\\.",
            tr: "Süt alacaktım ama dükkan kapalıydı.",
            note: "was going to",
          },
          {
            en: "She \\said\\ she \\would\\ arrive at six.",
            tr: "Saat altıda varacağını söyledi.",
            note: "would",
          },
          {
            en: "The meeting \\was to\\ start at nine.",
            tr: "Toplantı dokuzda başlayacaktı (plan).",
            note: "was to",
          },
          {
            en: "They \\were about to\\ leave when it \\rained\\.",
            tr: "Tam ayrılacaklardı ki yağmur yağdı.",
            note: "was about to",
          },
          {
            en: "He \\was going to\\ tell the truth.",
            tr: "Gerçeği söyleyecekti.",
            note: "niyet",
          },
          {
            en: "We knew the price \\would\\ rise.",
            tr: "Fiyatın artacağını biliyorduk.",
            note: "would (tahmin)",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "105-mc-1",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"He was going to tell the truth." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gerçeği söyleyecekti.",
        "Toplantı dokuzda başlayacaktı (plan).",
        "Süt alacaktım ama dükkan kapalıydı.",
        "Fiyatın artacağını biliyorduk.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Gerçeği söyleyecekti.**",
      speakText: "He was going to tell the truth.",
    },
    {
      id: "105-mc-2",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I was going to buy milk, but the shop _____.** ("Süt alacaktım ama dükkan kapalıydı.")',
      options: ["was close", "were closed", "was closes", "was closed"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was closed**: I was going to buy milk, but the shop was closed. (was going to)",
      speakText: "I was going to buy milk, but the shop was closed.",
    },
    {
      id: "105-mc-3",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She said she _____ arrive at six.** ("Saat altıda varacağını söyledi.")',
      options: ["woulds", "would", "does would", "would to"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would**: She said she would arrive at six. (would)",
      speakText: "She said she would arrive at six.",
    },
    {
      id: "105-mc-4",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ buy milk, but the shop was closed.** ("Süt alacaktım ama dükkan kapalıydı.")',
      options: ["was going to", "was go to", "be going to", "were going to"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was going to**: I was going to buy milk, but the shop was closed. (was going to)",
      speakText: "I was going to buy milk, but the shop was closed.",
    },
    {
      id: "105-mc-5",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"Fiyatın artacağını biliyorduk." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We knew the price woulds rise.",
        "He was going to tell the truth.",
        "We knew the price would to rise.",
        "We knew the price would rise.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **We knew the price would rise.** (would (tahmin))",
    },
    {
      id: "105-mc-6",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"She said she would arrive at six." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantı dokuzda başlayacaktı (plan).",
        "Saat altıda varacağını söyledi.",
        "Süt alacaktım ama dükkan kapalıydı.",
        "Tam ayrılacaklardı ki yağmur yağdı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Saat altıda varacağını söyledi.**",
      speakText: "She said she would arrive at six.",
    },
    {
      id: "105-mc-7",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We knew the price _____ rise.** ("Fiyatın artacağını biliyorduk.")',
      options: ["would", "would to", "does would", "woulds"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would**: We knew the price would rise. (would (tahmin))",
      speakText: "We knew the price would rise.",
    },
    {
      id: "105-mc-8",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ she would arrive at six.** ("Saat altıda varacağını söyledi.")',
      options: ["saying", "sayed", "say", "said"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **said**: She said she would arrive at six. (would)",
      speakText: "She said she would arrive at six.",
    },
    {
      id: "105-mc-9",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"Süt alacaktım ama dükkan kapalıydı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I was go to buy milk, but the shop was closed.",
        "I was going to buy milk, but the shop was close.",
        "I was going to buy milk, but the shop was closes.",
        "I was going to buy milk, but the shop was closed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I was going to buy milk, but the shop was closed.** (was going to)",
    },
    {
      id: "105-mc-10",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"I was going to buy milk, but the shop was closed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Süt alacaktım ama dükkan kapalıydı.",
        "Toplantı dokuzda başlayacaktı (plan).",
        "Fiyatın artacağını biliyorduk.",
        "Saat altıda varacağını söyledi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Süt alacaktım ama dükkan kapalıydı.**",
      speakText: "I was going to buy milk, but the shop was closed.",
    },
    {
      id: "105-mc-11",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The meeting _____ start at nine.** ("Toplantı dokuzda başlayacaktı (plan).")',
      options: ["been to", "be to", "were to", "was to"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was to**: The meeting was to start at nine. (was to)",
      speakText: "The meeting was to start at nine.",
    },
    {
      id: "105-mc-12",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt: '"We knew the price would rise." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantı dokuzda başlayacaktı (plan).",
        "Fiyatın artacağını biliyorduk.",
        "Saat altıda varacağını söyledi.",
        "Süt alacaktım ama dükkan kapalıydı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Fiyatın artacağını biliyorduk.**",
      speakText: "We knew the price would rise.",
    },
    {
      id: "105-mc-13",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"The meeting was to start at nine." ifadesinin Türkçesi hangisidir?',
      options: [
        "Saat altıda varacağını söyledi.",
        "Gerçeği söyleyecekti.",
        "Tam ayrılacaklardı ki yağmur yağdı.",
        "Toplantı dokuzda başlayacaktı (plan).",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Toplantı dokuzda başlayacaktı (plan).**",
      speakText: "The meeting was to start at nine.",
    },
    {
      id: "105-mc-14",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"They were about to leave when it rained." ifadesinin Türkçesi hangisidir?',
      options: [
        "Süt alacaktım ama dükkan kapalıydı.",
        "Tam ayrılacaklardı ki yağmur yağdı.",
        "Gerçeği söyleyecekti.",
        "Toplantı dokuzda başlayacaktı (plan).",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Tam ayrılacaklardı ki yağmur yağdı.**",
      speakText: "They were about to leave when it rained.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "105-fb-1",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (go) buy milk, but the shop was closed.** ("Süt alacaktım ama dükkan kapalıydı.")',
      answer: "was going to",
      acceptedAnswers: ["was going to"],
      explanation:
        "Doğru cevap **was going to**: I was going to buy milk, but the shop was closed. (was going to)",
      speakText: "I was going to buy milk, but the shop was closed.",
    },
    {
      id: "105-fb-2",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (say) she would arrive at six.** ("Saat altıda varacağını söyledi.")',
      answer: "said",
      acceptedAnswers: ["said"],
      explanation:
        "Doğru cevap **said**: She said she would arrive at six. (would)",
      speakText: "She said she would arrive at six.",
    },
    {
      id: "105-fb-3",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (go) tell the truth.** ("Gerçeği söyleyecekti.")',
      answer: "was going to",
      acceptedAnswers: ["was going to"],
      explanation:
        "Doğru cevap **was going to**: He was going to tell the truth. (niyet)",
      speakText: "He was going to tell the truth.",
    },
    {
      id: "105-fb-4",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We knew the price _____ rise.** ("Fiyatın artacağını biliyorduk.")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: We knew the price would rise. (would (tahmin))",
      speakText: "We knew the price would rise.",
    },
    {
      id: "105-fb-5",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She said she _____ arrive at six.** ("Saat altıda varacağını söyledi.")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: She said she would arrive at six. (would)",
      speakText: "She said she would arrive at six.",
    },
    {
      id: "105-fb-6",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ leave when it rained.** ("Tam ayrılacaklardı ki yağmur yağdı.")',
      answer: "were about to",
      acceptedAnswers: ["were about to"],
      explanation:
        "Doğru cevap **were about to**: They were about to leave when it rained. (was about to)",
      speakText: "They were about to leave when it rained.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "105-tf-1",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"The meeting was to start at nine." cümlesi ("Toplantı dokuzda başlayacaktı (plan).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The meeting was to start at nine.** (was to)",
      speakText: "The meeting was to start at nine.",
    },
    {
      id: "105-tf-2",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"He was going to tell the truth." cümlesi ("Gerçeği söyleyecekti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He was going to tell the truth.** (niyet)",
      speakText: "He was going to tell the truth.",
    },
    {
      id: "105-tf-3",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"I was going to buy milk, but the shop was close." cümlesi ("Süt alacaktım ama dükkan kapalıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was close** yerine **was closed** gelmeli: I was going to buy milk, but the shop was closed.",
    },
    {
      id: "105-tf-4",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"She said she would arrive at six." cümlesi ("Saat altıda varacağını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She said she would arrive at six.** (would)",
      speakText: "She said she would arrive at six.",
    },
    {
      id: "105-tf-5",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"I was going to buy milk, but the shop was closed." cümlesi ("Süt alacaktım ama dükkan kapalıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I was going to buy milk, but the shop was closed.** (was going to)",
      speakText: "I was going to buy milk, but the shop was closed.",
    },
    {
      id: "105-tf-6",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"We knew the price woulds rise." cümlesi ("Fiyatın artacağını biliyorduk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds** yerine **would** gelmeli: We knew the price would rise.",
    },
    {
      id: "105-tf-7",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"They were about to leave when it rained." cümlesi ("Tam ayrılacaklardı ki yağmur yağdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They were about to leave when it rained.** (was about to)",
      speakText: "They were about to leave when it rained.",
    },
    {
      id: "105-tf-8",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"He were going to tell the truth." cümlesi ("Gerçeği söyleyecekti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were going to** yerine **was going to** gelmeli: He was going to tell the truth.",
    },
  ],
  exercisesMatching: [
    {
      id: "105-match-1",
      subtopicId: "105-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
      ],
    },
    {
      id: "105-match-2",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
      ],
    },
    {
      id: "105-match-3",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
      ],
    },
    {
      id: "105-match-4",
      subtopicId: "105-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
      ],
    },
    {
      id: "105-match-5",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
      ],
    },
    {
      id: "105-match-6",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
      ],
    },
    {
      id: "105-match-7",
      subtopicId: "105-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
      ],
    },
    {
      id: "105-match-8",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
      ],
    },
    {
      id: "105-match-9",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
      ],
    },
    {
      id: "105-match-10",
      subtopicId: "105-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
      ],
    },
    {
      id: "105-match-11",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
      ],
    },
    {
      id: "105-match-12",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
      ],
    },
    {
      id: "105-match-13",
      subtopicId: "105-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I was going to buy milk, but the shop was closed.",
          right: "Süt alacaktım ama dükkan kapalıydı.",
        },
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
      ],
    },
    {
      id: "105-match-14",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The meeting was to start at nine.",
          right: "Toplantı dokuzda başlayacaktı (plan).",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
      ],
    },
    {
      id: "105-match-15",
      subtopicId: "105-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They were about to leave when it rained.",
          right: "Tam ayrılacaklardı ki yağmur yağdı.",
        },
        {
          left: "She said she would arrive at six.",
          right: "Saat altıda varacağını söyledi.",
        },
        {
          left: "He was going to tell the truth.",
          right: "Gerçeği söyleyecekti.",
        },
        {
          left: "We knew the price would rise.",
          right: "Fiyatın artacağını biliyorduk.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "105-cw-1",
      subtopicId: "105-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She said she _____ arrive at six. ("Saat altıda varacağını söyledi.")',
          answer: "WOULD",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'They were about to leave when it _____ (rain). ("Tam ayrılacaklardı ki yağmur yağdı.")',
          answer: "RAINED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ (say) she would arrive at six. ("Saat altıda varacağını söyledi.")',
          answer: "SAID",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "105-listen-1",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She said she would arrive at six.",
      answer: "She said she would arrive at six.",
      acceptedAnswers: [
        "She said she would arrive at six.",
        "She said she would arrive at six",
      ],
      explanation:
        'Duyulan cümle: **She said she would arrive at six.** ("Saat altıda varacağını söyledi.")',
    },
    {
      id: "105-listen-2",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He was going to tell the truth.",
      answer: "He was going to tell the truth.",
      acceptedAnswers: [
        "He was going to tell the truth.",
        "He was going to tell the truth",
      ],
      explanation:
        'Duyulan cümle: **He was going to tell the truth.** ("Gerçeği söyleyecekti.")',
    },
    {
      id: "105-listen-3",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They were about to leave when it rained.",
      answer: "They were about to leave when it rained.",
      acceptedAnswers: [
        "They were about to leave when it rained.",
        "They were about to leave when it rained",
      ],
      explanation:
        'Duyulan cümle: **They were about to leave when it rained.** ("Tam ayrılacaklardı ki yağmur yağdı.")',
    },
    {
      id: "105-listen-4",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I was going to buy milk, but the shop was closed.",
      answer: "I was going to buy milk, but the shop was closed.",
      acceptedAnswers: [
        "I was going to buy milk, but the shop was closed.",
        "I was going to buy milk but the shop was closed.",
        "I was going to buy milk, but the shop was closed",
      ],
      explanation:
        'Duyulan cümle: **I was going to buy milk, but the shop was closed.** ("Süt alacaktım ama dükkan kapalıydı.")',
    },
  ],
  test: [
    {
      id: "test-105-mc-1",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"Gerçeği söyleyecekti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He was going to tell the truth.",
        "He were going to tell the truth.",
        "I was going to buy milk, but the shop was closed.",
        "He was go to tell the truth.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He was going to tell the truth.** (niyet)",
    },
    {
      id: "test-105-mc-2",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"Tam ayrılacaklardı ki yağmur yağdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They were about to leave when it raining.",
        "They were about to leave when it rained.",
        "They was about to leave when it rained.",
        "They were about to leave when it rain.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They were about to leave when it rained.** (was about to)",
    },
    {
      id: "test-105-mc-3",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"Saat altıda varacağını söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She saying she would arrive at six.",
        "She said she woulds arrive at six.",
        "She said she would to arrive at six.",
        "She said she would arrive at six.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **She said she would arrive at six.** (would)",
    },
    {
      id: "test-105-mc-4",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They were about to leave when it _____.** ("Tam ayrılacaklardı ki yağmur yağdı.")',
      options: ["raining", "rain", "rained"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **rained**: They were about to leave when it rained. (was about to)",
      speakText: "They were about to leave when it rained.",
    },
    {
      id: "test-105-mc-5",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ tell the truth.** ("Gerçeği söyleyecekti.")',
      options: ["was going to", "was go to", "be going to", "were going to"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was going to**: He was going to tell the truth. (niyet)",
      speakText: "He was going to tell the truth.",
    },
    {
      id: "test-105-mc-6",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ leave when it rained.** ("Tam ayrılacaklardı ki yağmur yağdı.")',
      options: [
        "were about to",
        "been about to",
        "be about to",
        "was about to",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **were about to**: They were about to leave when it rained. (was about to)",
      speakText: "They were about to leave when it rained.",
    },
    {
      id: "test-105-mc-7",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        '"Toplantı dokuzda başlayacaktı (plan)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The meeting were to start at nine.",
        "The meeting was to start at nine.",
        "He was going to tell the truth.",
        "The meeting be to start at nine.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The meeting was to start at nine.** (was to)",
    },
    {
      id: "test-105-fb-1",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I was going to buy milk, but the shop _____ (close).** ("Süt alacaktım ama dükkan kapalıydı.")',
      answer: "was closed",
      acceptedAnswers: ["was closed"],
      explanation:
        "Doğru cevap **was closed**: I was going to buy milk, but the shop was closed. (was going to)",
      speakText: "I was going to buy milk, but the shop was closed.",
    },
    {
      id: "test-105-fb-2",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The meeting _____ start at nine.** ("Toplantı dokuzda başlayacaktı (plan).")',
      answer: "was to",
      acceptedAnswers: ["was to"],
      explanation:
        "Doğru cevap **was to**: The meeting was to start at nine. (was to)",
      speakText: "The meeting was to start at nine.",
    },
    {
      id: "test-105-fb-3",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They were about to leave when it _____ (rain).** ("Tam ayrılacaklardı ki yağmur yağdı.")',
      answer: "rained",
      acceptedAnswers: ["rained"],
      explanation:
        "Doğru cevap **rained**: They were about to leave when it rained. (was about to)",
      speakText: "They were about to leave when it rained.",
    },
    {
      id: "test-105-tf-1",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"She said she woulds arrive at six." cümlesi ("Saat altıda varacağını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds** yerine **would** gelmeli: She said she would arrive at six.",
    },
    {
      id: "test-105-tf-2",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"The meeting were to start at nine." cümlesi ("Toplantı dokuzda başlayacaktı (plan).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were to** yerine **was to** gelmeli: The meeting was to start at nine.",
    },
    {
      id: "test-105-tf-3",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"They was about to leave when it rained." cümlesi ("Tam ayrılacaklardı ki yağmur yağdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was about to** yerine **were about to** gelmeli: They were about to leave when it rained.",
    },
    {
      id: "test-105-tf-4",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"We knew the price would rise." cümlesi ("Fiyatın artacağını biliyorduk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We knew the price would rise.** (would (tahmin))",
      speakText: "We knew the price would rise.",
    },
    {
      id: "test-105-listen-1",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We knew the price would rise.",
      answer: "We knew the price would rise.",
      acceptedAnswers: [
        "We knew the price would rise.",
        "We knew the price would rise",
      ],
      explanation:
        'Duyulan cümle: **We knew the price would rise.** ("Fiyatın artacağını biliyorduk.")',
    },
    {
      id: "test-105-listen-2",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The meeting was to start at nine.",
      answer: "The meeting was to start at nine.",
      acceptedAnswers: [
        "The meeting was to start at nine.",
        "The meeting was to start at nine",
      ],
      explanation:
        'Duyulan cümle: **The meeting was to start at nine.** ("Toplantı dokuzda başlayacaktı (plan).")',
    },
  ],
};
