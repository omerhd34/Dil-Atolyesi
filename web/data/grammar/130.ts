import type { TopicContent } from "@/data/grammar/types";

export const topicContent130: TopicContent = {
  topicId: "130",
  level: "B2",
  title: "Eksiltili Yapılar",
  titleEng: "Ellipsis",
  titleEx: "Omission, So Do I, Auxiliary Ellipsis",
  intro:
    "Dinleyenin zaten bildiği kelimeleri tekrar etmemek, doğal İngilizcenin en belirgin özelliklerinden biridir. **\\Can you swim? – Yes, I can.\\** cevabında fiil söylenmez, yardımcı fiil onun yerini tutar. **\\So do I\\** ve **\\Neither can I\\** aynı mantıkla çalışır. **\\To\\** da tek başına kalabilir: **\\I'd love to.\\** Konuşmada özne bile düşebilir: **\\Sounds good!\\**",
  testIntro:
    "Bu test, **Eksiltili Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "130-1",
        title: "Eksiltili Yapılar",
        titleEn: "Ellipsis",
        paragraphs: [
          "**Eksiltili Yapılar** (Ellipsis) bağlamda anlaşılan sözcükleri bilinçli atar; **\\Omission\\**, **\\So Do I\\**, **\\Auxiliary Ellipsis\\** tekrarı azaltır.",
          "**\\Omission\\** cevaplarda tam fiil öbeğini değil yalnızca yardımcıyı bırakır: **\\— Are you ready? — I am.\\** **\\So Do I\\** önceki cümleye katılımı kısaltır.",
          "**\\Auxiliary Ellipsis\\** koordinasyonda tekrar eden yardımcıyı düşürür: **\\She can swim and he can too.\\** Anlam kaybı olmamalıdır.",
          "Kısa diyalog yaz: üç cümlede **\\Omission\\** kullan; atlanan parçayı Türkçe çeviride parantezle göster.",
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
            en: "— Are you coming? — \\I am\\. (\\not: I am coming\\)",
            tr: "— Geliyor musun? — Evet. (coming atlanır)",
            note: "fiil öbeği ellipsis",
          },
          {
            en: "— Can you help? — I can.",
            tr: "— Yardım eder misin? — Ederim.",
            note: "modal ellipsis",
          },
          {
            en: "She will finish today if she can.",
            tr: "Yapabildiği takdirde bugün bitirecek.",
            note: "conditional ellipsis",
          },
          {
            en: "I love jazz. — \\So do\\ I.",
            tr: "Cazı severim. — Ben de.",
            note: "olumlu katılma",
          },
          {
            en: "I enjoy hiking. — \\So do I\\.",
            tr: "Doğa yürüyüşünü severim. — Ben de.",
            note: "so do I",
          },
          {
            en: "They left early. — So did we.",
            tr: "Erken ayrıldılar. — Biz de.",
            note: "so did we",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "130-mc-1",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt: '"I love jazz. — So do I." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yapabildiği takdirde bugün bitirecek.",
        "Cazı severim. — Ben de.",
        "Erken ayrıldılar. — Biz de.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Cazı severim. — Ben de.**",
      speakText: "I love jazz. — So do I.",
    },
    {
      id: "130-mc-2",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        '"She will finish today if she can." ifadesinin Türkçesi hangisidir?',
      options: [
        "Doğa yürüyüşünü severim. — Ben de.",
        "Yapabildiği takdirde bugün bitirecek.",
        "Erken ayrıldılar. — Biz de.",
        "Cazı severim. — Ben de.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yapabildiği takdirde bugün bitirecek.**",
      speakText: "She will finish today if she can.",
    },
    {
      id: "130-mc-3",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt: '"They left early. — So did we." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrıldılar. — Biz de.",
        "Cazı severim. — Ben de.",
        "Doğa yürüyüşünü severim. — Ben de.",
        "Yapabildiği takdirde bugün bitirecek.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Erken ayrıldılar. — Biz de.**",
      speakText: "They left early. — So did we.",
    },
    {
      id: "130-mc-4",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ finish today if she can.** ("Yapabildiği takdirde bugün bitirecek.")',
      options: ["wills", "will", "will to", "does will"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **will**: She will finish today if she can. (conditional ellipsis)",
      speakText: "She will finish today if she can.",
    },
    {
      id: "130-mc-5",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        '"Yapabildiği takdirde bugün bitirecek." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will finish today if she can.",
        "She will to finish today if she can.",
        "She wills finish today if she can.",
        "I love jazz. — So do I.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She will finish today if she can.** (conditional ellipsis)",
    },
    {
      id: "130-mc-6",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        '"Erken ayrıldılar. — Biz de." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They leaved early. — So did we.",
        "They left early. — So did we.",
        "They leaving early. — So did we.",
        "She will finish today if she can.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **They left early. — So did we.** (so did we)",
    },
    {
      id: "130-mc-7",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt: '"I enjoy hiking. — So do I." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yapabildiği takdirde bugün bitirecek.",
        "Erken ayrıldılar. — Biz de.",
        "Doğa yürüyüşünü severim. — Ben de.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Doğa yürüyüşünü severim. — Ben de.**",
      speakText: "I enjoy hiking. — So do I.",
    },
    {
      id: "130-mc-8",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        '"Cazı severim. — Ben de." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will finish today if she can.",
        "I love jazz. — So do I.",
        "I love jazz. — So does I.",
        "I love jazz. — So are I.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I love jazz. — So do I.** (olumlu katılma)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "130-fb-1",
      subtopicId: "130-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (leave) early. — So did we.** ("Erken ayrıldılar. — Biz de.")',
      answer: "left",
      acceptedAnswers: ["left"],
      explanation:
        "Doğru cevap **left**: They left early. — So did we. (so did we)",
      speakText: "They left early. — So did we.",
    },
    {
      id: "130-fb-2",
      subtopicId: "130-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I love jazz. — _____ I.** ("Cazı severim. — Ben de.")',
      answer: "So do",
      acceptedAnswers: ["So do"],
      explanation:
        "Doğru cevap **So do**: I love jazz. — So do I. (olumlu katılma)",
      speakText: "I love jazz. — So do I.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "130-tf-1",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"I enjoy hiking. — So do Me." cümlesi ("Doğa yürüyüşünü severim. — Ben de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **So do Me** yerine **So do I** gelmeli: I enjoy hiking. — So do I.",
    },
    {
      id: "130-tf-2",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"I love jazz. — So does I." cümlesi ("Cazı severim. — Ben de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **So does** yerine **So do** gelmeli: I love jazz. — So do I.",
    },
    {
      id: "130-tf-3",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"I enjoy hiking. — So do I." cümlesi ("Doğa yürüyüşünü severim. — Ben de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I enjoy hiking. — So do I.** (so do I)",
      speakText: "I enjoy hiking. — So do I.",
    },
    {
      id: "130-tf-4",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"They leaved early. — So did we." cümlesi ("Erken ayrıldılar. — Biz de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **leaved** yerine **left** gelmeli: They left early. — So did we.",
    },
    {
      id: "130-tf-5",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"She wills finish today if she can." cümlesi ("Yapabildiği takdirde bugün bitirecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills** yerine **will** gelmeli: She will finish today if she can.",
    },
    {
      id: "130-tf-6",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"They left early. — So did we." cümlesi ("Erken ayrıldılar. — Biz de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They left early. — So did we.** (so did we)",
      speakText: "They left early. — So did we.",
    },
  ],
  exercisesMatching: [
    {
      id: "130-match-1",
      subtopicId: "130-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
      ],
    },
    {
      id: "130-match-2",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
      ],
    },
    {
      id: "130-match-3",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
      ],
    },
    {
      id: "130-match-4",
      subtopicId: "130-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
      ],
    },
    {
      id: "130-match-5",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
      ],
    },
    {
      id: "130-match-6",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
      ],
    },
    {
      id: "130-match-7",
      subtopicId: "130-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
      ],
    },
    {
      id: "130-match-8",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
      ],
    },
    {
      id: "130-match-9",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
      ],
    },
    {
      id: "130-match-10",
      subtopicId: "130-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
      ],
    },
    {
      id: "130-match-11",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
      ],
    },
    {
      id: "130-match-12",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
      ],
    },
    {
      id: "130-match-13",
      subtopicId: "130-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
        {
          left: "I love jazz. — So do I.",
          right: "Cazı severim. — Ben de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
      ],
    },
    {
      id: "130-match-14",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
        {
          left: "— Can you help? — I can.",
          right: "— Yardım eder misin? — Ederim.",
        },
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
      ],
    },
    {
      id: "130-match-15",
      subtopicId: "130-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "— Are you coming? — I am. (not: I am coming)",
          right: "— Geliyor musun? — Evet. (coming atlanır)",
        },
        {
          left: "I enjoy hiking. — So do I.",
          right: "Doğa yürüyüşünü severim. — Ben de.",
        },
        {
          left: "They left early. — So did we.",
          right: "Erken ayrıldılar. — Biz de.",
        },
        {
          left: "She will finish today if she can.",
          right: "Yapabildiği takdirde bugün bitirecek.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "130-listen-1",
      subtopicId: "130-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They left early. — So did we.",
      answer: "They left early. — So did we.",
      acceptedAnswers: [
        "They left early. — So did we.",
        "They left early. — So did we",
      ],
      explanation:
        'Duyulan cümle: **They left early. — So did we.** ("Erken ayrıldılar. — Biz de.")',
    },
    {
      id: "130-listen-2",
      subtopicId: "130-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I love jazz. — So do I.",
      answer: "I love jazz. — So do I.",
      acceptedAnswers: ["I love jazz. — So do I.", "I love jazz. — So do I"],
      explanation:
        'Duyulan cümle: **I love jazz. — So do I.** ("Cazı severim. — Ben de.")',
    },
  ],
  test: [
    {
      id: "test-130-mc-1",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I love jazz. — _____ I.** ("Cazı severim. — Ben de.")',
      options: ["Such do", "So are", "So does", "So do"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **So do**: I love jazz. — So do I. (olumlu katılma)",
      speakText: "I love jazz. — So do I.",
    },
    {
      id: "test-130-mc-2",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ early. — So did we.** ("Erken ayrıldılar. — Biz de.")',
      options: ["leave", "leaved", "left", "leaving"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **left**: They left early. — So did we. (so did we)",
      speakText: "They left early. — So did we.",
    },
    {
      id: "test-130-mc-3",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I enjoy hiking. — _____.** ("Doğa yürüyüşünü severim. — Ben de.")',
      options: ["So do Me", "So do I", "So do Mine", "So do My"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **So do I**: I enjoy hiking. — So do I. (so do I)",
      speakText: "I enjoy hiking. — So do I.",
    },
    {
      id: "test-130-mc-4",
      subtopicId: "130-1",
      type: "multiple_choice",
      prompt:
        '"Doğa yürüyüşünü severim. — Ben de." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will finish today if she can.",
        "I enjoy hiking. — So do My.",
        "I enjoy hiking. — So do Me.",
        "I enjoy hiking. — So do I.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I enjoy hiking. — So do I.** (so do I)",
    },
    {
      id: "test-130-fb-1",
      subtopicId: "130-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I enjoy hiking. — _____.** ("Doğa yürüyüşünü severim. — Ben de.")',
      answer: "So do I",
      acceptedAnswers: ["So do I"],
      explanation:
        "Doğru cevap **So do I**: I enjoy hiking. — So do I. (so do I)",
      speakText: "I enjoy hiking. — So do I.",
    },
    {
      id: "test-130-fb-2",
      subtopicId: "130-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ finish today if she can.** ("Yapabildiği takdirde bugün bitirecek.")',
      answer: "will",
      acceptedAnswers: ["will"],
      explanation:
        "Doğru cevap **will**: She will finish today if she can. (conditional ellipsis)",
      speakText: "She will finish today if she can.",
    },
    {
      id: "test-130-tf-1",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"I love jazz. — So do I." cümlesi ("Cazı severim. — Ben de.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I love jazz. — So do I.** (olumlu katılma)",
      speakText: "I love jazz. — So do I.",
    },
    {
      id: "test-130-tf-2",
      subtopicId: "130-1",
      type: "true_false",
      prompt:
        '"She will finish today if she can." cümlesi ("Yapabildiği takdirde bugün bitirecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She will finish today if she can.** (conditional ellipsis)",
      speakText: "She will finish today if she can.",
    },
    {
      id: "test-130-listen-1",
      subtopicId: "130-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I enjoy hiking. — So do I.",
      answer: "I enjoy hiking. — So do I.",
      acceptedAnswers: [
        "I enjoy hiking. — So do I.",
        "I enjoy hiking. — So do I",
      ],
      explanation:
        'Duyulan cümle: **I enjoy hiking. — So do I.** ("Doğa yürüyüşünü severim. — Ben de.")',
    },
    {
      id: "test-130-listen-2",
      subtopicId: "130-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She will finish today if she can.",
      answer: "She will finish today if she can.",
      acceptedAnswers: [
        "She will finish today if she can.",
        "She will finish today if she can",
        "She'll finish today if she can.",
        "She'll finish today if she can",
      ],
      explanation:
        'Duyulan cümle: **She will finish today if she can.** ("Yapabildiği takdirde bugün bitirecek.")',
    },
  ],
};
