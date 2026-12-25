import type { TopicContent } from "@/data/grammar/types";

export const topicContent166: TopicContent = {
  topicId: "166",
  level: "C1",
  title: "İleri Cleft ve Pseudo-Cleft Cümleleri",
  titleEng: "Advanced Cleft and Pseudo-Cleft Sentences",
  titleEx: "It-Cleft, Wh-Cleft, What I Need Is",
  intro:
    "**Cleft** cümleler tek bir bilgiyi ikiye bölerek önemli parçayı ışığın altına alır. **\\It\\** ile kurulanlar düzeltme ve karşıtlık için uygundur: **\\It was Nisa who called.\\** (Arayan Nisa'ydı.) **\\What\\** ile kurulan **pseudo-cleft** ise merak uyandırıp vurguyu sona saklar: **\\What I need is a holiday.\\** Konuşmada sesle yapılan vurguyu, yazıda bu yapı sağlar.",
  testIntro:
    "Bu test, **İleri Cleft ve Pseudo-Cleft Cümleleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "166-1",
        title: "İleri Cleft ve Pseudo-Cleft Cümleleri",
        titleEn: "Advanced Cleft and Pseudo-Cleft Sentences",
        paragraphs: [
          "**İleri Cleft ve Pseudo-Cleft Cümleleri** **\\It-Cleft\\**, **\\Wh-Cleft\\**, **\\What I Need Is\\** cümlede vurgulanacak ögeyi ayırır.",
          "**\\It-Cleft\\**: **\\It was Ömer who called.\\** **\\Wh-Cleft\\** / **\\What I Need Is\\** konuşmada vurguludur.",
          "**\\Pseudo-Cleft\\** «ne … o» yapısına yakındır. **\\Emphasis\\** için ton ve odak birlikte kullanılır.",
          "Olayı anlat, ardından aynı bilgiyi **\\It-Cleft\\** ile yeniden vurgula.",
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
            en: "It \\was\\ Nisa \\who\\ solved the problem.",
            tr: "Sorunu çözen Nisa’ydı.",
            note: "It-Cleft",
          },
          {
            en: "It is honesty that I value most.",
            tr: "En çok değer verdiğim şey dürüstlüktür.",
            note: "It-Cleft",
          },
          {
            en: "What I need is a clear deadline.",
            tr: "İhtiyacım olan şey net bir son tarih.",
            note: "Wh-Cleft",
          },
          {
            en: "What surprised me was their silence.",
            tr: "Beni şaşırtan onların sessizliğiydi.",
            note: "Wh-Cleft",
          },
          {
            en: "\\What I need is\\ more time, not more rules.",
            tr: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
            note: "What I Need Is",
          },
          {
            en: "\\What I need is\\ someone I can trust.",
            tr: "İhtiyacım olan güvenebileceğim biri.",
            note: "What I Need Is",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "166-mc-1",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"What surprised me was their silence." ifadesinin Türkçesi hangisidir?',
      options: [
        "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        "İhtiyacım olan güvenebileceğim biri.",
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan şey net bir son tarih.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Beni şaşırtan onların sessizliğiydi.**",
      speakText: "What surprised me was their silence.",
    },
    {
      id: "166-mc-2",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan şey net bir son tarih." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What I need is more time, not more rules.",
        "What I needs is a clear deadline.",
        "What I need is a clear deadline.",
        "What I needing is a clear deadline.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **What I need is a clear deadline.** (Wh-Cleft)",
    },
    {
      id: "166-mc-3",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"It was Nisa who solved the problem." ifadesinin Türkçesi hangisidir?',
      options: [
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan şey net bir son tarih.",
        "İhtiyacım olan güvenebileceğim biri.",
        "Sorunu çözen Nisa’ydı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sorunu çözen Nisa’ydı.**",
      speakText: "It was Nisa who solved the problem.",
    },
    {
      id: "166-mc-4",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Sorunu çözen Nisa’ydı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It be Nisa who solved the problem.",
        "It was Nisa who solved the problem.",
        "It were Nisa who solved the problem.",
        "It was Nisa which solved the problem.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **It was Nisa who solved the problem.** (It-Cleft)",
    },
    {
      id: "166-mc-5",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"What I need is someone I can trust." ifadesinin Türkçesi hangisidir?',
      options: [
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan güvenebileceğim biri.",
        "Sorunu çözen Nisa’ydı.",
        "En çok değer verdiğim şey dürüstlüktür.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İhtiyacım olan güvenebileceğim biri.**",
      speakText: "What I need is someone I can trust.",
    },
    {
      id: "166-mc-6",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What I _____ is a clear deadline.** ("İhtiyacım olan şey net bir son tarih.")',
      options: ["need", "needing", "to need", "needs"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **need**: What I need is a clear deadline. (Wh-Cleft)",
      speakText: "What I need is a clear deadline.",
    },
    {
      id: "166-mc-7",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan daha fazla kural değil, daha fazla zaman." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What I need are more time, not more rules.",
        "What I need am more time, not more rules.",
        "What surprised me was their silence.",
        "What I need is more time, not more rules.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **What I need is more time, not more rules.** (What I Need Is)",
    },
    {
      id: "166-mc-8",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"It is honesty that I value most." ifadesinin Türkçesi hangisidir?',
      options: [
        "En çok değer verdiğim şey dürüstlüktür.",
        "Sorunu çözen Nisa’ydı.",
        "İhtiyacım olan şey net bir son tarih.",
        "Beni şaşırtan onların sessizliğiydi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **En çok değer verdiğim şey dürüstlüktür.**",
      speakText: "It is honesty that I value most.",
    },
    {
      id: "166-mc-9",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan güvenebileceğim biri." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What I need am someone I can trust.",
        "What I need are someone I can trust.",
        "It was Nisa who solved the problem.",
        "What I need is someone I can trust.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **What I need is someone I can trust.** (What I Need Is)",
    },
    {
      id: "166-mc-10",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"What I need is more time, not more rules." ifadesinin Türkçesi hangisidir?',
      options: [
        "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        "Sorunu çözen Nisa’ydı.",
        "En çok değer verdiğim şey dürüstlüktür.",
        "İhtiyacım olan şey net bir son tarih.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **İhtiyacım olan daha fazla kural değil, daha fazla zaman.**",
      speakText: "What I need is more time, not more rules.",
    },
    {
      id: "166-mc-11",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ more time, not more rules.** ("İhtiyacım olan daha fazla kural değil, daha fazla zaman.")',
      options: [
        "What I need is",
        "What I need be",
        "What I need are",
        "What I need am",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **What I need is**: What I need is more time, not more rules. (What I Need Is)",
      speakText: "What I need is more time, not more rules.",
    },
    {
      id: "166-mc-12",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It was Nisa _____ solved the problem.** ("Sorunu çözen Nisa’ydı.")',
      options: ["who", "which", "what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **who**: It was Nisa who solved the problem. (It-Cleft)",
      speakText: "It was Nisa who solved the problem.",
    },
    {
      id: "166-mc-13",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"What I need is a clear deadline." ifadesinin Türkçesi hangisidir?',
      options: [
        "İhtiyacım olan şey net bir son tarih.",
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        "Sorunu çözen Nisa’ydı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **İhtiyacım olan şey net bir son tarih.**",
      speakText: "What I need is a clear deadline.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "166-fb-1",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What surprised me _____ (be) their silence.** ("Beni şaşırtan onların sessizliğiydi.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: What surprised me was their silence. (Wh-Cleft)",
      speakText: "What surprised me was their silence.",
    },
    {
      id: "166-fb-2",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) honesty that I value most.** ("En çok değer verdiğim şey dürüstlüktür.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: It is honesty that I value most. (It-Cleft)",
      speakText: "It is honesty that I value most.",
    },
    {
      id: "166-fb-3",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What I _____ is a clear deadline.** ("İhtiyacım olan şey net bir son tarih.")',
      answer: "need",
      acceptedAnswers: ["need"],
      explanation:
        "Doğru cevap **need**: What I need is a clear deadline. (Wh-Cleft)",
      speakText: "What I need is a clear deadline.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "166-tf-1",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is more time, not more rules." cümlesi ("İhtiyacım olan daha fazla kural değil, daha fazla zaman.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What I need is more time, not more rules.** (What I Need Is)",
      speakText: "What I need is more time, not more rules.",
    },
    {
      id: "166-tf-2",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It was Nisa who solved the problem." cümlesi ("Sorunu çözen Nisa’ydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It was Nisa who solved the problem.** (It-Cleft)",
      speakText: "It was Nisa who solved the problem.",
    },
    {
      id: "166-tf-3",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need am more time, not more rules." cümlesi ("İhtiyacım olan daha fazla kural değil, daha fazla zaman.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What I need am** yerine **What I need is** gelmeli: What I need is more time, not more rules.",
    },
    {
      id: "166-tf-4",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is someone I can trust." cümlesi ("İhtiyacım olan güvenebileceğim biri.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What I need is someone I can trust.** (What I Need Is)",
      speakText: "What I need is someone I can trust.",
    },
    {
      id: "166-tf-5",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What surprised me were their silence." cümlesi ("Beni şaşırtan onların sessizliğiydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: What surprised me was their silence.",
    },
    {
      id: "166-tf-6",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What surprised me was their silence." cümlesi ("Beni şaşırtan onların sessizliğiydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **What surprised me was their silence.** (Wh-Cleft)",
      speakText: "What surprised me was their silence.",
    },
    {
      id: "166-tf-7",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It is honesty that I value most." cümlesi ("En çok değer verdiğim şey dürüstlüktür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It is honesty that I value most.** (It-Cleft)",
      speakText: "It is honesty that I value most.",
    },
    {
      id: "166-tf-8",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need am someone I can trust." cümlesi ("İhtiyacım olan güvenebileceğim biri.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What I need am** yerine **What I need is** gelmeli: What I need is someone I can trust.",
    },
  ],
  exercisesMatching: [
    {
      id: "166-match-1",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-2",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-3",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-4",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-5",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-6",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
      ],
    },
    {
      id: "166-match-7",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-8",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-9",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-10",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-11",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-12",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-13",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
      ],
    },
    {
      id: "166-match-14",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
      ],
    },
    {
      id: "166-match-15",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "It was Nisa who solved the problem.",
          right: "Sorunu çözen Nisa’ydı.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "166-cw-1",
      subtopicId: "166-1",
      type: "crossword",
      rows: 4,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'What I _____ is a clear deadline. ("İhtiyacım olan şey net bir son tarih.")',
          answer: "NEED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'It _____ (be) Nisa who solved the problem. ("Sorunu çözen Nisa’ydı.")',
          answer: "WAS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'It _____ (be) honesty that I value most. ("En çok değer verdiğim şey dürüstlüktür.")',
          answer: "IS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'It was Nisa _____ solved the problem. ("Sorunu çözen Nisa’ydı.")',
          answer: "WHO",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "166-listen-1",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What I need is someone I can trust.",
      answer: "What I need is someone I can trust.",
      acceptedAnswers: [
        "What I need is someone I can trust.",
        "What I need is someone I can trust",
      ],
      explanation:
        'Duyulan cümle: **What I need is someone I can trust.** ("İhtiyacım olan güvenebileceğim biri.")',
    },
    {
      id: "166-listen-2",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "What I need is more time, not more rules.",
      answer: "What I need is more time, not more rules.",
      acceptedAnswers: [
        "What I need is more time, not more rules.",
        "What I need is more time not more rules.",
        "What I need is more time, not more rules",
      ],
      explanation:
        'Duyulan cümle: **What I need is more time, not more rules.** ("İhtiyacım olan daha fazla kural değil, daha fazla zaman.")',
    },
    {
      id: "166-listen-3",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It was Nisa who solved the problem.",
      answer: "It was Nisa who solved the problem.",
      acceptedAnswers: [
        "It was Nisa who solved the problem.",
        "It was Nisa who solved the problem",
      ],
      explanation:
        'Duyulan cümle: **It was Nisa who solved the problem.** ("Sorunu çözen Nisa’ydı.")',
    },
    {
      id: "166-listen-4",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "What surprised me was their silence.",
      answer: "What surprised me was their silence.",
      acceptedAnswers: [
        "What surprised me was their silence.",
        "What surprised me was their silence",
      ],
      explanation:
        'Duyulan cümle: **What surprised me was their silence.** ("Beni şaşırtan onların sessizliğiydi.")',
    },
  ],
  test: [
    {
      id: "test-166-mc-1",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"En çok değer verdiğim şey dürüstlüktür." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It am honesty that I value most.",
        "It are honesty that I value most.",
        "What I need is someone I can trust.",
        "It is honesty that I value most.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **It is honesty that I value most.** (It-Cleft)",
    },
    {
      id: "test-166-mc-2",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ honesty that I value most.** ("En çok değer verdiğim şey dürüstlüktür.")',
      options: ["is", "am", "are", "be"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is**: It is honesty that I value most. (It-Cleft)",
      speakText: "It is honesty that I value most.",
    },
    {
      id: "test-166-mc-3",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ someone I can trust.** ("İhtiyacım olan güvenebileceğim biri.")',
      options: [
        "What I need be",
        "What I need is",
        "What I need are",
        "What I need am",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **What I need is**: What I need is someone I can trust. (What I Need Is)",
      speakText: "What I need is someone I can trust.",
    },
    {
      id: "test-166-mc-4",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Beni şaşırtan onların sessizliğiydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What surprised me was their silence.",
        "What surprised me were their silence.",
        "It was Nisa who solved the problem.",
        "What surprised me be their silence.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **What surprised me was their silence.** (Wh-Cleft)",
    },
    {
      id: "test-166-mc-5",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What surprised me _____ their silence.** ("Beni şaşırtan onların sessizliğiydi.")',
      options: ["were", "be", "was", "been"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **was**: What surprised me was their silence. (Wh-Cleft)",
      speakText: "What surprised me was their silence.",
    },
    {
      id: "test-166-mc-6",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ Nisa who solved the problem.** ("Sorunu çözen Nisa’ydı.")',
      options: ["be", "been", "was", "were"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **was**: It was Nisa who solved the problem. (It-Cleft)",
      speakText: "It was Nisa who solved the problem.",
    },
    {
      id: "test-166-fb-1",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) Nisa who solved the problem.** ("Sorunu çözen Nisa’ydı.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: It was Nisa who solved the problem. (It-Cleft)",
      speakText: "It was Nisa who solved the problem.",
    },
    {
      id: "test-166-fb-2",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was Nisa _____ solved the problem.** ("Sorunu çözen Nisa’ydı.")',
      answer: "who",
      acceptedAnswers: ["who"],
      explanation:
        "Doğru cevap **who**: It was Nisa who solved the problem. (It-Cleft)",
      speakText: "It was Nisa who solved the problem.",
    },
    {
      id: "test-166-tf-1",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I needs is a clear deadline." cümlesi ("İhtiyacım olan şey net bir son tarih.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needs** yerine **need** gelmeli: What I need is a clear deadline.",
    },
    {
      id: "test-166-tf-2",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It was Nisa which solved the problem." cümlesi ("Sorunu çözen Nisa’ydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which** yerine **who** gelmeli: It was Nisa who solved the problem.",
    },
    {
      id: "test-166-tf-3",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is a clear deadline." cümlesi ("İhtiyacım olan şey net bir son tarih.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **What I need is a clear deadline.** (Wh-Cleft)",
      speakText: "What I need is a clear deadline.",
    },
    {
      id: "test-166-tf-4",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It am honesty that I value most." cümlesi ("En çok değer verdiğim şey dürüstlüktür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: It is honesty that I value most.",
    },
    {
      id: "test-166-listen-1",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It is honesty that I value most.",
      answer: "It is honesty that I value most.",
      acceptedAnswers: [
        "It is honesty that I value most.",
        "It is honesty that I value most",
        "It's honesty that I value most.",
        "It's honesty that I value most",
      ],
      explanation:
        'Duyulan cümle: **It is honesty that I value most.** ("En çok değer verdiğim şey dürüstlüktür.")',
    },
    {
      id: "test-166-listen-2",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What I need is a clear deadline.",
      answer: "What I need is a clear deadline.",
      acceptedAnswers: [
        "What I need is a clear deadline.",
        "What I need is a clear deadline",
      ],
      explanation:
        'Duyulan cümle: **What I need is a clear deadline.** ("İhtiyacım olan şey net bir son tarih.")',
    },
  ],
};
