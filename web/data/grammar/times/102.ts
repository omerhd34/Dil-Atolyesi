import type { TopicContent } from "@/data/grammar/types";

export const topicContent102: TopicContent = {
  topicId: "102",
  level: "B2",
  title: "Geçmişte Süreklilik Bildiren Zaman",
  titleEng: "Past Perfect Continuous",
  titleEx: "Had Been + V-ing, All Day, Because",
  intro:
    "**Past Perfect Continuous**, geçmişteki bir andan önce başlamış ve o ana kadar sürmüş eylemi anlatır: **\\She was tired because she had been working all day.\\** Kalıbı **\\had been\\** + fiil + **\\-ing\\** şeklindedir ve Türkçeye çoğunlukla «-mekteydi, -yordu» diye çevrilir. **Past Perfect** tamamlanmış sonucu gösterirken bu zaman sürecin uzunluğunu öne çıkarır; bu yüzden geçmişteki bir durumun sebebini açıklamak için idealdir.",
  testIntro:
    "Bu test, **Geçmişte Süreklilik Bildiren Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "102-1",
        title: "Geçmişte Süreklilik Bildiren Zaman",
        titleEn: "Past Perfect Continuous",
        paragraphs: [
          "**\\Had been + V-ing\\**: geçmişte bir andan önce süren eylem: **\\I had been waiting for an hour when she arrived.\\**",
          "**\\Because\\** veya uzun süre vurgusu: **\\He was tired because he had been running.\\**",
          "**\\Past Perfect Simple\\** tamamlanmış süreye; **\\Continuous\\** o ana kadar süren sürece odaklanır.",
          "Bir **\\when\\** cümlesi ile **\\Past Perfect Continuous\\** + **\\Past Simple\\** eşleştir.",
        ],
        examplesTitle: "Past Perfect Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\had been studying\\ for two hours when he \\called\\.",
            tr: "Aradığında iki saattir ders çalışıyordum.",
            note: "when",
          },
          {
            en: "She \\was wet\\ because she \\had been swimming\\.",
            tr: "Yüzüyordu, bu yüzden ıslaktı.",
            note: "because",
          },
          {
            en: "They \\had been living\\ there \\before\\ they \\moved\\.",
            tr: "Taşınmadan önce orada yaşıyorlardı.",
            note: "before",
          },
          {
            en: "He \\had been working\\ all day.",
            tr: "Bütün gün çalışmıştı (süreç).",
            note: "all day",
          },
          {
            en: "\\How long\\ had you \\been waiting\\?",
            tr: "Ne kadar süredir bekliyordun?",
            note: "how long",
          },
          {
            en: "The ground \\was muddy\\; it \\had been raining\\.",
            tr: "Zemin çamurluydu; yağmur yağıyordu.",
            note: "sebep",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "102-mc-1",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **How long had you _____?** ("Ne kadar süredir bekliyordun?")',
      options: ["been wait", "been waiting", "been waits"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **been waiting**: How long had you been waiting? (how long)",
      speakText: "How long had you been waiting?",
    },
    {
      id: "102-mc-2",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ because she had been swimming.** ("Yüzüyordu, bu yüzden ıslaktı.")',
      options: ["was wet", "be wet", "were wet", "been wet"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was wet**: She was wet because she had been swimming. (because)",
      speakText: "She was wet because she had been swimming.",
    },
    {
      id: "102-mc-3",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I had been studying for two hours when he _____.** ("Aradığında iki saattir ders çalışıyordum.")',
      options: ["calling", "called", "call"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **called**: I had been studying for two hours when he called. (when)",
      speakText: "I had been studying for two hours when he called.",
    },
    {
      id: "102-mc-4",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"She was wet because she had been swimming." ifadesinin Türkçesi hangisidir?',
      options: [
        "Taşınmadan önce orada yaşıyorlardı.",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Ne kadar süredir bekliyordun?",
        "Aradığında iki saattir ders çalışıyordum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yüzüyordu, bu yüzden ıslaktı.**",
      speakText: "She was wet because she had been swimming.",
    },
    {
      id: "102-mc-5",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The ground was muddy; it _____.** ("Zemin çamurluydu; yağmur yağıyordu.")',
      options: [
        "had been raining",
        "has been raining",
        "had been rains",
        "had been rain",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **had been raining**: The ground was muddy; it had been raining. (sebep)",
      speakText: "The ground was muddy; it had been raining.",
    },
    {
      id: "102-mc-6",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"The ground was muddy; it had been raining." ifadesinin Türkçesi hangisidir?',
      options: [
        "Aradığında iki saattir ders çalışıyordum.",
        "Zemin çamurluydu; yağmur yağıyordu.",
        "Bütün gün çalışmıştı (süreç).",
        "Yüzüyordu, bu yüzden ıslaktı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Zemin çamurluydu; yağmur yağıyordu.**",
      speakText: "The ground was muddy; it had been raining.",
    },
    {
      id: "102-mc-7",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ had you been waiting?** ("Ne kadar süredir bekliyordun?")',
      options: ["How long", "What long", "Which long"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **How long**: How long had you been waiting? (how long)",
      speakText: "How long had you been waiting?",
    },
    {
      id: "102-mc-8",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ all day.** ("Bütün gün çalışmıştı (süreç).")',
      options: [
        "had been works",
        "had been working",
        "has been working",
        "had been work",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had been working**: He had been working all day. (all day)",
      speakText: "He had been working all day.",
    },
    {
      id: "102-mc-9",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"I had been studying for two hours when he called." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün gün çalışmıştı (süreç).",
        "Zemin çamurluydu; yağmur yağıyordu.",
        "Taşınmadan önce orada yaşıyorlardı.",
        "Aradığında iki saattir ders çalışıyordum.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Aradığında iki saattir ders çalışıyordum.**",
      speakText: "I had been studying for two hours when he called.",
    },
    {
      id: "102-mc-10",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"How long had you been waiting?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün gün çalışmıştı (süreç).",
        "Zemin çamurluydu; yağmur yağıyordu.",
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Ne kadar süredir bekliyordun?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Ne kadar süredir bekliyordun?**",
      speakText: "How long had you been waiting?",
    },
    {
      id: "102-mc-11",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ there before they moved.** ("Taşınmadan önce orada yaşıyorlardı.")',
      options: [
        "had been live",
        "has been living",
        "had been living",
        "had been lives",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had been living**: They had been living there before they moved. (before)",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "102-mc-12",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Aradığında iki saattir ders çalışıyordum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I had been studies for two hours when he called.",
        "I had been studying for two hours when he called.",
        "I had been study for two hours when he called.",
        "I had been studying for two hours when he calling.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I had been studying for two hours when he called.** (when)",
    },
    {
      id: "102-mc-13",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They had been living there before they _____.** ("Taşınmadan önce orada yaşıyorlardı.")',
      options: ["moving", "moved", "move"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **moved**: They had been living there before they moved. (before)",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "102-mc-14",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Bütün gün çalışmıştı (süreç)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He had been working all day.",
        "I had been studying for two hours when he called.",
        "He had been work all day.",
        "He had been works all day.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He had been working all day.** (all day)",
    },
    {
      id: "102-mc-15",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"They had been living there before they moved." ifadesinin Türkçesi hangisidir?',
      options: [
        "Taşınmadan önce orada yaşıyorlardı.",
        "Zemin çamurluydu; yağmur yağıyordu.",
        "Aradığında iki saattir ders çalışıyordum.",
        "Bütün gün çalışmıştı (süreç).",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Taşınmadan önce orada yaşıyorlardı.**",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "102-mc-16",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt: '"He had been working all day." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yüzüyordu, bu yüzden ıslaktı.",
        "Ne kadar süredir bekliyordun?",
        "Bütün gün çalışmıştı (süreç).",
        "Zemin çamurluydu; yağmur yağıyordu.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bütün gün çalışmıştı (süreç).**",
      speakText: "He had been working all day.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "102-fb-1",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (work) all day.** ("Bütün gün çalışmıştı (süreç).")',
      answer: "had been working",
      acceptedAnswers: ["had been working"],
      explanation:
        "Doğru cevap **had been working**: He had been working all day. (all day)",
      speakText: "He had been working all day.",
    },
    {
      id: "102-fb-2",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (live) there before they moved.** ("Taşınmadan önce orada yaşıyorlardı.")',
      answer: "had been living",
      acceptedAnswers: ["had been living"],
      explanation:
        "Doğru cevap **had been living**: They had been living there before they moved. (before)",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "102-fb-3",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **How long had you _____ (wait)?** ("Ne kadar süredir bekliyordun?")',
      answer: "been waiting",
      acceptedAnswers: ["been waiting"],
      explanation:
        "Doğru cevap **been waiting**: How long had you been waiting? (how long)",
      speakText: "How long had you been waiting?",
    },
    {
      id: "102-fb-4",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I had been studying for two hours when he _____ (call).** ("Aradığında iki saattir ders çalışıyordum.")',
      answer: "called",
      acceptedAnswers: ["called"],
      explanation:
        "Doğru cevap **called**: I had been studying for two hours when he called. (when)",
      speakText: "I had been studying for two hours when he called.",
    },
    {
      id: "102-fb-5",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ had you been waiting?** ("Ne kadar süredir bekliyordun?")',
      answer: "How long",
      acceptedAnswers: ["How long"],
      explanation:
        "Doğru cevap **How long**: How long had you been waiting? (how long)",
      speakText: "How long had you been waiting?",
    },
    {
      id: "102-fb-6",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The ground was muddy; it _____ (rain).** ("Zemin çamurluydu; yağmur yağıyordu.")',
      answer: "had been raining",
      acceptedAnswers: ["had been raining"],
      explanation:
        "Doğru cevap **had been raining**: The ground was muddy; it had been raining. (sebep)",
      speakText: "The ground was muddy; it had been raining.",
    },
    {
      id: "102-fb-7",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They had been living there before they _____ (move).** ("Taşınmadan önce orada yaşıyorlardı.")',
      answer: "moved",
      acceptedAnswers: ["moved"],
      explanation:
        "Doğru cevap **moved**: They had been living there before they moved. (before)",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "102-fb-8",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She was wet because she _____ (swim).** ("Yüzüyordu, bu yüzden ıslaktı.")',
      answer: "had been swimming",
      acceptedAnswers: ["had been swimming"],
      explanation:
        "Doğru cevap **had been swimming**: She was wet because she had been swimming. (because)",
      speakText: "She was wet because she had been swimming.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "102-tf-1",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She was wet because she had been swimming." cümlesi ("Yüzüyordu, bu yüzden ıslaktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She was wet because she had been swimming.** (because)",
      speakText: "She was wet because she had been swimming.",
    },
    {
      id: "102-tf-2",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been studying for two hours when he called." cümlesi ("Aradığında iki saattir ders çalışıyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I had been studying for two hours when he called.** (when)",
      speakText: "I had been studying for two hours when he called.",
    },
    {
      id: "102-tf-3",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"What long had you been waiting?" cümlesi ("Ne kadar süredir bekliyordun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What long** yerine **How long** gelmeli: How long had you been waiting?",
    },
    {
      id: "102-tf-4",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been work all day." cümlesi ("Bütün gün çalışmıştı (süreç).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had been work** yerine **had been working** gelmeli: He had been working all day.",
    },
    {
      id: "102-tf-5",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"How long had you been waiting?" cümlesi ("Ne kadar süredir bekliyordun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **How long had you been waiting?** (how long)",
      speakText: "How long had you been waiting?",
    },
    {
      id: "102-tf-6",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"I had been study for two hours when he called." cümlesi ("Aradığında iki saattir ders çalışıyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had been study** yerine **had been studying** gelmeli: I had been studying for two hours when he called.",
    },
    {
      id: "102-tf-7",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"The ground was muddy; it had been rain." cümlesi ("Zemin çamurluydu; yağmur yağıyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had been rain** yerine **had been raining** gelmeli: The ground was muddy; it had been raining.",
    },
    {
      id: "102-tf-8",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"She were wet because she had been swimming." cümlesi ("Yüzüyordu, bu yüzden ıslaktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were wet** yerine **was wet** gelmeli: She was wet because she had been swimming.",
    },
  ],
  exercisesMatching: [
    {
      id: "102-match-1",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
      ],
    },
    {
      id: "102-match-2",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
      ],
    },
    {
      id: "102-match-3",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
      ],
    },
    {
      id: "102-match-4",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
      ],
    },
    {
      id: "102-match-5",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
      ],
    },
    {
      id: "102-match-6",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
      ],
    },
    {
      id: "102-match-7",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
      ],
    },
    {
      id: "102-match-8",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
      ],
    },
    {
      id: "102-match-9",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
      ],
    },
    {
      id: "102-match-10",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
      ],
    },
    {
      id: "102-match-11",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
      ],
    },
    {
      id: "102-match-12",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
      ],
    },
    {
      id: "102-match-13",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
      ],
    },
    {
      id: "102-match-14",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "I had been studying for two hours when he called.",
          right: "Aradığında iki saattir ders çalışıyordum.",
        },
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "He had been working all day.",
          right: "Bütün gün çalışmıştı (süreç).",
        },
      ],
    },
    {
      id: "102-match-15",
      subtopicId: "102-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The ground was muddy; it had been raining.",
          right: "Zemin çamurluydu; yağmur yağıyordu.",
        },
        {
          left: "How long had you been waiting?",
          right: "Ne kadar süredir bekliyordun?",
        },
        {
          left: "They had been living there before they moved.",
          right: "Taşınmadan önce orada yaşıyorlardı.",
        },
        {
          left: "She was wet because she had been swimming.",
          right: "Yüzüyordu, bu yüzden ıslaktı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "102-cw-1",
      subtopicId: "102-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I had been studying for two hours when he _____ (call). ("Aradığında iki saattir ders çalışıyordum.")',
          answer: "CALLED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'They had been living there before they _____ (move). ("Taşınmadan önce orada yaşıyorlardı.")',
          answer: "MOVED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'They had been living there _____ they moved. ("Taşınmadan önce orada yaşıyorlardı.")',
          answer: "BEFORE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "102-listen-1",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The ground was muddy; it had been raining.",
      answer: "The ground was muddy; it had been raining.",
      acceptedAnswers: [
        "The ground was muddy; it had been raining.",
        "The ground was muddy it had been raining.",
        "The ground was muddy; it had been raining",
      ],
      explanation:
        'Duyulan cümle: **The ground was muddy; it had been raining.** ("Zemin çamurluydu; yağmur yağıyordu.")',
    },
    {
      id: "102-listen-2",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She was wet because she had been swimming.",
      answer: "She was wet because she had been swimming.",
      acceptedAnswers: [
        "She was wet because she had been swimming.",
        "She was wet because she had been swimming",
      ],
      explanation:
        'Duyulan cümle: **She was wet because she had been swimming.** ("Yüzüyordu, bu yüzden ıslaktı.")',
    },
    {
      id: "102-listen-3",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He had been working all day.",
      answer: "He had been working all day.",
      acceptedAnswers: [
        "He had been working all day.",
        "He had been working all day",
      ],
      explanation:
        'Duyulan cümle: **He had been working all day.** ("Bütün gün çalışmıştı (süreç).")',
    },
    {
      id: "102-listen-4",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "How long had you been waiting?",
      answer: "How long had you been waiting?",
      acceptedAnswers: [
        "How long had you been waiting?",
        "How long had you been waiting",
      ],
      explanation:
        'Duyulan cümle: **How long had you been waiting?** ("Ne kadar süredir bekliyordun?")',
    },
  ],
  test: [
    {
      id: "test-102-mc-1",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She was wet because she _____.** ("Yüzüyordu, bu yüzden ıslaktı.")',
      options: [
        "had been swam",
        "had been swim",
        "had been swimming",
        "had been swims",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had been swimming**: She was wet because she had been swimming. (because)",
      speakText: "She was wet because she had been swimming.",
    },
    {
      id: "test-102-mc-2",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar süredir bekliyordun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Which long had you been waiting?",
        "How long had you been waiting?",
        "What long had you been waiting?",
        "How long had you been wait?",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **How long had you been waiting?** (how long)",
    },
    {
      id: "test-102-mc-3",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ for two hours when he called.** ("Aradığında iki saattir ders çalışıyordum.")',
      options: [
        "has been studying",
        "had been studying",
        "had been studies",
        "had been study",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had been studying**: I had been studying for two hours when he called. (when)",
      speakText: "I had been studying for two hours when he called.",
    },
    {
      id: "test-102-mc-4",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Zemin çamurluydu; yağmur yağıyordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The ground be muddy; it had been raining.",
        "The ground was muddy; it had been rain.",
        "The ground was muddy; it had been rains.",
        "The ground was muddy; it had been raining.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The ground was muddy; it had been raining.** (sebep)",
    },
    {
      id: "test-102-mc-5",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Yüzüyordu, bu yüzden ıslaktı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She was wet because she had been swim.",
        "She was wet because she had been swims.",
        "She be wet because she had been swimming.",
        "She was wet because she had been swimming.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She was wet because she had been swimming.** (because)",
    },
    {
      id: "test-102-mc-6",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Taşınmadan önce orada yaşıyorlardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They had been live there before they moved.",
        "They had been living there before they moving.",
        "They had been living there before they moved.",
        "They had been living there before they move.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They had been living there before they moved.** (before)",
    },
    {
      id: "test-102-mc-7",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The ground _____; it had been raining.** ("Zemin çamurluydu; yağmur yağıyordu.")',
      options: ["was muddy", "were muddy", "be muddy", "been muddy"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was muddy**: The ground was muddy; it had been raining. (sebep)",
      speakText: "The ground was muddy; it had been raining.",
    },
    {
      id: "test-102-fb-1",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (study) for two hours when he called.** ("Aradığında iki saattir ders çalışıyordum.")',
      answer: "had been studying",
      acceptedAnswers: ["had been studying"],
      explanation:
        "Doğru cevap **had been studying**: I had been studying for two hours when he called. (when)",
      speakText: "I had been studying for two hours when he called.",
    },
    {
      id: "test-102-fb-2",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They had been living there _____ they moved.** ("Taşınmadan önce orada yaşıyorlardı.")',
      answer: "before",
      acceptedAnswers: ["before"],
      explanation:
        "Doğru cevap **before**: They had been living there before they moved. (before)",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "test-102-fb-3",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ because she had been swimming.** ("Yüzüyordu, bu yüzden ıslaktı.")',
      answer: "was wet",
      acceptedAnswers: ["was wet"],
      explanation:
        "Doğru cevap **was wet**: She was wet because she had been swimming. (because)",
      speakText: "She was wet because she had been swimming.",
    },
    {
      id: "test-102-fb-4",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The ground _____; it had been raining.** ("Zemin çamurluydu; yağmur yağıyordu.")',
      answer: "was muddy",
      acceptedAnswers: ["was muddy"],
      explanation:
        "Doğru cevap **was muddy**: The ground was muddy; it had been raining. (sebep)",
      speakText: "The ground was muddy; it had been raining.",
    },
    {
      id: "test-102-tf-1",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"They had been living there before they moved." cümlesi ("Taşınmadan önce orada yaşıyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They had been living there before they moved.** (before)",
      speakText: "They had been living there before they moved.",
    },
    {
      id: "test-102-tf-2",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"They had been living there before they moving." cümlesi ("Taşınmadan önce orada yaşıyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **moving** yerine **moved** gelmeli: They had been living there before they moved.",
    },
    {
      id: "test-102-tf-3",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"He had been working all day." cümlesi ("Bütün gün çalışmıştı (süreç).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He had been working all day.** (all day)",
      speakText: "He had been working all day.",
    },
    {
      id: "test-102-tf-4",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"The ground was muddy; it had been raining." cümlesi ("Zemin çamurluydu; yağmur yağıyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The ground was muddy; it had been raining.** (sebep)",
      speakText: "The ground was muddy; it had been raining.",
    },
    {
      id: "test-102-listen-1",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They had been living there before they moved.",
      answer: "They had been living there before they moved.",
      acceptedAnswers: [
        "They had been living there before they moved.",
        "They had been living there before they moved",
      ],
      explanation:
        'Duyulan cümle: **They had been living there before they moved.** ("Taşınmadan önce orada yaşıyorlardı.")',
    },
    {
      id: "test-102-listen-2",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I had been studying for two hours when he called.",
      answer: "I had been studying for two hours when he called.",
      acceptedAnswers: [
        "I had been studying for two hours when he called.",
        "I had been studying for two hours when he called",
      ],
      explanation:
        'Duyulan cümle: **I had been studying for two hours when he called.** ("Aradığında iki saattir ders çalışıyordum.")',
    },
  ],
};
