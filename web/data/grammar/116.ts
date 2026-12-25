import type { TopicContent } from "@/data/grammar/types";

export const topicContent116: TopicContent = {
  topicId: "116",
  level: "B2",
  title: "İleri Edilgen Yapılar",
  titleEng: "Advanced Passive Voice",
  titleEx: "Passive Modals, Get Passive, Have Something Done",
  intro:
    "Edilgen yapı yalnızca **\\be\\** + **V3** ile sınırlı değildir. Modallardan sonra **\\be\\** yalın kalır: **\\It must be done today.\\** **\\Get\\** ile kurulan edilgen daha konuşma dilindendir ve çoğunlukla beklenmedik ya da istenmeyen olaylarda duyulur: **\\He got fired.\\** **\\Have something done\\** ise başkasına yaptırılan işi anlatır: **\\We had the roof repaired.\\**",
  testIntro:
    "Bu test, **İleri Edilgen Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "116-1",
        title: "İleri Edilgen Yapılar",
        titleEn: "Advanced Passive Voice",
        paragraphs: [
          "Modal + **\\be\\** + **\\V3\\**: **\\This can be done\\**, **\\It must be finished today.\\**",
          "**\\Get\\** edilgeni konuşma dili: **\\I got fired.\\** (= **\\I was fired\\**)",
          "**\\Have something done\\** hizmet edilgeni ile birleşir.",
          "İş yerinden üç farklı edilgen örnek yaz.",
        ],
        examplesTitle: "İleri edilgen",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The work \\must be completed\\ today.",
            tr: "İş bugün tamamlanmalı.",
            note: "modal passive",
          },
          {
            en: "This \\can be fixed\\ easily.",
            tr: "Bu kolayca tamir edilebilir.",
            note: "can be + V3",
          },
          {
            en: "He \\got arrested\\ last night.",
            tr: "Dün gece tutuklandı.",
            note: "get passive",
          },
          {
            en: "The room \\is being painted\\.",
            tr: "Oda boyanıyor.",
            note: "continuous passive",
          },
          {
            en: "Reports \\are said to be\\ ready.",
            tr: "Raporların hazır olduğu söyleniyor.",
            note: "are said to",
          },
          {
            en: "I \\had my teeth cleaned\\.",
            tr: "Dişlerimi temizlettim.",
            note: "have done",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "116-mc-1",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Reports _____ ready.** ("Raporların hazır olduğu söyleniyor.")',
      options: [
        "are said to be",
        "is said to be",
        "am said to be",
        "are say to be",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **are said to be**: Reports are said to be ready. (are said to)",
      speakText: "Reports are said to be ready.",
    },
    {
      id: "116-mc-2",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"The room is being painted." ifadesinin Türkçesi hangisidir?',
      options: [
        "Oda boyanıyor.",
        "İş bugün tamamlanmalı.",
        "Bu kolayca tamir edilebilir.",
        "Dişlerimi temizlettim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Oda boyanıyor.**",
      speakText: "The room is being painted.",
    },
    {
      id: "116-mc-3",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ last night.** ("Dün gece tutuklandı.")',
      options: [
        "getted arrested",
        "getting arrested",
        "get arrested",
        "got arrested",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **got arrested**: He got arrested last night. (get passive)",
      speakText: "He got arrested last night.",
    },
    {
      id: "116-mc-4",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        '"Raporların hazır olduğu söyleniyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Reports are say to be ready.",
        "I had my teeth cleaned.",
        "Reports am said to be ready.",
        "Reports are said to be ready.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Reports are said to be ready.** (are said to)",
    },
    {
      id: "116-mc-5",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        '"The work must be completed today." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dün gece tutuklandı.",
        "Oda boyanıyor.",
        "Raporların hazır olduğu söyleniyor.",
        "İş bugün tamamlanmalı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İş bugün tamamlanmalı.**",
      speakText: "The work must be completed today.",
    },
    {
      id: "116-mc-6",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        '"Bu kolayca tamir edilebilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This can be fixed easily.",
        "This can be fixes easily.",
        "This can be fix easily.",
        "I had my teeth cleaned.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **This can be fixed easily.** (can be + V3)",
    },
    {
      id: "116-mc-7",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        '"Dişlerimi temizlettim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I had my teeth cleaned.",
        "I had my teeth clean.",
        "I had my teeth cleaning.",
        "The room is being painted.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **I had my teeth cleaned.** (have done)",
    },
    {
      id: "116-mc-8",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"He got arrested last night." ifadesinin Türkçesi hangisidir?',
      options: [
        "İş bugün tamamlanmalı.",
        "Dün gece tutuklandı.",
        "Bu kolayca tamir edilebilir.",
        "Raporların hazır olduğu söyleniyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Dün gece tutuklandı.**",
      speakText: "He got arrested last night.",
    },
    {
      id: "116-mc-9",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"I had my teeth cleaned." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu kolayca tamir edilebilir.",
        "Oda boyanıyor.",
        "Dün gece tutuklandı.",
        "Dişlerimi temizlettim.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Dişlerimi temizlettim.**",
      speakText: "I had my teeth cleaned.",
    },
    {
      id: "116-mc-10",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"Reports are said to be ready." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu kolayca tamir edilebilir.",
        "Raporların hazır olduğu söyleniyor.",
        "Dün gece tutuklandı.",
        "İş bugün tamamlanmalı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Raporların hazır olduğu söyleniyor.**",
      speakText: "Reports are said to be ready.",
    },
    {
      id: "116-mc-11",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This _____ easily.** ("Bu kolayca tamir edilebilir.")',
      options: ["can be fixes", "can be fix", "can be fixed", "cans be fixed"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **can be fixed**: This can be fixed easily. (can be + V3)",
      speakText: "This can be fixed easily.",
    },
    {
      id: "116-mc-12",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"This can be fixed easily." ifadesinin Türkçesi hangisidir?',
      options: [
        "Oda boyanıyor.",
        "Raporların hazır olduğu söyleniyor.",
        "Bu kolayca tamir edilebilir.",
        "İş bugün tamamlanmalı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bu kolayca tamir edilebilir.**",
      speakText: "This can be fixed easily.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "116-fb-1",
      subtopicId: "116-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (get) last night.** ("Dün gece tutuklandı.")',
      answer: "got arrested",
      acceptedAnswers: ["got arrested"],
      explanation:
        "Doğru cevap **got arrested**: He got arrested last night. (get passive)",
      speakText: "He got arrested last night.",
    },
    {
      id: "116-fb-2",
      subtopicId: "116-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **The room _____ (paint).** ("Oda boyanıyor.")',
      answer: "is being painted",
      acceptedAnswers: ["is being painted"],
      explanation:
        "Doğru cevap **is being painted**: The room is being painted. (continuous passive)",
      speakText: "The room is being painted.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "116-tf-1",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"The room is being painted." cümlesi ("Oda boyanıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The room is being painted.** (continuous passive)",
      speakText: "The room is being painted.",
    },
    {
      id: "116-tf-2",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"This can be fixed easily." cümlesi ("Bu kolayca tamir edilebilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **This can be fixed easily.** (can be + V3)",
      speakText: "This can be fixed easily.",
    },
    {
      id: "116-tf-3",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"Reports am said to be ready." cümlesi ("Raporların hazır olduğu söyleniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am said to be** yerine **are said to be** gelmeli: Reports are said to be ready.",
    },
    {
      id: "116-tf-4",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"I had my teeth cleaning." cümlesi ("Dişlerimi temizlettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had my teeth cleaning** yerine **had my teeth cleaned** gelmeli: I had my teeth cleaned.",
    },
    {
      id: "116-tf-5",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"The room is being paint." cümlesi ("Oda boyanıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **is being paint** yerine **is being painted** gelmeli: The room is being painted.",
    },
    {
      id: "116-tf-6",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"He got arrested last night." cümlesi ("Dün gece tutuklandı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He got arrested last night.** (get passive)",
      speakText: "He got arrested last night.",
    },
    {
      id: "116-tf-7",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"He getted arrested last night." cümlesi ("Dün gece tutuklandı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted arrested** yerine **got arrested** gelmeli: He got arrested last night.",
    },
    {
      id: "116-tf-8",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"Reports are said to be ready." cümlesi ("Raporların hazır olduğu söyleniyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Reports are said to be ready.** (are said to)",
      speakText: "Reports are said to be ready.",
    },
  ],
  exercisesMatching: [
    {
      id: "116-match-1",
      subtopicId: "116-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
      ],
    },
    {
      id: "116-match-2",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "116-match-3",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
      ],
    },
    {
      id: "116-match-4",
      subtopicId: "116-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
      ],
    },
    {
      id: "116-match-5",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
      ],
    },
    {
      id: "116-match-6",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "116-match-7",
      subtopicId: "116-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
      ],
    },
    {
      id: "116-match-8",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
      ],
    },
    {
      id: "116-match-9",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
      ],
    },
    {
      id: "116-match-10",
      subtopicId: "116-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
      ],
    },
    {
      id: "116-match-11",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "I had my teeth cleaned.",
          right: "Dişlerimi temizlettim.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
      ],
    },
    {
      id: "116-match-12",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
      ],
    },
    {
      id: "116-match-13",
      subtopicId: "116-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
      ],
    },
    {
      id: "116-match-14",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "Reports are said to be ready.",
          right: "Raporların hazır olduğu söyleniyor.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
      ],
    },
    {
      id: "116-match-15",
      subtopicId: "116-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The work must be completed today.",
          right: "İş bugün tamamlanmalı.",
        },
        {
          left: "He got arrested last night.",
          right: "Dün gece tutuklandı.",
        },
        {
          left: "This can be fixed easily.",
          right: "Bu kolayca tamir edilebilir.",
        },
        {
          left: "The room is being painted.",
          right: "Oda boyanıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "116-listen-1",
      subtopicId: "116-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Reports are said to be ready.",
      answer: "Reports are said to be ready.",
      acceptedAnswers: [
        "Reports are said to be ready.",
        "Reports are said to be ready",
      ],
      explanation:
        'Duyulan cümle: **Reports are said to be ready.** ("Raporların hazır olduğu söyleniyor.")',
    },
    {
      id: "116-listen-2",
      subtopicId: "116-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I had my teeth cleaned.",
      answer: "I had my teeth cleaned.",
      acceptedAnswers: ["I had my teeth cleaned.", "I had my teeth cleaned"],
      explanation:
        'Duyulan cümle: **I had my teeth cleaned.** ("Dişlerimi temizlettim.")',
    },
    {
      id: "116-listen-3",
      subtopicId: "116-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The room is being painted.",
      answer: "The room is being painted.",
      acceptedAnswers: [
        "The room is being painted.",
        "The room is being painted",
      ],
      explanation:
        'Duyulan cümle: **The room is being painted.** ("Oda boyanıyor.")',
    },
    {
      id: "116-listen-4",
      subtopicId: "116-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "This can be fixed easily.",
      answer: "This can be fixed easily.",
      acceptedAnswers: [
        "This can be fixed easily.",
        "This can be fixed easily",
      ],
      explanation:
        'Duyulan cümle: **This can be fixed easily.** ("Bu kolayca tamir edilebilir.")',
    },
  ],
  test: [
    {
      id: "test-116-mc-1",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        '"İş bugün tamamlanmalı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The work must be completes today.",
        "The room is being painted.",
        "The work must be complete today.",
        "The work must be completed today.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The work must be completed today.** (modal passive)",
    },
    {
      id: "test-116-mc-2",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"Oda boyanıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Reports are said to be ready.",
        "The room is being paints.",
        "The room is being paint.",
        "The room is being painted.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The room is being painted.** (continuous passive)",
    },
    {
      id: "test-116-mc-3",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The work _____ today.** ("İş bugün tamamlanmalı.")',
      options: [
        "musts be completed",
        "must be completed",
        "must be completes",
        "must be complete",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **must be completed**: The work must be completed today. (modal passive)",
      speakText: "The work must be completed today.",
    },
    {
      id: "test-116-mc-4",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The room _____.** ("Oda boyanıyor.")',
      options: [
        "am being painted",
        "is being paints",
        "is being painted",
        "is being paint",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is being painted**: The room is being painted. (continuous passive)",
      speakText: "The room is being painted.",
    },
    {
      id: "test-116-mc-5",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt: '"Dün gece tutuklandı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Reports are said to be ready.",
        "He getted arrested last night.",
        "He got arrested last night.",
        "He getting arrested last night.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **He got arrested last night.** (get passive)",
    },
    {
      id: "test-116-mc-6",
      subtopicId: "116-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____.** ("Dişlerimi temizlettim.")',
      options: [
        "has my teeth cleaned",
        "had my teeth clean",
        "had my teeth cleaned",
        "had my teeth cleaning",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had my teeth cleaned**: I had my teeth cleaned. (have done)",
      speakText: "I had my teeth cleaned.",
    },
    {
      id: "test-116-fb-1",
      subtopicId: "116-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This _____ (fix) easily.** ("Bu kolayca tamir edilebilir.")',
      answer: "can be fixed",
      acceptedAnswers: ["can be fixed"],
      explanation:
        "Doğru cevap **can be fixed**: This can be fixed easily. (can be + V3)",
      speakText: "This can be fixed easily.",
    },
    {
      id: "test-116-fb-2",
      subtopicId: "116-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The work _____ (complete) today.** ("İş bugün tamamlanmalı.")',
      answer: "must be completed",
      acceptedAnswers: ["must be completed"],
      explanation:
        "Doğru cevap **must be completed**: The work must be completed today. (modal passive)",
      speakText: "The work must be completed today.",
    },
    {
      id: "test-116-tf-1",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"This can be fix easily." cümlesi ("Bu kolayca tamir edilebilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can be fix** yerine **can be fixed** gelmeli: This can be fixed easily.",
    },
    {
      id: "test-116-tf-2",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"The work must be complete today." cümlesi ("İş bugün tamamlanmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **must be complete** yerine **must be completed** gelmeli: The work must be completed today.",
    },
    {
      id: "test-116-tf-3",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"The work must be completed today." cümlesi ("İş bugün tamamlanmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The work must be completed today.** (modal passive)",
      speakText: "The work must be completed today.",
    },
    {
      id: "test-116-tf-4",
      subtopicId: "116-1",
      type: "true_false",
      prompt:
        '"I had my teeth cleaned." cümlesi ("Dişlerimi temizlettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I had my teeth cleaned.** (have done)",
      speakText: "I had my teeth cleaned.",
    },
    {
      id: "test-116-listen-1",
      subtopicId: "116-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The work must be completed today.",
      answer: "The work must be completed today.",
      acceptedAnswers: [
        "The work must be completed today.",
        "The work must be completed today",
      ],
      explanation:
        'Duyulan cümle: **The work must be completed today.** ("İş bugün tamamlanmalı.")',
    },
    {
      id: "test-116-listen-2",
      subtopicId: "116-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He got arrested last night.",
      answer: "He got arrested last night.",
      acceptedAnswers: [
        "He got arrested last night.",
        "He got arrested last night",
      ],
      explanation:
        'Duyulan cümle: **He got arrested last night.** ("Dün gece tutuklandı.")',
    },
  ],
};
