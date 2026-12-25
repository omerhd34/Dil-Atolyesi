import type { TopicContent } from "@/data/grammar/types";

export const topicContent135: TopicContent = {
  topicId: "135",
  level: "B2",
  title: "Belirleyiciler",
  titleEng: "Determiners",
  titleEx: "All, Every, Each, Both, Either",
  intro:
    "Belirleyiciler ismin önünde durur ve kaç tanesinden, hangisinden söz edildiğini gösterir. **\\All\\** bütünü, **\\every\\** grubun tamamını tek tek düşünerek, **\\each\\** ise her birini ayrı ayrı anlatır. **\\Every\\** ve **\\each\\** tekil isim ve tekil fiil ister: **\\Every student has a book.\\** **\\Both\\** iki şeyin ikisini, **\\either\\** ikisinden herhangi birini gösterir.",
  testIntro:
    "Bu test, **Belirleyiciler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "135-1",
        title: "Belirleyiciler",
        titleEn: "Determiners",
        paragraphs: [
          "**Belirleyiciler** **\\All\\**, **\\Every\\**, **\\Each\\**, **\\Both\\** miktar ve kapsam belirtir; tekil/çoğul isim seçimiyle birlikte düşünülür.",
          "**\\All\\** / **\\Every\\** / **\\Each\\** farklı kapsam verir: all toplam, every tekil dağılım, each tekil vurgu. **\\Both\\** ve **\\Either\\** ikili seçimde kullanılır.",
          "**\\All Of\\**, **\\None Of\\**, **\\Most Of\\** belirli grubu işaret eder; **\\Few\\** ve **\\Little\\** olumsuz ton taşıyabilir.",
          "Aynı isimle dört cümle kur; her birinde farklı **\\All\\** türevi kullan.",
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
            en: "\\All\\ the students passed.",
            tr: "Tüm öğrenciler geçti.",
            note: "all + the + isim",
          },
          {
            en: "\\Every\\ child deserves education.",
            tr: "Her çocuk eğitimi hak eder.",
            note: "every + tekil isim",
          },
          {
            en: "They \\each\\ received a prize.",
            tr: "Her biri bir ödül aldı.",
            note: "each özne/nesne",
          },
          {
            en: "\\Both\\ candidates were qualified.",
            tr: "Her iki aday da nitelikliydi.",
            note: "ikisi de",
          },
          {
            en: "You can take \\either\\ road.",
            tr: "İki yoldan birini alabilirsin.",
            note: "ikiden biri",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "135-mc-1",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt:
        '"Both candidates were qualified." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tüm öğrenciler geçti.",
        "Her biri bir ödül aldı.",
        "Her iki aday da nitelikliydi.",
        "İki yoldan birini alabilirsin.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Her iki aday da nitelikliydi.**",
      speakText: "Both candidates were qualified.",
    },
    {
      id: "135-mc-2",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"They each received a prize." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her biri bir ödül aldı.",
        "Her çocuk eğitimi hak eder.",
        "Tüm öğrenciler geçti.",
        "İki yoldan birini alabilirsin.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Her biri bir ödül aldı.**",
      speakText: "They each received a prize.",
    },
    {
      id: "135-mc-3",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"You can take either road." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her biri bir ödül aldı.",
        "Her iki aday da nitelikliydi.",
        "Her çocuk eğitimi hak eder.",
        "İki yoldan birini alabilirsin.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İki yoldan birini alabilirsin.**",
      speakText: "You can take either road.",
    },
    {
      id: "135-mc-4",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"All the students passed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her biri bir ödül aldı.",
        "Her iki aday da nitelikliydi.",
        "İki yoldan birini alabilirsin.",
        "Tüm öğrenciler geçti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Tüm öğrenciler geçti.**",
      speakText: "All the students passed.",
    },
    {
      id: "135-mc-5",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt:
        '"Every child deserves education." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her biri bir ödül aldı.",
        "Her iki aday da nitelikliydi.",
        "İki yoldan birini alabilirsin.",
        "Her çocuk eğitimi hak eder.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Her çocuk eğitimi hak eder.**",
      speakText: "Every child deserves education.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "135-fb-1",
      subtopicId: "135-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the students passed.** ("Tüm öğrenciler geçti.")',
      answer: "All",
      acceptedAnswers: ["All"],
      explanation:
        "Doğru cevap **All**: All the students passed. (all + the + isim)",
      speakText: "All the students passed.",
    },
    {
      id: "135-fb-2",
      subtopicId: "135-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ child deserves education.** ("Her çocuk eğitimi hak eder.")',
      answer: "Every",
      acceptedAnswers: ["Every"],
      explanation:
        "Doğru cevap **Every**: Every child deserves education. (every + tekil isim)",
      speakText: "Every child deserves education.",
    },
    {
      id: "135-fb-3",
      subtopicId: "135-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ candidates were qualified.** ("Her iki aday da nitelikliydi.")',
      answer: "Both",
      acceptedAnswers: ["Both"],
      explanation:
        "Doğru cevap **Both**: Both candidates were qualified. (ikisi de)",
      speakText: "Both candidates were qualified.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "135-tf-1",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"They each received a prize." cümlesi ("Her biri bir ödül aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They each received a prize.** (each özne/nesne)",
      speakText: "They each received a prize.",
    },
    {
      id: "135-tf-2",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"You can take either road." cümlesi ("İki yoldan birini alabilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You can take either road.** (ikiden biri)",
      speakText: "You can take either road.",
    },
    {
      id: "135-tf-3",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"Every child deserves education." cümlesi ("Her çocuk eğitimi hak eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Every child deserves education.** (every + tekil isim)",
      speakText: "Every child deserves education.",
    },
    {
      id: "135-tf-4",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"You can take neither road." cümlesi ("İki yoldan birini alabilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **neither** yerine **either** gelmeli: You can take either road.",
    },
  ],
  exercisesMatching: [
    {
      id: "135-match-1",
      subtopicId: "135-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Both candidates were qualified.",
          right: "Her iki aday da nitelikliydi.",
        },
        {
          left: "Every child deserves education.",
          right: "Her çocuk eğitimi hak eder.",
        },
        {
          left: "You can take either road.",
          right: "İki yoldan birini alabilirsin.",
        },
        {
          left: "They each received a prize.",
          right: "Her biri bir ödül aldı.",
        },
      ],
    },
    {
      id: "135-match-2",
      subtopicId: "135-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They each received a prize.",
          right: "Her biri bir ödül aldı.",
        },
        {
          left: "All the students passed.",
          right: "Tüm öğrenciler geçti.",
        },
        {
          left: "Both candidates were qualified.",
          right: "Her iki aday da nitelikliydi.",
        },
        {
          left: "Every child deserves education.",
          right: "Her çocuk eğitimi hak eder.",
        },
      ],
    },
    {
      id: "135-match-3",
      subtopicId: "135-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They each received a prize.",
          right: "Her biri bir ödül aldı.",
        },
        {
          left: "Every child deserves education.",
          right: "Her çocuk eğitimi hak eder.",
        },
        {
          left: "You can take either road.",
          right: "İki yoldan birini alabilirsin.",
        },
        {
          left: "All the students passed.",
          right: "Tüm öğrenciler geçti.",
        },
      ],
    },
    {
      id: "135-match-4",
      subtopicId: "135-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You can take either road.",
          right: "İki yoldan birini alabilirsin.",
        },
        {
          left: "All the students passed.",
          right: "Tüm öğrenciler geçti.",
        },
        {
          left: "Every child deserves education.",
          right: "Her çocuk eğitimi hak eder.",
        },
        {
          left: "Both candidates were qualified.",
          right: "Her iki aday da nitelikliydi.",
        },
      ],
    },
    {
      id: "135-match-5",
      subtopicId: "135-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Both candidates were qualified.",
          right: "Her iki aday da nitelikliydi.",
        },
        {
          left: "You can take either road.",
          right: "İki yoldan birini alabilirsin.",
        },
        {
          left: "All the students passed.",
          right: "Tüm öğrenciler geçti.",
        },
        {
          left: "They each received a prize.",
          right: "Her biri bir ödül aldı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "135-cw-1",
      subtopicId: "135-1",
      type: "crossword",
      rows: 5,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ candidates were qualified. ("Her iki aday da nitelikliydi.")',
          answer: "BOTH",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'They _____ received a prize. ("Her biri bir ödül aldı.")',
          answer: "EACH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ the students passed. ("Tüm öğrenciler geçti.")',
          answer: "ALL",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'You can take _____ road. ("İki yoldan birini alabilirsin.")',
          answer: "EITHER",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '_____ child deserves education. ("Her çocuk eğitimi hak eder.")',
          answer: "EVERY",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "135-listen-1",
      subtopicId: "135-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Every child deserves education.",
      answer: "Every child deserves education.",
      acceptedAnswers: [
        "Every child deserves education.",
        "Every child deserves education",
      ],
      explanation:
        'Duyulan cümle: **Every child deserves education.** ("Her çocuk eğitimi hak eder.")',
    },
    {
      id: "135-listen-2",
      subtopicId: "135-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You can take either road.",
      answer: "You can take either road.",
      acceptedAnswers: [
        "You can take either road.",
        "You can take either road",
      ],
      explanation:
        'Duyulan cümle: **You can take either road.** ("İki yoldan birini alabilirsin.")',
    },
    {
      id: "135-listen-3",
      subtopicId: "135-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They each received a prize.",
      answer: "They each received a prize.",
      acceptedAnswers: [
        "They each received a prize.",
        "They each received a prize",
      ],
      explanation:
        'Duyulan cümle: **They each received a prize.** ("Her biri bir ödül aldı.")',
    },
  ],
  test: [
    {
      id: "test-135-mc-1",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt:
        '"İki yoldan birini alabilirsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Both candidates were qualified.",
        "You can take either road.",
        "All the students passed.",
        "You can take neither road.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **You can take either road.** (ikiden biri)",
    },
    {
      id: "test-135-mc-2",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You can take _____ road.** ("İki yoldan birini alabilirsin.")',
      options: ["neither", "either"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **either**: You can take either road. (ikiden biri)",
      speakText: "You can take either road.",
    },
    {
      id: "test-135-fb-1",
      subtopicId: "135-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ received a prize.** ("Her biri bir ödül aldı.")',
      answer: "each",
      acceptedAnswers: ["each"],
      explanation:
        "Doğru cevap **each**: They each received a prize. (each özne/nesne)",
      speakText: "They each received a prize.",
    },
    {
      id: "test-135-fb-2",
      subtopicId: "135-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can take _____ road.** ("İki yoldan birini alabilirsin.")',
      answer: "either",
      acceptedAnswers: ["either"],
      explanation:
        "Doğru cevap **either**: You can take either road. (ikiden biri)",
      speakText: "You can take either road.",
    },
    {
      id: "test-135-tf-1",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"Both candidates were qualified." cümlesi ("Her iki aday da nitelikliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Both candidates were qualified.** (ikisi de)",
      speakText: "Both candidates were qualified.",
    },
    {
      id: "test-135-tf-2",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"All the students passed." cümlesi ("Tüm öğrenciler geçti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **All the students passed.** (all + the + isim)",
      speakText: "All the students passed.",
    },
    {
      id: "test-135-listen-1",
      subtopicId: "135-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "All the students passed.",
      answer: "All the students passed.",
      acceptedAnswers: ["All the students passed.", "All the students passed"],
      explanation:
        'Duyulan cümle: **All the students passed.** ("Tüm öğrenciler geçti.")',
    },
    {
      id: "test-135-listen-2",
      subtopicId: "135-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Both candidates were qualified.",
      answer: "Both candidates were qualified.",
      acceptedAnswers: [
        "Both candidates were qualified.",
        "Both candidates were qualified",
      ],
      explanation:
        'Duyulan cümle: **Both candidates were qualified.** ("Her iki aday da nitelikliydi.")',
    },
  ],
};
