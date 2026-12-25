import type { TopicContent } from "@/data/grammar/types";

export const topicContent90: TopicContent = {
  topicId: "90",
  level: "B1",
  title: "Yaptırma ve İzin Yapıları",
  titleEng: "Make / Let / Allow",
  titleEx: "Make, Let, Allow, Be Allowed To",
  intro:
    "**\\Make\\** zorlamayı, **\\let\\** izin vermeyi anlatır ve ikisinden sonra da fiil yalın gelir: **\\They made me wait.\\**, **\\She let me go.\\** **\\Allow\\** aynı izin anlamını taşır ama **\\to\\** ister: **\\They allowed me to leave.\\** Kişi izin alan tarafsa **\\be allowed to\\** kullanılır: **\\We are allowed to use phones.\\** **\\Make\\** edilgen olduğunda **\\to\\** geri gelir: **\\I was made to wait.\\**",
  testIntro:
    "Bu test, **Yaptırma ve İzin Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **13 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (3), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "90-1",
        title: "Yaptırma ve İzin Yapıları",
        titleEn: "Make / Let / Allow",
        paragraphs: [
          "**\\Make\\** + nesne + **\\V1\\** (yargı olmadan zorla): **\\They made him apologise.\\** **\\Let\\** + nesne + **\\V1\\** (izin): **\\Let me help.\\**",
          "**\\Allow\\** + nesne + **\\to\\**: **\\She allowed him to go.\\** Pasif: **\\He is allowed to drive.\\**",
          "**\\Make\\** / **\\let\\** sonrası **\\to\\** yok; **\\allow\\** sonrası **\\to\\** zorunludur.",
          "Okul veya iş kurallarını üç cümlede **\\allow\\** ve **\\be allowed to\\** ile anlat.",
        ],
        examplesTitle: "Yaptırma ve izin",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The boss \\made\\ us \\work\\ late.",
            tr: "Patron geç saate çalışmaya zorladı.",
            note: "make + V1",
          },
          {
            en: "\\Let\\ me \\explain\\.",
            tr: "Açıklamama izin ver.",
            note: "let + V1",
          },
          {
            en: "They \\don't allow\\ smoking here.",
            tr: "Burada sigara içmeye izin vermiyorlar.",
            note: "allow + -ing",
          },
          {
            en: "Teenagers \\are not allowed to\\ drive alone.",
            tr: "Gençlere tek başına araba kullanma izni yok.",
            note: "be allowed to",
          },
          {
            en: "She \\let\\ the children \\stay\\ up.",
            tr: "Çocukların geç yatmasına izin verdi.",
            note: "let",
          },
          {
            en: "Rain \\made\\ us \\cancel\\ the trip.",
            tr: "Yağmur geziyi iptal etmeye zorladı.",
            note: "make",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "90-mc-1",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur geziyi iptal etmeye zorladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Rain making us cancel the trip.",
        "Let me explain.",
        "Rain maked us cancel the trip.",
        "Rain made us cancel the trip.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Rain made us cancel the trip.** (make)",
    },
    {
      id: "90-mc-2",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Let me explain." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gençlere tek başına araba kullanma izni yok.",
        "Çocukların geç yatmasına izin verdi.",
        "Patron geç saate çalışmaya zorladı.",
        "Açıklamama izin ver.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Açıklamama izin ver.**",
      speakText: "Let me explain.",
    },
    {
      id: "90-mc-3",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Rain _____ us cancel the trip.** ("Yağmur geziyi iptal etmeye zorladı.")',
      options: ["maked", "make", "making", "made"],
      correctIndex: 3,
      explanation: "Doğru cevap **made**: Rain made us cancel the trip. (make)",
      speakText: "Rain made us cancel the trip.",
    },
    {
      id: "90-mc-4",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Rain made us cancel the trip." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur geziyi iptal etmeye zorladı.",
        "Açıklamama izin ver.",
        "Gençlere tek başına araba kullanma izni yok.",
        "Patron geç saate çalışmaya zorladı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yağmur geziyi iptal etmeye zorladı.**",
      speakText: "Rain made us cancel the trip.",
    },
    {
      id: "90-mc-5",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"She let the children stay up." ifadesinin Türkçesi hangisidir?',
      options: [
        "Açıklamama izin ver.",
        "Çocukların geç yatmasına izin verdi.",
        "Patron geç saate çalışmaya zorladı.",
        "Yağmur geziyi iptal etmeye zorladı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Çocukların geç yatmasına izin verdi.**",
      speakText: "She let the children stay up.",
    },
    {
      id: "90-mc-6",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The boss _____ us work late.** ("Patron geç saate çalışmaya zorladı.")',
      options: ["make", "maked", "made", "making"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **made**: The boss made us work late. (make + V1)",
      speakText: "The boss made us work late.",
    },
    {
      id: "90-mc-7",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"The boss made us work late." ifadesinin Türkçesi hangisidir?',
      options: [
        "Açıklamama izin ver.",
        "Patron geç saate çalışmaya zorladı.",
        "Burada sigara içmeye izin vermiyorlar.",
        "Çocukların geç yatmasına izin verdi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Patron geç saate çalışmaya zorladı.**",
      speakText: "The boss made us work late.",
    },
    {
      id: "90-mc-8",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        '"Teenagers are not allowed to drive alone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gençlere tek başına araba kullanma izni yok.",
        "Patron geç saate çalışmaya zorladı.",
        "Burada sigara içmeye izin vermiyorlar.",
        "Açıklamama izin ver.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Gençlere tek başına araba kullanma izni yok.**",
      speakText: "Teenagers are not allowed to drive alone.",
    },
    {
      id: "90-mc-9",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ smoking here.** ("Burada sigara içmeye izin vermiyorlar.")',
      options: [
        "don't allow",
        "don't allows",
        "don't allowed",
        "don't allowing",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **don't allow**: They don't allow smoking here. (allow + -ing)",
      speakText: "They don't allow smoking here.",
    },
    {
      id: "90-mc-10",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Teenagers _____ drive alone.** ("Gençlere tek başına araba kullanma izni yok.")',
      options: [
        "are not allowing to",
        "is not allowed to",
        "am not allowed to",
        "are not allowed to",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **are not allowed to**: Teenagers are not allowed to drive alone. (be allowed to)",
      speakText: "Teenagers are not allowed to drive alone.",
    },
    {
      id: "90-mc-11",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        '"They don\'t allow smoking here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gençlere tek başına araba kullanma izni yok.",
        "Çocukların geç yatmasına izin verdi.",
        "Burada sigara içmeye izin vermiyorlar.",
        "Açıklamama izin ver.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Burada sigara içmeye izin vermiyorlar.**",
      speakText: "They don't allow smoking here.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "90-fb-1",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (allow) smoking here.** ("Burada sigara içmeye izin vermiyorlar.")',
      answer: "don't allow",
      acceptedAnswers: ["don't allow", "do not allow"],
      explanation:
        "Doğru cevap **don't allow**: They don't allow smoking here. (allow + -ing)",
      speakText: "They don't allow smoking here.",
    },
    {
      id: "90-fb-2",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **Let me _____.** ("Açıklamama izin ver.")',
      answer: "explain",
      acceptedAnswers: ["explain"],
      explanation: "Doğru cevap **explain**: Let me explain. (let + V1)",
      speakText: "Let me explain.",
    },
    {
      id: "90-fb-3",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She let the children _____ up.** ("Çocukların geç yatmasına izin verdi.")',
      answer: "stay",
      acceptedAnswers: ["stay"],
      explanation: "Doğru cevap **stay**: She let the children stay up. (let)",
      speakText: "She let the children stay up.",
    },
    {
      id: "90-fb-4",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Rain _____ (make) us cancel the trip.** ("Yağmur geziyi iptal etmeye zorladı.")',
      answer: "made",
      acceptedAnswers: ["made"],
      explanation: "Doğru cevap **made**: Rain made us cancel the trip. (make)",
      speakText: "Rain made us cancel the trip.",
    },
    {
      id: "90-fb-5",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ the children stay up.** ("Çocukların geç yatmasına izin verdi.")',
      answer: "let",
      acceptedAnswers: ["let"],
      explanation: "Doğru cevap **let**: She let the children stay up. (let)",
      speakText: "She let the children stay up.",
    },
    {
      id: "90-fb-6",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The boss made us _____ late.** ("Patron geç saate çalışmaya zorladı.")',
      answer: "work",
      acceptedAnswers: ["work"],
      explanation:
        "Doğru cevap **work**: The boss made us work late. (make + V1)",
      speakText: "The boss made us work late.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "90-tf-1",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Rain made us cancel the trip." cümlesi ("Yağmur geziyi iptal etmeye zorladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Rain made us cancel the trip.** (make)",
      speakText: "Rain made us cancel the trip.",
    },
    {
      id: "90-tf-2",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Rain maked us cancel the trip." cümlesi ("Yağmur geziyi iptal etmeye zorladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **maked** yerine **made** gelmeli: Rain made us cancel the trip.",
    },
    {
      id: "90-tf-3",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"She let the children stay up." cümlesi ("Çocukların geç yatmasına izin verdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She let the children stay up.** (let)",
      speakText: "She let the children stay up.",
    },
    {
      id: "90-tf-4",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Teenagers am not allowed to drive alone." cümlesi ("Gençlere tek başına araba kullanma izni yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am not allowed to** yerine **are not allowed to** gelmeli: Teenagers are not allowed to drive alone.",
    },
    {
      id: "90-tf-5",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Letting me explain." cümlesi ("Açıklamama izin ver.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Letting** yerine **Let** gelmeli: Let me explain.",
    },
    {
      id: "90-tf-6",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Let me explain." cümlesi ("Açıklamama izin ver.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Let me explain.** (let + V1)",
      speakText: "Let me explain.",
    },
    {
      id: "90-tf-7",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"The boss maked us work late." cümlesi ("Patron geç saate çalışmaya zorladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **maked** yerine **made** gelmeli: The boss made us work late.",
    },
    {
      id: "90-tf-8",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"They don\'t allows smoking here." cümlesi ("Burada sigara içmeye izin vermiyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't allows** yerine **don't allow** gelmeli: They don't allow smoking here.",
    },
  ],
  exercisesMatching: [
    {
      id: "90-match-1",
      subtopicId: "90-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
      ],
    },
    {
      id: "90-match-2",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
      ],
    },
    {
      id: "90-match-3",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
      ],
    },
    {
      id: "90-match-4",
      subtopicId: "90-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
      ],
    },
    {
      id: "90-match-5",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
      ],
    },
    {
      id: "90-match-6",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
      ],
    },
    {
      id: "90-match-7",
      subtopicId: "90-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
      ],
    },
    {
      id: "90-match-8",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
      ],
    },
    {
      id: "90-match-9",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
      ],
    },
    {
      id: "90-match-10",
      subtopicId: "90-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
      ],
    },
    {
      id: "90-match-11",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
      ],
    },
    {
      id: "90-match-12",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
      ],
    },
    {
      id: "90-match-13",
      subtopicId: "90-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
      ],
    },
    {
      id: "90-match-14",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Rain made us cancel the trip.",
          right: "Yağmur geziyi iptal etmeye zorladı.",
        },
        {
          left: "They don't allow smoking here.",
          right: "Burada sigara içmeye izin vermiyorlar.",
        },
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
      ],
    },
    {
      id: "90-match-15",
      subtopicId: "90-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Teenagers are not allowed to drive alone.",
          right: "Gençlere tek başına araba kullanma izni yok.",
        },
        {
          left: "The boss made us work late.",
          right: "Patron geç saate çalışmaya zorladı.",
        },
        {
          left: "Let me explain.",
          right: "Açıklamama izin ver.",
        },
        {
          left: "She let the children stay up.",
          right: "Çocukların geç yatmasına izin verdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "90-cw-1",
      subtopicId: "90-1",
      type: "crossword",
      rows: 6,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The boss made us _____ late. ("Patron geç saate çalışmaya zorladı.")',
          answer: "WORK",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ me explain. ("Açıklamama izin ver.")',
          answer: "LET",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Let me _____. ("Açıklamama izin ver.")',
          answer: "EXPLAIN",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The boss _____ (make) us work late. ("Patron geç saate çalışmaya zorladı.")',
          answer: "MADE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'She let the children _____ up. ("Çocukların geç yatmasına izin verdi.")',
          answer: "STAY",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'Rain made us _____ the trip. ("Yağmur geziyi iptal etmeye zorladı.")',
          answer: "CANCEL",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "90-listen-1",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Teenagers are not allowed to drive alone.",
      answer: "Teenagers are not allowed to drive alone.",
      acceptedAnswers: [
        "Teenagers are not allowed to drive alone.",
        "Teenagers are not allowed to drive alone",
        "Teenagers aren't allowed to drive alone.",
        "Teenagers aren't allowed to drive alone",
      ],
      explanation:
        'Duyulan cümle: **Teenagers are not allowed to drive alone.** ("Gençlere tek başına araba kullanma izni yok.")',
    },
    {
      id: "90-listen-2",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The boss made us work late.",
      answer: "The boss made us work late.",
      acceptedAnswers: [
        "The boss made us work late.",
        "The boss made us work late",
      ],
      explanation:
        'Duyulan cümle: **The boss made us work late.** ("Patron geç saate çalışmaya zorladı.")',
    },
    {
      id: "90-listen-3",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Let me explain.",
      answer: "Let me explain.",
      acceptedAnswers: ["Let me explain.", "Let me explain"],
      explanation:
        'Duyulan cümle: **Let me explain.** ("Açıklamama izin ver.")',
    },
    {
      id: "90-listen-4",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She let the children stay up.",
      answer: "She let the children stay up.",
      acceptedAnswers: [
        "She let the children stay up.",
        "She let the children stay up",
      ],
      explanation:
        'Duyulan cümle: **She let the children stay up.** ("Çocukların geç yatmasına izin verdi.")',
    },
  ],
  test: [
    {
      id: "test-90-mc-1",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ me explain.** ("Açıklamama izin ver.")',
      options: ["Lets", "To let", "Letting", "Let"],
      correctIndex: 3,
      explanation: "Doğru cevap **Let**: Let me explain. (let + V1)",
      speakText: "Let me explain.",
    },
    {
      id: "test-90-mc-2",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        '"Gençlere tek başına araba kullanma izni yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The boss made us work late.",
        "Teenagers are not allowed to drive alone.",
        "Teenagers am not allowed to drive alone.",
        "Teenagers are not allowing to drive alone.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Teenagers are not allowed to drive alone.** (be allowed to)",
    },
    {
      id: "test-90-mc-3",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        '"Burada sigara içmeye izin vermiyorlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They don't allows smoking here.",
        "The boss made us work late.",
        "They don't allow smoking here.",
        "They don't allowing smoking here.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They don't allow smoking here.** (allow + -ing)",
    },
    {
      id: "test-90-mc-4",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        '"Patron geç saate çalışmaya zorladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Let me explain.",
        "The boss making us work late.",
        "The boss maked us work late.",
        "The boss made us work late.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **The boss made us work late.** (make + V1)",
    },
    {
      id: "test-90-mc-5",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Açıklamama izin ver." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She let the children stay up.",
        "Letting me explain.",
        "Let me explain.",
        "Lets me explain.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Let me explain.** (let + V1)",
    },
    {
      id: "test-90-fb-1",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ me explain.** ("Açıklamama izin ver.")',
      answer: "Let",
      acceptedAnswers: ["Let"],
      explanation: "Doğru cevap **Let**: Let me explain. (let + V1)",
      speakText: "Let me explain.",
    },
    {
      id: "test-90-fb-2",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The boss _____ (make) us work late.** ("Patron geç saate çalışmaya zorladı.")',
      answer: "made",
      acceptedAnswers: ["made"],
      explanation:
        "Doğru cevap **made**: The boss made us work late. (make + V1)",
      speakText: "The boss made us work late.",
    },
    {
      id: "test-90-fb-3",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Rain made us _____ the trip.** ("Yağmur geziyi iptal etmeye zorladı.")',
      answer: "cancel",
      acceptedAnswers: ["cancel"],
      explanation:
        "Doğru cevap **cancel**: Rain made us cancel the trip. (make)",
      speakText: "Rain made us cancel the trip.",
    },
    {
      id: "test-90-tf-1",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Teenagers are not allowed to drive alone." cümlesi ("Gençlere tek başına araba kullanma izni yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Teenagers are not allowed to drive alone.** (be allowed to)",
      speakText: "Teenagers are not allowed to drive alone.",
    },
    {
      id: "test-90-tf-2",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"They don\'t allow smoking here." cümlesi ("Burada sigara içmeye izin vermiyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They don't allow smoking here.** (allow + -ing)",
      speakText: "They don't allow smoking here.",
    },
    {
      id: "test-90-tf-3",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"The boss made us work late." cümlesi ("Patron geç saate çalışmaya zorladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The boss made us work late.** (make + V1)",
      speakText: "The boss made us work late.",
    },
    {
      id: "test-90-listen-1",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Rain made us cancel the trip.",
      answer: "Rain made us cancel the trip.",
      acceptedAnswers: [
        "Rain made us cancel the trip.",
        "Rain made us cancel the trip",
      ],
      explanation:
        'Duyulan cümle: **Rain made us cancel the trip.** ("Yağmur geziyi iptal etmeye zorladı.")',
    },
    {
      id: "test-90-listen-2",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They don't allow smoking here.",
      answer: "They don't allow smoking here.",
      acceptedAnswers: [
        "They don't allow smoking here.",
        "They don't allow smoking here",
        "They do not allow smoking here.",
        "They do not allow smoking here",
      ],
      explanation:
        'Duyulan cümle: **They don\'t allow smoking here.** ("Burada sigara içmeye izin vermiyorlar.")',
    },
  ],
};
