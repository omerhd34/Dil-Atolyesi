import type { TopicContent } from "@/data/grammar/types";

export const topicContent5: TopicContent = {
  topicId: "5",
  level: "A1",
  title: "İyelik Zamirleri",
  titleEng: "Possessive Pronouns",
  titleEx: "Mine, Yours, His, Hers, Ours, Theirs",
  intro:
    "İyelik zamirleri «benimki, seninki, onunki» anlamına gelir ve ismin yerini tutar: **\\This book is mine.\\** (Bu kitap benim.) **\\Mine, yours, his, hers, ours, theirs\\** kelimelerinden sonra isim gelmez, çünkü neyden söz edildiği zaten bellidir. **\\My\\** ile **\\mine\\** arasındaki fark buradadır: **\\my book\\** derken isim söylenir, **\\mine\\** derken söylenmez.",
  testIntro:
    "Bu test, **İyelik Zamirleri** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: **Çoktan Seçmeli** (2). Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "5-1",
        title: "İyelik Zamirleri",
        titleEn: "Possessive Pronouns",
        paragraphs: [
          "İyelik **zamirleri** ismin yerine geçer; cümlede **tek başına** veya **\\be\\** fiilinden sonra kullanılır. **\\mine\\** = benimki, **\\yours\\** = seninki / sizinki, **\\theirs\\** = onlarınki. Yanında bir isim gelmez: **\\This book is mine.\\** (**\\mine book\\** denmez.)",
          "İyelik **sıfatı** ile **zamir** karıştırılmamalıdır. **\\my\\** + isim (**\\my phone\\**) bir arada; **\\mine\\** zaten ismin yerini tutar (**\\The phone is mine.\\**). Aynı ayrım **\\your\\** / **\\yours\\**, **\\our\\** / **\\ours\\**, **\\their\\** / **\\theirs\\** için de geçerlidir.",
          "**\\His\\** ve **\\hers\\** yalnızca kişilere özgüdür; **\\its\\** iyelik zamiri günlük İngilizcede neredeyse hiç kullanılmaz. Çoğu zaman **\\his\\** erkek, **\\hers\\** kadın için **onunki** anlamına gelir: **\\His is blue, hers is red.\\**",
          "Kısa cevaplarda iyelik zamiri çok iş görür. **\\Whose bag is this? — It's mine.\\** / **\\Is this yours? — No, it's theirs.\\** gibi diyaloglarda ismi tekrar etmeden cevap verirsin. Karttaki her satırı bir soru–cevap çiftiyle eşleştirmeyi dene.",
        ],
        examplesTitle: "İşlenecek kalıplar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Açıklama",
        },
        examples: [
          {
            en: "Mine",
            tr: "Benimki",
          },
          {
            en: "Yours",
            tr: "Seninki & Sizinki",
          },
          {
            en: "His",
            tr: "Onunki (Erkek)",
          },
          {
            en: "Hers",
            tr: "Onunki (Kadın)",
          },
          {
            en: "Ours",
            tr: "Bizimki",
          },
          {
            en: "Theirs",
            tr: "Onlarınki",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "5-mc-1",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"Yours" ifadesinin Türkçesi hangisidir?',
      options: ["Onunki (Erkek)", "Seninki & Sizinki", "Benimki", "Bizimki"],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Seninki & Sizinki**",
      speakText: "Yours",
    },
    {
      id: "5-mc-2",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"Mine" ifadesinin Türkçesi hangisidir?',
      options: [
        "Onunki (Kadın)",
        "Benimki",
        "Seninki & Sizinki",
        "Onunki (Erkek)",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Benimki**",
      speakText: "Mine",
    },
    {
      id: "5-mc-3",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"His" ifadesinin Türkçesi hangisidir?',
      options: ["Seninki & Sizinki", "Bizimki", "Onlarınki", "Onunki (Erkek)"],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Onunki (Erkek)**",
      speakText: "His",
    },
    {
      id: "5-mc-4",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"Hers" ifadesinin Türkçesi hangisidir?',
      options: ["Seninki & Sizinki", "Bizimki", "Onunki (Kadın)", "Benimki"],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Onunki (Kadın)**",
      speakText: "Hers",
    },
  ],
  exercisesFillBlank: [],
  exercisesTrueFalse: [],
  exercisesMatching: [
    {
      id: "5-match-1",
      subtopicId: "5-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
      ],
    },
    {
      id: "5-match-2",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Mine",
          right: "Benimki",
        },
      ],
    },
    {
      id: "5-match-3",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
      ],
    },
    {
      id: "5-match-4",
      subtopicId: "5-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
      ],
    },
    {
      id: "5-match-5",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
      ],
    },
    {
      id: "5-match-6",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
      ],
    },
    {
      id: "5-match-7",
      subtopicId: "5-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
      ],
    },
    {
      id: "5-match-8",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
      ],
    },
    {
      id: "5-match-9",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Mine",
          right: "Benimki",
        },
      ],
    },
    {
      id: "5-match-10",
      subtopicId: "5-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
      ],
    },
    {
      id: "5-match-11",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
      ],
    },
    {
      id: "5-match-12",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
      ],
    },
    {
      id: "5-match-13",
      subtopicId: "5-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "Yours",
          right: "Seninki & Sizinki",
        },
      ],
    },
    {
      id: "5-match-14",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "His",
          right: "Onunki (Erkek)",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
      ],
    },
    {
      id: "5-match-15",
      subtopicId: "5-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Mine",
          right: "Benimki",
        },
        {
          left: "Ours",
          right: "Bizimki",
        },
        {
          left: "Hers",
          right: "Onunki (Kadın)",
        },
        {
          left: "Theirs",
          right: "Onlarınki",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [],
  test: [
    {
      id: "test-5-mc-1",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"Ours" ifadesinin Türkçesi hangisidir?',
      options: ["Onunki (Kadın)", "Bizimki", "Benimki", "Seninki & Sizinki"],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bizimki**",
      speakText: "Ours",
    },
    {
      id: "test-5-mc-2",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"Theirs" ifadesinin Türkçesi hangisidir?',
      options: ["Onlarınki", "Benimki", "Bizimki", "Onunki (Kadın)"],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Onlarınki**",
      speakText: "Theirs",
    },
  ],
};
