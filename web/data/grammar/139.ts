import type { TopicContent } from "@/data/grammar/types";

export const topicContent139: TopicContent = {
  topicId: "139",
  level: "B2",
  title: "Söylem Belirteçleri",
  titleEng: "Discourse Markers",
  titleEx: "Anyway, Besides, In Conclusion, Mind You",
  intro:
    "Söylem belirteçleri cümleye yeni bilgi eklemez; konuşmanın nereye gittiğini haber verir. **\\Anyway\\** konuyu kapatır ya da asıl konuya döndürür, **\\besides\\** ek bir gerekçe getirir, **\\mind you\\** söylenene küçük bir karşı not düşer. **\\In conclusion\\** ise yazı ve sunumlarda sonuca geçildiğini duyurur. Türkçedeki «neyse, üstelik, gerçi» gibi kelimeler benzer bir iş görür.",
  testIntro:
    "Bu test, **Söylem Belirteçleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "139-1",
        title: "Söylem Belirteçleri",
        titleEn: "Discourse Markers",
        paragraphs: [
          "**Söylem Belirteçleri** **\\Anyway\\**, **\\Besides\\**, **\\In Conclusion\\**, **\\Mind You\\** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Anyway\\**, sonuçta **\\Mind You\\** kullan.",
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
            en: "It was raining. \\Anyway\\, we decided to go.",
            tr: "Yağmur yağıyordu. Yine de gitmeye karar verdik.",
            note: "konu değiştirme / rağmen",
          },
          {
            en: "\\Besides\\ being cheap, it is reliable.",
            tr: "Ucuz olmasının yanı sıra güvenilir.",
            note: "ek bilgi",
          },
          {
            en: "\\In conclusion\\, the plan is feasible.",
            tr: "Sonuç olarak plan uygulanabilir.",
            note: "yazılı sonuç",
          },
          {
            en: "He's friendly. \\Mind you\\, he can be strict.",
            tr: "Samimi. Ama unutma, sert de olabilir.",
            note: "dikkat çekme",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "139-mc-1",
      subtopicId: "139-1",
      type: "multiple_choice",
      prompt:
        '"Besides being cheap, it is reliable." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağıyordu. Yine de gitmeye karar verdik.",
        "Ucuz olmasının yanı sıra güvenilir.",
        "Sonuç olarak plan uygulanabilir.",
        "Samimi. Ama unutma, sert de olabilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ucuz olmasının yanı sıra güvenilir.**",
      speakText: "Besides being cheap, it is reliable.",
    },
    {
      id: "139-mc-2",
      subtopicId: "139-1",
      type: "multiple_choice",
      prompt:
        '"It was raining. Anyway, we decided to go." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağıyordu. Yine de gitmeye karar verdik.",
        "Ucuz olmasının yanı sıra güvenilir.",
        "Samimi. Ama unutma, sert de olabilir.",
        "Sonuç olarak plan uygulanabilir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Yağmur yağıyordu. Yine de gitmeye karar verdik.**",
      speakText: "It was raining. Anyway, we decided to go.",
    },
    {
      id: "139-mc-3",
      subtopicId: "139-1",
      type: "multiple_choice",
      prompt:
        '"In conclusion, the plan is feasible." ifadesinin Türkçesi hangisidir?',
      options: [
        "Samimi. Ama unutma, sert de olabilir.",
        "Yağmur yağıyordu. Yine de gitmeye karar verdik.",
        "Ucuz olmasının yanı sıra güvenilir.",
        "Sonuç olarak plan uygulanabilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sonuç olarak plan uygulanabilir.**",
      speakText: "In conclusion, the plan is feasible.",
    },
    {
      id: "139-mc-4",
      subtopicId: "139-1",
      type: "multiple_choice",
      prompt:
        '"He\'s friendly. Mind you, he can be strict." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağıyordu. Yine de gitmeye karar verdik.",
        "Ucuz olmasının yanı sıra güvenilir.",
        "Samimi. Ama unutma, sert de olabilir.",
        "Sonuç olarak plan uygulanabilir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Samimi. Ama unutma, sert de olabilir.**",
      speakText: "He's friendly. Mind you, he can be strict.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "139-fb-1",
      subtopicId: "139-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, the plan is feasible.** ("Sonuç olarak plan uygulanabilir.")',
      answer: "In conclusion",
      acceptedAnswers: ["In conclusion"],
      explanation:
        "Doğru cevap **In conclusion**: In conclusion, the plan is feasible. (yazılı sonuç)",
      speakText: "In conclusion, the plan is feasible.",
    },
    {
      id: "139-fb-2",
      subtopicId: "139-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He\'s friendly. _____ (mind), he can be strict.** ("Samimi. Ama unutma, sert de olabilir.")',
      answer: "Mind you",
      acceptedAnswers: ["Mind you"],
      explanation:
        "Doğru cevap **Mind you**: He's friendly. Mind you, he can be strict. (dikkat çekme)",
      speakText: "He's friendly. Mind you, he can be strict.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "139-tf-1",
      subtopicId: "139-1",
      type: "true_false",
      prompt:
        '"He\'s friendly. Mind your, he can be strict." cümlesi ("Samimi. Ama unutma, sert de olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Mind your** yerine **Mind you** gelmeli: He's friendly. Mind you, he can be strict.",
    },
    {
      id: "139-tf-2",
      subtopicId: "139-1",
      type: "true_false",
      prompt:
        '"In conclusion, the plan is feasible." cümlesi ("Sonuç olarak plan uygulanabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **In conclusion, the plan is feasible.** (yazılı sonuç)",
      speakText: "In conclusion, the plan is feasible.",
    },
    {
      id: "139-tf-3",
      subtopicId: "139-1",
      type: "true_false",
      prompt:
        '"He\'s friendly. Mind you, he can be strict." cümlesi ("Samimi. Ama unutma, sert de olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He's friendly. Mind you, he can be strict.** (dikkat çekme)",
      speakText: "He's friendly. Mind you, he can be strict.",
    },
  ],
  exercisesMatching: [
    {
      id: "139-match-1",
      subtopicId: "139-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "In conclusion, the plan is feasible.",
          right: "Sonuç olarak plan uygulanabilir.",
        },
        {
          left: "He's friendly. Mind you, he can be strict.",
          right: "Samimi. Ama unutma, sert de olabilir.",
        },
        {
          left: "It was raining. Anyway, we decided to go.",
          right: "Yağmur yağıyordu. Yine de gitmeye karar verdik.",
        },
        {
          left: "Besides being cheap, it is reliable.",
          right: "Ucuz olmasının yanı sıra güvenilir.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "139-listen-1",
      subtopicId: "139-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Besides being cheap, it is reliable.",
      answer: "Besides being cheap, it is reliable.",
      acceptedAnswers: [
        "Besides being cheap, it is reliable.",
        "Besides being cheap it is reliable.",
        "Besides being cheap, it is reliable",
        "Besides being cheap, it's reliable.",
        "Besides being cheap it's reliable.",
        "Besides being cheap, it's reliable",
      ],
      explanation:
        'Duyulan cümle: **Besides being cheap, it is reliable.** ("Ucuz olmasının yanı sıra güvenilir.")',
    },
    {
      id: "139-listen-2",
      subtopicId: "139-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He's friendly. Mind you, he can be strict.",
      answer: "He's friendly. Mind you, he can be strict.",
      acceptedAnswers: [
        "He's friendly. Mind you, he can be strict.",
        "He's friendly. Mind you he can be strict.",
        "He's friendly. Mind you, he can be strict",
        "He is friendly. Mind you, he can be strict.",
        "He is friendly. Mind you he can be strict.",
        "He is friendly. Mind you, he can be strict",
      ],
      explanation:
        'Duyulan cümle: **He\'s friendly. Mind you, he can be strict.** ("Samimi. Ama unutma, sert de olabilir.")',
    },
  ],
  test: [
    {
      id: "test-139-mc-1",
      subtopicId: "139-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He\'s friendly. _____, he can be strict.** ("Samimi. Ama unutma, sert de olabilir.")',
      options: ["Mind you", "Mind yours", "Mind yourself", "Mind your"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Mind you**: He's friendly. Mind you, he can be strict. (dikkat çekme)",
      speakText: "He's friendly. Mind you, he can be strict.",
    },
    {
      id: "test-139-mc-2",
      subtopicId: "139-1",
      type: "multiple_choice",
      prompt:
        '"Samimi. Ama unutma, sert de olabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He's friendly. Mind your, he can be strict.",
        "He's friendly. Mind you, he can be strict.",
        "He's friendly. Mind yours, he can be strict.",
        "Besides being cheap, it is reliable.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **He's friendly. Mind you, he can be strict.** (dikkat çekme)",
    },
    {
      id: "test-139-fb-1",
      subtopicId: "139-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was raining. _____, we decided to go.** ("Yağmur yağıyordu. Yine de gitmeye karar verdik.")',
      answer: "Anyway",
      acceptedAnswers: ["Anyway"],
      explanation:
        "Doğru cevap **Anyway**: It was raining. Anyway, we decided to go. (konu değiştirme / rağmen)",
      speakText: "It was raining. Anyway, we decided to go.",
    },
    {
      id: "test-139-fb-2",
      subtopicId: "139-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ being cheap, it is reliable.** ("Ucuz olmasının yanı sıra güvenilir.")',
      answer: "Besides",
      acceptedAnswers: ["Besides"],
      explanation:
        "Doğru cevap **Besides**: Besides being cheap, it is reliable. (ek bilgi)",
      speakText: "Besides being cheap, it is reliable.",
    },
    {
      id: "test-139-tf-1",
      subtopicId: "139-1",
      type: "true_false",
      prompt:
        '"Besides being cheap, it is reliable." cümlesi ("Ucuz olmasının yanı sıra güvenilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Besides being cheap, it is reliable.** (ek bilgi)",
      speakText: "Besides being cheap, it is reliable.",
    },
    {
      id: "test-139-tf-2",
      subtopicId: "139-1",
      type: "true_false",
      prompt:
        '"It was raining. Anyway, we decided to go." cümlesi ("Yağmur yağıyordu. Yine de gitmeye karar verdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was raining. Anyway, we decided to go.** (konu değiştirme / rağmen)",
      speakText: "It was raining. Anyway, we decided to go.",
    },
    {
      id: "test-139-listen-1",
      subtopicId: "139-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It was raining. Anyway, we decided to go.",
      answer: "It was raining. Anyway, we decided to go.",
      acceptedAnswers: [
        "It was raining. Anyway, we decided to go.",
        "It was raining. Anyway we decided to go.",
        "It was raining. Anyway, we decided to go",
      ],
      explanation:
        'Duyulan cümle: **It was raining. Anyway, we decided to go.** ("Yağmur yağıyordu. Yine de gitmeye karar verdik.")',
    },
    {
      id: "test-139-listen-2",
      subtopicId: "139-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "In conclusion, the plan is feasible.",
      answer: "In conclusion, the plan is feasible.",
      acceptedAnswers: [
        "In conclusion, the plan is feasible.",
        "In conclusion the plan is feasible.",
        "In conclusion, the plan is feasible",
      ],
      explanation:
        'Duyulan cümle: **In conclusion, the plan is feasible.** ("Sonuç olarak plan uygulanabilir.")',
    },
  ],
};
