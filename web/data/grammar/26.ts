import type { TopicContent } from "@/data/grammar/types";

export const topicContent26: TopicContent = {
  topicId: "26",
  level: "A1",
  title: "Fiillerin Temel Biçimleri",
  titleEng: "Basic Verb Forms",
  titleEx: "Base Form, Past Simple, Past Participle, V1, V2, V3",
  intro:
    "İngilizcede her fiilin üç temel biçimi vardır: **V1** (yalın hâl), **V2** (geçmiş hâl) ve **V3** (past participle). Düzenli fiillerde ikinci ve üçüncü biçim **\\-ed\\** ekiyle yapılır: **\\work – worked – worked\\**. Düzensiz fiiller ise kendine özgü değişir: **\\go – went – gone\\**, **\\see – saw – seen\\**. V2 geçmiş zaman cümlelerinde, V3 ise perfect zamanlarda ve edilgen yapıda kullanılır.",
  testIntro:
    "Bu test, **Fiillerin Temel Biçimleri** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: **Çoktan Seçmeli** (2). Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "26-1",
        title: "Fiillerin Temel Biçimleri",
        titleEn: "Basic Verb Forms",
        paragraphs: [
          "Çoğu İngilizce fiil üç ana yüzey taşır: **\\V1\\** (mastar / geniş zaman çekimi), **\\V2\\** (geçmiş zaman), **\\V3\\** (past participle — perfect ve pasif için; A1'de tanı). Örnek: **\\work – worked – worked\\**.",
          "Düzenli fiillerde **\\V2\\** ve **\\V3\\** aynıdır ve **\\-ed\\** ile oluşur: **\\play → played\\**. Düzensizlerde üçüncü sütun ezberlenir: **\\go → went → gone\\**, **\\see → saw → seen\\**. Sözlük ve kartlarda bu üçlü birlikte verilir.",
          "**\\Base form\\** = V1 = mastar. **\\Past simple\\** formu geçmiş anlatır (**\\I worked yesterday.\\**). **\\Past participle\\** şimdilik şekil olarak tanınır; anlamı ileri zamanlarda açılır.",
          "Günlük beş fiil seç; üç sütunlu tablo yap. Düzenli ve düzensiz karışık olsun. Seslendirerek **\\V2\\** biçimini oturt.",
        ],
        examplesTitle: "V1 – V2 – V3",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "V1 / V2 / V3",
          tr: "Anlam",
        },
        examples: [
          {
            en: "work / worked / worked",
            tr: "çalışmak",
            note: "düzenli",
          },
          {
            en: "play / played / played",
            tr: "oynamak",
            note: "düzenli",
          },
          {
            en: "go / went / gone",
            tr: "gitmek",
            note: "düzensiz",
          },
          {
            en: "see / saw / seen",
            tr: "görmek",
            note: "düzensiz",
          },
          {
            en: "be / was|were / been",
            tr: "olmak",
            note: "düzensiz",
          },
          {
            en: "have / had / had",
            tr: "sahip olmak",
            note: "düzensiz",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "26-mc-1",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"work / worked / worked" ifadesinin Türkçesi hangisidir?',
      options: ["olmak", "gitmek", "sahip olmak", "çalışmak"],
      correctIndex: 3,
      explanation: "Doğru çeviri: **çalışmak**",
      speakText: "work / worked / worked",
    },
    {
      id: "26-mc-2",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"be / was|were / been" ifadesinin Türkçesi hangisidir?',
      options: ["gitmek", "görmek", "oynamak", "olmak"],
      correctIndex: 3,
      explanation: "Doğru çeviri: **olmak**",
      speakText: "be / was|were / been",
    },
    {
      id: "26-mc-3",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"play / played / played" ifadesinin Türkçesi hangisidir?',
      options: ["sahip olmak", "oynamak", "görmek", "çalışmak"],
      correctIndex: 1,
      explanation: "Doğru çeviri: **oynamak**",
      speakText: "play / played / played",
    },
    {
      id: "26-mc-4",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"see / saw / seen" ifadesinin Türkçesi hangisidir?',
      options: ["olmak", "görmek", "gitmek", "çalışmak"],
      correctIndex: 1,
      explanation: "Doğru çeviri: **görmek**",
      speakText: "see / saw / seen",
    },
  ],
  exercisesFillBlank: [],
  exercisesTrueFalse: [],
  exercisesMatching: [
    {
      id: "26-match-1",
      subtopicId: "26-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
      ],
    },
    {
      id: "26-match-2",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "see / saw / seen",
          right: "görmek",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "be / was|were / been",
          right: "olmak",
        },
      ],
    },
    {
      id: "26-match-3",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
      ],
    },
    {
      id: "26-match-4",
      subtopicId: "26-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
      ],
    },
    {
      id: "26-match-5",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
      ],
    },
    {
      id: "26-match-6",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
      ],
    },
    {
      id: "26-match-7",
      subtopicId: "26-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
      ],
    },
    {
      id: "26-match-8",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
      ],
    },
    {
      id: "26-match-9",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
      ],
    },
    {
      id: "26-match-10",
      subtopicId: "26-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
      ],
    },
    {
      id: "26-match-11",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "be / was|were / been",
          right: "olmak",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
      ],
    },
    {
      id: "26-match-12",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "see / saw / seen",
          right: "görmek",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
      ],
    },
    {
      id: "26-match-13",
      subtopicId: "26-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
      ],
    },
    {
      id: "26-match-14",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
        {
          left: "see / saw / seen",
          right: "görmek",
        },
        {
          left: "be / was|were / been",
          right: "olmak",
        },
      ],
    },
    {
      id: "26-match-15",
      subtopicId: "26-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "work / worked / worked",
          right: "çalışmak",
        },
        {
          left: "play / played / played",
          right: "oynamak",
        },
        {
          left: "go / went / gone",
          right: "gitmek",
        },
        {
          left: "have / had / had",
          right: "sahip olmak",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [],
  test: [
    {
      id: "test-26-mc-1",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"go / went / gone" ifadesinin Türkçesi hangisidir?',
      options: ["görmek", "sahip olmak", "gitmek", "çalışmak"],
      correctIndex: 2,
      explanation: "Doğru çeviri: **gitmek**",
      speakText: "go / went / gone",
    },
    {
      id: "test-26-mc-2",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"have / had / had" ifadesinin Türkçesi hangisidir?',
      options: ["çalışmak", "gitmek", "sahip olmak", "görmek"],
      correctIndex: 2,
      explanation: "Doğru çeviri: **sahip olmak**",
      speakText: "have / had / had",
    },
  ],
};
