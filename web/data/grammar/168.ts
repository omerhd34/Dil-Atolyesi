import type { TopicContent } from "@/data/grammar/types";

export const topicContent168: TopicContent = {
  topicId: "168",
  level: "C1",
  title: "Dislocation",
  titleEng: "Dislocation",
  titleEx: "Left Dislocation, Right Dislocation, Topic",
  intro:
    "**Dislocation**, bir ögenin cümlenin dışına alınıp yerine zamir bırakılmasıdır. Solda, konuyu baştan duyurur: **\\My brother, he never listens.\\** Sağda, sonradan açıklık getirir: **\\He's a nice guy, your brother.\\** Fronting ile farkı, cümlenin içinde ögeyi karşılayan bir zamirin kalmasıdır. Konuşma dilinde çok doğaldır; resmî yazıda ise genellikle kullanılmaz.",
  testIntro:
    "Bu test, **Dislocation** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "168-1",
        title: "Dislocation",
        titleEn: "Dislocation",
        paragraphs: [
          "**Dislocation** **\\Left Dislocation\\**, **\\Right Dislocation\\**, **\\Topic\\** konuyu cümle dışına taşıyarak akıcı konuşma sağlar.",
          "**\\Left Dislocation\\** konuyu başa, **\\Right Dislocation\\** sona koyar; çekirdek cümlede zamir izi kalır.",
          "**\\Topic\\** ile **\\Focus\\** ayrımı: dislocation konuyu hatırlatır, yüklem yeni bilgi taşır.",
          "Konuşma diyalogu: bir **\\Left Dislocation\\**, bir **\\Right Dislocation\\** cümle kullan.",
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
            en: "That book, I really enjoyed it.",
            tr: "O kitabı gerçekten beğendim.",
            note: "Left Dislocation",
          },
          {
            en: "My brother, he always arrives late.",
            tr: "Kardeşim her zaman geç gelir.",
            note: "Left Dislocation",
          },
          {
            en: "She is brilliant, your sister.",
            tr: "Kız kardeşin çok zeki.",
            note: "Right Dislocation",
          },
          {
            en: "It was a tough match, that game.",
            tr: "O maç zordu.",
            note: "Right Dislocation",
          },
          {
            en: "As for the \\topic\\ of fees, we will decide later.",
            tr: "Ücret konusuna gelince sonra karar vereceğiz.",
            note: "Topic",
          },
          {
            en: "The main \\topic\\ kept shifting during the debate.",
            tr: "Ana konu tartışma boyunca sürekli değişti.",
            note: "Topic",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "168-mc-1",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"She is brilliant, your sister." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ana konu tartışma boyunca sürekli değişti.",
        "Kız kardeşin çok zeki.",
        "Kardeşim her zaman geç gelir.",
        "O kitabı gerçekten beğendim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Kız kardeşin çok zeki.**",
      speakText: "She is brilliant, your sister.",
    },
    {
      id: "168-mc-2",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kız kardeşin çok zeki.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Kardeşim her zaman geç gelir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Ücret konusuna gelince sonra karar vereceğiz.**",
      speakText: "As for the topic of fees, we will decide later.",
    },
    {
      id: "168-mc-3",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ a tough match, that game.** ("O maç zordu.")',
      options: ["been", "be", "were", "was"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was**: It was a tough match, that game. (Right Dislocation)",
      speakText: "It was a tough match, that game.",
    },
    {
      id: "168-mc-4",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"It was a tough match, that game." ifadesinin Türkçesi hangisidir?',
      options: [
        "O maç zordu.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "O kitabı gerçekten beğendim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **O maç zordu.**",
      speakText: "It was a tough match, that game.",
    },
    {
      id: "168-mc-5",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt: '"O maç zordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It were a tough match, that game.",
        "The main topic kept shifting during the debate.",
        "It was a tough match, that game.",
        "It be a tough match, that game.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **It was a tough match, that game.** (Right Dislocation)",
    },
    {
      id: "168-mc-6",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"My brother, he always arrives late." ifadesinin Türkçesi hangisidir?',
      options: [
        "O maç zordu.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Kardeşim her zaman geç gelir.",
        "Kız kardeşin çok zeki.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kardeşim her zaman geç gelir.**",
      speakText: "My brother, he always arrives late.",
    },
    {
      id: "168-mc-7",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"Kız kardeşin çok zeki." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She are brilliant, your sister.",
        "She am brilliant, your sister.",
        "The main topic kept shifting during the debate.",
        "She is brilliant, your sister.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She is brilliant, your sister.** (Right Dislocation)",
    },
    {
      id: "168-mc-8",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"That book, I really enjoyed it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kardeşim her zaman geç gelir.",
        "O maç zordu.",
        "O kitabı gerçekten beğendim.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **O kitabı gerçekten beğendim.**",
      speakText: "That book, I really enjoyed it.",
    },
    {
      id: "168-mc-9",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kardeşim her zaman geç gelir.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "O kitabı gerçekten beğendim.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Ana konu tartışma boyunca sürekli değişti.**",
      speakText: "The main topic kept shifting during the debate.",
    },
    {
      id: "168-mc-10",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"Kardeşim her zaman geç gelir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "My brother, he always arrives late.",
        "My brother, he always arrive late.",
        "That book, I really enjoyed it.",
        "My brother, he always arriving late.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **My brother, he always arrives late.** (Left Dislocation)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "168-fb-1",
      subtopicId: "168-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) a tough match, that game.** ("O maç zordu.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: It was a tough match, that game. (Right Dislocation)",
      speakText: "It was a tough match, that game.",
    },
    {
      id: "168-fb-2",
      subtopicId: "168-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **As for the _____ of fees, we will decide later.** ("Ücret konusuna gelince sonra karar vereceğiz.")',
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation:
        "Doğru cevap **topic**: As for the topic of fees, we will decide later. (Topic)",
      speakText: "As for the topic of fees, we will decide later.",
    },
    {
      id: "168-fb-3",
      subtopicId: "168-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (be) brilliant, your sister.** ("Kız kardeşin çok zeki.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: She is brilliant, your sister. (Right Dislocation)",
      speakText: "She is brilliant, your sister.",
    },
    {
      id: "168-fb-4",
      subtopicId: "168-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **My brother, he always _____ (arrive) late.** ("Kardeşim her zaman geç gelir.")',
      answer: "arrives",
      acceptedAnswers: ["arrives"],
      explanation:
        "Doğru cevap **arrives**: My brother, he always arrives late. (Left Dislocation)",
      speakText: "My brother, he always arrives late.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "168-tf-1",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"That book, I really enjoying it." cümlesi ("O kitabı gerçekten beğendim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **enjoying** yerine **enjoyed** gelmeli: That book, I really enjoyed it.",
    },
    {
      id: "168-tf-2",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." cümlesi ("Ücret konusuna gelince sonra karar vereceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **As for the topic of fees, we will decide later.** (Topic)",
      speakText: "As for the topic of fees, we will decide later.",
    },
    {
      id: "168-tf-3",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"My brother, he always arrives late." cümlesi ("Kardeşim her zaman geç gelir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **My brother, he always arrives late.** (Left Dislocation)",
      speakText: "My brother, he always arrives late.",
    },
    {
      id: "168-tf-4",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"She is brilliant, your sister." cümlesi ("Kız kardeşin çok zeki.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She is brilliant, your sister.** (Right Dislocation)",
      speakText: "She is brilliant, your sister.",
    },
    {
      id: "168-tf-5",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"She am brilliant, your sister." cümlesi ("Kız kardeşin çok zeki.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: She is brilliant, your sister.",
    },
    {
      id: "168-tf-6",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"It was a tough match, that game." cümlesi ("O maç zordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was a tough match, that game.** (Right Dislocation)",
      speakText: "It was a tough match, that game.",
    },
    {
      id: "168-tf-7",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"It were a tough match, that game." cümlesi ("O maç zordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: It was a tough match, that game.",
    },
  ],
  exercisesMatching: [
    {
      id: "168-match-1",
      subtopicId: "168-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
      ],
    },
    {
      id: "168-match-2",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
      ],
    },
    {
      id: "168-match-3",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
      ],
    },
    {
      id: "168-match-4",
      subtopicId: "168-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
      ],
    },
    {
      id: "168-match-5",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
      ],
    },
    {
      id: "168-match-6",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
      ],
    },
    {
      id: "168-match-7",
      subtopicId: "168-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
    {
      id: "168-match-8",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
      ],
    },
    {
      id: "168-match-9",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
    {
      id: "168-match-10",
      subtopicId: "168-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
      ],
    },
    {
      id: "168-match-11",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
      ],
    },
    {
      id: "168-match-12",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
      ],
    },
    {
      id: "168-match-13",
      subtopicId: "168-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "She is brilliant, your sister.",
          right: "Kız kardeşin çok zeki.",
        },
      ],
    },
    {
      id: "168-match-14",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
        {
          left: "My brother, he always arrives late.",
          right: "Kardeşim her zaman geç gelir.",
        },
      ],
    },
    {
      id: "168-match-15",
      subtopicId: "168-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was a tough match, that game.",
          right: "O maç zordu.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "That book, I really enjoyed it.",
          right: "O kitabı gerçekten beğendim.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "168-cw-1",
      subtopicId: "168-1",
      type: "crossword",
      rows: 5,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'As for the _____ of fees, we will decide later. ("Ücret konusuna gelince sonra karar vereceğiz.")',
          answer: "TOPIC",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'It _____ (be) a tough match, that game. ("O maç zordu.")',
          answer: "WAS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ (be) brilliant, your sister. ("Kız kardeşin çok zeki.")',
          answer: "IS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'My brother, he always _____ (arrive) late. ("Kardeşim her zaman geç gelir.")',
          answer: "ARRIVES",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'That book, I really _____ (enjoy) it. ("O kitabı gerçekten beğendim.")',
          answer: "ENJOYED",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "168-listen-1",
      subtopicId: "168-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She is brilliant, your sister.",
      answer: "She is brilliant, your sister.",
      acceptedAnswers: [
        "She is brilliant, your sister.",
        "She is brilliant your sister.",
        "She is brilliant, your sister",
        "She's brilliant, your sister.",
        "She's brilliant your sister.",
        "She's brilliant, your sister",
      ],
      explanation:
        'Duyulan cümle: **She is brilliant, your sister.** ("Kız kardeşin çok zeki.")',
    },
    {
      id: "168-listen-2",
      subtopicId: "168-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The main topic kept shifting during the debate.",
      answer: "The main topic kept shifting during the debate.",
      acceptedAnswers: [
        "The main topic kept shifting during the debate.",
        "The main topic kept shifting during the debate",
      ],
      explanation:
        'Duyulan cümle: **The main topic kept shifting during the debate.** ("Ana konu tartışma boyunca sürekli değişti.")',
    },
    {
      id: "168-listen-3",
      subtopicId: "168-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees we will decide later.",
        "As for the topic of fees, we will decide later",
        "As for the topic of fees, we'll decide later.",
        "As for the topic of fees we'll decide later.",
        "As for the topic of fees, we'll decide later",
      ],
      explanation:
        'Duyulan cümle: **As for the topic of fees, we will decide later.** ("Ücret konusuna gelince sonra karar vereceğiz.")',
    },
    {
      id: "168-listen-4",
      subtopicId: "168-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It was a tough match, that game.",
      answer: "It was a tough match, that game.",
      acceptedAnswers: [
        "It was a tough match, that game.",
        "It was a tough match that game.",
        "It was a tough match, that game",
      ],
      explanation:
        'Duyulan cümle: **It was a tough match, that game.** ("O maç zordu.")',
    },
  ],
  test: [
    {
      id: "test-168-mc-1",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **That book, I really _____ it.** ("O kitabı gerçekten beğendim.")',
      options: ["enjoyed", "enjoying", "enjoy"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **enjoyed**: That book, I really enjoyed it. (Left Dislocation)",
      speakText: "That book, I really enjoyed it.",
    },
    {
      id: "test-168-mc-2",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ brilliant, your sister.** ("Kız kardeşin çok zeki.")',
      options: ["are", "be", "am", "is"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **is**: She is brilliant, your sister. (Right Dislocation)",
      speakText: "She is brilliant, your sister.",
    },
    {
      id: "test-168-mc-3",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        '"O kitabı gerçekten beğendim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "That book, I really enjoying it.",
        "That book, I really enjoyed it.",
        "She is brilliant, your sister.",
        "That book, I really enjoy it.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **That book, I really enjoyed it.** (Left Dislocation)",
    },
    {
      id: "test-168-mc-4",
      subtopicId: "168-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **My brother, he always _____ late.** ("Kardeşim her zaman geç gelir.")',
      options: ["arriving", "is arrive", "arrive", "arrives"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **arrives**: My brother, he always arrives late. (Left Dislocation)",
      speakText: "My brother, he always arrives late.",
    },
    {
      id: "test-168-fb-1",
      subtopicId: "168-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The main _____ kept shifting during the debate.** ("Ana konu tartışma boyunca sürekli değişti.")',
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation:
        "Doğru cevap **topic**: The main topic kept shifting during the debate. (Topic)",
      speakText: "The main topic kept shifting during the debate.",
    },
    {
      id: "test-168-fb-2",
      subtopicId: "168-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **That book, I really _____ (enjoy) it.** ("O kitabı gerçekten beğendim.")',
      answer: "enjoyed",
      acceptedAnswers: ["enjoyed"],
      explanation:
        "Doğru cevap **enjoyed**: That book, I really enjoyed it. (Left Dislocation)",
      speakText: "That book, I really enjoyed it.",
    },
    {
      id: "test-168-tf-1",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." cümlesi ("Ana konu tartışma boyunca sürekli değişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The main topic kept shifting during the debate.** (Topic)",
      speakText: "The main topic kept shifting during the debate.",
    },
    {
      id: "test-168-tf-2",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"My brother, he always arrive late." cümlesi ("Kardeşim her zaman geç gelir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **arrive** yerine **arrives** gelmeli: My brother, he always arrives late.",
    },
    {
      id: "test-168-tf-3",
      subtopicId: "168-1",
      type: "true_false",
      prompt:
        '"That book, I really enjoyed it." cümlesi ("O kitabı gerçekten beğendim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **That book, I really enjoyed it.** (Left Dislocation)",
      speakText: "That book, I really enjoyed it.",
    },
    {
      id: "test-168-listen-1",
      subtopicId: "168-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "That book, I really enjoyed it.",
      answer: "That book, I really enjoyed it.",
      acceptedAnswers: [
        "That book, I really enjoyed it.",
        "That book I really enjoyed it.",
        "That book, I really enjoyed it",
      ],
      explanation:
        'Duyulan cümle: **That book, I really enjoyed it.** ("O kitabı gerçekten beğendim.")',
    },
    {
      id: "test-168-listen-2",
      subtopicId: "168-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "My brother, he always arrives late.",
      answer: "My brother, he always arrives late.",
      acceptedAnswers: [
        "My brother, he always arrives late.",
        "My brother he always arrives late.",
        "My brother, he always arrives late",
      ],
      explanation:
        'Duyulan cümle: **My brother, he always arrives late.** ("Kardeşim her zaman geç gelir.")',
    },
  ],
};
