import type { TopicContent } from "@/data/grammar/types";

export const topicContent95: TopicContent = {
  topicId: "95",
  level: "B1",
  title: "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
  titleEng: "Separable and Inseparable Phrasal Verbs",
  titleEx: "Separable, Inseparable, Put On, Look Up",
  intro:
    "Bazı phrasal verb'lerde nesne araya girebilir, bazılarında giremez. **Ayrılabilenlerde** **\\put on your coat\\** da **\\put your coat on\\** da doğrudur; nesne zamirse araya girmek zorundadır: **\\put it on\\**. **Ayrılamayanlarda** ise iki parça hep yan yana durur: **\\look after the baby\\**, **\\look after her\\**. Bir phrasal verb öğrenirken hangi gruba girdiğini de birlikte not etmek işini kolaylaştırır.",
  testIntro:
    "Bu test, **Ayrılabilen ve Ayrılamayan Phrasal Verbs** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "95-1",
        title: "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
        titleEn: "Separable and Inseparable Phrasal Verbs",
        paragraphs: [
          "Ayrılabilen: nesne edat ile fiilin arasına girebilir: **\\Turn the TV off\\** / **\\Turn off the TV\\**. Zamir nesne ortaya gelir: **\\Turn it off\\** (“Turn off it” denmez).",
          "Ayrılamayan: nesne sonda: **\\look after the baby\\** (“look the baby after” denmez).",
          "Sözlükte **\\separable\\** / **\\inseparable\\** notuna bak.",
          "Bir ayrılabilen ve bir ayrılamayan fiille zamirli örnek yaz.",
        ],
        examplesTitle: "Separable / inseparable",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Pick up\\ your books. / \\Pick\\ them \\up\\.",
            tr: "Kitaplarını al. / Onları al.",
            note: "separable",
          },
          {
            en: "\\Turn on\\ the radio. / \\Turn\\ it \\on\\.",
            tr: "Radyoyu aç. / Onu aç.",
            note: "zamir ortada",
          },
          {
            en: "I \\look after\\ my niece.",
            tr: "Yeğenime bakıyorum.",
            note: "inseparable",
          },
          {
            en: "She \\looks forward to\\ the holiday.",
            tr: "Tatile dört gözle bakıyor.",
            note: "inseparable",
          },
          {
            en: "He \\wrote\\ the number \\down\\.",
            tr: "Numarayı yazdı (not etti).",
            note: "write down",
          },
          {
            en: "We \\ran out of\\ milk.",
            tr: "Sütümüz bitti.",
            note: "inseparable",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "95-mc-1",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt: '"We ran out of milk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tatile dört gözle bakıyor.",
        "Yeğenime bakıyorum.",
        "Numarayı yazdı (not etti).",
        "Sütümüz bitti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sütümüz bitti.**",
      speakText: "We ran out of milk.",
    },
    {
      id: "95-mc-2",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"Tatile dört gözle bakıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She looks forward to the holiday.",
        "She looking forward to the holiday.",
        "She look forward to the holiday.",
        "He wrote the number down.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She looks forward to the holiday.** (inseparable)",
    },
    {
      id: "95-mc-3",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt: '"He wrote the number down." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeğenime bakıyorum.",
        "Sütümüz bitti.",
        "Tatile dört gözle bakıyor.",
        "Numarayı yazdı (not etti).",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Numarayı yazdı (not etti).**",
      speakText: "He wrote the number down.",
    },
    {
      id: "95-mc-4",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ the number down.** ("Numarayı yazdı (not etti).")',
      options: ["writing", "written", "writed", "wrote"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **wrote**: He wrote the number down. (write down)",
      speakText: "He wrote the number down.",
    },
    {
      id: "95-mc-5",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"Numarayı yazdı (not etti)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She looks forward to the holiday.",
        "He wrote the number down.",
        "He writed the number down.",
        "He written the number down.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **He wrote the number down.** (write down)",
    },
    {
      id: "95-mc-6",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"She looks forward to the holiday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Numarayı yazdı (not etti).",
        "Tatile dört gözle bakıyor.",
        "Sütümüz bitti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Tatile dört gözle bakıyor.**",
      speakText: "She looks forward to the holiday.",
    },
    {
      id: "95-mc-7",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt: '"I look after my niece." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeğenime bakıyorum.",
        "Sütümüz bitti.",
        "Numarayı yazdı (not etti).",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yeğenime bakıyorum.**",
      speakText: "I look after my niece.",
    },
    {
      id: "95-mc-8",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ milk.** ("Sütümüz bitti.")',
      options: ["ran out of", "runned out of", "run out of", "running out of"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **ran out of**: We ran out of milk. (inseparable)",
      speakText: "We ran out of milk.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "95-fb-1",
      subtopicId: "95-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (look) the holiday.** ("Tatile dört gözle bakıyor.")',
      answer: "looks forward to",
      acceptedAnswers: ["looks forward to"],
      explanation:
        "Doğru cevap **looks forward to**: She looks forward to the holiday. (inseparable)",
      speakText: "She looks forward to the holiday.",
    },
    {
      id: "95-fb-2",
      subtopicId: "95-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He wrote the number _____.** ("Numarayı yazdı (not etti).")',
      answer: "down",
      acceptedAnswers: ["down"],
      explanation:
        "Doğru cevap **down**: He wrote the number down. (write down)",
      speakText: "He wrote the number down.",
    },
    {
      id: "95-fb-3",
      subtopicId: "95-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (write) the number down.** ("Numarayı yazdı (not etti).")',
      answer: "wrote",
      acceptedAnswers: ["wrote"],
      explanation:
        "Doğru cevap **wrote**: He wrote the number down. (write down)",
      speakText: "He wrote the number down.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "95-tf-1",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"I look after my niece." cümlesi ("Yeğenime bakıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I look after my niece.** (inseparable)",
      speakText: "I look after my niece.",
    },
    {
      id: "95-tf-2",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"He writed the number down." cümlesi ("Numarayı yazdı (not etti).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **writed** yerine **wrote** gelmeli: He wrote the number down.",
    },
    {
      id: "95-tf-3",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"We runned out of milk." cümlesi ("Sütümüz bitti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **runned out of** yerine **ran out of** gelmeli: We ran out of milk.",
    },
    {
      id: "95-tf-4",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"I looks after my niece." cümlesi ("Yeğenime bakıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **looks after** yerine **look after** gelmeli: I look after my niece.",
    },
    {
      id: "95-tf-5",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"She looks forward to the holiday." cümlesi ("Tatile dört gözle bakıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She looks forward to the holiday.** (inseparable)",
      speakText: "She looks forward to the holiday.",
    },
    {
      id: "95-tf-6",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"We ran out of milk." cümlesi ("Sütümüz bitti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We ran out of milk.** (inseparable)",
      speakText: "We ran out of milk.",
    },
  ],
  exercisesMatching: [
    {
      id: "95-match-1",
      subtopicId: "95-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
      ],
    },
    {
      id: "95-match-2",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
      ],
    },
    {
      id: "95-match-3",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
      ],
    },
    {
      id: "95-match-4",
      subtopicId: "95-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
      ],
    },
    {
      id: "95-match-5",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
      ],
    },
    {
      id: "95-match-6",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
      ],
    },
    {
      id: "95-match-7",
      subtopicId: "95-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
      ],
    },
    {
      id: "95-match-8",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
      ],
    },
    {
      id: "95-match-9",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
      ],
    },
    {
      id: "95-match-10",
      subtopicId: "95-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
      ],
    },
    {
      id: "95-match-11",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
      ],
    },
    {
      id: "95-match-12",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
      ],
    },
    {
      id: "95-match-13",
      subtopicId: "95-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
      ],
    },
    {
      id: "95-match-14",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I look after my niece.",
          right: "Yeğenime bakıyorum.",
        },
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "Pick up your books. / Pick them up.",
          right: "Kitaplarını al. / Onları al.",
        },
      ],
    },
    {
      id: "95-match-15",
      subtopicId: "95-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Turn on the radio. / Turn it on.",
          right: "Radyoyu aç. / Onu aç.",
        },
        {
          left: "She looks forward to the holiday.",
          right: "Tatile dört gözle bakıyor.",
        },
        {
          left: "He wrote the number down.",
          right: "Numarayı yazdı (not etti).",
        },
        {
          left: "We ran out of milk.",
          right: "Sütümüz bitti.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "95-listen-1",
      subtopicId: "95-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He wrote the number down.",
      answer: "He wrote the number down.",
      acceptedAnswers: [
        "He wrote the number down.",
        "He wrote the number down",
      ],
      explanation:
        'Duyulan cümle: **He wrote the number down.** ("Numarayı yazdı (not etti).")',
    },
    {
      id: "95-listen-2",
      subtopicId: "95-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She looks forward to the holiday.",
      answer: "She looks forward to the holiday.",
      acceptedAnswers: [
        "She looks forward to the holiday.",
        "She looks forward to the holiday",
      ],
      explanation:
        'Duyulan cümle: **She looks forward to the holiday.** ("Tatile dört gözle bakıyor.")',
    },
  ],
  test: [
    {
      id: "test-95-mc-1",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt: '"Sütümüz bitti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He wrote the number down.",
        "We runned out of milk.",
        "We ran out of milk.",
        "We run out of milk.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **We ran out of milk.** (inseparable)",
    },
    {
      id: "test-95-mc-2",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ my niece.** ("Yeğenime bakıyorum.")',
      options: ["to look after", "looks after", "look after", "looking after"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **look after**: I look after my niece. (inseparable)",
      speakText: "I look after my niece.",
    },
    {
      id: "test-95-mc-3",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt: '"Yeğenime bakıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I looks after my niece.",
        "I look after my niece.",
        "I looking after my niece.",
        "He wrote the number down.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I look after my niece.** (inseparable)",
    },
    {
      id: "test-95-mc-4",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ the holiday.** ("Tatile dört gözle bakıyor.")',
      options: [
        "look forward to",
        "looking forward to",
        "looks forward to",
        "is look forward to",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **looks forward to**: She looks forward to the holiday. (inseparable)",
      speakText: "She looks forward to the holiday.",
    },
    {
      id: "test-95-fb-1",
      subtopicId: "95-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **We _____ (run) milk.** ("Sütümüz bitti.")',
      answer: "ran out of",
      acceptedAnswers: ["ran out of"],
      explanation:
        "Doğru cevap **ran out of**: We ran out of milk. (inseparable)",
      speakText: "We ran out of milk.",
    },
    {
      id: "test-95-fb-2",
      subtopicId: "95-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (look) my niece.** ("Yeğenime bakıyorum.")',
      answer: "look after",
      acceptedAnswers: ["look after"],
      explanation:
        "Doğru cevap **look after**: I look after my niece. (inseparable)",
      speakText: "I look after my niece.",
    },
    {
      id: "test-95-tf-1",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"She look forward to the holiday." cümlesi ("Tatile dört gözle bakıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **look forward to** yerine **looks forward to** gelmeli: She looks forward to the holiday.",
    },
    {
      id: "test-95-tf-2",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"He wrote the number down." cümlesi ("Numarayı yazdı (not etti).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He wrote the number down.** (write down)",
      speakText: "He wrote the number down.",
    },
    {
      id: "test-95-listen-1",
      subtopicId: "95-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I look after my niece.",
      answer: "I look after my niece.",
      acceptedAnswers: ["I look after my niece.", "I look after my niece"],
      explanation:
        'Duyulan cümle: **I look after my niece.** ("Yeğenime bakıyorum.")',
    },
    {
      id: "test-95-listen-2",
      subtopicId: "95-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We ran out of milk.",
      answer: "We ran out of milk.",
      acceptedAnswers: ["We ran out of milk.", "We ran out of milk"],
      explanation: 'Duyulan cümle: **We ran out of milk.** ("Sütümüz bitti.")',
    },
  ],
};
