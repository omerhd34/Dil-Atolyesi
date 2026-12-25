import type { TopicContent } from "@/data/grammar/types";

export const topicContent98: TopicContent = {
  topicId: "98",
  level: "B1",
  title: "Derece ve Vurgu",
  titleEng: "Degree and Emphasis",
  titleEx: "So, Such, So That, Such That",
  intro:
    "**\\So\\** ve **\\such\\** bir özelliği güçlendirir; aralarındaki fark, ardından ne geldiğidir. **\\So\\** sıfat ya da zarfla, **\\such\\** ise isimle biten bir öbekle kullanılır: **\\so beautiful\\**, **\\such a beautiful day\\**. **\\That\\** eklendiğinde «o kadar … ki» anlamıyla sonuç bildirirler: **\\It was so cold that we went home.\\**, **\\It was such a cold day that we went home.\\**",
  testIntro:
    "Bu test, **Derece ve Vurgu** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "98-1",
        title: "Derece ve Vurgu",
        titleEn: "Degree and Emphasis",
        paragraphs: [
          "**\\So\\** + sıfat/zarf: **\\so tired\\**, **\\so quickly\\**. **\\Such\\** + (sıfat) + isim: **\\such a mess\\**, **\\such good weather\\**.",
          "**\\So that\\** amaç: **\\I left early so that I wouldn't be late.\\**",
          "**\\So … that\\** / **\\such … that\\** sonuç: **\\It was so hot that we stayed inside.\\**",
          "Bir **\\so\\** ve bir **\\such\\** cümlesi kur.",
        ],
        examplesTitle: "So / such",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She was \\so tired\\ that she fell asleep.",
            tr: "O kadar yorgundu ki uyudu.",
            note: "so + adj + that",
          },
          {
            en: "It was \\such a\\ beautiful day.",
            tr: "Öyle güzel bir gündü.",
            note: "such a + noun",
          },
          {
            en: "He spoke \\so quickly\\ I couldn't follow.",
            tr: "O kadar hızlı konuştu ki takip edemedim.",
            note: "so + adverb",
          },
          {
            en: "They had \\such good luck\\.",
            tr: "Öyle iyi şansları vardı.",
            note: "such + uncountable",
          },
          {
            en: "I brought a map \\so that\\ we \\wouldn't get lost\\.",
            tr: "Kaybolmamak için harita getirdim.",
            note: "so that",
          },
          {
            en: "It was \\such\\ an expensive \\car\\ that nobody bought it.",
            tr: "Araba o kadar pahalıydı ki kimse almadı.",
            note: "such … that",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "98-mc-1",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"Öyle güzel bir gündü." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It was such a beautiful day.",
        "It was such an beautiful day.",
        "It was so a beautiful day.",
        "They had such good luck.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **It was such a beautiful day.** (such a + noun)",
    },
    {
      id: "98-mc-2",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They had _____.** ("Öyle iyi şansları vardı.")',
      options: ["such good luck", "so good luck"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **such good luck**: They had such good luck. (such + uncountable)",
      speakText: "They had such good luck.",
    },
    {
      id: "98-mc-3",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"O kadar yorgundu ki uyudu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I brought a map so that we wouldn't get lost.",
        "She was so tired that she fell asleep.",
        "She was such tired that she fell asleep.",
        "It was such an expensive car that nobody bought it.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She was so tired that she fell asleep.** (so + adj + that)",
    },
    {
      id: "98-mc-4",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"He spoke so quickly I couldn\'t follow." ifadesinin Türkçesi hangisidir?',
      options: [
        "O kadar hızlı konuştu ki takip edemedim.",
        "O kadar yorgundu ki uyudu.",
        "Kaybolmamak için harita getirdim.",
        "Öyle iyi şansları vardı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **O kadar hızlı konuştu ki takip edemedim.**",
      speakText: "He spoke so quickly I couldn't follow.",
    },
    {
      id: "98-mc-5",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"Araba o kadar pahalıydı ki kimse almadı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It was such an expensive car that nobody bought it.",
        "They had such good luck.",
        "It was so an expensive car that nobody bought it.",
        "I brought a map so that we wouldn't get lost.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **It was such an expensive car that nobody bought it.** (such … that)",
    },
    {
      id: "98-mc-6",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"She was so tired that she fell asleep." ifadesinin Türkçesi hangisidir?',
      options: [
        "O kadar yorgundu ki uyudu.",
        "O kadar hızlı konuştu ki takip edemedim.",
        "Araba o kadar pahalıydı ki kimse almadı.",
        "Öyle güzel bir gündü.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **O kadar yorgundu ki uyudu.**",
      speakText: "She was so tired that she fell asleep.",
    },
    {
      id: "98-mc-7",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I brought a map _____ we wouldn\'t get lost.** ("Kaybolmamak için harita getirdim.")',
      options: ["such that", "so that", "so what"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **so that**: I brought a map so that we wouldn't get lost. (so that)",
      speakText: "I brought a map so that we wouldn't get lost.",
    },
    {
      id: "98-mc-8",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"It was such an expensive car that nobody bought it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öyle güzel bir gündü.",
        "Araba o kadar pahalıydı ki kimse almadı.",
        "O kadar yorgundu ki uyudu.",
        "Kaybolmamak için harita getirdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Araba o kadar pahalıydı ki kimse almadı.**",
      speakText: "It was such an expensive car that nobody bought it.",
    },
    {
      id: "98-mc-9",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"I brought a map so that we wouldn\'t get lost." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öyle güzel bir gündü.",
        "Araba o kadar pahalıydı ki kimse almadı.",
        "Kaybolmamak için harita getirdim.",
        "O kadar hızlı konuştu ki takip edemedim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kaybolmamak için harita getirdim.**",
      speakText: "I brought a map so that we wouldn't get lost.",
    },
    {
      id: "98-mc-10",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt: '"They had such good luck." ifadesinin Türkçesi hangisidir?',
      options: [
        "O kadar hızlı konuştu ki takip edemedim.",
        "Öyle güzel bir gündü.",
        "Öyle iyi şansları vardı.",
        "Araba o kadar pahalıydı ki kimse almadı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Öyle iyi şansları vardı.**",
      speakText: "They had such good luck.",
    },
    {
      id: "98-mc-11",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He spoke _____ I couldn\'t follow.** ("O kadar hızlı konuştu ki takip edemedim.")',
      options: ["such quickly", "so quick", "so quickly"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **so quickly**: He spoke so quickly I couldn't follow. (so + adverb)",
      speakText: "He spoke so quickly I couldn't follow.",
    },
    {
      id: "98-mc-12",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt: '"It was such a beautiful day." ifadesinin Türkçesi hangisidir?',
      options: [
        "O kadar yorgundu ki uyudu.",
        "Öyle güzel bir gündü.",
        "Araba o kadar pahalıydı ki kimse almadı.",
        "Öyle iyi şansları vardı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Öyle güzel bir gündü.**",
      speakText: "It was such a beautiful day.",
    },
    {
      id: "98-mc-13",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It was _____ beautiful day.** ("Öyle güzel bir gündü.")',
      options: ["such an", "such a", "so a"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **such a**: It was such a beautiful day. (such a + noun)",
      speakText: "It was such a beautiful day.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "98-fb-1",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I brought a map so that we _____ (lose).** ("Kaybolmamak için harita getirdim.")',
      answer: "wouldn't get lost",
      acceptedAnswers: ["wouldn't get lost", "would not get lost"],
      explanation:
        "Doğru cevap **wouldn't get lost**: I brought a map so that we wouldn't get lost. (so that)",
      speakText: "I brought a map so that we wouldn't get lost.",
    },
    {
      id: "98-fb-2",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They had _____.** ("Öyle iyi şansları vardı.")',
      answer: "such good luck",
      acceptedAnswers: ["such good luck"],
      explanation:
        "Doğru cevap **such good luck**: They had such good luck. (such + uncountable)",
      speakText: "They had such good luck.",
    },
    {
      id: "98-fb-3",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He spoke _____ I couldn\'t follow.** ("O kadar hızlı konuştu ki takip edemedim.")',
      answer: "so quickly",
      acceptedAnswers: ["so quickly"],
      explanation:
        "Doğru cevap **so quickly**: He spoke so quickly I couldn't follow. (so + adverb)",
      speakText: "He spoke so quickly I couldn't follow.",
    },
    {
      id: "98-fb-4",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was such an expensive _____ that nobody bought it.** ("Araba o kadar pahalıydı ki kimse almadı.")',
      answer: "car",
      acceptedAnswers: ["car"],
      explanation:
        "Doğru cevap **car**: It was such an expensive car that nobody bought it. (such … that)",
      speakText: "It was such an expensive car that nobody bought it.",
    },
    {
      id: "98-fb-5",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was _____ beautiful day.** ("Öyle güzel bir gündü.")',
      answer: "such a",
      acceptedAnswers: ["such a"],
      explanation:
        "Doğru cevap **such a**: It was such a beautiful day. (such a + noun)",
      speakText: "It was such a beautiful day.",
    },
    {
      id: "98-fb-6",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She was _____ that she fell asleep.** ("O kadar yorgundu ki uyudu.")',
      answer: "so tired",
      acceptedAnswers: ["so tired"],
      explanation:
        "Doğru cevap **so tired**: She was so tired that she fell asleep. (so + adj + that)",
      speakText: "She was so tired that she fell asleep.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "98-tf-1",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"They had so good luck." cümlesi ("Öyle iyi şansları vardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **so good luck** yerine **such good luck** gelmeli: They had such good luck.",
    },
    {
      id: "98-tf-2",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"I brought a map so that we wouldn\'t get lost." cümlesi ("Kaybolmamak için harita getirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I brought a map so that we wouldn't get lost.** (so that)",
      speakText: "I brought a map so that we wouldn't get lost.",
    },
    {
      id: "98-tf-3",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"They had such good luck." cümlesi ("Öyle iyi şansları vardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They had such good luck.** (such + uncountable)",
      speakText: "They had such good luck.",
    },
    {
      id: "98-tf-4",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"He spoke so quick I couldn\'t follow." cümlesi ("O kadar hızlı konuştu ki takip edemedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **so quick** yerine **so quickly** gelmeli: He spoke so quickly I couldn't follow.",
    },
    {
      id: "98-tf-5",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"She was such tired that she fell asleep." cümlesi ("O kadar yorgundu ki uyudu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **such tired** yerine **so tired** gelmeli: She was so tired that she fell asleep.",
    },
    {
      id: "98-tf-6",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"It was such an beautiful day." cümlesi ("Öyle güzel bir gündü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **such an** yerine **such a** gelmeli: It was such a beautiful day.",
    },
    {
      id: "98-tf-7",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"He spoke so quickly I couldn\'t follow." cümlesi ("O kadar hızlı konuştu ki takip edemedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He spoke so quickly I couldn't follow.** (so + adverb)",
      speakText: "He spoke so quickly I couldn't follow.",
    },
    {
      id: "98-tf-8",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"She was so tired that she fell asleep." cümlesi ("O kadar yorgundu ki uyudu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She was so tired that she fell asleep.** (so + adj + that)",
      speakText: "She was so tired that she fell asleep.",
    },
  ],
  exercisesMatching: [
    {
      id: "98-match-1",
      subtopicId: "98-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
      ],
    },
    {
      id: "98-match-2",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
      ],
    },
    {
      id: "98-match-3",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
      ],
    },
    {
      id: "98-match-4",
      subtopicId: "98-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
      ],
    },
    {
      id: "98-match-5",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
      ],
    },
    {
      id: "98-match-6",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
      ],
    },
    {
      id: "98-match-7",
      subtopicId: "98-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
      ],
    },
    {
      id: "98-match-8",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
      ],
    },
    {
      id: "98-match-9",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
      ],
    },
    {
      id: "98-match-10",
      subtopicId: "98-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
      ],
    },
    {
      id: "98-match-11",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
      ],
    },
    {
      id: "98-match-12",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
      ],
    },
    {
      id: "98-match-13",
      subtopicId: "98-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "It was such an expensive car that nobody bought it.",
          right: "Araba o kadar pahalıydı ki kimse almadı.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
      ],
    },
    {
      id: "98-match-14",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He spoke so quickly I couldn't follow.",
          right: "O kadar hızlı konuştu ki takip edemedim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
      ],
    },
    {
      id: "98-match-15",
      subtopicId: "98-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I brought a map so that we wouldn't get lost.",
          right: "Kaybolmamak için harita getirdim.",
        },
        {
          left: "They had such good luck.",
          right: "Öyle iyi şansları vardı.",
        },
        {
          left: "She was so tired that she fell asleep.",
          right: "O kadar yorgundu ki uyudu.",
        },
        {
          left: "It was such a beautiful day.",
          right: "Öyle güzel bir gündü.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "98-listen-1",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "It was such an expensive car that nobody bought it.",
      answer: "It was such an expensive car that nobody bought it.",
      acceptedAnswers: [
        "It was such an expensive car that nobody bought it.",
        "It was such an expensive car that nobody bought it",
      ],
      explanation:
        'Duyulan cümle: **It was such an expensive car that nobody bought it.** ("Araba o kadar pahalıydı ki kimse almadı.")',
    },
    {
      id: "98-listen-2",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It was such a beautiful day.",
      answer: "It was such a beautiful day.",
      acceptedAnswers: [
        "It was such a beautiful day.",
        "It was such a beautiful day",
      ],
      explanation:
        'Duyulan cümle: **It was such a beautiful day.** ("Öyle güzel bir gündü.")',
    },
    {
      id: "98-listen-3",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He spoke so quickly I couldn't follow.",
      answer: "He spoke so quickly I couldn't follow.",
      acceptedAnswers: [
        "He spoke so quickly I couldn't follow.",
        "He spoke so quickly I couldn't follow",
        "He spoke so quickly I could not follow.",
        "He spoke so quickly I could not follow",
      ],
      explanation:
        'Duyulan cümle: **He spoke so quickly I couldn\'t follow.** ("O kadar hızlı konuştu ki takip edemedim.")',
    },
    {
      id: "98-listen-4",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She was so tired that she fell asleep.",
      answer: "She was so tired that she fell asleep.",
      acceptedAnswers: [
        "She was so tired that she fell asleep.",
        "She was so tired that she fell asleep",
      ],
      explanation:
        'Duyulan cümle: **She was so tired that she fell asleep.** ("O kadar yorgundu ki uyudu.")',
    },
  ],
  test: [
    {
      id: "test-98-mc-1",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"Kaybolmamak için harita getirdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I brought a map such that we wouldn't get lost.",
        "I brought a map so that we wouldn't get lost.",
        "I brought a map so that we wouldn't get losing.",
        "I brought a map so what we wouldn't get lost.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I brought a map so that we wouldn't get lost.** (so that)",
    },
    {
      id: "test-98-mc-2",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"O kadar hızlı konuştu ki takip edemedim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He spoke such quickly I couldn't follow.",
        "It was such an expensive car that nobody bought it.",
        "He spoke so quick I couldn't follow.",
        "He spoke so quickly I couldn't follow.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He spoke so quickly I couldn't follow.** (so + adverb)",
    },
    {
      id: "test-98-mc-3",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I brought a map so that we _____.** ("Kaybolmamak için harita getirdim.")',
      options: [
        "wouldn't get losed",
        "wouldn't get lost",
        "wouldn't get lose",
        "wouldn't get losing",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **wouldn't get lost**: I brought a map so that we wouldn't get lost. (so that)",
      speakText: "I brought a map so that we wouldn't get lost.",
    },
    {
      id: "test-98-mc-4",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It was _____ an expensive car that nobody bought it.** ("Araba o kadar pahalıydı ki kimse almadı.")',
      options: ["such", "so"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **such**: It was such an expensive car that nobody bought it. (such … that)",
      speakText: "It was such an expensive car that nobody bought it.",
    },
    {
      id: "test-98-mc-5",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She was _____ that she fell asleep.** ("O kadar yorgundu ki uyudu.")',
      options: ["so tired", "such tired"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **so tired**: She was so tired that she fell asleep. (so + adj + that)",
      speakText: "She was so tired that she fell asleep.",
    },
    {
      id: "test-98-mc-6",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        '"Öyle iyi şansları vardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It was such a beautiful day.",
        "It was such an expensive car that nobody bought it.",
        "They had such good luck.",
        "They had so good luck.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They had such good luck.** (such + uncountable)",
    },
    {
      id: "test-98-fb-1",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I brought a map _____ we wouldn\'t get lost.** ("Kaybolmamak için harita getirdim.")',
      answer: "so that",
      acceptedAnswers: ["so that"],
      explanation:
        "Doğru cevap **so that**: I brought a map so that we wouldn't get lost. (so that)",
      speakText: "I brought a map so that we wouldn't get lost.",
    },
    {
      id: "test-98-fb-2",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was _____ an expensive car that nobody bought it.** ("Araba o kadar pahalıydı ki kimse almadı.")',
      answer: "such",
      acceptedAnswers: ["such"],
      explanation:
        "Doğru cevap **such**: It was such an expensive car that nobody bought it. (such … that)",
      speakText: "It was such an expensive car that nobody bought it.",
    },
    {
      id: "test-98-tf-1",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"It was so an expensive car that nobody bought it." cümlesi ("Araba o kadar pahalıydı ki kimse almadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **so** yerine **such** gelmeli: It was such an expensive car that nobody bought it.",
    },
    {
      id: "test-98-tf-2",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"It was such a beautiful day." cümlesi ("Öyle güzel bir gündü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It was such a beautiful day.** (such a + noun)",
      speakText: "It was such a beautiful day.",
    },
    {
      id: "test-98-tf-3",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"It was such an expensive car that nobody bought it." cümlesi ("Araba o kadar pahalıydı ki kimse almadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was such an expensive car that nobody bought it.** (such … that)",
      speakText: "It was such an expensive car that nobody bought it.",
    },
    {
      id: "test-98-tf-4",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"I brought a map so that we wouldn\'t get losed." cümlesi ("Kaybolmamak için harita getirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wouldn't get losed** yerine **wouldn't get lost** gelmeli: I brought a map so that we wouldn't get lost.",
    },
    {
      id: "test-98-listen-1",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They had such good luck.",
      answer: "They had such good luck.",
      acceptedAnswers: ["They had such good luck.", "They had such good luck"],
      explanation:
        'Duyulan cümle: **They had such good luck.** ("Öyle iyi şansları vardı.")',
    },
    {
      id: "test-98-listen-2",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I brought a map so that we wouldn't get lost.",
      answer: "I brought a map so that we wouldn't get lost.",
      acceptedAnswers: [
        "I brought a map so that we wouldn't get lost.",
        "I brought a map so that we wouldn't get lost",
        "I brought a map so that we would not get lost.",
        "I brought a map so that we would not get lost",
      ],
      explanation:
        'Duyulan cümle: **I brought a map so that we wouldn\'t get lost.** ("Kaybolmamak için harita getirdim.")',
    },
  ],
};
