import type { TopicContent } from "@/data/grammar/types";

export const topicContent119: TopicContent = {
  topicId: "119",
  level: "B2",
  title: "İleri Dolaylı Anlatım ve Reporting Verbs",
  titleEng: "Advanced Reported Speech",
  titleEx: "Deny, Accuse, Apologise, Reporting Verbs",
  intro:
    "İyi bir aktarım, sözü kelimesi kelimesine tekrar etmek yerine konuşanın niyetini doğru fiille özetler: inkâr için **\\deny\\**, suçlama için **\\accuse\\**, özür için **\\apologise\\**. Her fiil kendi kalıbını getirir: **\\He denied breaking it.\\**, **\\She accused me of lying.\\**, **\\They apologised for being late.\\** Edattan sonra her zaman **\\-ing\\** gelir. Önceye ait bir eylemi netleştirmek için **\\having\\** + **V3** de kullanılabilir.",
  testIntro:
    "Bu test, **İleri Dolaylı Anlatım ve Reporting Verbs** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **15 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (4), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "119-1",
        title: "İleri Dolaylı Anlatım ve Reporting Verbs",
        titleEn: "Advanced Reported Speech",
        paragraphs: [
          "Fiile göre yapı değişir: **\\deny + -ing\\**, **\\accuse + of\\**, **\\apologise for\\**.",
          "**\\He denied stealing.\\** **\\She accused him of lying.\\**",
          "Resmi raporlarda reporting verb çeşitliliği metni canlı tutar.",
          "Kısa haber parçasında üç farklı reporting verb kullan.",
        ],
        examplesTitle: "Reporting verbs",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\denied\\ \\taking\\ the money.",
            tr: "Parayı aldığını inkâr etti.",
            note: "deny + -ing",
          },
          {
            en: "She \\accused\\ him \\of\\ cheating.",
            tr: "Onu kopya çekmekle suçladı.",
            note: "accuse of",
          },
          {
            en: "He \\apologised for\\ \\being\\ late.",
            tr: "Geç kaldığı için özür diledi.",
            note: "apologise for",
          },
          {
            en: "They \\claimed\\ (that) they \\were innocent\\.",
            tr: "Masum olduklarını iddia ettiler.",
            note: "claim + that",
          },
          {
            en: "She \\promised\\ \\not to tell\\ anyone.",
            tr: "Kimseye söylemeyeceğine söz verdi.",
            note: "promise + not to",
          },
          {
            en: "He \\refused\\ \\to answer\\.",
            tr: "Cevap vermeyi reddetti.",
            note: "refuse + to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "119-mc-1",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"They claimed (that) they were innocent." ifadesinin Türkçesi hangisidir?',
      options: [
        "Parayı aldığını inkâr etti.",
        "Masum olduklarını iddia ettiler.",
        "Cevap vermeyi reddetti.",
        "Geç kaldığı için özür diledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Masum olduklarını iddia ettiler.**",
      speakText: "They claimed (that) they were innocent.",
    },
    {
      id: "119-mc-2",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt: '"He refused to answer." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onu kopya çekmekle suçladı.",
        "Cevap vermeyi reddetti.",
        "Masum olduklarını iddia ettiler.",
        "Parayı aldığını inkâr etti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Cevap vermeyi reddetti.**",
      speakText: "He refused to answer.",
    },
    {
      id: "119-mc-3",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ taking the money.** ("Parayı aldığını inkâr etti.")',
      options: ["denied", "denying", "deny"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **denied**: He denied taking the money. (deny + -ing)",
      speakText: "He denied taking the money.",
    },
    {
      id: "119-mc-4",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He refused _____.** ("Cevap vermeyi reddetti.")',
      options: ["to answering", "answering", "answer", "to answer"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **to answer**: He refused to answer. (refuse + to)",
      speakText: "He refused to answer.",
    },
    {
      id: "119-mc-5",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"Geç kaldığı için özür diledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He apologised for being late.",
        "He apologised since being late.",
        "She promised not to tell anyone.",
        "He apologising for being late.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He apologised for being late.** (apologise for)",
    },
    {
      id: "119-mc-6",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt: '"He apologised for being late." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geç kaldığı için özür diledi.",
        "Parayı aldığını inkâr etti.",
        "Kimseye söylemeyeceğine söz verdi.",
        "Onu kopya çekmekle suçladı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Geç kaldığı için özür diledi.**",
      speakText: "He apologised for being late.",
    },
    {
      id: "119-mc-7",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"She promised not to tell anyone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onu kopya çekmekle suçladı.",
        "Geç kaldığı için özür diledi.",
        "Cevap vermeyi reddetti.",
        "Kimseye söylemeyeceğine söz verdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kimseye söylemeyeceğine söz verdi.**",
      speakText: "She promised not to tell anyone.",
    },
    {
      id: "119-mc-8",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"Cevap vermeyi reddetti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He refuse to answer.",
        "He refused answering.",
        "He refused answer.",
        "He refused to answer.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **He refused to answer.** (refuse + to)",
    },
    {
      id: "119-mc-9",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"Masum olduklarını iddia ettiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They claimed (that) they was innocent.",
        "They claimed (that) they were innocent.",
        "She promised not to tell anyone.",
        "They claimed (that) they be innocent.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They claimed (that) they were innocent.** (claim + that)",
    },
    {
      id: "119-mc-10",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt: '"He denied taking the money." ifadesinin Türkçesi hangisidir?',
      options: [
        "Masum olduklarını iddia ettiler.",
        "Cevap vermeyi reddetti.",
        "Parayı aldığını inkâr etti.",
        "Kimseye söylemeyeceğine söz verdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Parayı aldığını inkâr etti.**",
      speakText: "He denied taking the money.",
    },
    {
      id: "119-mc-11",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt: '"She accused him of cheating." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geç kaldığı için özür diledi.",
        "Cevap vermeyi reddetti.",
        "Masum olduklarını iddia ettiler.",
        "Onu kopya çekmekle suçladı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Onu kopya çekmekle suçladı.**",
      speakText: "She accused him of cheating.",
    },
    {
      id: "119-mc-12",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They claimed (that) they _____.** ("Masum olduklarını iddia ettiler.")',
      options: [
        "were innocent",
        "been innocent",
        "was innocent",
        "be innocent",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **were innocent**: They claimed (that) they were innocent. (claim + that)",
      speakText: "They claimed (that) they were innocent.",
    },
    {
      id: "119-mc-13",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"Kimseye söylemeyeceğine söz verdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She promised not to tell anyone.",
        "She promising not to tell anyone.",
        "She promise not to tell anyone.",
        "She promised not to tells anyone.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She promised not to tell anyone.** (promise + not to)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "119-fb-1",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She accused him _____ cheating.** ("Onu kopya çekmekle suçladı.")',
      answer: "of",
      acceptedAnswers: ["of"],
      explanation:
        "Doğru cevap **of**: She accused him of cheating. (accuse of)",
      speakText: "She accused him of cheating.",
    },
    {
      id: "119-fb-2",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He apologised for _____ (be) late.** ("Geç kaldığı için özür diledi.")',
      answer: "being",
      acceptedAnswers: ["being"],
      explanation:
        "Doğru cevap **being**: He apologised for being late. (apologise for)",
      speakText: "He apologised for being late.",
    },
    {
      id: "119-fb-3",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He denied _____ (take) the money.** ("Parayı aldığını inkâr etti.")',
      answer: "taking",
      acceptedAnswers: ["taking"],
      explanation:
        "Doğru cevap **taking**: He denied taking the money. (deny + -ing)",
      speakText: "He denied taking the money.",
    },
    {
      id: "119-fb-4",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (promise) not to tell anyone.** ("Kimseye söylemeyeceğine söz verdi.")',
      answer: "promised",
      acceptedAnswers: ["promised"],
      explanation:
        "Doğru cevap **promised**: She promised not to tell anyone. (promise + not to)",
      speakText: "She promised not to tell anyone.",
    },
    {
      id: "119-fb-5",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (that) they were innocent.** ("Masum olduklarını iddia ettiler.")',
      answer: "claimed",
      acceptedAnswers: ["claimed"],
      explanation:
        "Doğru cevap **claimed**: They claimed (that) they were innocent. (claim + that)",
      speakText: "They claimed (that) they were innocent.",
    },
    {
      id: "119-fb-6",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (refuse) to answer.** ("Cevap vermeyi reddetti.")',
      answer: "refused",
      acceptedAnswers: ["refused"],
      explanation:
        "Doğru cevap **refused**: He refused to answer. (refuse + to)",
      speakText: "He refused to answer.",
    },
    {
      id: "119-fb-7",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She promised _____ (tell) anyone.** ("Kimseye söylemeyeceğine söz verdi.")',
      answer: "not to tell",
      acceptedAnswers: ["not to tell"],
      explanation:
        "Doğru cevap **not to tell**: She promised not to tell anyone. (promise + not to)",
      speakText: "She promised not to tell anyone.",
    },
    {
      id: "119-fb-8",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (apologise) being late.** ("Geç kaldığı için özür diledi.")',
      answer: "apologised for",
      acceptedAnswers: ["apologised for"],
      explanation:
        "Doğru cevap **apologised for**: He apologised for being late. (apologise for)",
      speakText: "He apologised for being late.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "119-tf-1",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"He denied taking the money." cümlesi ("Parayı aldığını inkâr etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He denied taking the money.** (deny + -ing)",
      speakText: "He denied taking the money.",
    },
    {
      id: "119-tf-2",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"They claimed (that) they was innocent." cümlesi ("Masum olduklarını iddia ettiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was innocent** yerine **were innocent** gelmeli: They claimed (that) they were innocent.",
    },
    {
      id: "119-tf-3",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"She accused him of cheating." cümlesi ("Onu kopya çekmekle suçladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She accused him of cheating.** (accuse of)",
      speakText: "She accused him of cheating.",
    },
    {
      id: "119-tf-4",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"He refusing to answer." cümlesi ("Cevap vermeyi reddetti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **refusing** yerine **refused** gelmeli: He refused to answer.",
    },
    {
      id: "119-tf-5",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"They claimed (that) they were innocent." cümlesi ("Masum olduklarını iddia ettiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They claimed (that) they were innocent.** (claim + that)",
      speakText: "They claimed (that) they were innocent.",
    },
    {
      id: "119-tf-6",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"She promised not to tell anyone." cümlesi ("Kimseye söylemeyeceğine söz verdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She promised not to tell anyone.** (promise + not to)",
      speakText: "She promised not to tell anyone.",
    },
    {
      id: "119-tf-7",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"He apologised for being late." cümlesi ("Geç kaldığı için özür diledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He apologised for being late.** (apologise for)",
      speakText: "He apologised for being late.",
    },
    {
      id: "119-tf-8",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"He denied to take the money." cümlesi ("Parayı aldığını inkâr etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to take** yerine **taking** gelmeli: He denied taking the money.",
    },
  ],
  exercisesMatching: [
    {
      id: "119-match-1",
      subtopicId: "119-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
      ],
    },
    {
      id: "119-match-2",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
      ],
    },
    {
      id: "119-match-3",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
      ],
    },
    {
      id: "119-match-4",
      subtopicId: "119-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
      ],
    },
    {
      id: "119-match-5",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
      ],
    },
    {
      id: "119-match-6",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
      ],
    },
    {
      id: "119-match-7",
      subtopicId: "119-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
      ],
    },
    {
      id: "119-match-8",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
      ],
    },
    {
      id: "119-match-9",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
      ],
    },
    {
      id: "119-match-10",
      subtopicId: "119-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
      ],
    },
    {
      id: "119-match-11",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
      ],
    },
    {
      id: "119-match-12",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
      ],
    },
    {
      id: "119-match-13",
      subtopicId: "119-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
      ],
    },
    {
      id: "119-match-14",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She promised not to tell anyone.",
          right: "Kimseye söylemeyeceğine söz verdi.",
        },
        {
          left: "He denied taking the money.",
          right: "Parayı aldığını inkâr etti.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
      ],
    },
    {
      id: "119-match-15",
      subtopicId: "119-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She accused him of cheating.",
          right: "Onu kopya çekmekle suçladı.",
        },
        {
          left: "He apologised for being late.",
          right: "Geç kaldığı için özür diledi.",
        },
        {
          left: "They claimed (that) they were innocent.",
          right: "Masum olduklarını iddia ettiler.",
        },
        {
          left: "He refused to answer.",
          right: "Cevap vermeyi reddetti.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "119-cw-1",
      subtopicId: "119-1",
      type: "crossword",
      rows: 8,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'He _____ (refuse) to answer. ("Cevap vermeyi reddetti.")',
          answer: "REFUSED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'They _____ (that) they were innocent. ("Masum olduklarını iddia ettiler.")',
          answer: "CLAIMED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'He apologised for _____ (be) late. ("Geç kaldığı için özür diledi.")',
          answer: "BEING",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'He _____ (deny) taking the money. ("Parayı aldığını inkâr etti.")',
          answer: "DENIED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'She _____ him of cheating. ("Onu kopya çekmekle suçladı.")',
          answer: "ACCUSED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'She _____ (promise) not to tell anyone. ("Kimseye söylemeyeceğine söz verdi.")',
          answer: "PROMISED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'She accused him _____ cheating. ("Onu kopya çekmekle suçladı.")',
          answer: "OF",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'He denied _____ (take) the money. ("Parayı aldığını inkâr etti.")',
          answer: "TAKING",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "119-listen-1",
      subtopicId: "119-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He denied taking the money.",
      answer: "He denied taking the money.",
      acceptedAnswers: [
        "He denied taking the money.",
        "He denied taking the money",
      ],
      explanation:
        'Duyulan cümle: **He denied taking the money.** ("Parayı aldığını inkâr etti.")',
    },
    {
      id: "119-listen-2",
      subtopicId: "119-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She promised not to tell anyone.",
      answer: "She promised not to tell anyone.",
      acceptedAnswers: [
        "She promised not to tell anyone.",
        "She promised not to tell anyone",
      ],
      explanation:
        'Duyulan cümle: **She promised not to tell anyone.** ("Kimseye söylemeyeceğine söz verdi.")',
    },
    {
      id: "119-listen-3",
      subtopicId: "119-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She accused him of cheating.",
      answer: "She accused him of cheating.",
      acceptedAnswers: [
        "She accused him of cheating.",
        "She accused him of cheating",
      ],
      explanation:
        'Duyulan cümle: **She accused him of cheating.** ("Onu kopya çekmekle suçladı.")',
    },
    {
      id: "119-listen-4",
      subtopicId: "119-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They claimed (that) they were innocent.",
      answer: "They claimed (that) they were innocent.",
      acceptedAnswers: [
        "They claimed (that) they were innocent.",
        "They claimed (that) they were innocent",
      ],
      explanation:
        'Duyulan cümle: **They claimed (that) they were innocent.** ("Masum olduklarını iddia ettiler.")',
    },
  ],
  test: [
    {
      id: "test-119-mc-1",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ not to tell anyone.** ("Kimseye söylemeyeceğine söz verdi.")',
      options: ["promise", "promised", "promising"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **promised**: She promised not to tell anyone. (promise + not to)",
      speakText: "She promised not to tell anyone.",
    },
    {
      id: "test-119-mc-2",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She promised _____ anyone.** ("Kimseye söylemeyeceğine söz verdi.")',
      options: ["not to told", "not to tells", "not to telling", "not to tell"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **not to tell**: She promised not to tell anyone. (promise + not to)",
      speakText: "She promised not to tell anyone.",
    },
    {
      id: "test-119-mc-3",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        '"Parayı aldığını inkâr etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He denied taking the money.",
        "He denying taking the money.",
        "He denied take the money.",
        "He deny taking the money.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He denied taking the money.** (deny + -ing)",
    },
    {
      id: "test-119-mc-4",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ to answer.** ("Cevap vermeyi reddetti.")',
      options: ["refused", "refuse", "refusing"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **refused**: He refused to answer. (refuse + to)",
      speakText: "He refused to answer.",
    },
    {
      id: "test-119-mc-5",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He denied _____ the money.** ("Parayı aldığını inkâr etti.")',
      options: ["take", "taking", "took", "to take"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **taking**: He denied taking the money. (deny + -ing)",
      speakText: "He denied taking the money.",
    },
    {
      id: "test-119-mc-6",
      subtopicId: "119-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ being late.** ("Geç kaldığı için özür diledi.")',
      options: [
        "apologising for",
        "apologised since",
        "apologise for",
        "apologised for",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **apologised for**: He apologised for being late. (apologise for)",
      speakText: "He apologised for being late.",
    },
    {
      id: "test-119-fb-1",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ him of cheating.** ("Onu kopya çekmekle suçladı.")',
      answer: "accused",
      acceptedAnswers: ["accused"],
      explanation:
        "Doğru cevap **accused**: She accused him of cheating. (accuse of)",
      speakText: "She accused him of cheating.",
    },
    {
      id: "test-119-fb-2",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (deny) taking the money.** ("Parayı aldığını inkâr etti.")',
      answer: "denied",
      acceptedAnswers: ["denied"],
      explanation:
        "Doğru cevap **denied**: He denied taking the money. (deny + -ing)",
      speakText: "He denied taking the money.",
    },
    {
      id: "test-119-fb-3",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They claimed (that) they _____.** ("Masum olduklarını iddia ettiler.")',
      answer: "were innocent",
      acceptedAnswers: ["were innocent"],
      explanation:
        "Doğru cevap **were innocent**: They claimed (that) they were innocent. (claim + that)",
      speakText: "They claimed (that) they were innocent.",
    },
    {
      id: "test-119-fb-4",
      subtopicId: "119-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He refused _____ (answer).** ("Cevap vermeyi reddetti.")',
      answer: "to answer",
      acceptedAnswers: ["to answer"],
      explanation:
        "Doğru cevap **to answer**: He refused to answer. (refuse + to)",
      speakText: "He refused to answer.",
    },
    {
      id: "test-119-tf-1",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"He refused to answer." cümlesi ("Cevap vermeyi reddetti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He refused to answer.** (refuse + to)",
      speakText: "He refused to answer.",
    },
    {
      id: "test-119-tf-2",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"He apologised since being late." cümlesi ("Geç kaldığı için özür diledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **apologised since** yerine **apologised for** gelmeli: He apologised for being late.",
    },
    {
      id: "test-119-tf-3",
      subtopicId: "119-1",
      type: "true_false",
      prompt:
        '"She promising not to tell anyone." cümlesi ("Kimseye söylemeyeceğine söz verdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **promising** yerine **promised** gelmeli: She promised not to tell anyone.",
    },
    {
      id: "test-119-listen-1",
      subtopicId: "119-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He refused to answer.",
      answer: "He refused to answer.",
      acceptedAnswers: ["He refused to answer.", "He refused to answer"],
      explanation:
        'Duyulan cümle: **He refused to answer.** ("Cevap vermeyi reddetti.")',
    },
    {
      id: "test-119-listen-2",
      subtopicId: "119-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He apologised for being late.",
      answer: "He apologised for being late.",
      acceptedAnswers: [
        "He apologised for being late.",
        "He apologised for being late",
      ],
      explanation:
        'Duyulan cümle: **He apologised for being late.** ("Geç kaldığı için özür diledi.")',
    },
  ],
};
