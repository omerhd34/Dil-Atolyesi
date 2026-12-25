import type { TopicContent } from "@/data/grammar/types";

export const topicContent69: TopicContent = {
  topicId: "69",
  level: "B1",
  title: "Geçmişte Tamamlanmış Zaman",
  titleEng: "Past Perfect",
  titleEx: "Had + Past Participle, Before, After",
  intro:
    "**Past Perfect**, geçmişteki bir olaydan daha önce olmuş olayı anlatır; bu yüzden «geçmişin geçmişi» diye anılır. Kalıbı bütün öznelerde **\\had\\** + **V3** şeklindedir: **\\The train had left when we arrived.\\** (Vardığımızda tren gitmişti.) Türkçedeki **-mişti** ekine çok yakındır. **\\Before\\**, **\\after\\** ve **\\already\\** gibi kelimeler olayların sırasını belirginleştirir.",
  testIntro:
    "Bu test, **Geçmişte Tamamlanmış Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "69-1",
        title: "Geçmişte Tamamlanmış Zaman",
        titleEn: "Past Perfect",
        paragraphs: [
          "**\\Past Perfect\\**: **\\had + V3\\**. Referans noktası geçmişteyken ondan önce olan eylem: **\\When I arrived, the train had already left.\\**",
          "**\\Already\\**, **\\before\\**, **\\after\\**, **\\by the time\\** bu yapıyla sık kullanılır: **\\By the time we got there, they had eaten everything.\\**",
          "İki geçmiş olayı sıralarken önce olan **\\Past Perfect\\**, sonra olan **\\Past Simple\\** ile ifade edilir.",
          "İki cümlelik mini öykü yaz: önce olan olay **\\Past Perfect\\**, sonra olan **\\Past Simple\\** olsun.",
        ],
        examplesTitle: "Past Perfect örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\had finished\\ before she \\arrived\\.",
            tr: "O gelmeden önce bitirmiştim.",
            note: "before",
          },
          {
            en: "She \\had never seen\\ snow before that day.",
            tr: "O güne kadar hiç kar görmemişti.",
            note: "deneyim",
          },
          {
            en: "\\By the time\\ we \\left\\, they \\had cleaned\\ the house.",
            tr: "Ayrıldığımızda evi temizlemişlerdi.",
            note: "by the time",
          },
          {
            en: "He \\had already eaten\\ when I \\called\\.",
            tr: "Aradığımda çoktan yemek yemişti.",
            note: "already",
          },
          {
            en: "After I \\had locked\\ the door, I \\went\\ to bed.",
            tr: "Kapıyı kilitledikten sonra yattım.",
            note: "after",
          },
          {
            en: "They \\had lived\\ there for years before they \\moved\\.",
            tr: "Taşınmadan önce yıllarca orada yaşamışlardı.",
            note: "for + Perfect",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "69-mc-1",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"O gelmeden önce bitirmiştim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I had finished before she arrived.",
        "I had finish before she arrived.",
        "I had finished before she arrive.",
        "I had finishing before she arrived.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I had finished before she arrived.** (before)",
    },
    {
      id: "69-mc-2",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"I had finished before she arrived." ifadesinin Türkçesi hangisidir?',
      options: [
        "Aradığımda çoktan yemek yemişti.",
        "Kapıyı kilitledikten sonra yattım.",
        "O gelmeden önce bitirmiştim.",
        "Ayrıldığımızda evi temizlemişlerdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **O gelmeden önce bitirmiştim.**",
      speakText: "I had finished before she arrived.",
    },
    {
      id: "69-mc-3",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"Taşınmadan önce yıllarca orada yaşamışlardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They had living there for years before they moved.",
        "They had lived there for years before they moving.",
        "They had lived there for years before they moved.",
        "They had live there for years before they moved.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They had lived there for years before they moved.** (for + Perfect)",
    },
    {
      id: "69-mc-4",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"Ayrıldığımızda evi temizlemişlerdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By the time we left, they had clean the house.",
        "By the time we left, they had cleaning the house.",
        "By the time we leaving, they had cleaned the house.",
        "By the time we left, they had cleaned the house.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **By the time we left, they had cleaned the house.** (by the time)",
    },
    {
      id: "69-mc-5",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"She had never seen snow before that day." ifadesinin Türkçesi hangisidir?',
      options: [
        "O güne kadar hiç kar görmemişti.",
        "O gelmeden önce bitirmiştim.",
        "Aradığımda çoktan yemek yemişti.",
        "Ayrıldığımızda evi temizlemişlerdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **O güne kadar hiç kar görmemişti.**",
      speakText: "She had never seen snow before that day.",
    },
    {
      id: "69-mc-6",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ there for years before they moved.** ("Taşınmadan önce yıllarca orada yaşamışlardı.")',
      options: ["had living", "has lived", "had live", "had lived"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had lived**: They had lived there for years before they moved. (for + Perfect)",
      speakText: "They had lived there for years before they moved.",
    },
    {
      id: "69-mc-7",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"O güne kadar hiç kar görmemişti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She had never saw snow before that day.",
        "She had never see snow before that day.",
        "She had never seen snow before that day.",
        "By the time we left, they had cleaned the house.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She had never seen snow before that day.** (deneyim)",
    },
    {
      id: "69-mc-8",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ when I called.** ("Aradığımda çoktan yemek yemişti.")',
      options: [
        "had already eating",
        "had already ate",
        "had already eaten",
        "had already eat",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had already eaten**: He had already eaten when I called. (already)",
      speakText: "He had already eaten when I called.",
    },
    {
      id: "69-mc-9",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ snow before that day.** ("O güne kadar hiç kar görmemişti.")',
      options: [
        "had never see",
        "had never seen",
        "had never seeing",
        "had never saw",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had never seen**: She had never seen snow before that day. (deneyim)",
      speakText: "She had never seen snow before that day.",
    },
    {
      id: "69-mc-10",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I had finished before she _____.** ("O gelmeden önce bitirmiştim.")',
      options: ["arrived", "arriving", "arrive"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **arrived**: I had finished before she arrived. (before)",
      speakText: "I had finished before she arrived.",
    },
    {
      id: "69-mc-11",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"By the time we left, they had cleaned the house." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ayrıldığımızda evi temizlemişlerdi.",
        "O gelmeden önce bitirmiştim.",
        "Taşınmadan önce yıllarca orada yaşamışlardı.",
        "Kapıyı kilitledikten sonra yattım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ayrıldığımızda evi temizlemişlerdi.**",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "69-mc-12",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"They had lived there for years before they moved." ifadesinin Türkçesi hangisidir?',
      options: [
        "O gelmeden önce bitirmiştim.",
        "Taşınmadan önce yıllarca orada yaşamışlardı.",
        "O güne kadar hiç kar görmemişti.",
        "Kapıyı kilitledikten sonra yattım.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Taşınmadan önce yıllarca orada yaşamışlardı.**",
      speakText: "They had lived there for years before they moved.",
    },
    {
      id: "69-mc-13",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time we _____, they had cleaned the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
      options: ["leaving", "leave", "left", "leaved"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **left**: By the time we left, they had cleaned the house. (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "69-mc-14",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He had already eaten when I _____.** ("Aradığımda çoktan yemek yemişti.")',
      options: ["call", "calling", "called"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **called**: He had already eaten when I called. (already)",
      speakText: "He had already eaten when I called.",
    },
    {
      id: "69-mc-15",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ before she arrived.** ("O gelmeden önce bitirmiştim.")',
      options: ["had finish", "had finishing", "has finished", "had finished"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had finished**: I had finished before she arrived. (before)",
      speakText: "I had finished before she arrived.",
    },
    {
      id: "69-mc-16",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"After I had locked the door, I went to bed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kapıyı kilitledikten sonra yattım.",
        "Ayrıldığımızda evi temizlemişlerdi.",
        "O güne kadar hiç kar görmemişti.",
        "O gelmeden önce bitirmiştim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kapıyı kilitledikten sonra yattım.**",
      speakText: "After I had locked the door, I went to bed.",
    },
    {
      id: "69-mc-17",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"He had already eaten when I called." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kapıyı kilitledikten sonra yattım.",
        "Taşınmadan önce yıllarca orada yaşamışlardı.",
        "Ayrıldığımızda evi temizlemişlerdi.",
        "Aradığımda çoktan yemek yemişti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Aradığımda çoktan yemek yemişti.**",
      speakText: "He had already eaten when I called.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "69-fb-1",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (eat) when I called.** ("Aradığımda çoktan yemek yemişti.")',
      answer: "had already eaten",
      acceptedAnswers: ["had already eaten"],
      explanation:
        "Doğru cevap **had already eaten**: He had already eaten when I called. (already)",
      speakText: "He had already eaten when I called.",
    },
    {
      id: "69-fb-2",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I had finished before she _____ (arrive).** ("O gelmeden önce bitirmiştim.")',
      answer: "arrived",
      acceptedAnswers: ["arrived"],
      explanation:
        "Doğru cevap **arrived**: I had finished before she arrived. (before)",
      speakText: "I had finished before she arrived.",
    },
    {
      id: "69-fb-3",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **After I had locked the door, I _____ (go) to bed.** ("Kapıyı kilitledikten sonra yattım.")',
      answer: "went",
      acceptedAnswers: ["went"],
      explanation:
        "Doğru cevap **went**: After I had locked the door, I went to bed. (after)",
      speakText: "After I had locked the door, I went to bed.",
    },
    {
      id: "69-fb-4",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time we left, they _____ (clean) the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
      answer: "had cleaned",
      acceptedAnswers: ["had cleaned"],
      explanation:
        "Doğru cevap **had cleaned**: By the time we left, they had cleaned the house. (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "69-fb-5",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (live) there for years before they moved.** ("Taşınmadan önce yıllarca orada yaşamışlardı.")',
      answer: "had lived",
      acceptedAnswers: ["had lived"],
      explanation:
        "Doğru cevap **had lived**: They had lived there for years before they moved. (for + Perfect)",
      speakText: "They had lived there for years before they moved.",
    },
    {
      id: "69-fb-6",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He had already eaten when I _____ (call).** ("Aradığımda çoktan yemek yemişti.")',
      answer: "called",
      acceptedAnswers: ["called"],
      explanation:
        "Doğru cevap **called**: He had already eaten when I called. (already)",
      speakText: "He had already eaten when I called.",
    },
    {
      id: "69-fb-7",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (finish) before she arrived.** ("O gelmeden önce bitirmiştim.")',
      answer: "had finished",
      acceptedAnswers: ["had finished"],
      explanation:
        "Doğru cevap **had finished**: I had finished before she arrived. (before)",
      speakText: "I had finished before she arrived.",
    },
    {
      id: "69-fb-8",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (see) snow before that day.** ("O güne kadar hiç kar görmemişti.")',
      answer: "had never seen",
      acceptedAnswers: ["had never seen"],
      explanation:
        "Doğru cevap **had never seen**: She had never seen snow before that day. (deneyim)",
      speakText: "She had never seen snow before that day.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "69-tf-1",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"They had live there for years before they moved." cümlesi ("Taşınmadan önce yıllarca orada yaşamışlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had live** yerine **had lived** gelmeli: They had lived there for years before they moved.",
    },
    {
      id: "69-tf-2",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"He had already eaten when I calling." cümlesi ("Aradığımda çoktan yemek yemişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **calling** yerine **called** gelmeli: He had already eaten when I called.",
    },
    {
      id: "69-tf-3",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"She had never saw snow before that day." cümlesi ("O güne kadar hiç kar görmemişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had never saw** yerine **had never seen** gelmeli: She had never seen snow before that day.",
    },
    {
      id: "69-tf-4",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"I had finish before she arrived." cümlesi ("O gelmeden önce bitirmiştim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had finish** yerine **had finished** gelmeli: I had finished before she arrived.",
    },
    {
      id: "69-tf-5",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"By the time we left, they had cleaned the house." cümlesi ("Ayrıldığımızda evi temizlemişlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By the time we left, they had cleaned the house.** (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "69-tf-6",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"By the time we leaved, they had cleaned the house." cümlesi ("Ayrıldığımızda evi temizlemişlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **leaved** yerine **left** gelmeli: By the time we left, they had cleaned the house.",
    },
    {
      id: "69-tf-7",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"After I has locked the door, I went to bed." cümlesi ("Kapıyı kilitledikten sonra yattım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has locked** yerine **had locked** gelmeli: After I had locked the door, I went to bed.",
    },
    {
      id: "69-tf-8",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"She had never seen snow before that day." cümlesi ("O güne kadar hiç kar görmemişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She had never seen snow before that day.** (deneyim)",
      speakText: "She had never seen snow before that day.",
    },
  ],
  exercisesMatching: [
    {
      id: "69-match-1",
      subtopicId: "69-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
      ],
    },
    {
      id: "69-match-2",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
      ],
    },
    {
      id: "69-match-3",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
      ],
    },
    {
      id: "69-match-4",
      subtopicId: "69-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
      ],
    },
    {
      id: "69-match-5",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
      ],
    },
    {
      id: "69-match-6",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
      ],
    },
    {
      id: "69-match-7",
      subtopicId: "69-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
      ],
    },
    {
      id: "69-match-8",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
      ],
    },
    {
      id: "69-match-9",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
      ],
    },
    {
      id: "69-match-10",
      subtopicId: "69-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
      ],
    },
    {
      id: "69-match-11",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
      ],
    },
    {
      id: "69-match-12",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
      ],
    },
    {
      id: "69-match-13",
      subtopicId: "69-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
      ],
    },
    {
      id: "69-match-14",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
        {
          left: "She had never seen snow before that day.",
          right: "O güne kadar hiç kar görmemişti.",
        },
        {
          left: "After I had locked the door, I went to bed.",
          right: "Kapıyı kilitledikten sonra yattım.",
        },
      ],
    },
    {
      id: "69-match-15",
      subtopicId: "69-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By the time we left, they had cleaned the house.",
          right: "Ayrıldığımızda evi temizlemişlerdi.",
        },
        {
          left: "He had already eaten when I called.",
          right: "Aradığımda çoktan yemek yemişti.",
        },
        {
          left: "I had finished before she arrived.",
          right: "O gelmeden önce bitirmiştim.",
        },
        {
          left: "They had lived there for years before they moved.",
          right: "Taşınmadan önce yıllarca orada yaşamışlardı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "69-cw-1",
      subtopicId: "69-1",
      type: "crossword",
      rows: 5,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'They had lived there for years before they _____ (move). ("Taşınmadan önce yıllarca orada yaşamışlardı.")',
          answer: "MOVED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'After I had locked the door, I _____ (go) to bed. ("Kapıyı kilitledikten sonra yattım.")',
          answer: "WENT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I had finished before she _____ (arrive). ("O gelmeden önce bitirmiştim.")',
          answer: "ARRIVED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'He had already eaten when I _____ (call). ("Aradığımda çoktan yemek yemişti.")',
          answer: "CALLED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'By the time we _____ (leave), they had cleaned the house. ("Ayrıldığımızda evi temizlemişlerdi.")',
          answer: "LEFT",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "69-listen-1",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She had never seen snow before that day.",
      answer: "She had never seen snow before that day.",
      acceptedAnswers: [
        "She had never seen snow before that day.",
        "She had never seen snow before that day",
      ],
      explanation:
        'Duyulan cümle: **She had never seen snow before that day.** ("O güne kadar hiç kar görmemişti.")',
    },
    {
      id: "69-listen-2",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "After I had locked the door, I went to bed.",
      answer: "After I had locked the door, I went to bed.",
      acceptedAnswers: [
        "After I had locked the door, I went to bed.",
        "After I had locked the door I went to bed.",
        "After I had locked the door, I went to bed",
      ],
      explanation:
        'Duyulan cümle: **After I had locked the door, I went to bed.** ("Kapıyı kilitledikten sonra yattım.")',
    },
    {
      id: "69-listen-3",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They had lived there for years before they moved.",
      answer: "They had lived there for years before they moved.",
      acceptedAnswers: [
        "They had lived there for years before they moved.",
        "They had lived there for years before they moved",
      ],
      explanation:
        'Duyulan cümle: **They had lived there for years before they moved.** ("Taşınmadan önce yıllarca orada yaşamışlardı.")',
    },
    {
      id: "69-listen-4",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "By the time we left, they had cleaned the house.",
      answer: "By the time we left, they had cleaned the house.",
      acceptedAnswers: [
        "By the time we left, they had cleaned the house.",
        "By the time we left they had cleaned the house.",
        "By the time we left, they had cleaned the house",
      ],
      explanation:
        'Duyulan cümle: **By the time we left, they had cleaned the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
    },
  ],
  test: [
    {
      id: "test-69-mc-1",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"Aradığımda çoktan yemek yemişti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He had already eaten when I call.",
        "He had already eat when I called.",
        "He had already eaten when I calling.",
        "He had already eaten when I called.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He had already eaten when I called.** (already)",
    },
    {
      id: "test-69-mc-2",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we left, they had cleaned the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
      options: ["By an time", "By the time"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **By the time**: By the time we left, they had cleaned the house. (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "test-69-mc-3",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"Kapıyı kilitledikten sonra yattım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "After I have locked the door, I went to bed.",
        "After I had locked the door, I goed to bed.",
        "After I had locked the door, I went to bed.",
        "After I has locked the door, I went to bed.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **After I had locked the door, I went to bed.** (after)",
    },
    {
      id: "test-69-mc-4",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **After I had locked the door, I _____ to bed.** ("Kapıyı kilitledikten sonra yattım.")',
      options: ["going", "goed", "went", "gone"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **went**: After I had locked the door, I went to bed. (after)",
      speakText: "After I had locked the door, I went to bed.",
    },
    {
      id: "test-69-mc-5",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time we left, they _____ the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
      options: ["had cleaning", "had cleaned", "has cleaned", "had clean"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had cleaned**: By the time we left, they had cleaned the house. (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "test-69-mc-6",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They had lived there for years before they _____.** ("Taşınmadan önce yıllarca orada yaşamışlardı.")',
      options: ["moving", "move", "moved"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **moved**: They had lived there for years before they moved. (for + Perfect)",
      speakText: "They had lived there for years before they moved.",
    },
    {
      id: "test-69-mc-7",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **After I _____ the door, I went to bed.** ("Kapıyı kilitledikten sonra yattım.")',
      options: ["have locked", "having locked", "had locked", "has locked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had locked**: After I had locked the door, I went to bed. (after)",
      speakText: "After I had locked the door, I went to bed.",
    },
    {
      id: "test-69-fb-1",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They had lived there for years before they _____ (move).** ("Taşınmadan önce yıllarca orada yaşamışlardı.")',
      answer: "moved",
      acceptedAnswers: ["moved"],
      explanation:
        "Doğru cevap **moved**: They had lived there for years before they moved. (for + Perfect)",
      speakText: "They had lived there for years before they moved.",
    },
    {
      id: "test-69-fb-2",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we left, they had cleaned the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
      answer: "By the time",
      acceptedAnswers: ["By the time"],
      explanation:
        "Doğru cevap **By the time**: By the time we left, they had cleaned the house. (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "test-69-fb-3",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **After I _____ the door, I went to bed.** ("Kapıyı kilitledikten sonra yattım.")',
      answer: "had locked",
      acceptedAnswers: ["had locked"],
      explanation:
        "Doğru cevap **had locked**: After I had locked the door, I went to bed. (after)",
      speakText: "After I had locked the door, I went to bed.",
    },
    {
      id: "test-69-fb-4",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time we _____ (leave), they had cleaned the house.** ("Ayrıldığımızda evi temizlemişlerdi.")',
      answer: "left",
      acceptedAnswers: ["left"],
      explanation:
        "Doğru cevap **left**: By the time we left, they had cleaned the house. (by the time)",
      speakText: "By the time we left, they had cleaned the house.",
    },
    {
      id: "test-69-tf-1",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"I had finished before she arrived." cümlesi ("O gelmeden önce bitirmiştim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I had finished before she arrived.** (before)",
      speakText: "I had finished before she arrived.",
    },
    {
      id: "test-69-tf-2",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"After I had locked the door, I went to bed." cümlesi ("Kapıyı kilitledikten sonra yattım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **After I had locked the door, I went to bed.** (after)",
      speakText: "After I had locked the door, I went to bed.",
    },
    {
      id: "test-69-tf-3",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"He had already eaten when I called." cümlesi ("Aradığımda çoktan yemek yemişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He had already eaten when I called.** (already)",
      speakText: "He had already eaten when I called.",
    },
    {
      id: "test-69-tf-4",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"They had lived there for years before they moved." cümlesi ("Taşınmadan önce yıllarca orada yaşamışlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They had lived there for years before they moved.** (for + Perfect)",
      speakText: "They had lived there for years before they moved.",
    },
    {
      id: "test-69-listen-1",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I had finished before she arrived.",
      answer: "I had finished before she arrived.",
      acceptedAnswers: [
        "I had finished before she arrived.",
        "I had finished before she arrived",
      ],
      explanation:
        'Duyulan cümle: **I had finished before she arrived.** ("O gelmeden önce bitirmiştim.")',
    },
    {
      id: "test-69-listen-2",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He had already eaten when I called.",
      answer: "He had already eaten when I called.",
      acceptedAnswers: [
        "He had already eaten when I called.",
        "He had already eaten when I called",
      ],
      explanation:
        'Duyulan cümle: **He had already eaten when I called.** ("Aradığımda çoktan yemek yemişti.")',
    },
  ],
};
