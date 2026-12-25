import type { TopicContent } from "@/data/grammar/types";

export const topicContent101: TopicContent = {
  topicId: "101",
  level: "B1",
  title: "-ed ve -ing Sıfatları",
  titleEng: "Participle Adjectives",
  titleEx: "-ed Adjectives, -ing Adjectives, Bored, Boring",
  intro:
    "Aynı kökten gelen iki sıfat bambaşka şeyler söyleyebilir. **\\-ed\\** ile bitenler kişinin ne hissettiğini, **\\-ing\\** ile bitenler bu hissi neyin yarattığını anlatır: **\\I am bored\\** «sıkıldım», **\\The film is boring\\** «film sıkıcı» demektir. **\\I am boring\\** dersen sıkıcı biri olduğunu söylemiş olursun. **\\Interested / interesting\\** ve **\\tired / tiring\\** de aynı mantıkla çalışır.",
  testIntro:
    "Bu test, **-ed ve -ing Sıfatları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "101-1",
        title: "-ed ve -ing Sıfatları",
        titleEn: "Participle Adjectives",
        paragraphs: [
          "**\\-ed\\** duygu yaşayan kişi: **\\bored\\**, **\\tired\\**, **\\excited\\**. **\\-ing\\** duyguyu uyaran şey: **\\boring\\**, **\\tiring\\**, **\\exciting\\**.",
          "**\\I am bored.\\** vs **\\The film is boring.\\**",
          "Fiilden türeyen sıfatlar cümlede **\\be\\** veya bağlantılı fiil ile kullanılır.",
          "Üç çift (**\\bored/boring\\** vb.) ile örnek cümle yaz.",
        ],
        examplesTitle: "-ed / -ing sıfatları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I am \\bored\\.",
            tr: "Sıkıldım.",
            note: "-ed (hissetme)",
          },
          {
            en: "The lecture was \\boring\\.",
            tr: "Ders sıkıcıydı.",
            note: "-ing (neden)",
          },
          {
            en: "She felt \\excited\\ before the trip.",
            tr: "Geziden önce heyecanlı hissetti.",
            note: "excited",
          },
          {
            en: "The news was \\exciting\\.",
            tr: "Haber heyecan vericiydi.",
            note: "exciting",
          },
          {
            en: "We were \\tired\\ after work.",
            tr: "İşten sonra yorgunduk.",
            note: "tired",
          },
          {
            en: "The hike was \\tiring\\.",
            tr: "Yürüyüş yorucuydu.",
            note: "tiring",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "101-mc-1",
      subtopicId: "101-1",
      type: "multiple_choice",
      prompt: '"The hike was tiring." ifadesinin Türkçesi hangisidir?',
      options: [
        "Haber heyecan vericiydi.",
        "İşten sonra yorgunduk.",
        "Geziden önce heyecanlı hissetti.",
        "Yürüyüş yorucuydu.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yürüyüş yorucuydu.**",
      speakText: "The hike was tiring.",
    },
    {
      id: "101-mc-2",
      subtopicId: "101-1",
      type: "multiple_choice",
      prompt: '"The news was exciting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yürüyüş yorucuydu.",
        "Haber heyecan vericiydi.",
        "İşten sonra yorgunduk.",
        "Sıkıldım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Haber heyecan vericiydi.**",
      speakText: "The news was exciting.",
    },
    {
      id: "101-mc-3",
      subtopicId: "101-1",
      type: "multiple_choice",
      prompt: '"I am bored." ifadesinin Türkçesi hangisidir?',
      options: [
        "Haber heyecan vericiydi.",
        "Geziden önce heyecanlı hissetti.",
        "Sıkıldım.",
        "Yürüyüş yorucuydu.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sıkıldım.**",
      speakText: "I am bored.",
    },
    {
      id: "101-mc-4",
      subtopicId: "101-1",
      type: "multiple_choice",
      prompt:
        '"She felt excited before the trip." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşten sonra yorgunduk.",
        "Yürüyüş yorucuydu.",
        "Ders sıkıcıydı.",
        "Geziden önce heyecanlı hissetti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Geziden önce heyecanlı hissetti.**",
      speakText: "She felt excited before the trip.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "101-fb-1",
      subtopicId: "101-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I am _____.** ("Sıkıldım.")',
      answer: "bored",
      acceptedAnswers: ["bored"],
      explanation: "Doğru cevap **bored**: I am bored. (-ed (hissetme))",
      speakText: "I am bored.",
    },
    {
      id: "101-fb-2",
      subtopicId: "101-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The news was _____.** ("Haber heyecan vericiydi.")',
      answer: "exciting",
      acceptedAnswers: ["exciting"],
      explanation:
        "Doğru cevap **exciting**: The news was exciting. (exciting)",
      speakText: "The news was exciting.",
    },
    {
      id: "101-fb-3",
      subtopicId: "101-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **The hike was _____.** ("Yürüyüş yorucuydu.")',
      answer: "tiring",
      acceptedAnswers: ["tiring"],
      explanation: "Doğru cevap **tiring**: The hike was tiring. (tiring)",
      speakText: "The hike was tiring.",
    },
    {
      id: "101-fb-4",
      subtopicId: "101-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **The lecture was _____.** ("Ders sıkıcıydı.")',
      answer: "boring",
      acceptedAnswers: ["boring"],
      explanation:
        "Doğru cevap **boring**: The lecture was boring. (-ing (neden))",
      speakText: "The lecture was boring.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "101-tf-1",
      subtopicId: "101-1",
      type: "true_false",
      prompt:
        '"The hike was tiring." cümlesi ("Yürüyüş yorucuydu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The hike was tiring.** (tiring)",
      speakText: "The hike was tiring.",
    },
    {
      id: "101-tf-2",
      subtopicId: "101-1",
      type: "true_false",
      prompt:
        '"I am bored." cümlesi ("Sıkıldım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I am bored.** (-ed (hissetme))",
      speakText: "I am bored.",
    },
    {
      id: "101-tf-3",
      subtopicId: "101-1",
      type: "true_false",
      prompt:
        '"We were tired after work." cümlesi ("İşten sonra yorgunduk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We were tired after work.** (tired)",
      speakText: "We were tired after work.",
    },
    {
      id: "101-tf-4",
      subtopicId: "101-1",
      type: "true_false",
      prompt:
        '"The news was exciting." cümlesi ("Haber heyecan vericiydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The news was exciting.** (exciting)",
      speakText: "The news was exciting.",
    },
  ],
  exercisesMatching: [
    {
      id: "101-match-1",
      subtopicId: "101-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
      ],
    },
    {
      id: "101-match-2",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
      ],
    },
    {
      id: "101-match-3",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
      ],
    },
    {
      id: "101-match-4",
      subtopicId: "101-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
      ],
    },
    {
      id: "101-match-5",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
      ],
    },
    {
      id: "101-match-6",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
      ],
    },
    {
      id: "101-match-7",
      subtopicId: "101-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
      ],
    },
    {
      id: "101-match-8",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
      ],
    },
    {
      id: "101-match-9",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
      ],
    },
    {
      id: "101-match-10",
      subtopicId: "101-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
      ],
    },
    {
      id: "101-match-11",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
      ],
    },
    {
      id: "101-match-12",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
      ],
    },
    {
      id: "101-match-13",
      subtopicId: "101-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "The hike was tiring.",
          right: "Yürüyüş yorucuydu.",
        },
      ],
    },
    {
      id: "101-match-14",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "She felt excited before the trip.",
          right: "Geziden önce heyecanlı hissetti.",
        },
      ],
    },
    {
      id: "101-match-15",
      subtopicId: "101-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The lecture was boring.",
          right: "Ders sıkıcıydı.",
        },
        {
          left: "The news was exciting.",
          right: "Haber heyecan vericiydi.",
        },
        {
          left: "I am bored.",
          right: "Sıkıldım.",
        },
        {
          left: "We were tired after work.",
          right: "İşten sonra yorgunduk.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "101-cw-1",
      subtopicId: "101-1",
      type: "crossword",
      rows: 6,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The lecture was _____. ("Ders sıkıcıydı.")',
          answer: "BORING",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'The news was _____. ("Haber heyecan vericiydi.")',
          answer: "EXCITING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The hike was _____. ("Yürüyüş yorucuydu.")',
          answer: "TIRING",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She felt _____ before the trip. ("Geziden önce heyecanlı hissetti.")',
          answer: "EXCITED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I am _____. ("Sıkıldım.")',
          answer: "BORED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'We were _____ after work. ("İşten sonra yorgunduk.")',
          answer: "TIRED",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "101-listen-1",
      subtopicId: "101-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The news was exciting.",
      answer: "The news was exciting.",
      acceptedAnswers: ["The news was exciting.", "The news was exciting"],
      explanation:
        'Duyulan cümle: **The news was exciting.** ("Haber heyecan vericiydi.")',
    },
    {
      id: "101-listen-2",
      subtopicId: "101-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We were tired after work.",
      answer: "We were tired after work.",
      acceptedAnswers: [
        "We were tired after work.",
        "We were tired after work",
      ],
      explanation:
        'Duyulan cümle: **We were tired after work.** ("İşten sonra yorgunduk.")',
    },
    {
      id: "101-listen-3",
      subtopicId: "101-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The hike was tiring.",
      answer: "The hike was tiring.",
      acceptedAnswers: ["The hike was tiring.", "The hike was tiring"],
      explanation:
        'Duyulan cümle: **The hike was tiring.** ("Yürüyüş yorucuydu.")',
    },
    {
      id: "101-listen-4",
      subtopicId: "101-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I am bored.",
      answer: "I am bored.",
      acceptedAnswers: ["I am bored.", "I am bored", "I'm bored.", "I'm bored"],
      explanation: 'Duyulan cümle: **I am bored.** ("Sıkıldım.")',
    },
  ],
  test: [
    {
      id: "test-101-mc-1",
      subtopicId: "101-1",
      type: "multiple_choice",
      prompt: '"The lecture was boring." ifadesinin Türkçesi hangisidir?',
      options: [
        "Haber heyecan vericiydi.",
        "İşten sonra yorgunduk.",
        "Ders sıkıcıydı.",
        "Sıkıldım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Ders sıkıcıydı.**",
      speakText: "The lecture was boring.",
    },
    {
      id: "test-101-mc-2",
      subtopicId: "101-1",
      type: "multiple_choice",
      prompt: '"We were tired after work." ifadesinin Türkçesi hangisidir?',
      options: [
        "Haber heyecan vericiydi.",
        "Ders sıkıcıydı.",
        "İşten sonra yorgunduk.",
        "Geziden önce heyecanlı hissetti.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İşten sonra yorgunduk.**",
      speakText: "We were tired after work.",
    },
    {
      id: "test-101-fb-1",
      subtopicId: "101-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She felt _____ before the trip.** ("Geziden önce heyecanlı hissetti.")',
      answer: "excited",
      acceptedAnswers: ["excited"],
      explanation:
        "Doğru cevap **excited**: She felt excited before the trip. (excited)",
      speakText: "She felt excited before the trip.",
    },
    {
      id: "test-101-fb-2",
      subtopicId: "101-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We were _____ after work.** ("İşten sonra yorgunduk.")',
      answer: "tired",
      acceptedAnswers: ["tired"],
      explanation: "Doğru cevap **tired**: We were tired after work. (tired)",
      speakText: "We were tired after work.",
    },
    {
      id: "test-101-tf-1",
      subtopicId: "101-1",
      type: "true_false",
      prompt:
        '"The lecture was boring." cümlesi ("Ders sıkıcıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The lecture was boring.** (-ing (neden))",
      speakText: "The lecture was boring.",
    },
    {
      id: "test-101-tf-2",
      subtopicId: "101-1",
      type: "true_false",
      prompt:
        '"She felt excited before the trip." cümlesi ("Geziden önce heyecanlı hissetti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She felt excited before the trip.** (excited)",
      speakText: "She felt excited before the trip.",
    },
    {
      id: "test-101-listen-1",
      subtopicId: "101-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She felt excited before the trip.",
      answer: "She felt excited before the trip.",
      acceptedAnswers: [
        "She felt excited before the trip.",
        "She felt excited before the trip",
      ],
      explanation:
        'Duyulan cümle: **She felt excited before the trip.** ("Geziden önce heyecanlı hissetti.")',
    },
    {
      id: "test-101-listen-2",
      subtopicId: "101-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The lecture was boring.",
      answer: "The lecture was boring.",
      acceptedAnswers: ["The lecture was boring.", "The lecture was boring"],
      explanation:
        'Duyulan cümle: **The lecture was boring.** ("Ders sıkıcıydı.")',
    },
  ],
};
