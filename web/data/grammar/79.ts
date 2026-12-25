import type { TopicContent } from "@/data/grammar/types";

export const topicContent79: TopicContent = {
  topicId: "79",
  level: "B1",
  title: "Geçmişte Tavsiye ve Pişmanlık",
  titleEng: "Should Have / Shouldn't Have",
  titleEx: "Should Have, Shouldn't Have, Regret",
  intro:
    "**\\Should have\\** + **V3**, geçmişte yapılması doğru olan ama yapılmamış şeyi anlatır: **\\I should have called you.\\** (Seni aramalıydım.) **\\Shouldn't have\\** ise yapılmış ama yapılmaması gereken içindir: **\\You shouldn't have said that.\\** Konuşan kendinden söz ediyorsa pişmanlık, başkasından söz ediyorsa eleştiri duyulur. Olay geride kaldığı için **\\should\\** gibi tavsiye değil, değerlendirme bildirir.",
  testIntro:
    "Bu test, **Geçmişte Tavsiye ve Pişmanlık** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "79-1",
        title: "Geçmişte Tavsiye ve Pişmanlık",
        titleEn: "Should Have / Shouldn't Have",
        paragraphs: [
          "**\\Should have + V3\\** «yapmalıydım (yapmadım)»: **\\I should have studied harder.\\** **\\Shouldn't have\\** «yapmamalıydım (yaptım)»: **\\You shouldn't have eaten so much.\\**",
          "Başkasına yumuşak eleştiri: **\\You should have called me.\\** Pişmanlık ve «keşke» tonu taşır.",
          "**\\Ought to have\\** aynı ailede daha resmi bir alternatiftir; konuşmada **\\should have\\** daha yaygındır.",
          "Geçmiş haftandan bir pişmanlık ve bir doğru karar seç; her biri için **\\should have\\** veya **\\shouldn't have\\** kullan.",
        ],
        examplesTitle: "Should have / pişmanlık",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\should have saved\\ more money.",
            tr: "Daha çok para biriktirmeliydim.",
            note: "pişmanlık",
          },
          {
            en: "You \\shouldn't have told\\ him the secret.",
            tr: "Ona sırrı anlatmamalıydın.",
            note: "eleştiri",
          },
          {
            en: "We \\should have left\\ earlier.",
            tr: "Daha erken çıkmalıydık.",
            note: "zaman",
          },
          {
            en: "She \\should have worn\\ a coat.",
            tr: "Palto giymeliydi.",
            note: "tavsiye (geçmiş)",
          },
          {
            en: "I \\shouldn't have shouted\\ at you.",
            tr: "Sana bağırmamalıydım.",
            note: "özür",
          },
          {
            en: "\\Should I have called\\ first?",
            tr: "Önce aramalı mıydım?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "79-mc-1",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"Sana bağırmamalıydım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I shouldn't have shout at you.",
        "We should have left earlier.",
        "I shouldn't have shouted at you.",
        "I shouldn't have shouting at you.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I shouldn't have shouted at you.** (özür)",
    },
    {
      id: "79-mc-2",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"Should I have called first?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Sana bağırmamalıydım.",
        "Palto giymeliydi.",
        "Önce aramalı mıydım?",
        "Ona sırrı anlatmamalıydın.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Önce aramalı mıydım?**",
      speakText: "Should I have called first?",
    },
    {
      id: "79-mc-3",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"I shouldn\'t have shouted at you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Palto giymeliydi.",
        "Daha erken çıkmalıydık.",
        "Sana bağırmamalıydım.",
        "Önce aramalı mıydım?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sana bağırmamalıydım.**",
      speakText: "I shouldn't have shouted at you.",
    },
    {
      id: "79-mc-4",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"Ona sırrı anlatmamalıydın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You shouldn't have tell him the secret.",
        "You shouldn't have told him the secret.",
        "You shouldn't have telling him the secret.",
        "Should I have called first?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **You shouldn't have told him the secret.** (eleştiri)",
    },
    {
      id: "79-mc-5",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"Daha çok para biriktirmeliydim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I should have save more money.",
        "I should have saving more money.",
        "We should have left earlier.",
        "I should have saved more money.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I should have saved more money.** (pişmanlık)",
    },
    {
      id: "79-mc-6",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ at you.** ("Sana bağırmamalıydım.")',
      options: [
        "don't should have shouted",
        "shouldn't have shout",
        "shouldn't have shouting",
        "shouldn't have shouted",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **shouldn't have shouted**: I shouldn't have shouted at you. (özür)",
      speakText: "I shouldn't have shouted at you.",
    },
    {
      id: "79-mc-7",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ him the secret.** ("Ona sırrı anlatmamalıydın.")',
      options: [
        "shouldn't have tell",
        "shouldn't have told",
        "shouldn't have telling",
        "shouldn't have telled",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **shouldn't have told**: You shouldn't have told him the secret. (eleştiri)",
      speakText: "You shouldn't have told him the secret.",
    },
    {
      id: "79-mc-8",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"She should have worn a coat." ifadesinin Türkçesi hangisidir?',
      options: [
        "Palto giymeliydi.",
        "Daha erken çıkmalıydık.",
        "Önce aramalı mıydım?",
        "Daha çok para biriktirmeliydim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Palto giymeliydi.**",
      speakText: "She should have worn a coat.",
    },
    {
      id: "79-mc-9",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"You shouldn\'t have told him the secret." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ona sırrı anlatmamalıydın.",
        "Palto giymeliydi.",
        "Daha çok para biriktirmeliydim.",
        "Önce aramalı mıydım?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ona sırrı anlatmamalıydın.**",
      speakText: "You shouldn't have told him the secret.",
    },
    {
      id: "79-mc-10",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"I should have saved more money." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken çıkmalıydık.",
        "Sana bağırmamalıydım.",
        "Daha çok para biriktirmeliydim.",
        "Önce aramalı mıydım?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Daha çok para biriktirmeliydim.**",
      speakText: "I should have saved more money.",
    },
    {
      id: "79-mc-11",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken çıkmalıydık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We should have left earlier.",
        "Should I have called first?",
        "We should have leave earlier.",
        "We should have leaving earlier.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We should have left earlier.** (zaman)",
    },
    {
      id: "79-mc-12",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"We should have left earlier." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ona sırrı anlatmamalıydın.",
        "Önce aramalı mıydım?",
        "Sana bağırmamalıydım.",
        "Daha erken çıkmalıydık.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Daha erken çıkmalıydık.**",
      speakText: "We should have left earlier.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "79-fb-1",
      subtopicId: "79-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ (tell) him the secret.** ("Ona sırrı anlatmamalıydın.")',
      answer: "shouldn't have told",
      acceptedAnswers: ["shouldn't have told", "should not have told"],
      explanation:
        "Doğru cevap **shouldn't have told**: You shouldn't have told him the secret. (eleştiri)",
      speakText: "You shouldn't have told him the secret.",
    },
    {
      id: "79-fb-2",
      subtopicId: "79-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (save) more money.** ("Daha çok para biriktirmeliydim.")',
      answer: "should have saved",
      acceptedAnswers: ["should have saved"],
      explanation:
        "Doğru cevap **should have saved**: I should have saved more money. (pişmanlık)",
      speakText: "I should have saved more money.",
    },
    {
      id: "79-fb-3",
      subtopicId: "79-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (leave) earlier.** ("Daha erken çıkmalıydık.")',
      answer: "should have left",
      acceptedAnswers: ["should have left"],
      explanation:
        "Doğru cevap **should have left**: We should have left earlier. (zaman)",
      speakText: "We should have left earlier.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "79-tf-1",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"I shouldn\'t have shouted at you." cümlesi ("Sana bağırmamalıydım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I shouldn't have shouted at you.** (özür)",
      speakText: "I shouldn't have shouted at you.",
    },
    {
      id: "79-tf-2",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"I should have saved more money." cümlesi ("Daha çok para biriktirmeliydim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I should have saved more money.** (pişmanlık)",
      speakText: "I should have saved more money.",
    },
    {
      id: "79-tf-3",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"I should have save more money." cümlesi ("Daha çok para biriktirmeliydim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **should have save** yerine **should have saved** gelmeli: I should have saved more money.",
    },
    {
      id: "79-tf-4",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"We should have leave earlier." cümlesi ("Daha erken çıkmalıydık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **should have leave** yerine **should have left** gelmeli: We should have left earlier.",
    },
    {
      id: "79-tf-5",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"She should have worn a coat." cümlesi ("Palto giymeliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She should have worn a coat.** (tavsiye (geçmiş))",
      speakText: "She should have worn a coat.",
    },
    {
      id: "79-tf-6",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"You shouldn\'t have tell him the secret." cümlesi ("Ona sırrı anlatmamalıydın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **shouldn't have tell** yerine **shouldn't have told** gelmeli: You shouldn't have told him the secret.",
    },
    {
      id: "79-tf-7",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"Should I have called first?" cümlesi ("Önce aramalı mıydım?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Should I have called first?** (soru)",
      speakText: "Should I have called first?",
    },
    {
      id: "79-tf-8",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"We should have left earlier." cümlesi ("Daha erken çıkmalıydık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We should have left earlier.** (zaman)",
      speakText: "We should have left earlier.",
    },
  ],
  exercisesMatching: [
    {
      id: "79-match-1",
      subtopicId: "79-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
      ],
    },
    {
      id: "79-match-2",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
      ],
    },
    {
      id: "79-match-3",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
      ],
    },
    {
      id: "79-match-4",
      subtopicId: "79-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
      ],
    },
    {
      id: "79-match-5",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
      ],
    },
    {
      id: "79-match-6",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
      ],
    },
    {
      id: "79-match-7",
      subtopicId: "79-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
      ],
    },
    {
      id: "79-match-8",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
      ],
    },
    {
      id: "79-match-9",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
      ],
    },
    {
      id: "79-match-10",
      subtopicId: "79-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
      ],
    },
    {
      id: "79-match-11",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
      ],
    },
    {
      id: "79-match-12",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
      ],
    },
    {
      id: "79-match-13",
      subtopicId: "79-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "I should have saved more money.",
          right: "Daha çok para biriktirmeliydim.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
      ],
    },
    {
      id: "79-match-14",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "We should have left earlier.",
          right: "Daha erken çıkmalıydık.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
      ],
    },
    {
      id: "79-match-15",
      subtopicId: "79-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She should have worn a coat.",
          right: "Palto giymeliydi.",
        },
        {
          left: "I shouldn't have shouted at you.",
          right: "Sana bağırmamalıydım.",
        },
        {
          left: "You shouldn't have told him the secret.",
          right: "Ona sırrı anlatmamalıydın.",
        },
        {
          left: "Should I have called first?",
          right: "Önce aramalı mıydım?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "79-listen-1",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She should have worn a coat.",
      answer: "She should have worn a coat.",
      acceptedAnswers: [
        "She should have worn a coat.",
        "She should have worn a coat",
      ],
      explanation:
        'Duyulan cümle: **She should have worn a coat.** ("Palto giymeliydi.")',
    },
    {
      id: "79-listen-2",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I shouldn't have shouted at you.",
      answer: "I shouldn't have shouted at you.",
      acceptedAnswers: [
        "I shouldn't have shouted at you.",
        "I shouldn't have shouted at you",
        "I should not have shouted at you.",
        "I should not have shouted at you",
      ],
      explanation:
        'Duyulan cümle: **I shouldn\'t have shouted at you.** ("Sana bağırmamalıydım.")',
    },
    {
      id: "79-listen-3",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We should have left earlier.",
      answer: "We should have left earlier.",
      acceptedAnswers: [
        "We should have left earlier.",
        "We should have left earlier",
      ],
      explanation:
        'Duyulan cümle: **We should have left earlier.** ("Daha erken çıkmalıydık.")',
    },
    {
      id: "79-listen-4",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I should have saved more money.",
      answer: "I should have saved more money.",
      acceptedAnswers: [
        "I should have saved more money.",
        "I should have saved more money",
      ],
      explanation:
        'Duyulan cümle: **I should have saved more money.** ("Daha çok para biriktirmeliydim.")',
    },
  ],
  test: [
    {
      id: "test-79-mc-1",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ first?** ("Önce aramalı mıydım?")',
      options: [
        "Shoulds I have called",
        "Should I have called",
        "Should I have calling",
        "Should I have call",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Should I have called**: Should I have called first? (soru)",
      speakText: "Should I have called first?",
    },
    {
      id: "test-79-mc-2",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ earlier.** ("Daha erken çıkmalıydık.")',
      options: [
        "should have left",
        "should have leave",
        "should have leaving",
        "should have leaved",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **should have left**: We should have left earlier. (zaman)",
      speakText: "We should have left earlier.",
    },
    {
      id: "test-79-mc-3",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"Palto giymeliydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She should have wore a coat.",
        "She should have worn a coat.",
        "I shouldn't have shouted at you.",
        "She should have wear a coat.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She should have worn a coat.** (tavsiye (geçmiş))",
    },
    {
      id: "test-79-mc-4",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ more money.** ("Daha çok para biriktirmeliydim.")',
      options: [
        "should have saved",
        "should have save",
        "shoulds have saved",
        "should have saving",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **should have saved**: I should have saved more money. (pişmanlık)",
      speakText: "I should have saved more money.",
    },
    {
      id: "test-79-mc-5",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ a coat.** ("Palto giymeliydi.")',
      options: [
        "should have wear",
        "should have worn",
        "should have wore",
        "should have wearing",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **should have worn**: She should have worn a coat. (tavsiye (geçmiş))",
      speakText: "She should have worn a coat.",
    },
    {
      id: "test-79-mc-6",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"Önce aramalı mıydım?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Should I have calling first?",
        "She should have worn a coat.",
        "Should I have call first?",
        "Should I have called first?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Should I have called first?** (soru)",
    },
    {
      id: "test-79-fb-1",
      subtopicId: "79-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (shout) at you.** ("Sana bağırmamalıydım.")',
      answer: "shouldn't have shouted",
      acceptedAnswers: ["shouldn't have shouted", "should not have shouted"],
      explanation:
        "Doğru cevap **shouldn't have shouted**: I shouldn't have shouted at you. (özür)",
      speakText: "I shouldn't have shouted at you.",
    },
    {
      id: "test-79-fb-2",
      subtopicId: "79-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (wear) a coat.** ("Palto giymeliydi.")',
      answer: "should have worn",
      acceptedAnswers: ["should have worn"],
      explanation:
        "Doğru cevap **should have worn**: She should have worn a coat. (tavsiye (geçmiş))",
      speakText: "She should have worn a coat.",
    },
    {
      id: "test-79-tf-1",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"I shouldn\'t have shout at you." cümlesi ("Sana bağırmamalıydım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **shouldn't have shout** yerine **shouldn't have shouted** gelmeli: I shouldn't have shouted at you.",
    },
    {
      id: "test-79-tf-2",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"You shouldn\'t have told him the secret." cümlesi ("Ona sırrı anlatmamalıydın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **You shouldn't have told him the secret.** (eleştiri)",
      speakText: "You shouldn't have told him the secret.",
    },
    {
      id: "test-79-tf-3",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"She should have wore a coat." cümlesi ("Palto giymeliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **should have wore** yerine **should have worn** gelmeli: She should have worn a coat.",
    },
    {
      id: "test-79-tf-4",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"Should I have call first?" cümlesi ("Önce aramalı mıydım?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Should I have call** yerine **Should I have called** gelmeli: Should I have called first?",
    },
    {
      id: "test-79-listen-1",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Should I have called first?",
      answer: "Should I have called first?",
      acceptedAnswers: [
        "Should I have called first?",
        "Should I have called first",
        "Should I've called first?",
        "Should I've called first",
      ],
      explanation:
        'Duyulan cümle: **Should I have called first?** ("Önce aramalı mıydım?")',
    },
    {
      id: "test-79-listen-2",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You shouldn't have told him the secret.",
      answer: "You shouldn't have told him the secret.",
      acceptedAnswers: [
        "You shouldn't have told him the secret.",
        "You shouldn't have told him the secret",
        "You should not have told him the secret.",
        "You should not have told him the secret",
      ],
      explanation:
        'Duyulan cümle: **You shouldn\'t have told him the secret.** ("Ona sırrı anlatmamalıydın.")',
    },
  ],
};
