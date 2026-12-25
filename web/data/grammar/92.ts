import type { TopicContent } from "@/data/grammar/types";

export const topicContent92: TopicContent = {
  topicId: "92",
  level: "B1",
  title: "Wish Yapıları",
  titleEng: "Wish Structures",
  titleEx: "Wish + Past Simple, Wish + Past Perfect",
  intro:
    "**\\Wish\\**, gerçeğin olduğundan farklı olmasını dilemektir ve Türkçedeki «keşke» anlamını verir. Şimdiki bir durum için **Past Simple**, geçmişteki bir olay için **Past Perfect** kullanılır: **\\I wish I had more time.\\** (Keşke daha çok vaktim olsa.), **\\I wish I had listened.\\** (Keşke dinleseydim.) Fiilin bir adım geçmişe kayması, dileğin gerçekle uyuşmadığını gösterir.",
  testIntro:
    "Bu test, **Wish Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "92-1",
        title: "Wish Yapıları",
        titleEn: "Wish Structures",
        paragraphs: [
          "Şimdiki / gelecek dilek: **\\I wish I had more time.\\** (**\\wish\\** + **\\Past Simple\\** = gerçek dışı şimdi)",
          "Geçmiş pişmanlık: **\\I wish I had studied harder.\\** (**\\wish\\** + **\\Past Perfect\\**)",
          "**\\I wish\\** ile **\\hope\\** karıştırma: **\\wish\\** gerçekleşmemiş veya zor durumlar içindir.",
          "İki **\\wish\\** cümlesi yaz: biri şimdiki, biri geçmiş pişmanlık.",
        ],
        examplesTitle: "Wish yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\wish\\ I \\had\\ a bigger flat.",
            tr: "Keşke daha büyük bir dairem olsa.",
            note: "wish + Past",
          },
          {
            en: "She \\wishes\\ she \\spoke\\ French.",
            tr: "Keşke Fransızca konuşsa.",
            note: "dilek",
          },
          {
            en: "I \\wish\\ I \\hadn't eaten\\ so much.",
            tr: "Keşke bu kadar yemeseydim.",
            note: "wish + Past Perfect",
          },
          {
            en: "He \\wishes\\ he \\had gone\\ to the party.",
            tr: "Keşke partiye gitseydi.",
            note: "geçmiş",
          },
          {
            en: "We \\wish\\ it \\weren't\\ so expensive.",
            tr: "Keşke bu kadar pahalı olmasa.",
            note: "were",
          },
          {
            en: "I \\wish\\ you \\would\\ stop smoking.",
            tr: "Keşke sigarayı bıraksan.",
            note: "wish + would",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "92-mc-1",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wish I _____ so much.** ("Keşke bu kadar yemeseydim.")',
      options: ["hadn't eating", "hadn't eaten", "hadn't eat", "hadn't ate"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **hadn't eaten**: I wish I hadn't eaten so much. (wish + Past Perfect)",
      speakText: "I wish I hadn't eaten so much.",
    },
    {
      id: "92-mc-2",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He wishes he _____ to the party.** ("Keşke partiye gitseydi.")',
      options: ["had gone", "had go", "had went", "had going"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **had gone**: He wishes he had gone to the party. (geçmiş)",
      speakText: "He wishes he had gone to the party.",
    },
    {
      id: "92-mc-3",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"He wishes he had gone to the party." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke daha büyük bir dairem olsa.",
        "Keşke partiye gitseydi.",
        "Keşke Fransızca konuşsa.",
        "Keşke bu kadar pahalı olmasa.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Keşke partiye gitseydi.**",
      speakText: "He wishes he had gone to the party.",
    },
    {
      id: "92-mc-4",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We wish it _____ so expensive.** ("Keşke bu kadar pahalı olmasa.")',
      options: ["weren't", "wasn't", "didn't"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **weren't**: We wish it weren't so expensive. (were)",
      speakText: "We wish it weren't so expensive.",
    },
    {
      id: "92-mc-5",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"Keşke bu kadar pahalı olmasa." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We wishes it weren't so expensive.",
        "We wish it wasn't so expensive.",
        "We wish it weren't so expensive.",
        "We wish it didn't so expensive.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **We wish it weren't so expensive.** (were)",
    },
    {
      id: "92-mc-6",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wish I _____ a bigger flat.** ("Keşke daha büyük bir dairem olsa.")',
      options: ["has", "have", "having", "had"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had**: I wish I had a bigger flat. (wish + Past)",
      speakText: "I wish I had a bigger flat.",
    },
    {
      id: "92-mc-7",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"We wish it weren\'t so expensive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke Fransızca konuşsa.",
        "Keşke partiye gitseydi.",
        "Keşke bu kadar pahalı olmasa.",
        "Keşke daha büyük bir dairem olsa.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Keşke bu kadar pahalı olmasa.**",
      speakText: "We wish it weren't so expensive.",
    },
    {
      id: "92-mc-8",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ you would stop smoking.** ("Keşke sigarayı bıraksan.")',
      options: ["wishes", "wishing", "wish", "to wish"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **wish**: I wish you would stop smoking. (wish + would)",
      speakText: "I wish you would stop smoking.",
    },
    {
      id: "92-mc-9",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"I wish I hadn\'t eaten so much." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke bu kadar yemeseydim.",
        "Keşke daha büyük bir dairem olsa.",
        "Keşke sigarayı bıraksan.",
        "Keşke Fransızca konuşsa.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Keşke bu kadar yemeseydim.**",
      speakText: "I wish I hadn't eaten so much.",
    },
    {
      id: "92-mc-10",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ I hadn\'t eaten so much.** ("Keşke bu kadar yemeseydim.")',
      options: ["to wish", "wish", "wishing", "wishes"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **wish**: I wish I hadn't eaten so much. (wish + Past Perfect)",
      speakText: "I wish I hadn't eaten so much.",
    },
    {
      id: "92-mc-11",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ I had a bigger flat.** ("Keşke daha büyük bir dairem olsa.")',
      options: ["wish", "wishing", "wishes", "to wish"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **wish**: I wish I had a bigger flat. (wish + Past)",
      speakText: "I wish I had a bigger flat.",
    },
    {
      id: "92-mc-12",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"Keşke Fransızca konuşsa." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She wishes she spoken French.",
        "She wish she spoke French.",
        "She wishes she spoke French.",
        "She wishes she speaked French.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She wishes she spoke French.** (dilek)",
    },
    {
      id: "92-mc-13",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt: '"I wish I had a bigger flat." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke partiye gitseydi.",
        "Keşke bu kadar yemeseydim.",
        "Keşke bu kadar pahalı olmasa.",
        "Keşke daha büyük bir dairem olsa.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke daha büyük bir dairem olsa.**",
      speakText: "I wish I had a bigger flat.",
    },
    {
      id: "92-mc-14",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"I wish you would stop smoking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke sigarayı bıraksan.",
        "Keşke bu kadar yemeseydim.",
        "Keşke Fransızca konuşsa.",
        "Keşke daha büyük bir dairem olsa.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Keşke sigarayı bıraksan.**",
      speakText: "I wish you would stop smoking.",
    },
    {
      id: "92-mc-15",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"Keşke sigarayı bıraksan." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wish you would stop smoking.",
        "I wishing you would stop smoking.",
        "I wishes you would stop smoking.",
        "I wish you would to stop smoking.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I wish you would stop smoking.** (wish + would)",
    },
    {
      id: "92-mc-16",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt: '"She wishes she spoke French." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke partiye gitseydi.",
        "Keşke Fransızca konuşsa.",
        "Keşke daha büyük bir dairem olsa.",
        "Keşke bu kadar yemeseydim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Keşke Fransızca konuşsa.**",
      speakText: "She wishes she spoke French.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "92-fb-1",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wish you _____ stop smoking.** ("Keşke sigarayı bıraksan.")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: I wish you would stop smoking. (wish + would)",
      speakText: "I wish you would stop smoking.",
    },
    {
      id: "92-fb-2",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He wishes he _____ (go) to the party.** ("Keşke partiye gitseydi.")',
      answer: "had gone",
      acceptedAnswers: ["had gone"],
      explanation:
        "Doğru cevap **had gone**: He wishes he had gone to the party. (geçmiş)",
      speakText: "He wishes he had gone to the party.",
    },
    {
      id: "92-fb-3",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ you would stop smoking.** ("Keşke sigarayı bıraksan.")',
      answer: "wish",
      acceptedAnswers: ["wish"],
      explanation:
        "Doğru cevap **wish**: I wish you would stop smoking. (wish + would)",
      speakText: "I wish you would stop smoking.",
    },
    {
      id: "92-fb-4",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ I hadn\'t eaten so much.** ("Keşke bu kadar yemeseydim.")',
      answer: "wish",
      acceptedAnswers: ["wish"],
      explanation:
        "Doğru cevap **wish**: I wish I hadn't eaten so much. (wish + Past Perfect)",
      speakText: "I wish I hadn't eaten so much.",
    },
    {
      id: "92-fb-5",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We wish it _____ (be) so expensive.** ("Keşke bu kadar pahalı olmasa.")',
      answer: "weren't",
      acceptedAnswers: ["weren't", "were not"],
      explanation:
        "Doğru cevap **weren't**: We wish it weren't so expensive. (were)",
      speakText: "We wish it weren't so expensive.",
    },
    {
      id: "92-fb-6",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ it weren\'t so expensive.** ("Keşke bu kadar pahalı olmasa.")',
      answer: "wish",
      acceptedAnswers: ["wish"],
      explanation:
        "Doğru cevap **wish**: We wish it weren't so expensive. (were)",
      speakText: "We wish it weren't so expensive.",
    },
    {
      id: "92-fb-7",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (wish) he had gone to the party.** ("Keşke partiye gitseydi.")',
      answer: "wishes",
      acceptedAnswers: ["wishes"],
      explanation:
        "Doğru cevap **wishes**: He wishes he had gone to the party. (geçmiş)",
      speakText: "He wishes he had gone to the party.",
    },
    {
      id: "92-fb-8",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wish I _____ a bigger flat.** ("Keşke daha büyük bir dairem olsa.")',
      answer: "had",
      acceptedAnswers: ["had"],
      explanation:
        "Doğru cevap **had**: I wish I had a bigger flat. (wish + Past)",
      speakText: "I wish I had a bigger flat.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "92-tf-1",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"We wish it wasn\'t so expensive." cümlesi ("Keşke bu kadar pahalı olmasa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wasn't** yerine **weren't** gelmeli: We wish it weren't so expensive.",
    },
    {
      id: "92-tf-2",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"I wish I hadn\'t ate so much." cümlesi ("Keşke bu kadar yemeseydim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hadn't ate** yerine **hadn't eaten** gelmeli: I wish I hadn't eaten so much.",
    },
    {
      id: "92-tf-3",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"I wishes I had a bigger flat." cümlesi ("Keşke daha büyük bir dairem olsa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wishes** yerine **wish** gelmeli: I wish I had a bigger flat.",
    },
    {
      id: "92-tf-4",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"He wishes he had gone to the party." cümlesi ("Keşke partiye gitseydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He wishes he had gone to the party.** (geçmiş)",
      speakText: "He wishes he had gone to the party.",
    },
    {
      id: "92-tf-5",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"He wishes he had went to the party." cümlesi ("Keşke partiye gitseydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had went** yerine **had gone** gelmeli: He wishes he had gone to the party.",
    },
    {
      id: "92-tf-6",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"She wishes she speaked French." cümlesi ("Keşke Fransızca konuşsa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **speaked** yerine **spoke** gelmeli: She wishes she spoke French.",
    },
    {
      id: "92-tf-7",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"I wish I had a bigger flat." cümlesi ("Keşke daha büyük bir dairem olsa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I wish I had a bigger flat.** (wish + Past)",
      speakText: "I wish I had a bigger flat.",
    },
    {
      id: "92-tf-8",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"I wish you woulds stop smoking." cümlesi ("Keşke sigarayı bıraksan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds** yerine **would** gelmeli: I wish you would stop smoking.",
    },
  ],
  exercisesMatching: [
    {
      id: "92-match-1",
      subtopicId: "92-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
      ],
    },
    {
      id: "92-match-2",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
      ],
    },
    {
      id: "92-match-3",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
      ],
    },
    {
      id: "92-match-4",
      subtopicId: "92-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
      ],
    },
    {
      id: "92-match-5",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
      ],
    },
    {
      id: "92-match-6",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
      ],
    },
    {
      id: "92-match-7",
      subtopicId: "92-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
      ],
    },
    {
      id: "92-match-8",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
      ],
    },
    {
      id: "92-match-9",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
      ],
    },
    {
      id: "92-match-10",
      subtopicId: "92-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
      ],
    },
    {
      id: "92-match-11",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
      ],
    },
    {
      id: "92-match-12",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wish you would stop smoking.",
          right: "Keşke sigarayı bıraksan.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
      ],
    },
    {
      id: "92-match-13",
      subtopicId: "92-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
      ],
    },
    {
      id: "92-match-14",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
        {
          left: "I wish I had a bigger flat.",
          right: "Keşke daha büyük bir dairem olsa.",
        },
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
      ],
    },
    {
      id: "92-match-15",
      subtopicId: "92-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wish I hadn't eaten so much.",
          right: "Keşke bu kadar yemeseydim.",
        },
        {
          left: "He wishes he had gone to the party.",
          right: "Keşke partiye gitseydi.",
        },
        {
          left: "She wishes she spoke French.",
          right: "Keşke Fransızca konuşsa.",
        },
        {
          left: "We wish it weren't so expensive.",
          right: "Keşke bu kadar pahalı olmasa.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "92-cw-1",
      subtopicId: "92-1",
      type: "crossword",
      rows: 5,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I wish you _____ stop smoking. ("Keşke sigarayı bıraksan.")',
          answer: "WOULD",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I _____ I had a bigger flat. ("Keşke daha büyük bir dairem olsa.")',
          answer: "WISH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ (wish) she spoke French. ("Keşke Fransızca konuşsa.")',
          answer: "WISHES",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She wishes she _____ (speak) French. ("Keşke Fransızca konuşsa.")',
          answer: "SPOKE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I wish I _____ a bigger flat. ("Keşke daha büyük bir dairem olsa.")',
          answer: "HAD",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "92-listen-1",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I wish I hadn't eaten so much.",
      answer: "I wish I hadn't eaten so much.",
      acceptedAnswers: [
        "I wish I hadn't eaten so much.",
        "I wish I hadn't eaten so much",
        "I wish I had not eaten so much.",
        "I wish I had not eaten so much",
      ],
      explanation:
        'Duyulan cümle: **I wish I hadn\'t eaten so much.** ("Keşke bu kadar yemeseydim.")',
    },
    {
      id: "92-listen-2",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I wish I had a bigger flat.",
      answer: "I wish I had a bigger flat.",
      acceptedAnswers: [
        "I wish I had a bigger flat.",
        "I wish I had a bigger flat",
      ],
      explanation:
        'Duyulan cümle: **I wish I had a bigger flat.** ("Keşke daha büyük bir dairem olsa.")',
    },
    {
      id: "92-listen-3",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We wish it weren't so expensive.",
      answer: "We wish it weren't so expensive.",
      acceptedAnswers: [
        "We wish it weren't so expensive.",
        "We wish it weren't so expensive",
        "We wish it were not so expensive.",
        "We wish it were not so expensive",
      ],
      explanation:
        'Duyulan cümle: **We wish it weren\'t so expensive.** ("Keşke bu kadar pahalı olmasa.")',
    },
    {
      id: "92-listen-4",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I wish you would stop smoking.",
      answer: "I wish you would stop smoking.",
      acceptedAnswers: [
        "I wish you would stop smoking.",
        "I wish you would stop smoking",
      ],
      explanation:
        'Duyulan cümle: **I wish you would stop smoking.** ("Keşke sigarayı bıraksan.")',
    },
  ],
  test: [
    {
      id: "test-92-mc-1",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She wishes she _____ French.** ("Keşke Fransızca konuşsa.")',
      options: ["spoke", "spoken", "speaked", "speaking"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **spoke**: She wishes she spoke French. (dilek)",
      speakText: "She wishes she spoke French.",
    },
    {
      id: "test-92-mc-2",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ he had gone to the party.** ("Keşke partiye gitseydi.")',
      options: ["wishing", "wishes", "wish", "is wish"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **wishes**: He wishes he had gone to the party. (geçmiş)",
      speakText: "He wishes he had gone to the party.",
    },
    {
      id: "test-92-mc-3",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ she spoke French.** ("Keşke Fransızca konuşsa.")',
      options: ["wishing", "wish", "wishes", "is wish"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **wishes**: She wishes she spoke French. (dilek)",
      speakText: "She wishes she spoke French.",
    },
    {
      id: "test-92-mc-4",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"Keşke bu kadar yemeseydim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wishing I hadn't eaten so much.",
        "I wish I hadn't eaten so much.",
        "I wish I hadn't eat so much.",
        "I wishes I hadn't eaten so much.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I wish I hadn't eaten so much.** (wish + Past Perfect)",
    },
    {
      id: "test-92-mc-5",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"Keşke daha büyük bir dairem olsa." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wishing I had a bigger flat.",
        "I wish I has a bigger flat.",
        "I wish I have a bigger flat.",
        "I wish I had a bigger flat.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I wish I had a bigger flat.** (wish + Past)",
    },
    {
      id: "test-92-mc-6",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        '"Keşke partiye gitseydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He wishes he had gone to the party.",
        "He wish he had gone to the party.",
        "He wishing he had gone to the party.",
        "He wishes he had went to the party.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He wishes he had gone to the party.** (geçmiş)",
    },
    {
      id: "test-92-mc-7",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wish you _____ stop smoking.** ("Keşke sigarayı bıraksan.")',
      options: ["woulds", "does would", "would to", "would"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would**: I wish you would stop smoking. (wish + would)",
      speakText: "I wish you would stop smoking.",
    },
    {
      id: "test-92-fb-1",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (wish) she spoke French.** ("Keşke Fransızca konuşsa.")',
      answer: "wishes",
      acceptedAnswers: ["wishes"],
      explanation:
        "Doğru cevap **wishes**: She wishes she spoke French. (dilek)",
      speakText: "She wishes she spoke French.",
    },
    {
      id: "test-92-fb-2",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wish I _____ (eat) so much.** ("Keşke bu kadar yemeseydim.")',
      answer: "hadn't eaten",
      acceptedAnswers: ["hadn't eaten", "had not eaten"],
      explanation:
        "Doğru cevap **hadn't eaten**: I wish I hadn't eaten so much. (wish + Past Perfect)",
      speakText: "I wish I hadn't eaten so much.",
    },
    {
      id: "test-92-fb-3",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She wishes she _____ (speak) French.** ("Keşke Fransızca konuşsa.")',
      answer: "spoke",
      acceptedAnswers: ["spoke"],
      explanation:
        "Doğru cevap **spoke**: She wishes she spoke French. (dilek)",
      speakText: "She wishes she spoke French.",
    },
    {
      id: "test-92-tf-1",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"I wish you would stop smoking." cümlesi ("Keşke sigarayı bıraksan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I wish you would stop smoking.** (wish + would)",
      speakText: "I wish you would stop smoking.",
    },
    {
      id: "test-92-tf-2",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"I wish I hadn\'t eaten so much." cümlesi ("Keşke bu kadar yemeseydim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I wish I hadn't eaten so much.** (wish + Past Perfect)",
      speakText: "I wish I hadn't eaten so much.",
    },
    {
      id: "test-92-tf-3",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"We wish it weren\'t so expensive." cümlesi ("Keşke bu kadar pahalı olmasa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We wish it weren't so expensive.** (were)",
      speakText: "We wish it weren't so expensive.",
    },
    {
      id: "test-92-tf-4",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"She wishes she spoke French." cümlesi ("Keşke Fransızca konuşsa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She wishes she spoke French.** (dilek)",
      speakText: "She wishes she spoke French.",
    },
    {
      id: "test-92-listen-1",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He wishes he had gone to the party.",
      answer: "He wishes he had gone to the party.",
      acceptedAnswers: [
        "He wishes he had gone to the party.",
        "He wishes he had gone to the party",
      ],
      explanation:
        'Duyulan cümle: **He wishes he had gone to the party.** ("Keşke partiye gitseydi.")',
    },
    {
      id: "test-92-listen-2",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She wishes she spoke French.",
      answer: "She wishes she spoke French.",
      acceptedAnswers: [
        "She wishes she spoke French.",
        "She wishes she spoke French",
      ],
      explanation:
        'Duyulan cümle: **She wishes she spoke French.** ("Keşke Fransızca konuşsa.")',
    },
  ],
};
