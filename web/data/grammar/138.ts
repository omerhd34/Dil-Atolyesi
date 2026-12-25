import type { TopicContent } from "@/data/grammar/types";

export const topicContent138: TopicContent = {
  topicId: "138",
  level: "B2",
  title: "Bağımlı Edatlar",
  titleEng: "Dependent Prepositions",
  titleEx: "Depend On, Apologise For, Good At",
  intro:
    "Birçok fiil, sıfat ve isim belirli bir edatla kalıplaşmıştır: **\\depend on\\**, **\\apologise for\\**, **\\good at\\**, **\\interested in\\**. Bu edatlar Türkçedeki eklerle birebir örtüşmez: «-e bağlı» derken **\\on\\**, «-den sorumlu» derken **\\responsible for\\** kullanılır. Bu yüzden kelimeyi edatıyla tek bir parça gibi öğrenmek en güvenli yoldur. Edattan sonra fiil gelirse **\\-ing\\** alır: **\\good at singing\\**.",
  testIntro:
    "Bu test, **Bağımlı Edatlar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "138-1",
        title: "Bağımlı Edatlar",
        titleEn: "Dependent Prepositions",
        paragraphs: [
          "**Bağımlı Edatlar** **\\Depend On\\**, **\\Apologise For\\**, **\\Good At\\** resmî ve akademik metinlerde neden, konu ve tutum bildirir.",
          "**\\Despite\\** isim öbeği alır; zıtlık kurar. **\\Owing To\\** / **\\Due To\\** neden bildirir. **\\Regarding\\** konu açar.",
          "**\\In Terms Of\\** / **\\With Regard To\\** yazılı üslupta yaygındır. Bağımlı fiiller (**\\Depend On\\**, **\\Apologise For\\**, **\\Good At\\**) sabit kalıplar gerektirir.",
          "Kısa paragraf yaz: en az iki **\\Depend On\\** ve bir **\\Good At\\** kullan.",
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
            en: "Success \\depends on\\ hard work.",
            tr: "Başarı sıkı çalışmaya bağlıdır.",
            note: "depend on",
          },
          {
            en: "Results \\depend on\\ consistent effort.",
            tr: "Sonuçlar tutarlı çabaya bağlıdır.",
            note: "Depend On",
          },
          {
            en: "I \\apologise for\\ the delay.",
            tr: "Gecikme için özür dilerim.",
            note: "fiil + for",
          },
          {
            en: "We \\apologise for\\ any inconvenience caused.",
            tr: "Verdiğimiz rahatsızlıktan özür dileriz.",
            note: "Apologise For",
          },
          {
            en: "She is \\good at\\ solving problems.",
            tr: "Sorun çözmede iyidir.",
            note: "adjective + at + -ing",
          },
          {
            en: "He is \\good at\\ explaining complex ideas.",
            tr: "Karmaşık fikirleri açıklamada iyidir.",
            note: "Good At",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "138-mc-1",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt: '"Success depends on hard work." ifadesinin Türkçesi hangisidir?',
      options: [
        "Başarı sıkı çalışmaya bağlıdır.",
        "Verdiğimiz rahatsızlıktan özür dileriz.",
        "Karmaşık fikirleri açıklamada iyidir.",
        "Sonuçlar tutarlı çabaya bağlıdır.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Başarı sıkı çalışmaya bağlıdır.**",
      speakText: "Success depends on hard work.",
    },
    {
      id: "138-mc-2",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ the delay.** ("Gecikme için özür dilerim.")',
      options: [
        "apologises for",
        "apologising for",
        "apologise for",
        "apologise since",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **apologise for**: I apologise for the delay. (fiil + for)",
      speakText: "I apologise for the delay.",
    },
    {
      id: "138-mc-3",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"Results depend on consistent effort." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sorun çözmede iyidir.",
        "Karmaşık fikirleri açıklamada iyidir.",
        "Sonuçlar tutarlı çabaya bağlıdır.",
        "Gecikme için özür dilerim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sonuçlar tutarlı çabaya bağlıdır.**",
      speakText: "Results depend on consistent effort.",
    },
    {
      id: "138-mc-4",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ any inconvenience caused.** ("Verdiğimiz rahatsızlıktan özür dileriz.")',
      options: [
        "apologise for",
        "apologises for",
        "apologising for",
        "apologise since",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **apologise for**: We apologise for any inconvenience caused. (Apologise For)",
      speakText: "We apologise for any inconvenience caused.",
    },
    {
      id: "138-mc-5",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"He is good at explaining complex ideas." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sonuçlar tutarlı çabaya bağlıdır.",
        "Sorun çözmede iyidir.",
        "Karmaşık fikirleri açıklamada iyidir.",
        "Gecikme için özür dilerim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Karmaşık fikirleri açıklamada iyidir.**",
      speakText: "He is good at explaining complex ideas.",
    },
    {
      id: "138-mc-6",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"We apologise for any inconvenience caused." ifadesinin Türkçesi hangisidir?',
      options: [
        "Başarı sıkı çalışmaya bağlıdır.",
        "Verdiğimiz rahatsızlıktan özür dileriz.",
        "Sorun çözmede iyidir.",
        "Sonuçlar tutarlı çabaya bağlıdır.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Verdiğimiz rahatsızlıktan özür dileriz.**",
      speakText: "We apologise for any inconvenience caused.",
    },
    {
      id: "138-mc-7",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"She is good at solving problems." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sorun çözmede iyidir.",
        "Karmaşık fikirleri açıklamada iyidir.",
        "Sonuçlar tutarlı çabaya bağlıdır.",
        "Başarı sıkı çalışmaya bağlıdır.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Sorun çözmede iyidir.**",
      speakText: "She is good at solving problems.",
    },
    {
      id: "138-mc-8",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt: '"I apologise for the delay." ifadesinin Türkçesi hangisidir?',
      options: [
        "Başarı sıkı çalışmaya bağlıdır.",
        "Karmaşık fikirleri açıklamada iyidir.",
        "Gecikme için özür dilerim.",
        "Sonuçlar tutarlı çabaya bağlıdır.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gecikme için özür dilerim.**",
      speakText: "I apologise for the delay.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "138-fb-1",
      subtopicId: "138-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (apologise) the delay.** ("Gecikme için özür dilerim.")',
      answer: "apologise for",
      acceptedAnswers: ["apologise for"],
      explanation:
        "Doğru cevap **apologise for**: I apologise for the delay. (fiil + for)",
      speakText: "I apologise for the delay.",
    },
    {
      id: "138-fb-2",
      subtopicId: "138-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (apologise) any inconvenience caused.** ("Verdiğimiz rahatsızlıktan özür dileriz.")',
      answer: "apologise for",
      acceptedAnswers: ["apologise for"],
      explanation:
        "Doğru cevap **apologise for**: We apologise for any inconvenience caused. (Apologise For)",
      speakText: "We apologise for any inconvenience caused.",
    },
    {
      id: "138-fb-3",
      subtopicId: "138-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She is _____ solving problems.** ("Sorun çözmede iyidir.")',
      answer: "good at",
      acceptedAnswers: ["good at"],
      explanation:
        "Doğru cevap **good at**: She is good at solving problems. (adjective + at + -ing)",
      speakText: "She is good at solving problems.",
    },
    {
      id: "138-fb-4",
      subtopicId: "138-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He is _____ explaining complex ideas.** ("Karmaşık fikirleri açıklamada iyidir.")',
      answer: "good at",
      acceptedAnswers: ["good at"],
      explanation:
        "Doğru cevap **good at**: He is good at explaining complex ideas. (Good At)",
      speakText: "He is good at explaining complex ideas.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "138-tf-1",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"I apologise since the delay." cümlesi ("Gecikme için özür dilerim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **apologise since** yerine **apologise for** gelmeli: I apologise for the delay.",
    },
    {
      id: "138-tf-2",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"We apologise for any inconvenience caused." cümlesi ("Verdiğimiz rahatsızlıktan özür dileriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We apologise for any inconvenience caused.** (Apologise For)",
      speakText: "We apologise for any inconvenience caused.",
    },
    {
      id: "138-tf-3",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"We apologise since any inconvenience caused." cümlesi ("Verdiğimiz rahatsızlıktan özür dileriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **apologise since** yerine **apologise for** gelmeli: We apologise for any inconvenience caused.",
    },
    {
      id: "138-tf-4",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"Success depend on hard work." cümlesi ("Başarı sıkı çalışmaya bağlıdır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **depend on** yerine **depends on** gelmeli: Success depends on hard work.",
    },
    {
      id: "138-tf-5",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"I apologise for the delay." cümlesi ("Gecikme için özür dilerim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I apologise for the delay.** (fiil + for)",
      speakText: "I apologise for the delay.",
    },
    {
      id: "138-tf-6",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"She is good at solving problems." cümlesi ("Sorun çözmede iyidir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She is good at solving problems.** (adjective + at + -ing)",
      speakText: "She is good at solving problems.",
    },
  ],
  exercisesMatching: [
    {
      id: "138-match-1",
      subtopicId: "138-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
      ],
    },
    {
      id: "138-match-2",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
      ],
    },
    {
      id: "138-match-3",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
      ],
    },
    {
      id: "138-match-4",
      subtopicId: "138-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
      ],
    },
    {
      id: "138-match-5",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
      ],
    },
    {
      id: "138-match-6",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
      ],
    },
    {
      id: "138-match-7",
      subtopicId: "138-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
      ],
    },
    {
      id: "138-match-8",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
      ],
    },
    {
      id: "138-match-9",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
      ],
    },
    {
      id: "138-match-10",
      subtopicId: "138-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
      ],
    },
    {
      id: "138-match-11",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
      ],
    },
    {
      id: "138-match-12",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
      ],
    },
    {
      id: "138-match-13",
      subtopicId: "138-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "He is good at explaining complex ideas.",
          right: "Karmaşık fikirleri açıklamada iyidir.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
      ],
    },
    {
      id: "138-match-14",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Success depends on hard work.",
          right: "Başarı sıkı çalışmaya bağlıdır.",
        },
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
      ],
    },
    {
      id: "138-match-15",
      subtopicId: "138-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I apologise for the delay.",
          right: "Gecikme için özür dilerim.",
        },
        {
          left: "We apologise for any inconvenience caused.",
          right: "Verdiğimiz rahatsızlıktan özür dileriz.",
        },
        {
          left: "Results depend on consistent effort.",
          right: "Sonuçlar tutarlı çabaya bağlıdır.",
        },
        {
          left: "She is good at solving problems.",
          right: "Sorun çözmede iyidir.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "138-listen-1",
      subtopicId: "138-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She is good at solving problems.",
      answer: "She is good at solving problems.",
      acceptedAnswers: [
        "She is good at solving problems.",
        "She is good at solving problems",
        "She's good at solving problems.",
        "She's good at solving problems",
      ],
      explanation:
        'Duyulan cümle: **She is good at solving problems.** ("Sorun çözmede iyidir.")',
    },
    {
      id: "138-listen-2",
      subtopicId: "138-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I apologise for the delay.",
      answer: "I apologise for the delay.",
      acceptedAnswers: [
        "I apologise for the delay.",
        "I apologise for the delay",
      ],
      explanation:
        'Duyulan cümle: **I apologise for the delay.** ("Gecikme için özür dilerim.")',
    },
    {
      id: "138-listen-3",
      subtopicId: "138-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Success depends on hard work.",
      answer: "Success depends on hard work.",
      acceptedAnswers: [
        "Success depends on hard work.",
        "Success depends on hard work",
      ],
      explanation:
        'Duyulan cümle: **Success depends on hard work.** ("Başarı sıkı çalışmaya bağlıdır.")',
    },
    {
      id: "138-listen-4",
      subtopicId: "138-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He is good at explaining complex ideas.",
      answer: "He is good at explaining complex ideas.",
      acceptedAnswers: [
        "He is good at explaining complex ideas.",
        "He is good at explaining complex ideas",
        "He's good at explaining complex ideas.",
        "He's good at explaining complex ideas",
      ],
      explanation:
        'Duyulan cümle: **He is good at explaining complex ideas.** ("Karmaşık fikirleri açıklamada iyidir.")',
    },
  ],
  test: [
    {
      id: "test-138-mc-1",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"Verdiğimiz rahatsızlıktan özür dileriz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She is good at solving problems.",
        "We apologise since any inconvenience caused.",
        "We apologise for any inconvenience caused.",
        "We apologises for any inconvenience caused.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We apologise for any inconvenience caused.** (Apologise For)",
    },
    {
      id: "test-138-mc-2",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Success _____ hard work.** ("Başarı sıkı çalışmaya bağlıdır.")',
      options: ["depending on", "depends on", "is depend on", "depend on"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **depends on**: Success depends on hard work. (depend on)",
      speakText: "Success depends on hard work.",
    },
    {
      id: "test-138-mc-3",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"Başarı sıkı çalışmaya bağlıdır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Success depends on hard work.",
        "Success depend on hard work.",
        "Results depend on consistent effort.",
        "Success depending on hard work.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Success depends on hard work.** (depend on)",
    },
    {
      id: "test-138-mc-4",
      subtopicId: "138-1",
      type: "multiple_choice",
      prompt:
        '"Gecikme için özür dilerim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I apologises for the delay.",
        "I apologise for the delay.",
        "I apologise since the delay.",
        "Results depend on consistent effort.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I apologise for the delay.** (fiil + for)",
    },
    {
      id: "test-138-fb-1",
      subtopicId: "138-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Results _____ (depend) consistent effort.** ("Sonuçlar tutarlı çabaya bağlıdır.")',
      answer: "depend on",
      acceptedAnswers: ["depend on"],
      explanation:
        "Doğru cevap **depend on**: Results depend on consistent effort. (Depend On)",
      speakText: "Results depend on consistent effort.",
    },
    {
      id: "test-138-fb-2",
      subtopicId: "138-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Success _____ (depend) hard work.** ("Başarı sıkı çalışmaya bağlıdır.")',
      answer: "depends on",
      acceptedAnswers: ["depends on"],
      explanation:
        "Doğru cevap **depends on**: Success depends on hard work. (depend on)",
      speakText: "Success depends on hard work.",
    },
    {
      id: "test-138-tf-1",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"Success depends on hard work." cümlesi ("Başarı sıkı çalışmaya bağlıdır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Success depends on hard work.** (depend on)",
      speakText: "Success depends on hard work.",
    },
    {
      id: "test-138-tf-2",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"He is good at explaining complex ideas." cümlesi ("Karmaşık fikirleri açıklamada iyidir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He is good at explaining complex ideas.** (Good At)",
      speakText: "He is good at explaining complex ideas.",
    },
    {
      id: "test-138-tf-3",
      subtopicId: "138-1",
      type: "true_false",
      prompt:
        '"Results depend on consistent effort." cümlesi ("Sonuçlar tutarlı çabaya bağlıdır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Results depend on consistent effort.** (Depend On)",
      speakText: "Results depend on consistent effort.",
    },
    {
      id: "test-138-listen-1",
      subtopicId: "138-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We apologise for any inconvenience caused.",
      answer: "We apologise for any inconvenience caused.",
      acceptedAnswers: [
        "We apologise for any inconvenience caused.",
        "We apologise for any inconvenience caused",
      ],
      explanation:
        'Duyulan cümle: **We apologise for any inconvenience caused.** ("Verdiğimiz rahatsızlıktan özür dileriz.")',
    },
    {
      id: "test-138-listen-2",
      subtopicId: "138-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Results depend on consistent effort.",
      answer: "Results depend on consistent effort.",
      acceptedAnswers: [
        "Results depend on consistent effort.",
        "Results depend on consistent effort",
      ],
      explanation:
        'Duyulan cümle: **Results depend on consistent effort.** ("Sonuçlar tutarlı çabaya bağlıdır.")',
    },
  ],
};
