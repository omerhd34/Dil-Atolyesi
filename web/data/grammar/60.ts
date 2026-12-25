import type { TopicContent } from "@/data/grammar/types";

export const topicContent60: TopicContent = {
  topicId: "60",
  level: "A2",
  title: "Katılma & Benzerlik Bildirme",
  titleEng: "Expressing Agreement and Similarity",
  titleEx: "So / Neither",
  intro:
    "Birine «ben de» demenin iki yolu vardır. Olumlu bir cümleye **\\so\\**, olumsuz bir cümleye **\\neither\\** ile katılırsın: **\\I love tea. – So do I.\\**, **\\I don't smoke. – Neither do I.\\** Yardımcı fiil ilk cümleden alınır ve özneden önce gelir: **\\I am tired. – So am I.\\** Daha basit seçenekler olarak **\\Me too\\** ve **\\Me neither\\** de günlük konuşmada yaygındır.",
  testIntro:
    "Bu test, **Katılma & Benzerlik Bildirme** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "60-1",
        title: "Katılma & Benzerlik Bildirme",
        titleEn: "Expressing Agreement and Similarity",
        paragraphs: [
          "Olumlu katılma: **\\So + yardımcı + özne\\**: **\\I like jazz. — So do I.\\**",
          "Olumsuz katılma: **\\Neither + yardımcı + özne\\**: **\\I don't drink coffee. — Neither do I.\\**",
          "Yardımcı fiil önceki cümleyle aynı türden olmalı (**\\do\\**, **\\can\\**, **\\will\\**, **\\have\\**).",
          "Arkadaşınla diyalog kur: dört cümle, iki **so**, iki **neither**.",
        ],
        examplesTitle: "So / neither",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\love\\ this song. — \\So do\\ I.",
            tr: "Bu şarkıyı seviyorum. — Ben de.",
            note: "so do I",
          },
          {
            en: "She \\can\\ swim. — \\So can\\ he.",
            tr: "O yüzebilir. — O da.",
            note: "so can he",
          },
          {
            en: "I \\don't\\ eat meat. — \\Neither do\\ I.",
            tr: "Et yemem. — Ben de yemem.",
            note: "neither do I",
          },
          {
            en: "He \\wasn't\\ happy. — \\Neither was\\ she.",
            tr: "Mutlu değildi. — O da değildi.",
            note: "neither was",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "60-mc-1",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I love this song. — _____ I.** ("Bu şarkıyı seviyorum. — Ben de.")',
      options: ["Such do", "So does", "So are", "So do"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **So do**: I love this song. — So do I. (so do I)",
      speakText: "I love this song. — So do I.",
    },
    {
      id: "60-mc-2",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ eat meat. — Neither do I.** ("Et yemem. — Ben de yemem.")',
      options: ["doesn't", "aren't", "don't"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **don't**: I don't eat meat. — Neither do I. (neither do I)",
      speakText: "I don't eat meat. — Neither do I.",
    },
    {
      id: "60-mc-3",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ happy. — Neither was she.** ("Mutlu değildi. — O da değildi.")',
      options: ["weren't", "didn't", "wasn't"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **wasn't**: He wasn't happy. — Neither was she. (neither was)",
      speakText: "He wasn't happy. — Neither was she.",
    },
    {
      id: "60-mc-4",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I don\'t eat meat. — _____ I.** ("Et yemem. — Ben de yemem.")',
      options: ["Either do", "Neither does", "Neither do", "Neither are"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Neither do**: I don't eat meat. — Neither do I. (neither do I)",
      speakText: "I don't eat meat. — Neither do I.",
    },
    {
      id: "60-mc-5",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt: '"She can swim. — So can he." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu şarkıyı seviyorum. — Ben de.",
        "O yüzebilir. — O da.",
        "Et yemem. — Ben de yemem.",
        "Mutlu değildi. — O da değildi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **O yüzebilir. — O da.**",
      speakText: "She can swim. — So can he.",
    },
    {
      id: "60-mc-6",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt: '"I love this song. — So do I." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu şarkıyı seviyorum. — Ben de.",
        "O yüzebilir. — O da.",
        "Mutlu değildi. — O da değildi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu şarkıyı seviyorum. — Ben de.**",
      speakText: "I love this song. — So do I.",
    },
    {
      id: "60-mc-7",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"I don\'t eat meat. — Neither do I." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mutlu değildi. — O da değildi.",
        "O yüzebilir. — O da.",
        "Et yemem. — Ben de yemem.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Et yemem. — Ben de yemem.**",
      speakText: "I don't eat meat. — Neither do I.",
    },
    {
      id: "60-mc-8",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"Bu şarkıyı seviyorum. — Ben de." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I loves this song. — So do I.",
        "I love this song. — So are I.",
        "I love this song. — So do I.",
        "I loving this song. — So do I.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I love this song. — So do I.** (so do I)",
    },
    {
      id: "60-mc-9",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ this song. — So do I.** ("Bu şarkıyı seviyorum. — Ben de.")',
      options: ["loves", "to love", "loving", "love"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **love**: I love this song. — So do I. (so do I)",
      speakText: "I love this song. — So do I.",
    },
    {
      id: "60-mc-10",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"He wasn\'t happy. — Neither was she." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu şarkıyı seviyorum. — Ben de.",
        "Mutlu değildi. — O da değildi.",
        "O yüzebilir. — O da.",
        "Et yemem. — Ben de yemem.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Mutlu değildi. — O da değildi.**",
      speakText: "He wasn't happy. — Neither was she.",
    },
    {
      id: "60-mc-11",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"Mutlu değildi. — O da değildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He weren't happy. — Neither was she.",
        "He wasn't happy. — Neither was she.",
        "He wasn't happy. — Neither were she.",
        "He didn't happy. — Neither was she.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **He wasn't happy. — Neither was she.** (neither was)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "60-fb-1",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (be) happy. — Neither was she.** ("Mutlu değildi. — O da değildi.")',
      answer: "wasn't",
      acceptedAnswers: ["wasn't", "was not"],
      explanation:
        "Doğru cevap **wasn't**: He wasn't happy. — Neither was she. (neither was)",
      speakText: "He wasn't happy. — Neither was she.",
    },
    {
      id: "60-fb-2",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I don\'t eat meat. — _____ I.** ("Et yemem. — Ben de yemem.")',
      answer: "Neither do",
      acceptedAnswers: ["Neither do"],
      explanation:
        "Doğru cevap **Neither do**: I don't eat meat. — Neither do I. (neither do I)",
      speakText: "I don't eat meat. — Neither do I.",
    },
    {
      id: "60-fb-3",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ swim. — So can he.** ("O yüzebilir. — O da.")',
      answer: "can",
      acceptedAnswers: ["can"],
      explanation:
        "Doğru cevap **can**: She can swim. — So can he. (so can he)",
      speakText: "She can swim. — So can he.",
    },
    {
      id: "60-fb-4",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I love this song. — _____ I.** ("Bu şarkıyı seviyorum. — Ben de.")',
      answer: "So do",
      acceptedAnswers: ["So do"],
      explanation:
        "Doğru cevap **So do**: I love this song. — So do I. (so do I)",
      speakText: "I love this song. — So do I.",
    },
    {
      id: "60-fb-5",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ eat meat. — Neither do I.** ("Et yemem. — Ben de yemem.")',
      answer: "don't",
      acceptedAnswers: ["don't", "do not"],
      explanation:
        "Doğru cevap **don't**: I don't eat meat. — Neither do I. (neither do I)",
      speakText: "I don't eat meat. — Neither do I.",
    },
    {
      id: "60-fb-6",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He wasn\'t happy. — _____ she.** ("Mutlu değildi. — O da değildi.")',
      answer: "Neither was",
      acceptedAnswers: ["Neither was"],
      explanation:
        "Doğru cevap **Neither was**: He wasn't happy. — Neither was she. (neither was)",
      speakText: "He wasn't happy. — Neither was she.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "60-tf-1",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"I doesn\'t eat meat. — Neither do I." cümlesi ("Et yemem. — Ben de yemem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't** yerine **don't** gelmeli: I don't eat meat. — Neither do I.",
    },
    {
      id: "60-tf-2",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"She can swim. — So cans he." cümlesi ("O yüzebilir. — O da.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **So cans** yerine **So can** gelmeli: She can swim. — So can he.",
    },
    {
      id: "60-tf-3",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"I loves this song. — So do I." cümlesi ("Bu şarkıyı seviyorum. — Ben de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **loves** yerine **love** gelmeli: I love this song. — So do I.",
    },
    {
      id: "60-tf-4",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"I love this song. — So do I." cümlesi ("Bu şarkıyı seviyorum. — Ben de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I love this song. — So do I.** (so do I)",
      speakText: "I love this song. — So do I.",
    },
    {
      id: "60-tf-5",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"She can swim. — So can he." cümlesi ("O yüzebilir. — O da.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She can swim. — So can he.** (so can he)",
      speakText: "She can swim. — So can he.",
    },
    {
      id: "60-tf-6",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"He weren\'t happy. — Neither was she." cümlesi ("Mutlu değildi. — O da değildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **weren't** yerine **wasn't** gelmeli: He wasn't happy. — Neither was she.",
    },
  ],
  exercisesMatching: [
    {
      id: "60-match-1",
      subtopicId: "60-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I love this song. — So do I.",
          right: "Bu şarkıyı seviyorum. — Ben de.",
        },
        {
          left: "She can swim. — So can he.",
          right: "O yüzebilir. — O da.",
        },
        {
          left: "He wasn't happy. — Neither was she.",
          right: "Mutlu değildi. — O da değildi.",
        },
        {
          left: "I don't eat meat. — Neither do I.",
          right: "Et yemem. — Ben de yemem.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "60-listen-1",
      subtopicId: "60-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He wasn't happy. — Neither was she.",
      answer: "He wasn't happy. — Neither was she.",
      acceptedAnswers: [
        "He wasn't happy. — Neither was she.",
        "He wasn't happy. — Neither was she",
        "He was not happy. — Neither was she.",
        "He was not happy. — Neither was she",
      ],
      explanation:
        'Duyulan cümle: **He wasn\'t happy. — Neither was she.** ("Mutlu değildi. — O da değildi.")',
    },
    {
      id: "60-listen-2",
      subtopicId: "60-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She can swim. — So can he.",
      answer: "She can swim. — So can he.",
      acceptedAnswers: [
        "She can swim. — So can he.",
        "She can swim. — So can he",
      ],
      explanation:
        'Duyulan cümle: **She can swim. — So can he.** ("O yüzebilir. — O da.")',
    },
  ],
  test: [
    {
      id: "test-60-mc-1",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He wasn\'t happy. — _____ she.** ("Mutlu değildi. — O da değildi.")',
      options: ["Neither were", "Neither was", "Neither been", "Neither be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Neither was**: He wasn't happy. — Neither was she. (neither was)",
      speakText: "He wasn't happy. — Neither was she.",
    },
    {
      id: "test-60-mc-2",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ swim. — So can he.** ("O yüzebilir. — O da.")',
      options: ["cans", "can to", "can", "does can"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **can**: She can swim. — So can he. (so can he)",
      speakText: "She can swim. — So can he.",
    },
    {
      id: "test-60-mc-3",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt: '"O yüzebilir. — O da." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She can swim. — So cans he.",
        "She can swim. — So can he.",
        "She cans swim. — So can he.",
        "She can swim. — So can to he.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She can swim. — So can he.** (so can he)",
    },
    {
      id: "test-60-mc-4",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"Et yemem. — Ben de yemem." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I aren't eat meat. — Neither do I.",
        "I don't eat meat. — Neither does I.",
        "I don't eat meat. — Neither are I.",
        "I don't eat meat. — Neither do I.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I don't eat meat. — Neither do I.** (neither do I)",
    },
    {
      id: "test-60-mc-5",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She can swim. — _____ he.** ("O yüzebilir. — O da.")',
      options: ["So can to", "So cans", "So does can", "So can"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **So can**: She can swim. — So can he. (so can he)",
      speakText: "She can swim. — So can he.",
    },
    {
      id: "test-60-fb-1",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ this song. — So do I.** ("Bu şarkıyı seviyorum. — Ben de.")',
      answer: "love",
      acceptedAnswers: ["love"],
      explanation:
        "Doğru cevap **love**: I love this song. — So do I. (so do I)",
      speakText: "I love this song. — So do I.",
    },
    {
      id: "test-60-fb-2",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She can swim. — _____ he.** ("O yüzebilir. — O da.")',
      answer: "So can",
      acceptedAnswers: ["So can"],
      explanation:
        "Doğru cevap **So can**: She can swim. — So can he. (so can he)",
      speakText: "She can swim. — So can he.",
    },
    {
      id: "test-60-tf-1",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"I don\'t eat meat. — Neither do I." cümlesi ("Et yemem. — Ben de yemem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I don't eat meat. — Neither do I.** (neither do I)",
      speakText: "I don't eat meat. — Neither do I.",
    },
    {
      id: "test-60-tf-2",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"He wasn\'t happy. — Neither was she." cümlesi ("Mutlu değildi. — O da değildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He wasn't happy. — Neither was she.** (neither was)",
      speakText: "He wasn't happy. — Neither was she.",
    },
    {
      id: "test-60-listen-1",
      subtopicId: "60-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I don't eat meat. — Neither do I.",
      answer: "I don't eat meat. — Neither do I.",
      acceptedAnswers: [
        "I don't eat meat. — Neither do I.",
        "I don't eat meat. — Neither do I",
        "I do not eat meat. — Neither do I.",
        "I do not eat meat. — Neither do I",
      ],
      explanation:
        'Duyulan cümle: **I don\'t eat meat. — Neither do I.** ("Et yemem. — Ben de yemem.")',
    },
    {
      id: "test-60-listen-2",
      subtopicId: "60-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I love this song. — So do I.",
      answer: "I love this song. — So do I.",
      acceptedAnswers: [
        "I love this song. — So do I.",
        "I love this song. — So do I",
      ],
      explanation:
        'Duyulan cümle: **I love this song. — So do I.** ("Bu şarkıyı seviyorum. — Ben de.")',
    },
  ],
};
