import type { TopicContent } from "@/data/grammar/types";

export const topicContent10: TopicContent = {
  topicId: "10",
  level: "A1",
  title: "Sayılabilen & Sayılamayan İsimler",
  titleEng: "Countable & Uncountable Nouns",
  titleEx: "A, An, Some, Much, Many, A Lot Of, Lots Of",
  intro:
    "İngilizcede isimler iki gruba ayrılır. **Sayılabilenler** tek tek sayılır ve çoğul olabilir: **\\an apple, three apples\\**. **Sayılamayanlar** ise bir bütün olarak düşünülür, çoğul eki almaz: **\\water, rice, money\\**. Bu ayrım yanlarına gelecek kelimeyi belirler: **\\many\\** sayılabilenlerle, **\\much\\** sayılamayanlarla kullanılır; **\\some\\** ve **\\a lot of\\** ikisine de uyar. **\\Bread\\** ve **\\information\\** gibi isimlerin İngilizcede sayılamayan sayılması Türkçe konuşanları sık şaşırtır.",
  testIntro:
    "Bu test, **Sayılabilen & Sayılamayan İsimler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "10-1",
        title: "Sayılabilen & Sayılamayan İsimler",
        titleEn: "Countable & Uncountable Nouns",
        paragraphs: [
          "İsimler **sayılabilir** veya **sayılamaz** olabilir. **Sayılabilen** isimler tekil ve çoğul sayılır: **\\one apple\\**, **\\two apples\\**, **\\an egg\\**, **\\five eggs\\**. **Sayılamayan** isimler kütlenin veya soyutun tamamı gibi düşünülür; **\\water\\**, **\\rice\\**, **\\money\\**, **\\information\\** çoğu zaman sayı ile doğrudan gelmez (**\\two waters\\** değil, **\\two bottles of water\\** gibi ölçü birimi gerekir).",
          "Sayılabilen tekil isimlerden önce **\\a\\** veya **\\an\\** «bir» anlamına gelir; ünsüz sesle başlayanda **\\a\\**, ünlü sesle başlayanda **\\an\\**: **\\a book\\**, **\\an orange\\**. Sayılamayan isimlerde bu tanımlıklar kullanılmaz; yerine miktar veya belirsizlik başka kelimelerle kurulur (**\\some water\\**, **\\a lot of milk\\** — miktar belirteçleri ayrı derste).",
          "**\\Much\\** sayılamayan isimlerle **çok** ifade eder: **\\much sugar\\**, **\\much time\\**. **\\Many\\** sayılabilen çoğullarla gelir: **\\many books\\**, **\\many students\\**. Olumsuz ve soruda **\\much\\** / **\\many\\** sık görülür; olumlu günlük konuşmada çoğu zaman **\\a lot of\\** daha doğaldır.",
          "Bir isim hakkında konuşurken önce **sayılabilir mi?** diye sor. Sayılabilirse çoğul, **\\a/an\\** ve **\\many\\** seçenekleri açılır; sayılamazsa **\\much\\** ve ölçü birimlerini düşün. Karttaki örnekleri kendi mutfağından veya sınıfından uyarlayarak tekrarla.",
        ],
        examplesTitle: "Tür ve miktar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe / açıklama",
        },
        examples: [
          {
            en: "\\An\\ egg",
            tr: "Bir yumurta (sayılabilen tekil)",
            note: "Countable",
          },
          {
            en: "\\Three\\ eggs",
            tr: "Üç yumurta",
            note: "Countable plural",
          },
          {
            en: "\\Some\\ rice",
            tr: "Biraz pirinç (sayılamayan)",
            note: "Uncountable",
          },
          {
            en: "\\Much\\ water",
            tr: "Çok su",
            note: "Much + uncountable",
          },
          {
            en: "\\Many\\ chairs",
            tr: "Çok sandalye",
            note: "Many + countable plural",
          },
          {
            en: "How \\many\\ books?",
            tr: "Kaç kitap?",
            note: "many + soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "10-mc-1",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"How many books?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok su",
        "Çok sandalye",
        "Biraz pirinç (sayılamayan)",
        "Kaç kitap?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kaç kitap?**",
      speakText: "How many books?",
    },
    {
      id: "10-mc-2",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Çok su" cümlesinin doğru İngilizcesi hangisidir?',
      options: ["An egg", "Many water", "Some rice", "Much water"],
      correctIndex: 3,
      explanation: "Doğru cümle: **Much water** (Much + uncountable)",
    },
    {
      id: "10-mc-3",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ egg** ("Bir yumurta (sayılabilen tekil)")',
      options: ["A", "An"],
      correctIndex: 1,
      explanation: "Doğru cevap **An**: An egg (Countable)",
      speakText: "An egg",
    },
    {
      id: "10-mc-4",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"An egg" ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok su",
        "Çok sandalye",
        "Kaç kitap?",
        "Bir yumurta (sayılabilen tekil)",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bir yumurta (sayılabilen tekil)**",
      speakText: "An egg",
    },
    {
      id: "10-mc-5",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **_____ chairs** ("Çok sandalye")',
      options: ["Many", "Much"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Many**: Many chairs (Many + countable plural)",
      speakText: "Many chairs",
    },
    {
      id: "10-mc-6",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        '"Bir yumurta (sayılabilen tekil)" cümlesinin doğru İngilizcesi hangisidir?',
      options: ["Many chairs", "An egg", "How many books?", "A egg"],
      correctIndex: 1,
      explanation: "Doğru cümle: **An egg** (Countable)",
    },
    {
      id: "10-mc-7",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Some rice" ifadesinin Türkçesi hangisidir?',
      options: [
        "Biraz pirinç (sayılamayan)",
        "Üç yumurta",
        "Kaç kitap?",
        "Bir yumurta (sayılabilen tekil)",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Biraz pirinç (sayılamayan)**",
      speakText: "Some rice",
    },
    {
      id: "10-mc-8",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Many chairs" ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok sandalye",
        "Biraz pirinç (sayılamayan)",
        "Kaç kitap?",
        "Bir yumurta (sayılabilen tekil)",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Çok sandalye**",
      speakText: "Many chairs",
    },
    {
      id: "10-mc-9",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Much water" ifadesinin Türkçesi hangisidir?',
      options: [
        "Biraz pirinç (sayılamayan)",
        "Çok su",
        "Bir yumurta (sayılabilen tekil)",
        "Kaç kitap?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Çok su**",
      speakText: "Much water",
    },
    {
      id: "10-mc-10",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Three eggs" ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok su",
        "Çok sandalye",
        "Üç yumurta",
        "Biraz pirinç (sayılamayan)",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Üç yumurta**",
      speakText: "Three eggs",
    },
    {
      id: "10-mc-11",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ rice** ("Biraz pirinç (sayılamayan)")',
      options: ["Some", "Any", "Much"],
      correctIndex: 0,
      explanation: "Doğru cevap **Some**: Some rice (Uncountable)",
      speakText: "Some rice",
    },
  ],
  exercisesFillBlank: [
    {
      id: "10-fb-1",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ water** ("Çok su")',
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Doğru cevap **Much**: Much water (Much + uncountable)",
      speakText: "Much water",
    },
    {
      id: "10-fb-2",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ rice** ("Biraz pirinç (sayılamayan)")',
      answer: "Some",
      acceptedAnswers: ["Some"],
      explanation: "Doğru cevap **Some**: Some rice (Uncountable)",
      speakText: "Some rice",
    },
    {
      id: "10-fb-3",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ chairs** ("Çok sandalye")',
      answer: "Many",
      acceptedAnswers: ["Many"],
      explanation:
        "Doğru cevap **Many**: Many chairs (Many + countable plural)",
      speakText: "Many chairs",
    },
    {
      id: "10-fb-4",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ egg** ("Bir yumurta (sayılabilen tekil)")',
      answer: "An",
      acceptedAnswers: ["An"],
      explanation: "Doğru cevap **An**: An egg (Countable)",
      speakText: "An egg",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "10-tf-1",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"How much books?" cümlesi ("Kaç kitap?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **much** yerine **many** gelmeli: How many books?",
    },
    {
      id: "10-tf-2",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"Three eggs" cümlesi ("Üç yumurta") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Three eggs** (Countable plural)",
      speakText: "Three eggs",
    },
    {
      id: "10-tf-3",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"Any rice" cümlesi ("Biraz pirinç (sayılamayan)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Any** yerine **Some** gelmeli: Some rice",
    },
    {
      id: "10-tf-4",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"A egg" cümlesi ("Bir yumurta (sayılabilen tekil)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **A** yerine **An** gelmeli: An egg",
    },
    {
      id: "10-tf-5",
      subtopicId: "10-1",
      type: "true_false",
      prompt: '"Many water" cümlesi ("Çok su") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Many** yerine **Much** gelmeli: Much water",
    },
    {
      id: "10-tf-6",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"How many books?" cümlesi ("Kaç kitap?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **How many books?** (many + soru)",
      speakText: "How many books?",
    },
    {
      id: "10-tf-7",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"Many chairs" cümlesi ("Çok sandalye") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Many chairs** (Many + countable plural)",
      speakText: "Many chairs",
    },
    {
      id: "10-tf-8",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"Some rice" cümlesi ("Biraz pirinç (sayılamayan)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Some rice** (Uncountable)",
      speakText: "Some rice",
    },
  ],
  exercisesMatching: [
    {
      id: "10-match-1",
      subtopicId: "10-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
      ],
    },
    {
      id: "10-match-2",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
      ],
    },
    {
      id: "10-match-3",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
      ],
    },
    {
      id: "10-match-4",
      subtopicId: "10-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
      ],
    },
    {
      id: "10-match-5",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
      ],
    },
    {
      id: "10-match-6",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
      ],
    },
    {
      id: "10-match-7",
      subtopicId: "10-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
      ],
    },
    {
      id: "10-match-8",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
      ],
    },
    {
      id: "10-match-9",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
      ],
    },
    {
      id: "10-match-10",
      subtopicId: "10-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
      ],
    },
    {
      id: "10-match-11",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
      ],
    },
    {
      id: "10-match-12",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
      ],
    },
    {
      id: "10-match-13",
      subtopicId: "10-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
      ],
    },
    {
      id: "10-match-14",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Some rice",
          right: "Biraz pirinç (sayılamayan)",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "Many chairs",
          right: "Çok sandalye",
        },
      ],
    },
    {
      id: "10-match-15",
      subtopicId: "10-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Three eggs",
          right: "Üç yumurta",
        },
        {
          left: "Much water",
          right: "Çok su",
        },
        {
          left: "How many books?",
          right: "Kaç kitap?",
        },
        {
          left: "An egg",
          right: "Bir yumurta (sayılabilen tekil)",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "10-cw-1",
      subtopicId: "10-1",
      type: "crossword",
      rows: 5,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ egg ("Bir yumurta (sayılabilen tekil)")',
          answer: "AN",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ rice ("Biraz pirinç (sayılamayan)")',
          answer: "SOME",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ water ("Çok su")',
          answer: "MUCH",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '_____ chairs ("Çok sandalye")',
          answer: "MANY",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '_____ eggs ("Üç yumurta")',
          answer: "THREE",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "10-listen-1",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Three eggs",
      answer: "Three eggs",
      acceptedAnswers: ["Three eggs"],
      explanation: 'Duyulan cümle: **Three eggs** ("Üç yumurta")',
    },
    {
      id: "10-listen-2",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Many chairs",
      answer: "Many chairs",
      acceptedAnswers: ["Many chairs"],
      explanation: 'Duyulan cümle: **Many chairs** ("Çok sandalye")',
    },
    {
      id: "10-listen-3",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "How many books?",
      answer: "How many books?",
      acceptedAnswers: ["How many books?", "How many books"],
      explanation: 'Duyulan cümle: **How many books?** ("Kaç kitap?")',
    },
    {
      id: "10-listen-4",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Some rice",
      answer: "Some rice",
      acceptedAnswers: ["Some rice"],
      explanation:
        'Duyulan cümle: **Some rice** ("Biraz pirinç (sayılamayan)")',
    },
  ],
  test: [
    {
      id: "test-10-mc-1",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Kaç kitap?" cümlesinin doğru İngilizcesi hangisidir?',
      options: ["How many books?", "Many chairs", "An egg", "How much books?"],
      correctIndex: 0,
      explanation: "Doğru cümle: **How many books?** (many + soru)",
    },
    {
      id: "test-10-mc-2",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Çok sandalye" cümlesinin doğru İngilizcesi hangisidir?',
      options: ["How many books?", "An egg", "Many chairs", "Much chairs"],
      correctIndex: 2,
      explanation: "Doğru cümle: **Many chairs** (Many + countable plural)",
    },
    {
      id: "test-10-mc-3",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **How _____ books?** ("Kaç kitap?")',
      options: ["many", "much"],
      correctIndex: 0,
      explanation: "Doğru cevap **many**: How many books? (many + soru)",
      speakText: "How many books?",
    },
    {
      id: "test-10-mc-4",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        '"Biraz pirinç (sayılamayan)" cümlesinin doğru İngilizcesi hangisidir?',
      options: ["Any rice", "Some rice", "Much rice", "Many chairs"],
      correctIndex: 1,
      explanation: "Doğru cümle: **Some rice** (Uncountable)",
    },
    {
      id: "test-10-mc-5",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **_____ water** ("Çok su")',
      options: ["Much", "Many"],
      correctIndex: 0,
      explanation: "Doğru cevap **Much**: Much water (Much + uncountable)",
      speakText: "Much water",
    },
    {
      id: "test-10-fb-1",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **How _____ books?** ("Kaç kitap?")',
      answer: "many",
      acceptedAnswers: ["many"],
      explanation: "Doğru cevap **many**: How many books? (many + soru)",
      speakText: "How many books?",
    },
    {
      id: "test-10-fb-2",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ eggs** ("Üç yumurta")',
      answer: "Three",
      acceptedAnswers: ["Three"],
      explanation: "Doğru cevap **Three**: Three eggs (Countable plural)",
      speakText: "Three eggs",
    },
    {
      id: "test-10-tf-1",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"An egg" cümlesi ("Bir yumurta (sayılabilen tekil)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **An egg** (Countable)",
      speakText: "An egg",
    },
    {
      id: "test-10-tf-2",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"Much chairs" cümlesi ("Çok sandalye") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Much** yerine **Many** gelmeli: Many chairs",
    },
    {
      id: "test-10-tf-3",
      subtopicId: "10-1",
      type: "true_false",
      prompt: '"Much water" cümlesi ("Çok su") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Much water** (Much + uncountable)",
      speakText: "Much water",
    },
    {
      id: "test-10-listen-1",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "An egg",
      answer: "An egg",
      acceptedAnswers: ["An egg"],
      explanation:
        'Duyulan cümle: **An egg** ("Bir yumurta (sayılabilen tekil)")',
    },
    {
      id: "test-10-listen-2",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Much water",
      answer: "Much water",
      acceptedAnswers: ["Much water"],
      explanation: 'Duyulan cümle: **Much water** ("Çok su")',
    },
  ],
};
