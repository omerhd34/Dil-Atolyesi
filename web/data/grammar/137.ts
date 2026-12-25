import type { TopicContent } from "@/data/grammar/types";

export const topicContent137: TopicContent = {
  topicId: "137",
  level: "B2",
  title: "İleri Edat Kullanımları",
  titleEng: "Advanced Prepositions",
  titleEx: "Despite, Owing To, Due To, Regarding",
  intro:
    "Bazı edatlar yalnızca yer ve zaman değil; sebep, zıtlık ve konu ilişkisi de kurar. **\\Despite\\** «-e rağmen», **\\owing to\\** ve **\\due to\\** «nedeniyle», **\\regarding\\** «ile ilgili olarak» demektir. Hepsinin ardından cümle değil, isim ya da **\\-ing\\** gelir: **\\The flight was cancelled due to fog.\\** Daha resmî oldukları için rapor, haber ve iş yazışmalarında sık görülürler.",
  testIntro:
    "Bu test, **İleri Edat Kullanımları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "137-1",
        title: "İleri Edat Kullanımları",
        titleEn: "Advanced Prepositions",
        paragraphs: [
          "**İleri Edat Kullanımları** **\\Despite\\**, **\\Owing To\\**, **\\Due To\\**, **\\Regarding\\** resmî ve akademik metinlerde neden, konu ve tutum bildirir.",
          "**\\Despite\\** isim öbeği alır; zıtlık kurar. **\\Owing To\\** / **\\Due To\\** neden bildirir. **\\Regarding\\** konu açar.",
          "**\\In Terms Of\\** / **\\With Regard To\\** yazılı üslupta yaygındır. Bağımlı fiiller (**\\Depend On\\**, **\\Apologise For\\**, **\\Good At\\**) sabit kalıplar gerektirir.",
          "Kısa paragraf yaz: en az iki **\\Despite\\** ve bir **\\Regarding\\** kullan.",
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
            en: "\\Despite\\ the rain, we went out.",
            tr: "Yağmura rağmen dışarı çıktık.",
            note: "despite + isim",
          },
          {
            en: "\\Owing to\\ bad weather, the flight was delayed.",
            tr: "Kötü hava nedeniyle uçuş gecikti.",
            note: "resmî neden bildirimi",
          },
          {
            en: "The delay was \\due to\\ technical problems.",
            tr: "Gecikme teknik sorunlardan kaynaklandı.",
            note: "due to (+ isim)",
          },
          {
            en: "\\Regarding\\ your request, we will reply soon.",
            tr: "Talebinizle ilgili yakında yanıt vereceğiz.",
            note: "konu hakkında",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "137-mc-1",
      subtopicId: "137-1",
      type: "multiple_choice",
      prompt:
        '"Regarding your request, we will reply soon." ifadesinin Türkçesi hangisidir?',
      options: [
        "Talebinizle ilgili yakında yanıt vereceğiz.",
        "Yağmura rağmen dışarı çıktık.",
        "Gecikme teknik sorunlardan kaynaklandı.",
        "Kötü hava nedeniyle uçuş gecikti.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Talebinizle ilgili yakında yanıt vereceğiz.**",
      speakText: "Regarding your request, we will reply soon.",
    },
    {
      id: "137-mc-2",
      subtopicId: "137-1",
      type: "multiple_choice",
      prompt:
        '"Despite the rain, we went out." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kötü hava nedeniyle uçuş gecikti.",
        "Talebinizle ilgili yakında yanıt vereceğiz.",
        "Yağmura rağmen dışarı çıktık.",
        "Gecikme teknik sorunlardan kaynaklandı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yağmura rağmen dışarı çıktık.**",
      speakText: "Despite the rain, we went out.",
    },
    {
      id: "137-mc-3",
      subtopicId: "137-1",
      type: "multiple_choice",
      prompt:
        '"Owing to bad weather, the flight was delayed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Talebinizle ilgili yakında yanıt vereceğiz.",
        "Gecikme teknik sorunlardan kaynaklandı.",
        "Yağmura rağmen dışarı çıktık.",
        "Kötü hava nedeniyle uçuş gecikti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kötü hava nedeniyle uçuş gecikti.**",
      speakText: "Owing to bad weather, the flight was delayed.",
    },
    {
      id: "137-mc-4",
      subtopicId: "137-1",
      type: "multiple_choice",
      prompt:
        '"The delay was due to technical problems." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmura rağmen dışarı çıktık.",
        "Gecikme teknik sorunlardan kaynaklandı.",
        "Kötü hava nedeniyle uçuş gecikti.",
        "Talebinizle ilgili yakında yanıt vereceğiz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Gecikme teknik sorunlardan kaynaklandı.**",
      speakText: "The delay was due to technical problems.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "137-fb-1",
      subtopicId: "137-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ your request, we will reply soon.** ("Talebinizle ilgili yakında yanıt vereceğiz.")',
      answer: "Regarding",
      acceptedAnswers: ["Regarding"],
      explanation:
        "Doğru cevap **Regarding**: Regarding your request, we will reply soon. (konu hakkında)",
      speakText: "Regarding your request, we will reply soon.",
    },
    {
      id: "137-fb-2",
      subtopicId: "137-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The delay was _____ technical problems.** ("Gecikme teknik sorunlardan kaynaklandı.")',
      answer: "due to",
      acceptedAnswers: ["due to"],
      explanation:
        "Doğru cevap **due to**: The delay was due to technical problems. (due to (+ isim))",
      speakText: "The delay was due to technical problems.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "137-tf-1",
      subtopicId: "137-1",
      type: "true_false",
      prompt:
        '"Although the rain, we went out." cümlesi ("Yağmura rağmen dışarı çıktık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Although** yerine **Despite** gelmeli: Despite the rain, we went out.",
    },
    {
      id: "137-tf-2",
      subtopicId: "137-1",
      type: "true_false",
      prompt:
        '"The delay was due to technical problems." cümlesi ("Gecikme teknik sorunlardan kaynaklandı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The delay was due to technical problems.** (due to (+ isim))",
      speakText: "The delay was due to technical problems.",
    },
    {
      id: "137-tf-3",
      subtopicId: "137-1",
      type: "true_false",
      prompt:
        '"Despite the rain, we went out." cümlesi ("Yağmura rağmen dışarı çıktık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Despite the rain, we went out.** (despite + isim)",
      speakText: "Despite the rain, we went out.",
    },
  ],
  exercisesMatching: [
    {
      id: "137-match-1",
      subtopicId: "137-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Owing to bad weather, the flight was delayed.",
          right: "Kötü hava nedeniyle uçuş gecikti.",
        },
        {
          left: "The delay was due to technical problems.",
          right: "Gecikme teknik sorunlardan kaynaklandı.",
        },
        {
          left: "Despite the rain, we went out.",
          right: "Yağmura rağmen dışarı çıktık.",
        },
        {
          left: "Regarding your request, we will reply soon.",
          right: "Talebinizle ilgili yakında yanıt vereceğiz.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "137-listen-1",
      subtopicId: "137-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The delay was due to technical problems.",
      answer: "The delay was due to technical problems.",
      acceptedAnswers: [
        "The delay was due to technical problems.",
        "The delay was due to technical problems",
      ],
      explanation:
        'Duyulan cümle: **The delay was due to technical problems.** ("Gecikme teknik sorunlardan kaynaklandı.")',
    },
    {
      id: "137-listen-2",
      subtopicId: "137-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Regarding your request, we will reply soon.",
      answer: "Regarding your request, we will reply soon.",
      acceptedAnswers: [
        "Regarding your request, we will reply soon.",
        "Regarding your request we will reply soon.",
        "Regarding your request, we will reply soon",
        "Regarding your request, we'll reply soon.",
        "Regarding your request we'll reply soon.",
        "Regarding your request, we'll reply soon",
      ],
      explanation:
        'Duyulan cümle: **Regarding your request, we will reply soon.** ("Talebinizle ilgili yakında yanıt vereceğiz.")',
    },
  ],
  test: [
    {
      id: "test-137-mc-1",
      subtopicId: "137-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the rain, we went out.** ("Yağmura rağmen dışarı çıktık.")',
      options: ["Although", "Despite"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Despite**: Despite the rain, we went out. (despite + isim)",
      speakText: "Despite the rain, we went out.",
    },
    {
      id: "test-137-mc-2",
      subtopicId: "137-1",
      type: "multiple_choice",
      prompt:
        '"Yağmura rağmen dışarı çıktık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The delay was due to technical problems.",
        "Owing to bad weather, the flight was delayed.",
        "Despite the rain, we went out.",
        "Although the rain, we went out.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Despite the rain, we went out.** (despite + isim)",
    },
    {
      id: "test-137-fb-1",
      subtopicId: "137-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the rain, we went out.** ("Yağmura rağmen dışarı çıktık.")',
      answer: "Despite",
      acceptedAnswers: ["Despite"],
      explanation:
        "Doğru cevap **Despite**: Despite the rain, we went out. (despite + isim)",
      speakText: "Despite the rain, we went out.",
    },
    {
      id: "test-137-fb-2",
      subtopicId: "137-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ bad weather, the flight was delayed.** ("Kötü hava nedeniyle uçuş gecikti.")',
      answer: "Owing to",
      acceptedAnswers: ["Owing to"],
      explanation:
        "Doğru cevap **Owing to**: Owing to bad weather, the flight was delayed. (resmî neden bildirimi)",
      speakText: "Owing to bad weather, the flight was delayed.",
    },
    {
      id: "test-137-tf-1",
      subtopicId: "137-1",
      type: "true_false",
      prompt:
        '"Owing to bad weather, the flight was delayed." cümlesi ("Kötü hava nedeniyle uçuş gecikti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Owing to bad weather, the flight was delayed.** (resmî neden bildirimi)",
      speakText: "Owing to bad weather, the flight was delayed.",
    },
    {
      id: "test-137-tf-2",
      subtopicId: "137-1",
      type: "true_false",
      prompt:
        '"Regarding your request, we will reply soon." cümlesi ("Talebinizle ilgili yakında yanıt vereceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Regarding your request, we will reply soon.** (konu hakkında)",
      speakText: "Regarding your request, we will reply soon.",
    },
    {
      id: "test-137-listen-1",
      subtopicId: "137-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Despite the rain, we went out.",
      answer: "Despite the rain, we went out.",
      acceptedAnswers: [
        "Despite the rain, we went out.",
        "Despite the rain we went out.",
        "Despite the rain, we went out",
      ],
      explanation:
        'Duyulan cümle: **Despite the rain, we went out.** ("Yağmura rağmen dışarı çıktık.")',
    },
    {
      id: "test-137-listen-2",
      subtopicId: "137-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Owing to bad weather, the flight was delayed.",
      answer: "Owing to bad weather, the flight was delayed.",
      acceptedAnswers: [
        "Owing to bad weather, the flight was delayed.",
        "Owing to bad weather the flight was delayed.",
        "Owing to bad weather, the flight was delayed",
      ],
      explanation:
        'Duyulan cümle: **Owing to bad weather, the flight was delayed.** ("Kötü hava nedeniyle uçuş gecikti.")',
    },
  ],
};
