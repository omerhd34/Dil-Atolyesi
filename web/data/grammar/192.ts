import type { TopicContent } from "@/data/grammar/types";

export const topicContent192: TopicContent = {
  topicId: "192",
  level: "C2",
  title: "Karmaşık Participle Yapıları",
  titleEng: "Complex Participle Constructions",
  titleEx: "Complex Participle, Stacked Modifiers",
  intro:
    "Karmaşık participle yapılarında birden fazla niteleyici aynı ismi ya da cümleyi katman katman açıklar: **\\Exhausted by the journey and having eaten nothing all day, she fell asleep.\\** İlk bölüm edilgen, ikincisi öncelik bildiren bir yapıdır; ikisi de aynı özneye bağlanır. İsimden önce gelen bileşik sıfatlar da bu aileye girer: **\\a rapidly changing world\\**. Sıralama, zaman ve önem ilişkisini korumalıdır.",
  testIntro:
    "Bu test, **Karmaşık Participle Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "192-1",
        title: "Karmaşık Participle Yapıları",
        titleEn: "Complex Participle Constructions",
        paragraphs: [
          "**Karmaşık Participle Yapıları** (Complex Participle Constructions) C2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\Complex Participle\\**, **\\Stacked Modifiers\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\While Doing\\** ile eşzamanlı eylem netleşir.",
          "Perfect participle (**\\Complex Participle\\**, **\\Stacked Modifiers\\**) önce tamamlanan eylemi ana cümleden önce gösterir; sırada önce–sonra ilişkisini Türkçe «-dıktan sonra» ile karşılaştır.",
          "Önce iki örneği sesli oku; ardından aynı **\\Complex Participle\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Complex participle\\ strings modify one noun.",
            tr: "Karmaşık participle dizileri tek bir ismi niteler.",
            note: "Complex Participle",
          },
          {
            en: "Avoid \\complex participle\\ piles without commas.",
            tr: "Virgülsüz karmaşık participle yığınından kaçın.",
            note: "Complex Participle",
          },
          {
            en: "\\Stacked modifiers\\ before a noun need fixed order.",
            tr: "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
            note: "Stacked Modifiers",
          },
          {
            en: "Read \\stacked modifiers\\ aloud to test rhythm.",
            tr: "Ritmi denemek için üst üste niteleyicileri sesli oku.",
            note: "Stacked Modifiers",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "192-mc-1",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        '"Avoid complex participle piles without commas." ifadesinin Türkçesi hangisidir?',
      options: [
        "Virgülsüz karmaşık participle yığınından kaçın.",
        "Karmaşık participle dizileri tek bir ismi niteler.",
        "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
        "Ritmi denemek için üst üste niteleyicileri sesli oku.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Virgülsüz karmaşık participle yığınından kaçın.**",
      speakText: "Avoid complex participle piles without commas.",
    },
    {
      id: "192-mc-2",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        '"Stacked modifiers before a noun need fixed order." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ritmi denemek için üst üste niteleyicileri sesli oku.",
        "Karmaşık participle dizileri tek bir ismi niteler.",
        "Virgülsüz karmaşık participle yığınından kaçın.",
        "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İsimden önceki üst üste niteleyiciler sabit sıra ister.**",
      speakText: "Stacked modifiers before a noun need fixed order.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "192-fb-1",
      subtopicId: "192-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ before a noun need fixed order.** ("İsimden önceki üst üste niteleyiciler sabit sıra ister.")',
      answer: "Stacked modifiers",
      acceptedAnswers: ["Stacked modifiers"],
      explanation:
        "Doğru cevap **Stacked modifiers**: Stacked modifiers before a noun need fixed order. (Stacked Modifiers)",
      speakText: "Stacked modifiers before a noun need fixed order.",
    },
    {
      id: "192-fb-2",
      subtopicId: "192-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ strings modify one noun.** ("Karmaşık participle dizileri tek bir ismi niteler.")',
      answer: "Complex participle",
      acceptedAnswers: ["Complex participle"],
      explanation:
        "Doğru cevap **Complex participle**: Complex participle strings modify one noun. (Complex Participle)",
      speakText: "Complex participle strings modify one noun.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "192-tf-1",
      subtopicId: "192-1",
      type: "true_false",
      prompt:
        '"Stacked modifiers before a noun need fixed order." cümlesi ("İsimden önceki üst üste niteleyiciler sabit sıra ister.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Stacked modifiers before a noun need fixed order.** (Stacked Modifiers)",
      speakText: "Stacked modifiers before a noun need fixed order.",
    },
    {
      id: "192-tf-2",
      subtopicId: "192-1",
      type: "true_false",
      prompt:
        '"Complex participle strings modify one noun." cümlesi ("Karmaşık participle dizileri tek bir ismi niteler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Complex participle strings modify one noun.** (Complex Participle)",
      speakText: "Complex participle strings modify one noun.",
    },
  ],
  exercisesMatching: [
    {
      id: "192-match-1",
      subtopicId: "192-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Stacked modifiers before a noun need fixed order.",
          right: "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
        },
        {
          left: "Complex participle strings modify one noun.",
          right: "Karmaşık participle dizileri tek bir ismi niteler.",
        },
        {
          left: "Read stacked modifiers aloud to test rhythm.",
          right: "Ritmi denemek için üst üste niteleyicileri sesli oku.",
        },
        {
          left: "Avoid complex participle piles without commas.",
          right: "Virgülsüz karmaşık participle yığınından kaçın.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "192-listen-1",
      subtopicId: "192-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Complex participle strings modify one noun.",
      answer: "Complex participle strings modify one noun.",
      acceptedAnswers: [
        "Complex participle strings modify one noun.",
        "Complex participle strings modify one noun",
      ],
      explanation:
        'Duyulan cümle: **Complex participle strings modify one noun.** ("Karmaşık participle dizileri tek bir ismi niteler.")',
    },
    {
      id: "192-listen-2",
      subtopicId: "192-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Read stacked modifiers aloud to test rhythm.",
      answer: "Read stacked modifiers aloud to test rhythm.",
      acceptedAnswers: [
        "Read stacked modifiers aloud to test rhythm.",
        "Read stacked modifiers aloud to test rhythm",
      ],
      explanation:
        'Duyulan cümle: **Read stacked modifiers aloud to test rhythm.** ("Ritmi denemek için üst üste niteleyicileri sesli oku.")',
    },
  ],
  test: [
    {
      id: "test-192-mc-1",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        '"Read stacked modifiers aloud to test rhythm." ifadesinin Türkçesi hangisidir?',
      options: [
        "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
        "Virgülsüz karmaşık participle yığınından kaçın.",
        "Karmaşık participle dizileri tek bir ismi niteler.",
        "Ritmi denemek için üst üste niteleyicileri sesli oku.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Ritmi denemek için üst üste niteleyicileri sesli oku.**",
      speakText: "Read stacked modifiers aloud to test rhythm.",
    },
    {
      id: "test-192-mc-2",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        '"Complex participle strings modify one noun." ifadesinin Türkçesi hangisidir?',
      options: [
        "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
        "Karmaşık participle dizileri tek bir ismi niteler.",
        "Ritmi denemek için üst üste niteleyicileri sesli oku.",
        "Virgülsüz karmaşık participle yığınından kaçın.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Karmaşık participle dizileri tek bir ismi niteler.**",
      speakText: "Complex participle strings modify one noun.",
    },
    {
      id: "test-192-fb-1",
      subtopicId: "192-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Read _____ aloud to test rhythm.** ("Ritmi denemek için üst üste niteleyicileri sesli oku.")',
      answer: "stacked modifiers",
      acceptedAnswers: ["stacked modifiers"],
      explanation:
        "Doğru cevap **stacked modifiers**: Read stacked modifiers aloud to test rhythm. (Stacked Modifiers)",
      speakText: "Read stacked modifiers aloud to test rhythm.",
    },
    {
      id: "test-192-fb-2",
      subtopicId: "192-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Avoid _____ piles without commas.** ("Virgülsüz karmaşık participle yığınından kaçın.")',
      answer: "complex participle",
      acceptedAnswers: ["complex participle"],
      explanation:
        "Doğru cevap **complex participle**: Avoid complex participle piles without commas. (Complex Participle)",
      speakText: "Avoid complex participle piles without commas.",
    },
    {
      id: "test-192-tf-1",
      subtopicId: "192-1",
      type: "true_false",
      prompt:
        '"Read stacked modifiers aloud to test rhythm." cümlesi ("Ritmi denemek için üst üste niteleyicileri sesli oku.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Read stacked modifiers aloud to test rhythm.** (Stacked Modifiers)",
      speakText: "Read stacked modifiers aloud to test rhythm.",
    },
    {
      id: "test-192-tf-2",
      subtopicId: "192-1",
      type: "true_false",
      prompt:
        '"Avoid complex participle piles without commas." cümlesi ("Virgülsüz karmaşık participle yığınından kaçın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Avoid complex participle piles without commas.** (Complex Participle)",
      speakText: "Avoid complex participle piles without commas.",
    },
    {
      id: "test-192-listen-1",
      subtopicId: "192-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Stacked modifiers before a noun need fixed order.",
      answer: "Stacked modifiers before a noun need fixed order.",
      acceptedAnswers: [
        "Stacked modifiers before a noun need fixed order.",
        "Stacked modifiers before a noun need fixed order",
      ],
      explanation:
        'Duyulan cümle: **Stacked modifiers before a noun need fixed order.** ("İsimden önceki üst üste niteleyiciler sabit sıra ister.")',
    },
    {
      id: "test-192-listen-2",
      subtopicId: "192-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Avoid complex participle piles without commas.",
      answer: "Avoid complex participle piles without commas.",
      acceptedAnswers: [
        "Avoid complex participle piles without commas.",
        "Avoid complex participle piles without commas",
      ],
      explanation:
        'Duyulan cümle: **Avoid complex participle piles without commas.** ("Virgülsüz karmaşık participle yığınından kaçın.")',
    },
  ],
};
