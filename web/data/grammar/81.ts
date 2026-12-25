import type { TopicContent } from "@/data/grammar/types";

export const topicContent81: TopicContent = {
  topicId: "81",
  level: "B1",
  title: "Etken ve Edilgen Yapı",
  titleEng: "Active vs Passive Voice",
  titleEx: "Active Voice, Passive Voice",
  intro:
    "Aynı olay iki farklı açıdan anlatılabilir. **Etken** cümle işi yapanı öne çıkarır: **\\The chef cooked the meal.\\** **Edilgen** cümle ise yapılanı: **\\The meal was cooked by the chef.\\** Dönüşümde etken cümlenin nesnesi özne olur, fiil **\\be\\** + **V3** biçimine girer, eski özne istenirse **\\by\\** ile eklenir. **\\Arrive\\** ve **\\sleep\\** gibi nesne almayan fiiller edilgen yapılamaz.",
  testIntro:
    "Bu test, **Etken ve Edilgen Yapı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "81-1",
        title: "Etken ve Edilgen Yapı",
        titleEn: "Active vs Passive Voice",
        paragraphs: [
          "Etken cümlede **fail öznedir**: **\\The chef cooked the meal.\\** Edilgende **nesne özne olur**: **\\The meal was cooked by the chef.\\**",
          "Bilim ve resmi metinlerde edilgen yaygındır çünkü süreç önemlidir, fail değil. Haberlerde «polis tutukladı» yerine «tutuklandı» benzeri.",
          "Aynı cümleyi etken ve edilgene çevirirken zaman ve **\\be\\** biçimine dikkat et; fiil her zaman **\\V3\\** olur.",
          "Bir olayı etken yaz, ardından edilgen karşılığını ekle; **\\by\\** ile faili belirt veya at.",
        ],
        examplesTitle: "Etken ve edilgen",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Someone \\stole\\ my wallet.",
            tr: "Birisi cüzdanımı çaldı.",
            note: "etken",
          },
          {
            en: "My wallet \\was stolen\\.",
            tr: "Cüzdanım çalındı.",
            note: "edilgen",
          },
          {
            en: "They \\are building\\ a new hospital.",
            tr: "Yeni bir hastane inşa ediyorlar.",
            note: "continuous active",
          },
          {
            en: "A new hospital \\is being built\\.",
            tr: "Yeni bir hastane inşa ediliyor.",
            note: "continuous passive",
          },
          {
            en: "The company \\employs\\ 200 people.",
            tr: "Şirket 200 kişi istihdam ediyor.",
            note: "etken",
          },
          {
            en: "200 people \\are employed\\ by the company.",
            tr: "200 kişi şirket tarafından istihdam ediliyor.",
            note: "by",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "81-mc-1",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"They are building a new hospital." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bir hastane inşa ediyorlar.",
        "Cüzdanım çalındı.",
        "Birisi cüzdanımı çaldı.",
        "200 kişi şirket tarafından istihdam ediliyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yeni bir hastane inşa ediyorlar.**",
      speakText: "They are building a new hospital.",
    },
    {
      id: "81-mc-2",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ a new hospital.** ("Yeni bir hastane inşa ediyorlar.")',
      options: ["am building", "are build", "are building", "are builds"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **are building**: They are building a new hospital. (continuous active)",
      speakText: "They are building a new hospital.",
    },
    {
      id: "81-mc-3",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"The company employs 200 people." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cüzdanım çalındı.",
        "Şirket 200 kişi istihdam ediyor.",
        "Birisi cüzdanımı çaldı.",
        "Yeni bir hastane inşa ediyorlar.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Şirket 200 kişi istihdam ediyor.**",
      speakText: "The company employs 200 people.",
    },
    {
      id: "81-mc-4",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"200 people are employed by the company." ifadesinin Türkçesi hangisidir?',
      options: [
        "200 kişi şirket tarafından istihdam ediliyor.",
        "Cüzdanım çalındı.",
        "Birisi cüzdanımı çaldı.",
        "Yeni bir hastane inşa ediliyor.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **200 kişi şirket tarafından istihdam ediliyor.**",
      speakText: "200 people are employed by the company.",
    },
    {
      id: "81-mc-5",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"My wallet was stolen." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bir hastane inşa ediliyor.",
        "Cüzdanım çalındı.",
        "Yeni bir hastane inşa ediyorlar.",
        "Şirket 200 kişi istihdam ediyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Cüzdanım çalındı.**",
      speakText: "My wallet was stolen.",
    },
    {
      id: "81-mc-6",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"A new hospital is being built." ifadesinin Türkçesi hangisidir?',
      options: [
        "Birisi cüzdanımı çaldı.",
        "Şirket 200 kişi istihdam ediyor.",
        "Yeni bir hastane inşa ediliyor.",
        "200 kişi şirket tarafından istihdam ediliyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yeni bir hastane inşa ediliyor.**",
      speakText: "A new hospital is being built.",
    },
    {
      id: "81-mc-7",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **My wallet _____.** ("Cüzdanım çalındı.")',
      options: ["was stolen", "was stole", "was steal", "was steals"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was stolen**: My wallet was stolen. (edilgen)",
      speakText: "My wallet was stolen.",
    },
    {
      id: "81-mc-8",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"Cüzdanım çalındı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "My wallet was stolen.",
        "My wallet was stole.",
        "My wallet was steal.",
        "200 people are employed by the company.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **My wallet was stolen.** (edilgen)",
    },
    {
      id: "81-mc-9",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **A new hospital _____.** ("Yeni bir hastane inşa ediliyor.")',
      options: [
        "is being built",
        "am being built",
        "is being builds",
        "is being build",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is being built**: A new hospital is being built. (continuous passive)",
      speakText: "A new hospital is being built.",
    },
    {
      id: "81-mc-10",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"Someone stole my wallet." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bir hastane inşa ediliyor.",
        "Şirket 200 kişi istihdam ediyor.",
        "200 kişi şirket tarafından istihdam ediliyor.",
        "Birisi cüzdanımı çaldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Birisi cüzdanımı çaldı.**",
      speakText: "Someone stole my wallet.",
    },
    {
      id: "81-mc-11",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"200 kişi şirket tarafından istihdam ediliyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "200 people am employed by the company.",
        "200 people is employed by the company.",
        "Someone stole my wallet.",
        "200 people are employed by the company.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **200 people are employed by the company.** (by)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "81-fb-1",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Someone _____ (steal) my wallet.** ("Birisi cüzdanımı çaldı.")',
      answer: "stole",
      acceptedAnswers: ["stole"],
      explanation: "Doğru cevap **stole**: Someone stole my wallet. (etken)",
      speakText: "Someone stole my wallet.",
    },
    {
      id: "81-fb-2",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (build) a new hospital.** ("Yeni bir hastane inşa ediyorlar.")',
      answer: "are building",
      acceptedAnswers: ["are building"],
      explanation:
        "Doğru cevap **are building**: They are building a new hospital. (continuous active)",
      speakText: "They are building a new hospital.",
    },
    {
      id: "81-fb-3",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **200 people _____ by the company.** ("200 kişi şirket tarafından istihdam ediliyor.")',
      answer: "are employed",
      acceptedAnswers: ["are employed"],
      explanation:
        "Doğru cevap **are employed**: 200 people are employed by the company. (by)",
      speakText: "200 people are employed by the company.",
    },
    {
      id: "81-fb-4",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **My wallet _____ (steal).** ("Cüzdanım çalındı.")',
      answer: "was stolen",
      acceptedAnswers: ["was stolen"],
      explanation:
        "Doğru cevap **was stolen**: My wallet was stolen. (edilgen)",
      speakText: "My wallet was stolen.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "81-tf-1",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"A new hospital is being build." cümlesi ("Yeni bir hastane inşa ediliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **is being build** yerine **is being built** gelmeli: A new hospital is being built.",
    },
    {
      id: "81-tf-2",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"My wallet was stolen." cümlesi ("Cüzdanım çalındı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **My wallet was stolen.** (edilgen)",
      speakText: "My wallet was stolen.",
    },
    {
      id: "81-tf-3",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"My wallet was stole." cümlesi ("Cüzdanım çalındı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was stole** yerine **was stolen** gelmeli: My wallet was stolen.",
    },
    {
      id: "81-tf-4",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"A new hospital is being built." cümlesi ("Yeni bir hastane inşa ediliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **A new hospital is being built.** (continuous passive)",
      speakText: "A new hospital is being built.",
    },
    {
      id: "81-tf-5",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"They are build a new hospital." cümlesi ("Yeni bir hastane inşa ediyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are build** yerine **are building** gelmeli: They are building a new hospital.",
    },
    {
      id: "81-tf-6",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"200 people are employed by the company." cümlesi ("200 kişi şirket tarafından istihdam ediliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **200 people are employed by the company.** (by)",
      speakText: "200 people are employed by the company.",
    },
    {
      id: "81-tf-7",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"Someone stole my wallet." cümlesi ("Birisi cüzdanımı çaldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Someone stole my wallet.** (etken)",
      speakText: "Someone stole my wallet.",
    },
    {
      id: "81-tf-8",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"The company employs 200 people." cümlesi ("Şirket 200 kişi istihdam ediyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The company employs 200 people.** (etken)",
      speakText: "The company employs 200 people.",
    },
  ],
  exercisesMatching: [
    {
      id: "81-match-1",
      subtopicId: "81-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
      ],
    },
    {
      id: "81-match-2",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
      ],
    },
    {
      id: "81-match-3",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
      ],
    },
    {
      id: "81-match-4",
      subtopicId: "81-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
      ],
    },
    {
      id: "81-match-5",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
      ],
    },
    {
      id: "81-match-6",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
      ],
    },
    {
      id: "81-match-7",
      subtopicId: "81-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
      ],
    },
    {
      id: "81-match-8",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
      ],
    },
    {
      id: "81-match-9",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
      ],
    },
    {
      id: "81-match-10",
      subtopicId: "81-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
      ],
    },
    {
      id: "81-match-11",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
      ],
    },
    {
      id: "81-match-12",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
      ],
    },
    {
      id: "81-match-13",
      subtopicId: "81-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
      ],
    },
    {
      id: "81-match-14",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
        {
          left: "A new hospital is being built.",
          right: "Yeni bir hastane inşa ediliyor.",
        },
        {
          left: "Someone stole my wallet.",
          right: "Birisi cüzdanımı çaldı.",
        },
      ],
    },
    {
      id: "81-match-15",
      subtopicId: "81-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The company employs 200 people.",
          right: "Şirket 200 kişi istihdam ediyor.",
        },
        {
          left: "200 people are employed by the company.",
          right: "200 kişi şirket tarafından istihdam ediliyor.",
        },
        {
          left: "My wallet was stolen.",
          right: "Cüzdanım çalındı.",
        },
        {
          left: "They are building a new hospital.",
          right: "Yeni bir hastane inşa ediyorlar.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "81-listen-1",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They are building a new hospital.",
      answer: "They are building a new hospital.",
      acceptedAnswers: [
        "They are building a new hospital.",
        "They are building a new hospital",
        "They're building a new hospital.",
        "They're building a new hospital",
      ],
      explanation:
        'Duyulan cümle: **They are building a new hospital.** ("Yeni bir hastane inşa ediyorlar.")',
    },
    {
      id: "81-listen-2",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Someone stole my wallet.",
      answer: "Someone stole my wallet.",
      acceptedAnswers: ["Someone stole my wallet.", "Someone stole my wallet"],
      explanation:
        'Duyulan cümle: **Someone stole my wallet.** ("Birisi cüzdanımı çaldı.")',
    },
    {
      id: "81-listen-3",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "A new hospital is being built.",
      answer: "A new hospital is being built.",
      acceptedAnswers: [
        "A new hospital is being built.",
        "A new hospital is being built",
      ],
      explanation:
        'Duyulan cümle: **A new hospital is being built.** ("Yeni bir hastane inşa ediliyor.")',
    },
    {
      id: "81-listen-4",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The company employs 200 people.",
      answer: "The company employs 200 people.",
      acceptedAnswers: [
        "The company employs 200 people.",
        "The company employs 200 people",
      ],
      explanation:
        'Duyulan cümle: **The company employs 200 people.** ("Şirket 200 kişi istihdam ediyor.")',
    },
  ],
  test: [
    {
      id: "test-81-mc-1",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir hastane inşa ediliyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "A new hospital is being built.",
        "A new hospital is being build.",
        "My wallet was stolen.",
        "A new hospital is being builds.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **A new hospital is being built.** (continuous passive)",
    },
    {
      id: "test-81-mc-2",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **200 people _____ by the company.** ("200 kişi şirket tarafından istihdam ediliyor.")',
      options: ["am employed", "be employed", "is employed", "are employed"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **are employed**: 200 people are employed by the company. (by)",
      speakText: "200 people are employed by the company.",
    },
    {
      id: "test-81-mc-3",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"Birisi cüzdanımı çaldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Someone stealed my wallet.",
        "Someone stole my wallet.",
        "200 people are employed by the company.",
        "Someone stolen my wallet.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Someone stole my wallet.** (etken)",
    },
    {
      id: "test-81-mc-4",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Someone _____ my wallet.** ("Birisi cüzdanımı çaldı.")',
      options: ["stealed", "stolen", "stealing", "stole"],
      correctIndex: 3,
      explanation: "Doğru cevap **stole**: Someone stole my wallet. (etken)",
      speakText: "Someone stole my wallet.",
    },
    {
      id: "test-81-mc-5",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir hastane inşa ediyorlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They are build a new hospital.",
        "They are building a new hospital.",
        "Someone stole my wallet.",
        "They are builds a new hospital.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They are building a new hospital.** (continuous active)",
    },
    {
      id: "test-81-fb-1",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The company _____ 200 people.** ("Şirket 200 kişi istihdam ediyor.")',
      answer: "employs",
      acceptedAnswers: ["employs"],
      explanation:
        "Doğru cevap **employs**: The company employs 200 people. (etken)",
      speakText: "The company employs 200 people.",
    },
    {
      id: "test-81-fb-2",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **A new hospital _____ (build).** ("Yeni bir hastane inşa ediliyor.")',
      answer: "is being built",
      acceptedAnswers: ["is being built"],
      explanation:
        "Doğru cevap **is being built**: A new hospital is being built. (continuous passive)",
      speakText: "A new hospital is being built.",
    },
    {
      id: "test-81-tf-1",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"They are building a new hospital." cümlesi ("Yeni bir hastane inşa ediyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They are building a new hospital.** (continuous active)",
      speakText: "They are building a new hospital.",
    },
    {
      id: "test-81-tf-2",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"200 people am employed by the company." cümlesi ("200 kişi şirket tarafından istihdam ediliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am employed** yerine **are employed** gelmeli: 200 people are employed by the company.",
    },
    {
      id: "test-81-tf-3",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"Someone stealed my wallet." cümlesi ("Birisi cüzdanımı çaldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **stealed** yerine **stole** gelmeli: Someone stole my wallet.",
    },
    {
      id: "test-81-listen-1",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "200 people are employed by the company.",
      answer: "200 people are employed by the company.",
      acceptedAnswers: [
        "200 people are employed by the company.",
        "200 people are employed by the company",
      ],
      explanation:
        'Duyulan cümle: **200 people are employed by the company.** ("200 kişi şirket tarafından istihdam ediliyor.")',
    },
    {
      id: "test-81-listen-2",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "My wallet was stolen.",
      answer: "My wallet was stolen.",
      acceptedAnswers: ["My wallet was stolen.", "My wallet was stolen"],
      explanation:
        'Duyulan cümle: **My wallet was stolen.** ("Cüzdanım çalındı.")',
    },
  ],
};
