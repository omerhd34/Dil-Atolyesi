import type { TopicContent } from "@/data/grammar/types";

export const topicContent117: TopicContent = {
  topicId: "117",
  level: "B2",
  title: "Edilgen Aktarım Yapıları",
  titleEng: "Passive Reporting Structures",
  titleEx: "It Is Said That, He Is Said To, Is Believed To",
  intro:
    "Bir bilginin kaynağını vermeden ya da sorumluluğunu üstlenmeden aktarmak için edilgen aktarım kullanılır. İki biçimi vardır: **\\It is said that he is rich.\\** ve **\\He is said to be rich.\\** İkisi de «zengin olduğu söyleniyor» demektir. Aktarılan olay geçmişteyse **\\to have\\** + **V3** gelir: **\\She is believed to have left.\\** Haber dili ve akademik metinler bu mesafeli tonu sık kullanır.",
  testIntro:
    "Bu test, **Edilgen Aktarım Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (1), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "117-1",
        title: "Edilgen Aktarım Yapıları",
        titleEn: "Passive Reporting Structures",
        paragraphs: [
          "**\\It is said that\\** + cümle: **\\It is said that the king is ill.\\**",
          "**\\Subject + is said to\\** + **\\infinitive\\**: **\\The king is said to be ill.\\**",
          "**\\Is believed to\\**, **\\is thought to\\**, **\\is reported to\\** aynı ailede.",
          "Haber başlığı gibi **\\is reported to\\** cümlesi yaz.",
        ],
        examplesTitle: "Edilgen aktarım",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\It is said that\\ he \\is\\ rich.",
            tr: "Zengin olduğu söyleniyor.",
            note: "It is said that",
          },
          {
            en: "He \\is said to\\ own three companies.",
            tr: "Üç şirketi olduğu söyleniyor.",
            note: "is said to",
          },
          {
            en: "The bridge \\is believed to be\\ unsafe.",
            tr: "Köprünün güvensiz olduğuna inanılıyor.",
            note: "is believed to",
          },
          {
            en: "\\It is reported that\\ sales \\have risen\\.",
            tr: "Satışların arttığı bildiriliyor.",
            note: "It is reported",
          },
          {
            en: "She \\is thought to have left\\ the country.",
            tr: "Ülkeyi terk ettiği düşünülüyor.",
            note: "perfect infinitive",
          },
          {
            en: "They \\are known to work\\ hard.",
            tr: "Çok çalıştıkları biliniyor.",
            note: "are known to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "117-mc-1",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"Satışların arttığı bildiriliyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It is reported that sales have risen.",
        "It is reported what sales have risen.",
        "It is reported that sales have rise.",
        "Its is reported that sales have risen.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **It is reported that sales have risen.** (It is reported)",
    },
    {
      id: "117-mc-2",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"The bridge is believed to be unsafe." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok çalıştıkları biliniyor.",
        "Üç şirketi olduğu söyleniyor.",
        "Köprünün güvensiz olduğuna inanılıyor.",
        "Satışların arttığı bildiriliyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Köprünün güvensiz olduğuna inanılıyor.**",
      speakText: "The bridge is believed to be unsafe.",
    },
    {
      id: "117-mc-3",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt: '"They are known to work hard." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok çalıştıkları biliniyor.",
        "Zengin olduğu söyleniyor.",
        "Satışların arttığı bildiriliyor.",
        "Köprünün güvensiz olduğuna inanılıyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Çok çalıştıkları biliniyor.**",
      speakText: "They are known to work hard.",
    },
    {
      id: "117-mc-4",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"She is thought to have left the country." ifadesinin Türkçesi hangisidir?',
      options: [
        "Satışların arttığı bildiriliyor.",
        "Üç şirketi olduğu söyleniyor.",
        "Çok çalıştıkları biliniyor.",
        "Ülkeyi terk ettiği düşünülüyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Ülkeyi terk ettiği düşünülüyor.**",
      speakText: "She is thought to have left the country.",
    },
    {
      id: "117-mc-5",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"He is said to own three companies." ifadesinin Türkçesi hangisidir?',
      options: [
        "Satışların arttığı bildiriliyor.",
        "Ülkeyi terk ettiği düşünülüyor.",
        "Çok çalıştıkları biliniyor.",
        "Üç şirketi olduğu söyleniyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üç şirketi olduğu söyleniyor.**",
      speakText: "He is said to own three companies.",
    },
    {
      id: "117-mc-6",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The bridge _____ unsafe.** ("Köprünün güvensiz olduğuna inanılıyor.")',
      options: [
        "is believed to be",
        "am believed to be",
        "is believe to be",
        "are believed to be",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is believed to be**: The bridge is believed to be unsafe. (is believed to)",
      speakText: "The bridge is believed to be unsafe.",
    },
    {
      id: "117-mc-7",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ hard.** ("Çok çalıştıkları biliniyor.")',
      options: [
        "are known to work",
        "are known to works",
        "are known to working",
        "are known to worked",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **are known to work**: They are known to work hard. (are known to)",
      speakText: "They are known to work hard.",
    },
    {
      id: "117-mc-8",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt: '"It is said that he is rich." ifadesinin Türkçesi hangisidir?',
      options: [
        "Satışların arttığı bildiriliyor.",
        "Ülkeyi terk ettiği düşünülüyor.",
        "Çok çalıştıkları biliniyor.",
        "Zengin olduğu söyleniyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Zengin olduğu söyleniyor.**",
      speakText: "It is said that he is rich.",
    },
    {
      id: "117-mc-9",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"Üç şirketi olduğu söyleniyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The bridge is believed to be unsafe.",
        "He am said to own three companies.",
        "He is say to own three companies.",
        "He is said to own three companies.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He is said to own three companies.** (is said to)",
    },
    {
      id: "117-mc-10",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"It is reported that sales have risen." ifadesinin Türkçesi hangisidir?',
      options: [
        "Satışların arttığı bildiriliyor.",
        "Çok çalıştıkları biliniyor.",
        "Zengin olduğu söyleniyor.",
        "Üç şirketi olduğu söyleniyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Satışların arttığı bildiriliyor.**",
      speakText: "It is reported that sales have risen.",
    },
    {
      id: "117-mc-11",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It is said that he _____ rich.** ("Zengin olduğu söyleniyor.")',
      options: ["be", "are", "is", "am"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is**: It is said that he is rich. (It is said that)",
      speakText: "It is said that he is rich.",
    },
    {
      id: "117-mc-12",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"Zengin olduğu söyleniyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Its is said that he is rich.",
        "It is said that he am rich.",
        "It is said that he is rich.",
        "It is said what he is rich.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **It is said that he is rich.** (It is said that)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "117-fb-1",
      subtopicId: "117-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It is reported that sales _____ (rise).** ("Satışların arttığı bildiriliyor.")',
      answer: "have risen",
      acceptedAnswers: ["have risen"],
      explanation:
        "Doğru cevap **have risen**: It is reported that sales have risen. (It is reported)",
      speakText: "It is reported that sales have risen.",
    },
    {
      id: "117-fb-2",
      subtopicId: "117-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (say) own three companies.** ("Üç şirketi olduğu söyleniyor.")',
      answer: "is said to",
      acceptedAnswers: ["is said to"],
      explanation:
        "Doğru cevap **is said to**: He is said to own three companies. (is said to)",
      speakText: "He is said to own three companies.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "117-tf-1",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"He is said to own three companies." cümlesi ("Üç şirketi olduğu söyleniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He is said to own three companies.** (is said to)",
      speakText: "He is said to own three companies.",
    },
    {
      id: "117-tf-2",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"The bridge am believed to be unsafe." cümlesi ("Köprünün güvensiz olduğuna inanılıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am believed to be** yerine **is believed to be** gelmeli: The bridge is believed to be unsafe.",
    },
    {
      id: "117-tf-3",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"They are known to work hard." cümlesi ("Çok çalıştıkları biliniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They are known to work hard.** (are known to)",
      speakText: "They are known to work hard.",
    },
    {
      id: "117-tf-4",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"She is thought to have left the country." cümlesi ("Ülkeyi terk ettiği düşünülüyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She is thought to have left the country.** (perfect infinitive)",
      speakText: "She is thought to have left the country.",
    },
    {
      id: "117-tf-5",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"They are known to works hard." cümlesi ("Çok çalıştıkları biliniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are known to works** yerine **are known to work** gelmeli: They are known to work hard.",
    },
    {
      id: "117-tf-6",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"It is reported that sales have risen." cümlesi ("Satışların arttığı bildiriliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It is reported that sales have risen.** (It is reported)",
      speakText: "It is reported that sales have risen.",
    },
    {
      id: "117-tf-7",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"It is said what he is rich." cümlesi ("Zengin olduğu söyleniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **It is said what** yerine **It is said that** gelmeli: It is said that he is rich.",
    },
    {
      id: "117-tf-8",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"It is said that he is rich." cümlesi ("Zengin olduğu söyleniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It is said that he is rich.** (It is said that)",
      speakText: "It is said that he is rich.",
    },
  ],
  exercisesMatching: [
    {
      id: "117-match-1",
      subtopicId: "117-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
      ],
    },
    {
      id: "117-match-2",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
      ],
    },
    {
      id: "117-match-3",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "117-match-4",
      subtopicId: "117-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
      ],
    },
    {
      id: "117-match-5",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "117-match-6",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "117-match-7",
      subtopicId: "117-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
      ],
    },
    {
      id: "117-match-8",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
      ],
    },
    {
      id: "117-match-9",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "117-match-10",
      subtopicId: "117-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
      ],
    },
    {
      id: "117-match-11",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
      ],
    },
    {
      id: "117-match-12",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
      ],
    },
    {
      id: "117-match-13",
      subtopicId: "117-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
      ],
    },
    {
      id: "117-match-14",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is said to own three companies.",
          right: "Üç şirketi olduğu söyleniyor.",
        },
        {
          left: "She is thought to have left the country.",
          right: "Ülkeyi terk ettiği düşünülüyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
      ],
    },
    {
      id: "117-match-15",
      subtopicId: "117-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They are known to work hard.",
          right: "Çok çalıştıkları biliniyor.",
        },
        {
          left: "It is reported that sales have risen.",
          right: "Satışların arttığı bildiriliyor.",
        },
        {
          left: "It is said that he is rich.",
          right: "Zengin olduğu söyleniyor.",
        },
        {
          left: "The bridge is believed to be unsafe.",
          right: "Köprünün güvensiz olduğuna inanılıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "117-listen-1",
      subtopicId: "117-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He is said to own three companies.",
      answer: "He is said to own three companies.",
      acceptedAnswers: [
        "He is said to own three companies.",
        "He is said to own three companies",
        "He's said to own three companies.",
        "He's said to own three companies",
      ],
      explanation:
        'Duyulan cümle: **He is said to own three companies.** ("Üç şirketi olduğu söyleniyor.")',
    },
    {
      id: "117-listen-2",
      subtopicId: "117-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It is said that he is rich.",
      answer: "It is said that he is rich.",
      acceptedAnswers: [
        "It is said that he is rich.",
        "It is said that he is rich",
        "It is said that he's rich.",
        "It is said that he's rich",
        "It's said that he is rich.",
        "It's said that he is rich",
        "It's said that he's rich.",
        "It's said that he's rich",
      ],
      explanation:
        'Duyulan cümle: **It is said that he is rich.** ("Zengin olduğu söyleniyor.")',
    },
    {
      id: "117-listen-3",
      subtopicId: "117-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She is thought to have left the country.",
      answer: "She is thought to have left the country.",
      acceptedAnswers: [
        "She is thought to have left the country.",
        "She is thought to have left the country",
        "She's thought to have left the country.",
        "She's thought to have left the country",
      ],
      explanation:
        'Duyulan cümle: **She is thought to have left the country.** ("Ülkeyi terk ettiği düşünülüyor.")',
    },
    {
      id: "117-listen-4",
      subtopicId: "117-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The bridge is believed to be unsafe.",
      answer: "The bridge is believed to be unsafe.",
      acceptedAnswers: [
        "The bridge is believed to be unsafe.",
        "The bridge is believed to be unsafe",
      ],
      explanation:
        'Duyulan cümle: **The bridge is believed to be unsafe.** ("Köprünün güvensiz olduğuna inanılıyor.")',
    },
  ],
  test: [
    {
      id: "test-117-mc-1",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ sales have risen.** ("Satışların arttığı bildiriliyor.")',
      options: [
        "It is reported what",
        "Its is reported that",
        "It is reported that",
        "It am reported that",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **It is reported that**: It is reported that sales have risen. (It is reported)",
      speakText: "It is reported that sales have risen.",
    },
    {
      id: "test-117-mc-2",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It is reported that sales _____.** ("Satışların arttığı bildiriliyor.")',
      options: ["have rose", "have rising", "have risen", "have rise"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **have risen**: It is reported that sales have risen. (It is reported)",
      speakText: "It is reported that sales have risen.",
    },
    {
      id: "test-117-mc-3",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"Çok çalıştıkları biliniyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They are known to work hard.",
        "They are known to works hard.",
        "She is thought to have left the country.",
        "They are known to working hard.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **They are known to work hard.** (are known to)",
    },
    {
      id: "test-117-mc-4",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ he is rich.** ("Zengin olduğu söyleniyor.")',
      options: [
        "It am said that",
        "It is said that",
        "It is said what",
        "Its is said that",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **It is said that**: It is said that he is rich. (It is said that)",
      speakText: "It is said that he is rich.",
    },
    {
      id: "test-117-mc-5",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        '"Köprünün güvensiz olduğuna inanılıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The bridge am believed to be unsafe.",
        "The bridge is believed to be unsafe.",
        "She is thought to have left the country.",
        "The bridge is believe to be unsafe.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The bridge is believed to be unsafe.** (is believed to)",
    },
    {
      id: "test-117-mc-6",
      subtopicId: "117-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ own three companies.** ("Üç şirketi olduğu söyleniyor.")',
      options: ["is said to", "am said to", "is say to", "are said to"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is said to**: He is said to own three companies. (is said to)",
      speakText: "He is said to own three companies.",
    },
    {
      id: "test-117-fb-1",
      subtopicId: "117-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It is said that he _____ (be) rich.** ("Zengin olduğu söyleniyor.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: It is said that he is rich. (It is said that)",
      speakText: "It is said that he is rich.",
    },
    {
      id: "test-117-tf-1",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"The bridge is believed to be unsafe." cümlesi ("Köprünün güvensiz olduğuna inanılıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The bridge is believed to be unsafe.** (is believed to)",
      speakText: "The bridge is believed to be unsafe.",
    },
    {
      id: "test-117-tf-2",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"He am said to own three companies." cümlesi ("Üç şirketi olduğu söyleniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am said to** yerine **is said to** gelmeli: He is said to own three companies.",
    },
    {
      id: "test-117-tf-3",
      subtopicId: "117-1",
      type: "true_false",
      prompt:
        '"It is reported what sales have risen." cümlesi ("Satışların arttığı bildiriliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **It is reported what** yerine **It is reported that** gelmeli: It is reported that sales have risen.",
    },
    {
      id: "test-117-listen-1",
      subtopicId: "117-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They are known to work hard.",
      answer: "They are known to work hard.",
      acceptedAnswers: [
        "They are known to work hard.",
        "They are known to work hard",
        "They're known to work hard.",
        "They're known to work hard",
      ],
      explanation:
        'Duyulan cümle: **They are known to work hard.** ("Çok çalıştıkları biliniyor.")',
    },
    {
      id: "test-117-listen-2",
      subtopicId: "117-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It is reported that sales have risen.",
      answer: "It is reported that sales have risen.",
      acceptedAnswers: [
        "It is reported that sales have risen.",
        "It is reported that sales have risen",
        "It's reported that sales have risen.",
        "It's reported that sales have risen",
      ],
      explanation:
        'Duyulan cümle: **It is reported that sales have risen.** ("Satışların arttığı bildiriliyor.")',
    },
  ],
};
