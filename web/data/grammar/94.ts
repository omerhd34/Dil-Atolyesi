import type { TopicContent } from "@/data/grammar/types";

export const topicContent94: TopicContent = {
  topicId: "94",
  level: "B1",
  title: "Deyimsel Fiiller",
  titleEng: "Phrasal Verbs",
  titleEx: "Look After, Give Up, Turn On, Phrasal Verbs",
  intro:
    "**Phrasal verb**, bir fiilin **\\up, on, after\\** gibi küçük bir kelimeyle birleşip yeni bir anlam kazanmasıdır. **\\Give\\** «vermek» demektir, **\\give up\\** ise «vazgeçmek»; **\\look\\** «bakmak», **\\look after\\** «ilgilenmek» anlamına gelir. Anlam çoğu zaman parçalardan tahmin edilemez, bu yüzden bütün olarak öğrenilir. Günlük konuşmada tek kelimelik resmî karşılıklarından çok daha sık duyulurlar.",
  testIntro:
    "Bu test, **Deyimsel Fiiller** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "94-1",
        title: "Deyimsel Fiiller",
        titleEn: "Phrasal Verbs",
        paragraphs: [
          "Phrasal verb fiil + edat/zarf; anlamı çoğu zaman tek kelimelik karşılığından farklıdır: **\\look after\\** = bakmak, **\\give up\\** = bırakmak.",
          "Bağlam cümle anlamını belirler; aynı fiil farklı edatlarla farklı anlamlar taşır.",
          "Yeni öğrendiğin her phrasal verbi tam cümle içinde kullan.",
          "Günlük rutininden üç phrasal verb seç ve cümle kur.",
        ],
        examplesTitle: "Deyimsel phrasal verb",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Can you \\look after\\ my cat?",
            tr: "Kedime bakabilir misin?",
            note: "look after",
          },
          {
            en: "He \\gave up\\ sweets for a month.",
            tr: "Bir ay tatlıyı bıraktı.",
            note: "give up",
          },
          {
            en: "Please \\turn off\\ the lights.",
            tr: "Lütfen ışıkları kapat.",
            note: "turn off",
          },
          {
            en: "I \\ran into\\ an old friend.",
            tr: "Eski bir arkadaşa rastladım.",
            note: "run into",
          },
          {
            en: "She \\took up\\ yoga last year.",
            tr: "Geçen yıl yogaya başladı.",
            note: "take up",
          },
          {
            en: "They \\put off\\ the meeting.",
            tr: "Toplantıyı ertelediler.",
            note: "put off",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "94-mc-1",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"Bir ay tatlıyı bıraktı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He gived up sweets for a month.",
        "He gave up sweets for a month.",
        "They put off the meeting.",
        "He given up sweets for a month.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **He gave up sweets for a month.** (give up)",
    },
    {
      id: "94-mc-2",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"Can you look after my cat?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl yogaya başladı.",
        "Bir ay tatlıyı bıraktı.",
        "Kedime bakabilir misin?",
        "Eski bir arkadaşa rastladım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kedime bakabilir misin?**",
      speakText: "Can you look after my cat?",
    },
    {
      id: "94-mc-3",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"He gave up sweets for a month." ifadesinin Türkçesi hangisidir?',
      options: [
        "Lütfen ışıkları kapat.",
        "Geçen yıl yogaya başladı.",
        "Bir ay tatlıyı bıraktı.",
        "Toplantıyı ertelediler.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bir ay tatlıyı bıraktı.**",
      speakText: "He gave up sweets for a month.",
    },
    {
      id: "94-mc-4",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"Please turn off the lights." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl yogaya başladı.",
        "Kedime bakabilir misin?",
        "Toplantıyı ertelediler.",
        "Lütfen ışıkları kapat.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Lütfen ışıkları kapat.**",
      speakText: "Please turn off the lights.",
    },
    {
      id: "94-mc-5",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"She took up yoga last year." ifadesinin Türkçesi hangisidir?',
      options: [
        "Lütfen ışıkları kapat.",
        "Toplantıyı ertelediler.",
        "Geçen yıl yogaya başladı.",
        "Bir ay tatlıyı bıraktı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Geçen yıl yogaya başladı.**",
      speakText: "She took up yoga last year.",
    },
    {
      id: "94-mc-6",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"Kedime bakabilir misin?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Can you looks after my cat?",
        "Can you look after my cat?",
        "She took up yoga last year.",
        "Can you looking after my cat?",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Can you look after my cat?** (look after)",
    },
    {
      id: "94-mc-7",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ the meeting.** ("Toplantıyı ertelediler.")',
      options: ["to put off", "putting off", "puts off", "put off"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **put off**: They put off the meeting. (put off)",
      speakText: "They put off the meeting.",
    },
    {
      id: "94-mc-8",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"Toplantıyı ertelediler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They putting off the meeting.",
        "They puts off the meeting.",
        "They put off the meeting.",
        "Can you look after my cat?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **They put off the meeting.** (put off)",
    },
    {
      id: "94-mc-9",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"They put off the meeting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir ay tatlıyı bıraktı.",
        "Toplantıyı ertelediler.",
        "Kedime bakabilir misin?",
        "Geçen yıl yogaya başladı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Toplantıyı ertelediler.**",
      speakText: "They put off the meeting.",
    },
    {
      id: "94-mc-10",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"Eski bir arkadaşa rastladım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I ran out of an old friend.",
        "They put off the meeting.",
        "I ran onto an old friend.",
        "I ran into an old friend.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I ran into an old friend.** (run into)",
    },
    {
      id: "94-mc-11",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"I ran into an old friend." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl yogaya başladı.",
        "Toplantıyı ertelediler.",
        "Bir ay tatlıyı bıraktı.",
        "Eski bir arkadaşa rastladım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Eski bir arkadaşa rastladım.**",
      speakText: "I ran into an old friend.",
    },
    {
      id: "94-mc-12",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ sweets for a month.** ("Bir ay tatlıyı bıraktı.")',
      options: ["gave up", "given up", "giving up", "gived up"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **gave up**: He gave up sweets for a month. (give up)",
      speakText: "He gave up sweets for a month.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "94-fb-1",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (give) sweets for a month.** ("Bir ay tatlıyı bıraktı.")',
      answer: "gave up",
      acceptedAnswers: ["gave up"],
      explanation:
        "Doğru cevap **gave up**: He gave up sweets for a month. (give up)",
      speakText: "He gave up sweets for a month.",
    },
    {
      id: "94-fb-2",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Can you _____ (look) my cat?** ("Kedime bakabilir misin?")',
      answer: "look after",
      acceptedAnswers: ["look after"],
      explanation:
        "Doğru cevap **look after**: Can you look after my cat? (look after)",
      speakText: "Can you look after my cat?",
    },
    {
      id: "94-fb-3",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (take) yoga last year.** ("Geçen yıl yogaya başladı.")',
      answer: "took up",
      acceptedAnswers: ["took up"],
      explanation:
        "Doğru cevap **took up**: She took up yoga last year. (take up)",
      speakText: "She took up yoga last year.",
    },
    {
      id: "94-fb-4",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Please _____ (turn) the lights.** ("Lütfen ışıkları kapat.")',
      answer: "turn off",
      acceptedAnswers: ["turn off"],
      explanation:
        "Doğru cevap **turn off**: Please turn off the lights. (turn off)",
      speakText: "Please turn off the lights.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "94-tf-1",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"I ran into an old friend." cümlesi ("Eski bir arkadaşa rastladım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I ran into an old friend.** (run into)",
      speakText: "I ran into an old friend.",
    },
    {
      id: "94-tf-2",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"They put off the meeting." cümlesi ("Toplantıyı ertelediler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They put off the meeting.** (put off)",
      speakText: "They put off the meeting.",
    },
    {
      id: "94-tf-3",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"He gived up sweets for a month." cümlesi ("Bir ay tatlıyı bıraktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **gived up** yerine **gave up** gelmeli: He gave up sweets for a month.",
    },
    {
      id: "94-tf-4",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"She took up yoga last year." cümlesi ("Geçen yıl yogaya başladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She took up yoga last year.** (take up)",
      speakText: "She took up yoga last year.",
    },
    {
      id: "94-tf-5",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"I ran out of an old friend." cümlesi ("Eski bir arkadaşa rastladım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **ran out of** yerine **ran into** gelmeli: I ran into an old friend.",
    },
    {
      id: "94-tf-6",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"She taked up yoga last year." cümlesi ("Geçen yıl yogaya başladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **taked up** yerine **took up** gelmeli: She took up yoga last year.",
    },
    {
      id: "94-tf-7",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"Can you looks after my cat?" cümlesi ("Kedime bakabilir misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **looks after** yerine **look after** gelmeli: Can you look after my cat?",
    },
    {
      id: "94-tf-8",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"They puts off the meeting." cümlesi ("Toplantıyı ertelediler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **puts off** yerine **put off** gelmeli: They put off the meeting.",
    },
  ],
  exercisesMatching: [
    {
      id: "94-match-1",
      subtopicId: "94-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
      ],
    },
    {
      id: "94-match-2",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
      ],
    },
    {
      id: "94-match-3",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
      ],
    },
    {
      id: "94-match-4",
      subtopicId: "94-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
      ],
    },
    {
      id: "94-match-5",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
      ],
    },
    {
      id: "94-match-6",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
      ],
    },
    {
      id: "94-match-7",
      subtopicId: "94-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
      ],
    },
    {
      id: "94-match-8",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
      ],
    },
    {
      id: "94-match-9",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
      ],
    },
    {
      id: "94-match-10",
      subtopicId: "94-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
      ],
    },
    {
      id: "94-match-11",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
      ],
    },
    {
      id: "94-match-12",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
      ],
    },
    {
      id: "94-match-13",
      subtopicId: "94-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "He gave up sweets for a month.",
          right: "Bir ay tatlıyı bıraktı.",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
      ],
    },
    {
      id: "94-match-14",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
        {
          left: "I ran into an old friend.",
          right: "Eski bir arkadaşa rastladım.",
        },
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
      ],
    },
    {
      id: "94-match-15",
      subtopicId: "94-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Please turn off the lights.",
          right: "Lütfen ışıkları kapat.",
        },
        {
          left: "She took up yoga last year.",
          right: "Geçen yıl yogaya başladı.",
        },
        {
          left: "Can you look after my cat?",
          right: "Kedime bakabilir misin?",
        },
        {
          left: "They put off the meeting.",
          right: "Toplantıyı ertelediler.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "94-listen-1",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They put off the meeting.",
      answer: "They put off the meeting.",
      acceptedAnswers: [
        "They put off the meeting.",
        "They put off the meeting",
      ],
      explanation:
        'Duyulan cümle: **They put off the meeting.** ("Toplantıyı ertelediler.")',
    },
    {
      id: "94-listen-2",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She took up yoga last year.",
      answer: "She took up yoga last year.",
      acceptedAnswers: [
        "She took up yoga last year.",
        "She took up yoga last year",
      ],
      explanation:
        'Duyulan cümle: **She took up yoga last year.** ("Geçen yıl yogaya başladı.")',
    },
    {
      id: "94-listen-3",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He gave up sweets for a month.",
      answer: "He gave up sweets for a month.",
      acceptedAnswers: [
        "He gave up sweets for a month.",
        "He gave up sweets for a month",
      ],
      explanation:
        'Duyulan cümle: **He gave up sweets for a month.** ("Bir ay tatlıyı bıraktı.")',
    },
    {
      id: "94-listen-4",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I ran into an old friend.",
      answer: "I ran into an old friend.",
      acceptedAnswers: [
        "I ran into an old friend.",
        "I ran into an old friend",
      ],
      explanation:
        'Duyulan cümle: **I ran into an old friend.** ("Eski bir arkadaşa rastladım.")',
    },
  ],
  test: [
    {
      id: "test-94-mc-1",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"Geçen yıl yogaya başladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She taked up yoga last year.",
        "She took up yoga last year.",
        "I ran into an old friend.",
        "She taken up yoga last year.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She took up yoga last year.** (take up)",
    },
    {
      id: "test-94-mc-2",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ an old friend.** ("Eski bir arkadaşa rastladım.")',
      options: ["ran at", "ran out of", "ran onto", "ran into"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **ran into**: I ran into an old friend. (run into)",
      speakText: "I ran into an old friend.",
    },
    {
      id: "test-94-mc-3",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ yoga last year.** ("Geçen yıl yogaya başladı.")',
      options: ["took up", "taked up", "taken up", "taking up"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **took up**: She took up yoga last year. (take up)",
      speakText: "She took up yoga last year.",
    },
    {
      id: "test-94-mc-4",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Please _____ the lights.** ("Lütfen ışıkları kapat.")',
      options: ["turns off", "turned off", "turn off", "turning off"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **turn off**: Please turn off the lights. (turn off)",
      speakText: "Please turn off the lights.",
    },
    {
      id: "test-94-mc-5",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        '"Lütfen ışıkları kapat." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Please turning off the lights.",
        "Please turns off the lights.",
        "Please turn off the lights.",
        "I ran into an old friend.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Please turn off the lights.** (turn off)",
    },
    {
      id: "test-94-mc-6",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Can you _____ my cat?** ("Kedime bakabilir misin?")',
      options: ["look after", "looks after", "to look after", "looking after"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **look after**: Can you look after my cat? (look after)",
      speakText: "Can you look after my cat?",
    },
    {
      id: "test-94-fb-1",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (run) an old friend.** ("Eski bir arkadaşa rastladım.")',
      answer: "ran into",
      acceptedAnswers: ["ran into"],
      explanation:
        "Doğru cevap **ran into**: I ran into an old friend. (run into)",
      speakText: "I ran into an old friend.",
    },
    {
      id: "test-94-fb-2",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (put) the meeting.** ("Toplantıyı ertelediler.")',
      answer: "put off",
      acceptedAnswers: ["put off"],
      explanation:
        "Doğru cevap **put off**: They put off the meeting. (put off)",
      speakText: "They put off the meeting.",
    },
    {
      id: "test-94-tf-1",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"Please turn off the lights." cümlesi ("Lütfen ışıkları kapat.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Please turn off the lights.** (turn off)",
      speakText: "Please turn off the lights.",
    },
    {
      id: "test-94-tf-2",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"Please turns off the lights." cümlesi ("Lütfen ışıkları kapat.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **turns off** yerine **turn off** gelmeli: Please turn off the lights.",
    },
    {
      id: "test-94-tf-3",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"Can you look after my cat?" cümlesi ("Kedime bakabilir misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Can you look after my cat?** (look after)",
      speakText: "Can you look after my cat?",
    },
    {
      id: "test-94-tf-4",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"He gave up sweets for a month." cümlesi ("Bir ay tatlıyı bıraktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He gave up sweets for a month.** (give up)",
      speakText: "He gave up sweets for a month.",
    },
    {
      id: "test-94-listen-1",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Please turn off the lights.",
      answer: "Please turn off the lights.",
      acceptedAnswers: [
        "Please turn off the lights.",
        "Please turn off the lights",
      ],
      explanation:
        'Duyulan cümle: **Please turn off the lights.** ("Lütfen ışıkları kapat.")',
    },
    {
      id: "test-94-listen-2",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Can you look after my cat?",
      answer: "Can you look after my cat?",
      acceptedAnswers: [
        "Can you look after my cat?",
        "Can you look after my cat",
      ],
      explanation:
        'Duyulan cümle: **Can you look after my cat?** ("Kedime bakabilir misin?")',
    },
  ],
};
