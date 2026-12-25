import type { TopicContent } from "@/data/grammar/types";

export const topicContent152: TopicContent = {
  topicId: "152",
  level: "C1",
  title: "İleri Edilgen Yapılar",
  titleEng: "Advanced Passive Constructions",
  titleEx: "Advanced Passive, Impersonal Passive",
  intro:
    "İleri edilgen yapılar, yapanı geri plana çekerken bilgiyi daha nesnel sunar. Kişisiz edilgende cümle **\\it\\** ile başlar: **\\It is widely believed that…\\**, **\\It has been suggested that…\\** Aynı bilgi **\\to\\** ile de verilebilir: **\\The plan is thought to have failed.\\** İki nesneli fiillerde ise iki seçenek vardır: **\\She was given a prize\\** ve **\\A prize was given to her\\**. Seçim, cümlede neyin öne çıkacağını belirler.",
  testIntro:
    "Bu test, **İleri Edilgen Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "152-1",
        title: "İleri Edilgen Yapılar",
        titleEn: "Advanced Passive Constructions",
        paragraphs: [
          "**İleri Edilgen Yapılar** **\\Advanced Passive\\**, **\\Impersonal Passive\\** özneyi eylemden çok sürece taşır.",
          "**\\Advanced Passive\\** / **\\Impersonal Passive\\** (ör. **\\It is said that…\\**) raporlarda sıktır. **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** tamamlama kalıplarıdır.",
          "**\\Has Been Done\\** / **\\Had Been Built\\** perfect pasif zinciri kurar. **\\Have Done\\** / **\\Get Done\\** ettirgen varyantlardır.",
          "Haber cümlesi: aktifi pasife çevir; **\\Advanced Passive\\** ile özne bilinmiyorsa impersonel kullan.",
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
            en: "The proposal was approved after long debate.",
            tr: "Teklif uzun tartışmadan sonra onaylandı.",
            note: "Advanced Passive",
          },
          {
            en: "All entries must be submitted by midnight.",
            tr: "Tüm başvurular gece yarısına kadar gönderilmelidir.",
            note: "Advanced Passive",
          },
          {
            en: "It is believed that the ship sank in the storm.",
            tr: "Geminin fırtınada battığına inanılıyor.",
            note: "Impersonal Passive",
          },
          {
            en: "It was reported that prices would rise.",
            tr: "Fiyatların artacağı bildirildi.",
            note: "Impersonal Passive",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "152-mc-1",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **All entries _____ be submitted by midnight.** ("Tüm başvurular gece yarısına kadar gönderilmelidir.")',
      options: ["does must", "must", "must to", "musts"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **must**: All entries must be submitted by midnight. (Advanced Passive)",
      speakText: "All entries must be submitted by midnight.",
    },
    {
      id: "152-mc-2",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"Geminin fırtınada battığına inanılıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "All entries must be submitted by midnight.",
        "It are believed that the ship sank in the storm.",
        "It am believed that the ship sank in the storm.",
        "It is believed that the ship sank in the storm.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **It is believed that the ship sank in the storm.** (Impersonal Passive)",
    },
    {
      id: "152-mc-3",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"All entries must be submitted by midnight." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiyatların artacağı bildirildi.",
        "Geminin fırtınada battığına inanılıyor.",
        "Teklif uzun tartışmadan sonra onaylandı.",
        "Tüm başvurular gece yarısına kadar gönderilmelidir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Tüm başvurular gece yarısına kadar gönderilmelidir.**",
      speakText: "All entries must be submitted by midnight.",
    },
    {
      id: "152-mc-4",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"It was reported that prices would rise." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiyatların artacağı bildirildi.",
        "Tüm başvurular gece yarısına kadar gönderilmelidir.",
        "Teklif uzun tartışmadan sonra onaylandı.",
        "Geminin fırtınada battığına inanılıyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Fiyatların artacağı bildirildi.**",
      speakText: "It was reported that prices would rise.",
    },
    {
      id: "152-mc-5",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ believed that the ship sank in the storm.** ("Geminin fırtınada battığına inanılıyor.")',
      options: ["are", "be", "am", "is"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **is**: It is believed that the ship sank in the storm. (Impersonal Passive)",
      speakText: "It is believed that the ship sank in the storm.",
    },
    {
      id: "152-mc-6",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"The proposal was approved after long debate." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tüm başvurular gece yarısına kadar gönderilmelidir.",
        "Teklif uzun tartışmadan sonra onaylandı.",
        "Geminin fırtınada battığına inanılıyor.",
        "Fiyatların artacağı bildirildi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Teklif uzun tartışmadan sonra onaylandı.**",
      speakText: "The proposal was approved after long debate.",
    },
    {
      id: "152-mc-7",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"It is believed that the ship sank in the storm." ifadesinin Türkçesi hangisidir?',
      options: [
        "Teklif uzun tartışmadan sonra onaylandı.",
        "Geminin fırtınada battığına inanılıyor.",
        "Tüm başvurular gece yarısına kadar gönderilmelidir.",
        "Fiyatların artacağı bildirildi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Geminin fırtınada battığına inanılıyor.**",
      speakText: "It is believed that the ship sank in the storm.",
    },
    {
      id: "152-mc-8",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"Teklif uzun tartışmadan sonra onaylandı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The proposal was approved after long debate.",
        "The proposal be approved after long debate.",
        "The proposal were approved after long debate.",
        "It is believed that the ship sank in the storm.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **The proposal was approved after long debate.** (Advanced Passive)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "152-fb-1",
      subtopicId: "152-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The proposal _____ (be) approved after long debate.** ("Teklif uzun tartışmadan sonra onaylandı.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: The proposal was approved after long debate. (Advanced Passive)",
      speakText: "The proposal was approved after long debate.",
    },
    {
      id: "152-fb-2",
      subtopicId: "152-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **All entries _____ be submitted by midnight.** ("Tüm başvurular gece yarısına kadar gönderilmelidir.")',
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Doğru cevap **must**: All entries must be submitted by midnight. (Advanced Passive)",
      speakText: "All entries must be submitted by midnight.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "152-tf-1",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"It were reported that prices would rise." cümlesi ("Fiyatların artacağı bildirildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: It was reported that prices would rise.",
    },
    {
      id: "152-tf-2",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"It is believed that the ship sank in the storm." cümlesi ("Geminin fırtınada battığına inanılıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It is believed that the ship sank in the storm.** (Impersonal Passive)",
      speakText: "It is believed that the ship sank in the storm.",
    },
    {
      id: "152-tf-3",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"The proposal was approved after long debate." cümlesi ("Teklif uzun tartışmadan sonra onaylandı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The proposal was approved after long debate.** (Advanced Passive)",
      speakText: "The proposal was approved after long debate.",
    },
    {
      id: "152-tf-4",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"The proposal were approved after long debate." cümlesi ("Teklif uzun tartışmadan sonra onaylandı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: The proposal was approved after long debate.",
    },
    {
      id: "152-tf-5",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"It am believed that the ship sank in the storm." cümlesi ("Geminin fırtınada battığına inanılıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: It is believed that the ship sank in the storm.",
    },
    {
      id: "152-tf-6",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"All entries musts be submitted by midnight." cümlesi ("Tüm başvurular gece yarısına kadar gönderilmelidir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **musts** yerine **must** gelmeli: All entries must be submitted by midnight.",
    },
  ],
  exercisesMatching: [
    {
      id: "152-match-1",
      subtopicId: "152-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was reported that prices would rise.",
          right: "Fiyatların artacağı bildirildi.",
        },
        {
          left: "The proposal was approved after long debate.",
          right: "Teklif uzun tartışmadan sonra onaylandı.",
        },
        {
          left: "All entries must be submitted by midnight.",
          right: "Tüm başvurular gece yarısına kadar gönderilmelidir.",
        },
        {
          left: "It is believed that the ship sank in the storm.",
          right: "Geminin fırtınada battığına inanılıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "152-cw-1",
      subtopicId: "152-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'It _____ (be) believed that the ship sank in the storm. ("Geminin fırtınada battığına inanılıyor.")',
          answer: "IS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'All entries _____ be submitted by midnight. ("Tüm başvurular gece yarısına kadar gönderilmelidir.")',
          answer: "MUST",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The proposal _____ (be) approved after long debate. ("Teklif uzun tartışmadan sonra onaylandı.")',
          answer: "WAS",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "152-listen-1",
      subtopicId: "152-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The proposal was approved after long debate.",
      answer: "The proposal was approved after long debate.",
      acceptedAnswers: [
        "The proposal was approved after long debate.",
        "The proposal was approved after long debate",
      ],
      explanation:
        'Duyulan cümle: **The proposal was approved after long debate.** ("Teklif uzun tartışmadan sonra onaylandı.")',
    },
    {
      id: "152-listen-2",
      subtopicId: "152-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It was reported that prices would rise.",
      answer: "It was reported that prices would rise.",
      acceptedAnswers: [
        "It was reported that prices would rise.",
        "It was reported that prices would rise",
      ],
      explanation:
        'Duyulan cümle: **It was reported that prices would rise.** ("Fiyatların artacağı bildirildi.")',
    },
  ],
  test: [
    {
      id: "test-152-mc-1",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ reported that prices would rise.** ("Fiyatların artacağı bildirildi.")',
      options: ["been", "be", "were", "was"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was**: It was reported that prices would rise. (Impersonal Passive)",
      speakText: "It was reported that prices would rise.",
    },
    {
      id: "test-152-mc-2",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The proposal _____ approved after long debate.** ("Teklif uzun tartışmadan sonra onaylandı.")',
      options: ["was", "been", "be", "were"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was**: The proposal was approved after long debate. (Advanced Passive)",
      speakText: "The proposal was approved after long debate.",
    },
    {
      id: "test-152-mc-3",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"Fiyatların artacağı bildirildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It be reported that prices would rise.",
        "It was reported that prices would rise.",
        "It were reported that prices would rise.",
        "It is believed that the ship sank in the storm.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **It was reported that prices would rise.** (Impersonal Passive)",
    },
    {
      id: "test-152-mc-4",
      subtopicId: "152-1",
      type: "multiple_choice",
      prompt:
        '"Tüm başvurular gece yarısına kadar gönderilmelidir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "All entries musts be submitted by midnight.",
        "It is believed that the ship sank in the storm.",
        "All entries must be submitted by midnight.",
        "All entries must to be submitted by midnight.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **All entries must be submitted by midnight.** (Advanced Passive)",
    },
    {
      id: "test-152-fb-1",
      subtopicId: "152-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) believed that the ship sank in the storm.** ("Geminin fırtınada battığına inanılıyor.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: It is believed that the ship sank in the storm. (Impersonal Passive)",
      speakText: "It is believed that the ship sank in the storm.",
    },
    {
      id: "test-152-fb-2",
      subtopicId: "152-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) reported that prices would rise.** ("Fiyatların artacağı bildirildi.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: It was reported that prices would rise. (Impersonal Passive)",
      speakText: "It was reported that prices would rise.",
    },
    {
      id: "test-152-tf-1",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"All entries must be submitted by midnight." cümlesi ("Tüm başvurular gece yarısına kadar gönderilmelidir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **All entries must be submitted by midnight.** (Advanced Passive)",
      speakText: "All entries must be submitted by midnight.",
    },
    {
      id: "test-152-tf-2",
      subtopicId: "152-1",
      type: "true_false",
      prompt:
        '"It was reported that prices would rise." cümlesi ("Fiyatların artacağı bildirildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was reported that prices would rise.** (Impersonal Passive)",
      speakText: "It was reported that prices would rise.",
    },
    {
      id: "test-152-listen-1",
      subtopicId: "152-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "All entries must be submitted by midnight.",
      answer: "All entries must be submitted by midnight.",
      acceptedAnswers: [
        "All entries must be submitted by midnight.",
        "All entries must be submitted by midnight",
      ],
      explanation:
        'Duyulan cümle: **All entries must be submitted by midnight.** ("Tüm başvurular gece yarısına kadar gönderilmelidir.")',
    },
    {
      id: "test-152-listen-2",
      subtopicId: "152-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "It is believed that the ship sank in the storm.",
      answer: "It is believed that the ship sank in the storm.",
      acceptedAnswers: [
        "It is believed that the ship sank in the storm.",
        "It is believed that the ship sank in the storm",
        "It's believed that the ship sank in the storm.",
        "It's believed that the ship sank in the storm",
      ],
      explanation:
        'Duyulan cümle: **It is believed that the ship sank in the storm.** ("Geminin fırtınada battığına inanılıyor.")',
    },
  ],
};
