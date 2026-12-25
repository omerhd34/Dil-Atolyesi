import type { TopicContent } from "@/data/grammar/types";

export const topicContent167: TopicContent = {
  topicId: "167",
  level: "C1",
  title: "İleri Ellipsis ve Substitution",
  titleEng: "Advanced Ellipsis and Substitution",
  titleEx: "Ellipsis, Substitution, Pro-Forms",
  intro:
    "**Ellipsis** anlaşılan kısmı tamamen atar, **substitution** ise yerine kısa bir kelime koyar. **\\She wanted to come but couldn't.\\** cümlesinde fiil atılmış, **\\I need a pen; do you have one?\\** cümlesinde ismin yerini **\\one\\** almıştır. **\\So\\**, **\\not\\**, **\\do so\\** ve **\\the same\\** de bu işi görür: **\\I hope not.\\** Hangi parçanın atılabileceğini, okurun onu geri bulup bulamayacağı belirler.",
  testIntro:
    "Bu test, **İleri Ellipsis ve Substitution** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "167-1",
        title: "İleri Ellipsis ve Substitution",
        titleEn: "Advanced Ellipsis and Substitution",
        paragraphs: [
          "**İleri Ellipsis ve Substitution** (Advanced Ellipsis and Substitution) bağlamda anlaşılan sözcükleri bilinçli atar; **\\Ellipsis\\**, **\\Substitution\\**, **\\Pro-Forms\\** tekrarı azaltır.",
          "**\\Omission\\** cevaplarda tam fiil öbeğini değil yalnızca yardımcıyı bırakır: **\\— Are you ready? — I am.\\** **\\So Do I\\** önceki cümleye katılımı kısaltır.",
          "**\\Auxiliary Ellipsis\\** koordinasyonda tekrar eden yardımcıyı düşürür: **\\She can swim and he can too.\\** Anlam kaybı olmamalıdır.",
          "Kısa diyalog yaz: üç cümlede **\\Ellipsis\\** kullan; atlanan parçayı Türkçe çeviride parantezle göster.",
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
            en: "— Will you join us? — I will.",
            tr: "— Bize katılır mısın? — Katılırım.",
            note: "verbal ellipsis",
          },
          {
            en: "Some prefer tea; others, coffee.",
            tr: "Kimileri çay; diğerleri kahve sever.",
            note: "nominal ellipsis",
          },
          {
            en: "He didn't pass, but she \\did\\.",
            tr: "O geçemedi ama o (geçti).",
            note: "did = passed yerine",
          },
          {
            en: "She bought a new laptop, and he did too.",
            tr: "Yeni bir dizüstü aldı, o da aldı.",
            note: "did = pro-form",
          },
          {
            en: "If you need one, take one from the shelf.",
            tr: "İhtiyacın varsa raftan bir tane al.",
            note: "Pro-Forms",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "167-mc-1",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"He didn\'t pass, but she did." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kimileri çay; diğerleri kahve sever.",
        "İhtiyacın varsa raftan bir tane al.",
        "Yeni bir dizüstü aldı, o da aldı.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **O geçemedi ama o (geçti).**",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "167-mc-2",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"If you need one, take one from the shelf." ifadesinin Türkçesi hangisidir?',
      options: [
        "O geçemedi ama o (geçti).",
        "Yeni bir dizüstü aldı, o da aldı.",
        "İhtiyacın varsa raftan bir tane al.",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İhtiyacın varsa raftan bir tane al.**",
      speakText: "If you need one, take one from the shelf.",
    },
    {
      id: "167-mc-3",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ a new laptop, and he did too.** ("Yeni bir dizüstü aldı, o da aldı.")',
      options: ["buy", "bought", "buyed", "buying"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **bought**: She bought a new laptop, and he did too. (did = pro-form)",
      speakText: "She bought a new laptop, and he did too.",
    },
    {
      id: "167-mc-4",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Some prefer tea; others, coffee." ifadesinin Türkçesi hangisidir?',
      options: [
        "İhtiyacın varsa raftan bir tane al.",
        "O geçemedi ama o (geçti).",
        "Yeni bir dizüstü aldı, o da aldı.",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kimileri çay; diğerleri kahve sever.**",
      speakText: "Some prefer tea; others, coffee.",
    },
    {
      id: "167-mc-5",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacın varsa raftan bir tane al." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If you needing one, take one from the shelf.",
        "He didn't pass, but she did.",
        "If you needs one, take one from the shelf.",
        "If you need one, take one from the shelf.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **If you need one, take one from the shelf.** (Pro-Forms)",
    },
    {
      id: "167-mc-6",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir dizüstü aldı, o da aldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She bought a new laptop, and he did too.",
        "If you need one, take one from the shelf.",
        "She buyed a new laptop, and he did too.",
        "She buying a new laptop, and he did too.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She bought a new laptop, and he did too.** (did = pro-form)",
    },
    {
      id: "167-mc-7",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"She bought a new laptop, and he did too." ifadesinin Türkçesi hangisidir?',
      options: [
        "O geçemedi ama o (geçti).",
        "Yeni bir dizüstü aldı, o da aldı.",
        "İhtiyacın varsa raftan bir tane al.",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yeni bir dizüstü aldı, o da aldı.**",
      speakText: "She bought a new laptop, and he did too.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "167-fb-1",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Some _____ tea; others, coffee.** ("Kimileri çay; diğerleri kahve sever.")',
      answer: "prefer",
      acceptedAnswers: ["prefer"],
      explanation:
        "Doğru cevap **prefer**: Some prefer tea; others, coffee. (nominal ellipsis)",
      speakText: "Some prefer tea; others, coffee.",
    },
    {
      id: "167-fb-2",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He didn\'t pass, but she _____.** ("O geçemedi ama o (geçti).")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation:
        "Doğru cevap **did**: He didn't pass, but she did. (did = passed yerine)",
      speakText: "He didn't pass, but she did.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "167-tf-1",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"If you need one, take one from the shelf." cümlesi ("İhtiyacın varsa raftan bir tane al.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If you need one, take one from the shelf.** (Pro-Forms)",
      speakText: "If you need one, take one from the shelf.",
    },
    {
      id: "167-tf-2",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"She buyed a new laptop, and he did too." cümlesi ("Yeni bir dizüstü aldı, o da aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **buyed** yerine **bought** gelmeli: She bought a new laptop, and he did too.",
    },
    {
      id: "167-tf-3",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she does." cümlesi ("O geçemedi ama o (geçti).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: He didn't pass, but she did.",
    },
    {
      id: "167-tf-4",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Some prefer tea; others, coffee." cümlesi ("Kimileri çay; diğerleri kahve sever.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Some prefer tea; others, coffee.** (nominal ellipsis)",
      speakText: "Some prefer tea; others, coffee.",
    },
    {
      id: "167-tf-5",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"She bought a new laptop, and he did too." cümlesi ("Yeni bir dizüstü aldı, o da aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She bought a new laptop, and he did too.** (did = pro-form)",
      speakText: "She bought a new laptop, and he did too.",
    },
  ],
  exercisesMatching: [
    {
      id: "167-match-1",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "— Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
      ],
    },
    {
      id: "167-match-2",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "— Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
      ],
    },
    {
      id: "167-match-3",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "— Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
      ],
    },
    {
      id: "167-match-4",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
      ],
    },
    {
      id: "167-match-5",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "— Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "167-cw-1",
      subtopicId: "167-1",
      type: "crossword",
      rows: 4,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She _____ (buy) a new laptop, and he did too. ("Yeni bir dizüstü aldı, o da aldı.")',
          answer: "BOUGHT",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He didn\'t pass, but she _____. ("O geçemedi ama o (geçti).")',
          answer: "DID",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Some _____ tea; others, coffee. ("Kimileri çay; diğerleri kahve sever.")',
          answer: "PREFER",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'If you _____ one, take one from the shelf. ("İhtiyacın varsa raftan bir tane al.")',
          answer: "NEED",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "167-listen-1",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He didn't pass, but she did.",
      answer: "He didn't pass, but she did.",
      acceptedAnswers: [
        "He didn't pass, but she did.",
        "He didn't pass but she did.",
        "He didn't pass, but she did",
        "He did not pass, but she did.",
        "He did not pass but she did.",
        "He did not pass, but she did",
      ],
      explanation:
        'Duyulan cümle: **He didn\'t pass, but she did.** ("O geçemedi ama o (geçti).")',
    },
    {
      id: "167-listen-2",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Some prefer tea; others, coffee.",
      answer: "Some prefer tea; others, coffee.",
      acceptedAnswers: [
        "Some prefer tea; others, coffee.",
        "Some prefer tea others coffee.",
        "Some prefer tea; others, coffee",
      ],
      explanation:
        'Duyulan cümle: **Some prefer tea; others, coffee.** ("Kimileri çay; diğerleri kahve sever.")',
    },
  ],
  test: [
    {
      id: "test-167-mc-1",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If you _____ one, take one from the shelf.** ("İhtiyacın varsa raftan bir tane al.")',
      options: ["needs", "to need", "need", "needing"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **need**: If you need one, take one from the shelf. (Pro-Forms)",
      speakText: "If you need one, take one from the shelf.",
    },
    {
      id: "test-167-mc-2",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He didn\'t pass, but she _____.** ("O geçemedi ama o (geçti).")',
      options: ["was", "do", "did", "does"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **did**: He didn't pass, but she did. (did = passed yerine)",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "test-167-mc-3",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"O geçemedi ama o (geçti)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She bought a new laptop, and he did too.",
        "He didn't pass, but she did.",
        "He didn't pass, but she does.",
        "He didn't pass, but she do.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **He didn't pass, but she did.** (did = passed yerine)",
    },
    {
      id: "test-167-fb-1",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If you _____ one, take one from the shelf.** ("İhtiyacın varsa raftan bir tane al.")',
      answer: "need",
      acceptedAnswers: ["need"],
      explanation:
        "Doğru cevap **need**: If you need one, take one from the shelf. (Pro-Forms)",
      speakText: "If you need one, take one from the shelf.",
    },
    {
      id: "test-167-fb-2",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (buy) a new laptop, and he did too.** ("Yeni bir dizüstü aldı, o da aldı.")',
      answer: "bought",
      acceptedAnswers: ["bought"],
      explanation:
        "Doğru cevap **bought**: She bought a new laptop, and he did too. (did = pro-form)",
      speakText: "She bought a new laptop, and he did too.",
    },
    {
      id: "test-167-tf-1",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"If you needs one, take one from the shelf." cümlesi ("İhtiyacın varsa raftan bir tane al.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needs** yerine **need** gelmeli: If you need one, take one from the shelf.",
    },
    {
      id: "test-167-tf-2",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." cümlesi ("O geçemedi ama o (geçti).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He didn't pass, but she did.** (did = passed yerine)",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "test-167-listen-1",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If you need one, take one from the shelf.",
      answer: "If you need one, take one from the shelf.",
      acceptedAnswers: [
        "If you need one, take one from the shelf.",
        "If you need one take one from the shelf.",
        "If you need one, take one from the shelf",
      ],
      explanation:
        'Duyulan cümle: **If you need one, take one from the shelf.** ("İhtiyacın varsa raftan bir tane al.")',
    },
    {
      id: "test-167-listen-2",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She bought a new laptop, and he did too.",
      answer: "She bought a new laptop, and he did too.",
      acceptedAnswers: [
        "She bought a new laptop, and he did too.",
        "She bought a new laptop and he did too.",
        "She bought a new laptop, and he did too",
      ],
      explanation:
        'Duyulan cümle: **She bought a new laptop, and he did too.** ("Yeni bir dizüstü aldı, o da aldı.")',
    },
  ],
};
