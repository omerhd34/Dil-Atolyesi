import type { TopicContent } from "@/data/grammar/types";

export const topicContent133: TopicContent = {
  topicId: "133",
  level: "B2",
  title: "Karmaşık İsim Öbekleri",
  titleEng: "Complex Noun Phrases",
  titleEx: "Pre-Modifiers, Post-Modifiers, Noun Phrase",
  intro:
    "İsim öbeğinin merkezinde tek bir isim vardır; geri kalan her şey onu açıklar. Ön niteleyiciler (belirleyici, sıfat, isim) önden, son niteleyiciler (edat öbeği, ilgi cümleciği) arkadan gelir: **\\the two old wooden chairs in the garden that we painted\\**. Türkçede açıklamaların neredeyse tamamı ismin önündedir; İngilizcede uzun olanlar arkaya geçer. Merkez ismi bulmak, uzun cümleleri çözmenin anahtarıdır.",
  testIntro:
    "Bu test, **Karmaşık İsim Öbekleri** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: **Çoktan Seçmeli** (2). Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "133-1",
        title: "Karmaşık İsim Öbekleri",
        titleEn: "Complex Noun Phrases",
        paragraphs: [
          "**Karmaşık İsim Öbekleri** **\\Pre-Modifiers\\**, **\\Post-Modifiers\\**, **\\Noun Phrase\\** ile isim öbeğini ön ve arka eklerle genişletir; B2 metinlerde yoğun bilgi taşır.",
          "**\\Pre-Modifiers\\** sıfat ve belirteç sırasını sabitler (opinion–size–age–shape…). **\\Post-Modifiers\\** participle veya relative clause ile ismi genişletir.",
          "**\\Noun Phrase\\** tek başına özne veya nesne olabilir; çekirdek ismi bulmak için önce post-modifier'ı ayır.",
          "Uzun bir **\\Noun Phrase\\** öznesi seç; Türkçeye çevirirken parçalara bölerek anlamı koru.",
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
            en: "a \\beautiful old wooden\\ house",
            tr: "güzel eski ahşap bir ev",
            note: "isim öncesi sıfat sırası",
          },
          {
            en: "a tiny fascinating ancient coin",
            tr: "küçük ilgi çekici antik bir sikke",
            note: "pre-modifier order",
          },
          {
            en: "an expensive Italian leather bag",
            tr: "pahalı İtalyan deri bir çanta",
            note: "Pre-Modifiers",
          },
          {
            en: "the man \\standing by the door\\",
            tr: "kapının yanında duran adam",
            note: "participle post-modifier",
          },
          {
            en: "the woman wearing a red scarf",
            tr: "kırmızı atkı takan kadın",
            note: "Post-Modifiers",
          },
          {
            en: "the report submitted yesterday",
            tr: "dün teslim edilen rapor",
            note: "Post-Modifiers",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "133-mc-1",
      subtopicId: "133-1",
      type: "multiple_choice",
      prompt: '"the man standing by the door" ifadesinin Türkçesi hangisidir?',
      options: [
        "kırmızı atkı takan kadın",
        "kapının yanında duran adam",
        "güzel eski ahşap bir ev",
        "küçük ilgi çekici antik bir sikke",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **kapının yanında duran adam**",
      speakText: "the man standing by the door",
    },
    {
      id: "133-mc-2",
      subtopicId: "133-1",
      type: "multiple_choice",
      prompt:
        '"an expensive Italian leather bag" ifadesinin Türkçesi hangisidir?',
      options: [
        "pahalı İtalyan deri bir çanta",
        "güzel eski ahşap bir ev",
        "dün teslim edilen rapor",
        "küçük ilgi çekici antik bir sikke",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **pahalı İtalyan deri bir çanta**",
      speakText: "an expensive Italian leather bag",
    },
    {
      id: "133-mc-3",
      subtopicId: "133-1",
      type: "multiple_choice",
      prompt: '"a beautiful old wooden house" ifadesinin Türkçesi hangisidir?',
      options: [
        "pahalı İtalyan deri bir çanta",
        "kırmızı atkı takan kadın",
        "kapının yanında duran adam",
        "güzel eski ahşap bir ev",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **güzel eski ahşap bir ev**",
      speakText: "a beautiful old wooden house",
    },
    {
      id: "133-mc-4",
      subtopicId: "133-1",
      type: "multiple_choice",
      prompt:
        '"a tiny fascinating ancient coin" ifadesinin Türkçesi hangisidir?',
      options: [
        "pahalı İtalyan deri bir çanta",
        "küçük ilgi çekici antik bir sikke",
        "kapının yanında duran adam",
        "güzel eski ahşap bir ev",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **küçük ilgi çekici antik bir sikke**",
      speakText: "a tiny fascinating ancient coin",
    },
  ],
  exercisesFillBlank: [],
  exercisesTrueFalse: [],
  exercisesMatching: [
    {
      id: "133-match-1",
      subtopicId: "133-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
      ],
    },
    {
      id: "133-match-2",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
      ],
    },
    {
      id: "133-match-3",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
      ],
    },
    {
      id: "133-match-4",
      subtopicId: "133-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
      ],
    },
    {
      id: "133-match-5",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
      ],
    },
    {
      id: "133-match-6",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
      ],
    },
    {
      id: "133-match-7",
      subtopicId: "133-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
      ],
    },
    {
      id: "133-match-8",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
      ],
    },
    {
      id: "133-match-9",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
      ],
    },
    {
      id: "133-match-10",
      subtopicId: "133-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
      ],
    },
    {
      id: "133-match-11",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
      ],
    },
    {
      id: "133-match-12",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
      ],
    },
    {
      id: "133-match-13",
      subtopicId: "133-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "the report submitted yesterday",
          right: "dün teslim edilen rapor",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
      ],
    },
    {
      id: "133-match-14",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "a tiny fascinating ancient coin",
          right: "küçük ilgi çekici antik bir sikke",
        },
      ],
    },
    {
      id: "133-match-15",
      subtopicId: "133-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "an expensive Italian leather bag",
          right: "pahalı İtalyan deri bir çanta",
        },
        {
          left: "the woman wearing a red scarf",
          right: "kırmızı atkı takan kadın",
        },
        {
          left: "a beautiful old wooden house",
          right: "güzel eski ahşap bir ev",
        },
        {
          left: "the man standing by the door",
          right: "kapının yanında duran adam",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [],
  test: [
    {
      id: "test-133-mc-1",
      subtopicId: "133-1",
      type: "multiple_choice",
      prompt: '"the woman wearing a red scarf" ifadesinin Türkçesi hangisidir?',
      options: [
        "küçük ilgi çekici antik bir sikke",
        "kapının yanında duran adam",
        "kırmızı atkı takan kadın",
        "pahalı İtalyan deri bir çanta",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **kırmızı atkı takan kadın**",
      speakText: "the woman wearing a red scarf",
    },
    {
      id: "test-133-mc-2",
      subtopicId: "133-1",
      type: "multiple_choice",
      prompt:
        '"the report submitted yesterday" ifadesinin Türkçesi hangisidir?',
      options: [
        "pahalı İtalyan deri bir çanta",
        "dün teslim edilen rapor",
        "küçük ilgi çekici antik bir sikke",
        "güzel eski ahşap bir ev",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **dün teslim edilen rapor**",
      speakText: "the report submitted yesterday",
    },
  ],
};
