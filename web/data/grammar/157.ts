import type { TopicContent } from "@/data/grammar/types";

export const topicContent157: TopicContent = {
  topicId: "157",
  level: "C1",
  title: "İleri İlgi Cümlecikleri",
  titleEng: "Advanced Relative Clauses",
  titleEx: "Preposition + Whom, Quantifiers + Of Whom",
  intro:
    "Resmî İngilizcede edat, ilgi zamirinin önüne geçer: **\\the person to whom I spoke\\**. Gündelik dilde aynı ifade **\\the person I spoke to\\** biçimindedir. Edattan sonra **\\who\\** ve **\\that\\** değil, **\\whom\\** ve **\\which\\** kullanılır. Miktar sözcükleri de aynı yapıya girer: **\\She has three sons, two of whom are doctors.\\** Böylece bir grubun ne kadarından söz edildiği tek cümlede anlatılır.",
  testIntro:
    "Bu test, **İleri İlgi Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "157-1",
        title: "İleri İlgi Cümlecikleri",
        titleEn: "Advanced Relative Clauses",
        paragraphs: [
          "**İleri İlgi Cümlecikleri** **\\Preposition + Whom\\**, **\\Quantifiers + Of Whom\\** edatı ilgi zamiriyle birleştirerek resmî tanımlama yapar.",
          "**\\Preposition + Whom\\** yazılı İngilizcede tercih edilir. **\\Quantifiers + Of Whom\\** sayılı grupları niteler.",
          "Edatı cümlenin sonuna taşıma konuşmada mümkün olsa da sınav ve akademik metinde başta tutulur.",
          "Beş kişilik liste: her öğede **\\Preposition + Whom\\** ile tanımlayıcı ekle.",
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
            en: "The colleague with whom I worked moved abroad.",
            tr: "Birlikte çalıştığım meslektaş yurtdışına gitti.",
            note: "Preposition + Whom",
          },
          {
            en: "The author about whom we spoke won an award.",
            tr: "Hakkında konuştuğumuz yazar ödül aldı.",
            note: "Preposition + Whom",
          },
          {
            en: "She has three sons, all of whom play piano.",
            tr: "Üç oğlu var ve hepsi piyano çalıyor.",
            note: "Quantifiers + Of Whom",
          },
          {
            en: "We interviewed twenty applicants, few of whom met the criteria.",
            tr: "Yirmi başvuranla görüştük; azı kriteri karşıladı.",
            note: "Quantifiers + Of Whom",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "157-mc-1",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We interviewed twenty applicants, few of whom _____ the criteria.** ("Yirmi başvuranla görüştük; azı kriteri karşıladı.")',
      options: ["meet", "meeted", "met", "meeting"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **met**: We interviewed twenty applicants, few of whom met the criteria. (Quantifiers + Of Whom)",
      speakText:
        "We interviewed twenty applicants, few of whom met the criteria.",
    },
    {
      id: "157-mc-2",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The author about whom we _____ won an award.** ("Hakkında konuştuğumuz yazar ödül aldı.")',
      options: ["speaked", "spoke", "speaking", "spoken"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **spoke**: The author about whom we spoke won an award. (Preposition + Whom)",
      speakText: "The author about whom we spoke won an award.",
    },
    {
      id: "157-mc-3",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"The colleague with whom I worked moved abroad." ifadesinin Türkçesi hangisidir?',
      options: [
        "Birlikte çalıştığım meslektaş yurtdışına gitti.",
        "Yirmi başvuranla görüştük; azı kriteri karşıladı.",
        "Üç oğlu var ve hepsi piyano çalıyor.",
        "Hakkında konuştuğumuz yazar ödül aldı.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Birlikte çalıştığım meslektaş yurtdışına gitti.**",
      speakText: "The colleague with whom I worked moved abroad.",
    },
    {
      id: "157-mc-4",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"Birlikte çalıştığım meslektaş yurtdışına gitti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The colleague with whom I working moved abroad.",
        "The colleague with whom I work moved abroad.",
        "The colleague with whom I worked moved abroad.",
        "She has three sons, all of whom play piano.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The colleague with whom I worked moved abroad.** (Preposition + Whom)",
    },
    {
      id: "157-mc-5",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"She has three sons, all of whom play piano." ifadesinin Türkçesi hangisidir?',
      options: [
        "Birlikte çalıştığım meslektaş yurtdışına gitti.",
        "Yirmi başvuranla görüştük; azı kriteri karşıladı.",
        "Hakkında konuştuğumuz yazar ödül aldı.",
        "Üç oğlu var ve hepsi piyano çalıyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üç oğlu var ve hepsi piyano çalıyor.**",
      speakText: "She has three sons, all of whom play piano.",
    },
    {
      id: "157-mc-6",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"The author about whom we spoke won an award." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yirmi başvuranla görüştük; azı kriteri karşıladı.",
        "Üç oğlu var ve hepsi piyano çalıyor.",
        "Hakkında konuştuğumuz yazar ödül aldı.",
        "Birlikte çalıştığım meslektaş yurtdışına gitti.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hakkında konuştuğumuz yazar ödül aldı.**",
      speakText: "The author about whom we spoke won an award.",
    },
    {
      id: "157-mc-7",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"We interviewed twenty applicants, few of whom met the criteria." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hakkında konuştuğumuz yazar ödül aldı.",
        "Yirmi başvuranla görüştük; azı kriteri karşıladı.",
        "Birlikte çalıştığım meslektaş yurtdışına gitti.",
        "Üç oğlu var ve hepsi piyano çalıyor.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Yirmi başvuranla görüştük; azı kriteri karşıladı.**",
      speakText:
        "We interviewed twenty applicants, few of whom met the criteria.",
    },
    {
      id: "157-mc-8",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"Hakkında konuştuğumuz yazar ödül aldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The colleague with whom I worked moved abroad.",
        "The author about whom we speaked won an award.",
        "The author about whom we spoken won an award.",
        "The author about whom we spoke won an award.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The author about whom we spoke won an award.** (Preposition + Whom)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "157-fb-1",
      subtopicId: "157-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The author about whom we _____ (speak) won an award.** ("Hakkında konuştuğumuz yazar ödül aldı.")',
      answer: "spoke",
      acceptedAnswers: ["spoke"],
      explanation:
        "Doğru cevap **spoke**: The author about whom we spoke won an award. (Preposition + Whom)",
      speakText: "The author about whom we spoke won an award.",
    },
    {
      id: "157-fb-2",
      subtopicId: "157-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We interviewed twenty applicants, few of whom _____ (meet) the criteria.** ("Yirmi başvuranla görüştük; azı kriteri karşıladı.")',
      answer: "met",
      acceptedAnswers: ["met"],
      explanation:
        "Doğru cevap **met**: We interviewed twenty applicants, few of whom met the criteria. (Quantifiers + Of Whom)",
      speakText:
        "We interviewed twenty applicants, few of whom met the criteria.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "157-tf-1",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"We interviewed twenty applicants, few of whom meeted the criteria." cümlesi ("Yirmi başvuranla görüştük; azı kriteri karşıladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **meeted** yerine **met** gelmeli: We interviewed twenty applicants, few of whom met the criteria.",
    },
    {
      id: "157-tf-2",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"The author about whom we speaked won an award." cümlesi ("Hakkında konuştuğumuz yazar ödül aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **speaked** yerine **spoke** gelmeli: The author about whom we spoke won an award.",
    },
    {
      id: "157-tf-3",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"We interviewed twenty applicants, few of whom met the criteria." cümlesi ("Yirmi başvuranla görüştük; azı kriteri karşıladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We interviewed twenty applicants, few of whom met the criteria.** (Quantifiers + Of Whom)",
      speakText:
        "We interviewed twenty applicants, few of whom met the criteria.",
    },
    {
      id: "157-tf-4",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"The colleague with whom I worked moved abroad." cümlesi ("Birlikte çalıştığım meslektaş yurtdışına gitti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The colleague with whom I worked moved abroad.** (Preposition + Whom)",
      speakText: "The colleague with whom I worked moved abroad.",
    },
    {
      id: "157-tf-5",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"The colleague with whom I working moved abroad." cümlesi ("Birlikte çalıştığım meslektaş yurtdışına gitti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **working** yerine **worked** gelmeli: The colleague with whom I worked moved abroad.",
    },
    {
      id: "157-tf-6",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"She have three sons, all of whom play piano." cümlesi ("Üç oğlu var ve hepsi piyano çalıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have** yerine **has** gelmeli: She has three sons, all of whom play piano.",
    },
  ],
  exercisesMatching: [
    {
      id: "157-match-1",
      subtopicId: "157-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has three sons, all of whom play piano.",
          right: "Üç oğlu var ve hepsi piyano çalıyor.",
        },
        {
          left: "We interviewed twenty applicants, few of whom met the criteria.",
          right: "Yirmi başvuranla görüştük; azı kriteri karşıladı.",
        },
        {
          left: "The colleague with whom I worked moved abroad.",
          right: "Birlikte çalıştığım meslektaş yurtdışına gitti.",
        },
        {
          left: "The author about whom we spoke won an award.",
          right: "Hakkında konuştuğumuz yazar ödül aldı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "157-cw-1",
      subtopicId: "157-1",
      type: "crossword",
      rows: 4,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She _____ three sons, all of whom play piano. ("Üç oğlu var ve hepsi piyano çalıyor.")',
          answer: "HAS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'We interviewed twenty applicants, few of whom _____ (meet) the criteria. ("Yirmi başvuranla görüştük; azı kriteri karşıladı.")',
          answer: "MET",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The author about whom we _____ (speak) won an award. ("Hakkında konuştuğumuz yazar ödül aldı.")',
          answer: "SPOKE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The colleague with whom I _____ (work) moved abroad. ("Birlikte çalıştığım meslektaş yurtdışına gitti.")',
          answer: "WORKED",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "157-listen-1",
      subtopicId: "157-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The colleague with whom I worked moved abroad.",
      answer: "The colleague with whom I worked moved abroad.",
      acceptedAnswers: [
        "The colleague with whom I worked moved abroad.",
        "The colleague with whom I worked moved abroad",
      ],
      explanation:
        'Duyulan cümle: **The colleague with whom I worked moved abroad.** ("Birlikte çalıştığım meslektaş yurtdışına gitti.")',
    },
    {
      id: "157-listen-2",
      subtopicId: "157-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She has three sons, all of whom play piano.",
      answer: "She has three sons, all of whom play piano.",
      acceptedAnswers: [
        "She has three sons, all of whom play piano.",
        "She has three sons all of whom play piano.",
        "She has three sons, all of whom play piano",
      ],
      explanation:
        'Duyulan cümle: **She has three sons, all of whom play piano.** ("Üç oğlu var ve hepsi piyano çalıyor.")',
    },
  ],
  test: [
    {
      id: "test-157-mc-1",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"Üç oğlu var ve hepsi piyano çalıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The author about whom we spoke won an award.",
        "She has three sons, all of whom play piano.",
        "She have three sons, all of whom play piano.",
        "She having three sons, all of whom play piano.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She has three sons, all of whom play piano.** (Quantifiers + Of Whom)",
    },
    {
      id: "test-157-mc-2",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        '"Yirmi başvuranla görüştük; azı kriteri karşıladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We interviewed twenty applicants, few of whom met the criteria.",
        "We interviewed twenty applicants, few of whom meeted the criteria.",
        "She has three sons, all of whom play piano.",
        "We interviewed twenty applicants, few of whom meeting the criteria.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **We interviewed twenty applicants, few of whom met the criteria.** (Quantifiers + Of Whom)",
    },
    {
      id: "test-157-mc-3",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The colleague with whom I _____ moved abroad.** ("Birlikte çalıştığım meslektaş yurtdışına gitti.")',
      options: ["worked", "working", "work"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **worked**: The colleague with whom I worked moved abroad. (Preposition + Whom)",
      speakText: "The colleague with whom I worked moved abroad.",
    },
    {
      id: "test-157-mc-4",
      subtopicId: "157-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ three sons, all of whom play piano.** ("Üç oğlu var ve hepsi piyano çalıyor.")',
      options: ["have", "having", "has", "is"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **has**: She has three sons, all of whom play piano. (Quantifiers + Of Whom)",
      speakText: "She has three sons, all of whom play piano.",
    },
    {
      id: "test-157-fb-1",
      subtopicId: "157-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ three sons, all of whom play piano.** ("Üç oğlu var ve hepsi piyano çalıyor.")',
      answer: "has",
      acceptedAnswers: ["has"],
      explanation:
        "Doğru cevap **has**: She has three sons, all of whom play piano. (Quantifiers + Of Whom)",
      speakText: "She has three sons, all of whom play piano.",
    },
    {
      id: "test-157-fb-2",
      subtopicId: "157-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The colleague with whom I _____ (work) moved abroad.** ("Birlikte çalıştığım meslektaş yurtdışına gitti.")',
      answer: "worked",
      acceptedAnswers: ["worked"],
      explanation:
        "Doğru cevap **worked**: The colleague with whom I worked moved abroad. (Preposition + Whom)",
      speakText: "The colleague with whom I worked moved abroad.",
    },
    {
      id: "test-157-tf-1",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"The author about whom we spoke won an award." cümlesi ("Hakkında konuştuğumuz yazar ödül aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The author about whom we spoke won an award.** (Preposition + Whom)",
      speakText: "The author about whom we spoke won an award.",
    },
    {
      id: "test-157-tf-2",
      subtopicId: "157-1",
      type: "true_false",
      prompt:
        '"She has three sons, all of whom play piano." cümlesi ("Üç oğlu var ve hepsi piyano çalıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She has three sons, all of whom play piano.** (Quantifiers + Of Whom)",
      speakText: "She has three sons, all of whom play piano.",
    },
    {
      id: "test-157-listen-1",
      subtopicId: "157-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The author about whom we spoke won an award.",
      answer: "The author about whom we spoke won an award.",
      acceptedAnswers: [
        "The author about whom we spoke won an award.",
        "The author about whom we spoke won an award",
      ],
      explanation:
        'Duyulan cümle: **The author about whom we spoke won an award.** ("Hakkında konuştuğumuz yazar ödül aldı.")',
    },
    {
      id: "test-157-listen-2",
      subtopicId: "157-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText:
        "We interviewed twenty applicants, few of whom met the criteria.",
      answer: "We interviewed twenty applicants, few of whom met the criteria.",
      acceptedAnswers: [
        "We interviewed twenty applicants, few of whom met the criteria.",
        "We interviewed twenty applicants few of whom met the criteria.",
        "We interviewed twenty applicants, few of whom met the criteria",
      ],
      explanation:
        'Duyulan cümle: **We interviewed twenty applicants, few of whom met the criteria.** ("Yirmi başvuranla görüştük; azı kriteri karşıladı.")',
    },
  ],
};
