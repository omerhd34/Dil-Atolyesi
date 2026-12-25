import type { TopicContent } from "@/data/grammar/types";

export const topicContent110: TopicContent = {
  topicId: "110",
  level: "B2",
  title: "Keşke Yapısı",
  titleEng: "If Only",
  titleEx: "If Only, Wish, Regret",
  intro:
    "**\\If only\\**, **\\wish\\** ile aynı kurallara uyar ama duyguyu çok daha güçlü verir: **\\If only I had listened!\\** (Ah keşke dinleseydim!) Şimdiki durum için **Past Simple**, geçmiş için **Past Perfect**, değişmesini istediğimiz davranışlar için **\\would\\** kullanılır. Çoğu zaman sonucu söylenmeden, tek başına bir ünlem olarak kalır. **\\Only if\\** ile karıştırılmamalıdır; o «yalnızca … ise» demektir.",
  testIntro:
    "Bu test, **Keşke Yapısı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **15 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "110-1",
        title: "Keşke Yapısı",
        titleEn: "If Only",
        paragraphs: [
          "**\\If only\\** = güçlü **\\wish\\**: **\\If only I had more time!\\**",
          "Geçmiş: **\\If only I had listened!\\** Ünlem tonu yaygındır.",
          "Olumsuz geçmiş pişmanlık: **\\If only I hadn't spent so much.\\**",
          "İki **\\If only\\** cümlesi: biri şimdiki, biri geçmiş.",
        ],
        examplesTitle: "If only",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If only\\ I \\had\\ more money!",
            tr: "Keşke daha fazla param olsa!",
            note: "şimdi",
          },
          {
            en: "\\If only\\ she \\were\\ here!",
            tr: "Keşke burada olsa!",
            note: "were",
          },
          {
            en: "\\If only\\ I \\had studied\\ harder!",
            tr: "Keşke daha çok çalışsaydım!",
            note: "geçmiş",
          },
          {
            en: "\\If only\\ we \\hadn't missed\\ the flight!",
            tr: "Keşke uçağı kaçırmasaydık!",
            note: "olumsuz geçmiş",
          },
          {
            en: "\\If only\\ it \\would\\ get warmer!",
            tr: "Keşke hava biraz ısınsa!",
            note: "if only + would",
          },
          {
            en: "\\If only\\ you \\had told\\ me!",
            tr: "Keşke bana söyleseydin!",
            note: "şikâyet",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "110-mc-1",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        '"Keşke daha çok çalışsaydım!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If only I had studied harder!",
        "If only I had studying harder!",
        "If only I had study harder!",
        "If only we hadn't missed the flight!",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **If only I had studied harder!** (geçmiş)",
    },
    {
      id: "110-mc-2",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"If only I had studied harder!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke uçağı kaçırmasaydık!",
        "Keşke daha çok çalışsaydım!",
        "Keşke burada olsa!",
        "Keşke hava biraz ısınsa!",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Keşke daha çok çalışsaydım!**",
      speakText: "If only I had studied harder!",
    },
    {
      id: "110-mc-3",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"If only it would get warmer!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke uçağı kaçırmasaydık!",
        "Keşke daha çok çalışsaydım!",
        "Keşke burada olsa!",
        "Keşke hava biraz ısınsa!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke hava biraz ısınsa!**",
      speakText: "If only it would get warmer!",
    },
    {
      id: "110-mc-4",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        '"Keşke daha fazla param olsa!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If only I had more money!",
        "If only you had told me!",
        "If only I has more money!",
        "If only I have more money!",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **If only I had more money!** (şimdi)",
    },
    {
      id: "110-mc-5",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"If only I had more money!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke bana söyleseydin!",
        "Keşke uçağı kaçırmasaydık!",
        "Keşke hava biraz ısınsa!",
        "Keşke daha fazla param olsa!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke daha fazla param olsa!**",
      speakText: "If only I had more money!",
    },
    {
      id: "110-mc-6",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If only she _____ here!** ("Keşke burada olsa!")',
      options: ["were", "be", "been", "are"],
      correctIndex: 0,
      explanation: "Doğru cevap **were**: If only she were here! (were)",
      speakText: "If only she were here!",
    },
    {
      id: "110-mc-7",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        '"Keşke uçağı kaçırmasaydık!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If only you had told me!",
        "If only we hadn't missed the flight!",
        "If only we hadn't miss the flight!",
        "If only we hadn't missing the flight!",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **If only we hadn't missed the flight!** (olumsuz geçmiş)",
    },
    {
      id: "110-mc-8",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"If only you had told me!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke daha çok çalışsaydım!",
        "Keşke daha fazla param olsa!",
        "Keşke uçağı kaçırmasaydık!",
        "Keşke bana söyleseydin!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke bana söyleseydin!**",
      speakText: "If only you had told me!",
    },
    {
      id: "110-mc-9",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If only we _____ the flight!** ("Keşke uçağı kaçırmasaydık!")',
      options: [
        "hadn't missing",
        "hadn't missed",
        "hadn't miss",
        "haven't missed",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **hadn't missed**: If only we hadn't missed the flight! (olumsuz geçmiş)",
      speakText: "If only we hadn't missed the flight!",
    },
    {
      id: "110-mc-10",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        '"If only we hadn\'t missed the flight!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke burada olsa!",
        "Keşke hava biraz ısınsa!",
        "Keşke daha çok çalışsaydım!",
        "Keşke uçağı kaçırmasaydık!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke uçağı kaçırmasaydık!**",
      speakText: "If only we hadn't missed the flight!",
    },
    {
      id: "110-mc-11",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If only I _____ more money!** ("Keşke daha fazla param olsa!")',
      options: ["has", "have", "having", "had"],
      correctIndex: 3,
      explanation: "Doğru cevap **had**: If only I had more money! (şimdi)",
      speakText: "If only I had more money!",
    },
    {
      id: "110-mc-12",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"If only she were here!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke burada olsa!",
        "Keşke hava biraz ısınsa!",
        "Keşke bana söyleseydin!",
        "Keşke daha çok çalışsaydım!",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Keşke burada olsa!**",
      speakText: "If only she were here!",
    },
  ],
  exercisesFillBlank: [
    {
      id: "110-fb-1",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If only she _____ (be) here!** ("Keşke burada olsa!")',
      answer: "were",
      acceptedAnswers: ["were"],
      explanation: "Doğru cevap **were**: If only she were here! (were)",
      speakText: "If only she were here!",
    },
    {
      id: "110-fb-2",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we hadn\'t missed the flight!** ("Keşke uçağı kaçırmasaydık!")',
      answer: "If only",
      acceptedAnswers: ["If only"],
      explanation:
        "Doğru cevap **If only**: If only we hadn't missed the flight! (olumsuz geçmiş)",
      speakText: "If only we hadn't missed the flight!",
    },
    {
      id: "110-fb-3",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If only I _____ (study) harder!** ("Keşke daha çok çalışsaydım!")',
      answer: "had studied",
      acceptedAnswers: ["had studied"],
      explanation:
        "Doğru cevap **had studied**: If only I had studied harder! (geçmiş)",
      speakText: "If only I had studied harder!",
    },
    {
      id: "110-fb-4",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If only I _____ more money!** ("Keşke daha fazla param olsa!")',
      answer: "had",
      acceptedAnswers: ["had"],
      explanation: "Doğru cevap **had**: If only I had more money! (şimdi)",
      speakText: "If only I had more money!",
    },
    {
      id: "110-fb-5",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If only it _____ get warmer!** ("Keşke hava biraz ısınsa!")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: If only it would get warmer! (if only + would)",
      speakText: "If only it would get warmer!",
    },
    {
      id: "110-fb-6",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I had studied harder!** ("Keşke daha çok çalışsaydım!")',
      answer: "If only",
      acceptedAnswers: ["If only"],
      explanation:
        "Doğru cevap **If only**: If only I had studied harder! (geçmiş)",
      speakText: "If only I had studied harder!",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "110-tf-1",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only she were here!" cümlesi ("Keşke burada olsa!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If only she were here!** (were)",
      speakText: "If only she were here!",
    },
    {
      id: "110-tf-2",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only it woulds get warmer!" cümlesi ("Keşke hava biraz ısınsa!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds** yerine **would** gelmeli: If only it would get warmer!",
    },
    {
      id: "110-tf-3",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only I had more money!" cümlesi ("Keşke daha fazla param olsa!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If only I had more money!** (şimdi)",
      speakText: "If only I had more money!",
    },
    {
      id: "110-tf-4",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only we hadn\'t miss the flight!" cümlesi ("Keşke uçağı kaçırmasaydık!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hadn't miss** yerine **hadn't missed** gelmeli: If only we hadn't missed the flight!",
    },
    {
      id: "110-tf-5",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only I had studied harder!" cümlesi ("Keşke daha çok çalışsaydım!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If only I had studied harder!** (geçmiş)",
      speakText: "If only I had studied harder!",
    },
    {
      id: "110-tf-6",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only you had told me!" cümlesi ("Keşke bana söyleseydin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If only you had told me!** (şikâyet)",
      speakText: "If only you had told me!",
    },
    {
      id: "110-tf-7",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only I has more money!" cümlesi ("Keşke daha fazla param olsa!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **had** gelmeli: If only I had more money!",
    },
    {
      id: "110-tf-8",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only you had tell me!" cümlesi ("Keşke bana söyleseydin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had tell** yerine **had told** gelmeli: If only you had told me!",
    },
  ],
  exercisesMatching: [
    {
      id: "110-match-1",
      subtopicId: "110-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
      ],
    },
    {
      id: "110-match-2",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
      ],
    },
    {
      id: "110-match-3",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
      ],
    },
    {
      id: "110-match-4",
      subtopicId: "110-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
      ],
    },
    {
      id: "110-match-5",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
      ],
    },
    {
      id: "110-match-6",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
      ],
    },
    {
      id: "110-match-7",
      subtopicId: "110-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
      ],
    },
    {
      id: "110-match-8",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
      ],
    },
    {
      id: "110-match-9",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
      ],
    },
    {
      id: "110-match-10",
      subtopicId: "110-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
      ],
    },
    {
      id: "110-match-11",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
      ],
    },
    {
      id: "110-match-12",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
      ],
    },
    {
      id: "110-match-13",
      subtopicId: "110-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If only you had told me!",
          right: "Keşke bana söyleseydin!",
        },
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
      ],
    },
    {
      id: "110-match-14",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If only it would get warmer!",
          right: "Keşke hava biraz ısınsa!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
      ],
    },
    {
      id: "110-match-15",
      subtopicId: "110-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If only I had studied harder!",
          right: "Keşke daha çok çalışsaydım!",
        },
        {
          left: "If only she were here!",
          right: "Keşke burada olsa!",
        },
        {
          left: "If only we hadn't missed the flight!",
          right: "Keşke uçağı kaçırmasaydık!",
        },
        {
          left: "If only I had more money!",
          right: "Keşke daha fazla param olsa!",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "110-cw-1",
      subtopicId: "110-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'If only it _____ get warmer! ("Keşke hava biraz ısınsa!")',
          answer: "WOULD",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'If only she _____ (be) here! ("Keşke burada olsa!")',
          answer: "WERE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'If only I _____ more money! ("Keşke daha fazla param olsa!")',
          answer: "HAD",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "110-listen-1",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If only I had studied harder!",
      answer: "If only I had studied harder!",
      acceptedAnswers: [
        "If only I had studied harder!",
        "If only I had studied harder",
      ],
      explanation:
        'Duyulan cümle: **If only I had studied harder!** ("Keşke daha çok çalışsaydım!")',
    },
    {
      id: "110-listen-2",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If only we hadn't missed the flight!",
      answer: "If only we hadn't missed the flight!",
      acceptedAnswers: [
        "If only we hadn't missed the flight!",
        "If only we hadn't missed the flight",
        "If only we had not missed the flight!",
        "If only we had not missed the flight",
      ],
      explanation:
        'Duyulan cümle: **If only we hadn\'t missed the flight!** ("Keşke uçağı kaçırmasaydık!")',
    },
    {
      id: "110-listen-3",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If only you had told me!",
      answer: "If only you had told me!",
      acceptedAnswers: ["If only you had told me!", "If only you had told me"],
      explanation:
        'Duyulan cümle: **If only you had told me!** ("Keşke bana söyleseydin!")',
    },
    {
      id: "110-listen-4",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If only she were here!",
      answer: "If only she were here!",
      acceptedAnswers: ["If only she were here!", "If only she were here"],
      explanation:
        'Duyulan cümle: **If only she were here!** ("Keşke burada olsa!")',
    },
  ],
  test: [
    {
      id: "test-110-mc-1",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If only I _____ harder!** ("Keşke daha çok çalışsaydım!")',
      options: ["had studied", "had studying", "has studied", "had study"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **had studied**: If only I had studied harder! (geçmiş)",
      speakText: "If only I had studied harder!",
    },
    {
      id: "test-110-mc-2",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"Keşke burada olsa!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If only she be here!",
        "If only we hadn't missed the flight!",
        "If only she are here!",
        "If only she were here!",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **If only she were here!** (were)",
    },
    {
      id: "test-110-mc-3",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If only you _____ me!** ("Keşke bana söyleseydin!")',
      options: ["had tell", "had telled", "had told", "had telling"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had told**: If only you had told me! (şikâyet)",
      speakText: "If only you had told me!",
    },
    {
      id: "test-110-mc-4",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        '"Keşke hava biraz ısınsa!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If only it woulds get warmer!",
        "If only you had told me!",
        "If only it would get warmer!",
        "If only it would to get warmer!",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If only it would get warmer!** (if only + would)",
    },
    {
      id: "test-110-mc-5",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        '"Keşke bana söyleseydin!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If only I had more money!",
        "If only you had told me!",
        "If only you had tell me!",
        "If only you had telling me!",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **If only you had told me!** (şikâyet)",
    },
    {
      id: "test-110-mc-6",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If only it _____ get warmer!** ("Keşke hava biraz ısınsa!")',
      options: ["woulds", "would", "does would", "would to"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would**: If only it would get warmer! (if only + would)",
      speakText: "If only it would get warmer!",
    },
    {
      id: "test-110-fb-1",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If only you _____ (tell) me!** ("Keşke bana söyleseydin!")',
      answer: "had told",
      acceptedAnswers: ["had told"],
      explanation:
        "Doğru cevap **had told**: If only you had told me! (şikâyet)",
      speakText: "If only you had told me!",
    },
    {
      id: "test-110-fb-2",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you had told me!** ("Keşke bana söyleseydin!")',
      answer: "If only",
      acceptedAnswers: ["If only"],
      explanation:
        "Doğru cevap **If only**: If only you had told me! (şikâyet)",
      speakText: "If only you had told me!",
    },
    {
      id: "test-110-fb-3",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If only we _____ (miss) the flight!** ("Keşke uçağı kaçırmasaydık!")',
      answer: "hadn't missed",
      acceptedAnswers: ["hadn't missed", "had not missed"],
      explanation:
        "Doğru cevap **hadn't missed**: If only we hadn't missed the flight! (olumsuz geçmiş)",
      speakText: "If only we hadn't missed the flight!",
    },
    {
      id: "test-110-tf-1",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only it would get warmer!" cümlesi ("Keşke hava biraz ısınsa!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If only it would get warmer!** (if only + would)",
      speakText: "If only it would get warmer!",
    },
    {
      id: "test-110-tf-2",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only she are here!" cümlesi ("Keşke burada olsa!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are** yerine **were** gelmeli: If only she were here!",
    },
    {
      id: "test-110-tf-3",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only we hadn\'t missed the flight!" cümlesi ("Keşke uçağı kaçırmasaydık!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If only we hadn't missed the flight!** (olumsuz geçmiş)",
      speakText: "If only we hadn't missed the flight!",
    },
    {
      id: "test-110-tf-4",
      subtopicId: "110-1",
      type: "true_false",
      prompt:
        '"If only I had study harder!" cümlesi ("Keşke daha çok çalışsaydım!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had study** yerine **had studied** gelmeli: If only I had studied harder!",
    },
    {
      id: "test-110-listen-1",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If only it would get warmer!",
      answer: "If only it would get warmer!",
      acceptedAnswers: [
        "If only it would get warmer!",
        "If only it would get warmer",
      ],
      explanation:
        'Duyulan cümle: **If only it would get warmer!** ("Keşke hava biraz ısınsa!")',
    },
    {
      id: "test-110-listen-2",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If only I had more money!",
      answer: "If only I had more money!",
      acceptedAnswers: [
        "If only I had more money!",
        "If only I had more money",
      ],
      explanation:
        'Duyulan cümle: **If only I had more money!** ("Keşke daha fazla param olsa!")',
    },
  ],
};
