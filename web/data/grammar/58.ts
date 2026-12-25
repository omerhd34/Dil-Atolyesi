import type { TopicContent } from "@/data/grammar/types";

export const topicContent58: TopicContent = {
  topicId: "58",
  level: "A2",
  title: "Temel Edilgen Yapı",
  titleEng: "Basic Passive Voice",
  titleEx: "Be + V3, Present Passive, Past Passive, By",
  intro:
    "Edilgen yapıda önemli olan işi kimin yaptığı değil, işin neye yapıldığıdır: **\\The window was broken.\\** (Cam kırıldı.) Kalıbı **\\be\\** + **V3** şeklindedir; zamanı **\\be\\** fiili gösterir: **\\is made\\** şimdiyi, **\\was made\\** geçmişi anlatır. İşi yapan söylenmek istenirse **\\by\\** ile eklenir: **\\The book was written by Orwell.\\** Türkçedeki **-il / -in** ekleri aynı görevi yapar.",
  testIntro:
    "Bu test, **Temel Edilgen Yapı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "58-1",
        title: "Temel Edilgen Yapı",
        titleEn: "Basic Passive Voice",
        paragraphs: [
          "Aktif: **\\They built the bridge.\\** Edilgen: **\\The bridge was built (by them).\\**",
          "Şimdiki edilgen **\\am/is/are + V3\\**; geçmiş **\\was/were + V3\\**. **\\By\\** faili belirtir.",
          "Edilgende nesne özne yerine geçer; fiil üçüncü halde kalır.",
          "Haber başlığı tarzında iki aktif cümleyi edilgene çevir.",
        ],
        examplesTitle: "Passive voice",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "English \\is spoken\\ here.",
            tr: "Burada İngilizce konuşulur.",
            note: "present passive",
          },
          {
            en: "The window \\was broken\\.",
            tr: "Pencere kırıldı.",
            note: "past passive",
          },
          {
            en: "The letter \\was sent\\ \\by email\\.",
            tr: "Mektup e-postayla gönderildi.",
            note: "by",
          },
          {
            en: "These cars \\are made\\ in Turkey.",
            tr: "Bu arabalar Türkiye'de üretiliyor.",
            note: "are + V3",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "58-mc-1",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"The letter was sent by email." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada İngilizce konuşulur.",
        "Pencere kırıldı.",
        "Mektup e-postayla gönderildi.",
        "Bu arabalar Türkiye'de üretiliyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Mektup e-postayla gönderildi.**",
      speakText: "The letter was sent by email.",
    },
    {
      id: "58-mc-2",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"Pencere kırıldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The window was broken.",
        "The letter was sent by email.",
        "The window was broke.",
        "The window was break.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **The window was broken.** (past passive)",
    },
    {
      id: "58-mc-3",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"The window was broken." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu arabalar Türkiye'de üretiliyor.",
        "Burada İngilizce konuşulur.",
        "Mektup e-postayla gönderildi.",
        "Pencere kırıldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Pencere kırıldı.**",
      speakText: "The window was broken.",
    },
    {
      id: "58-mc-4",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"English is spoken here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada İngilizce konuşulur.",
        "Bu arabalar Türkiye'de üretiliyor.",
        "Mektup e-postayla gönderildi.",
        "Pencere kırıldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Burada İngilizce konuşulur.**",
      speakText: "English is spoken here.",
    },
    {
      id: "58-mc-5",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The letter _____ by email.** ("Mektup e-postayla gönderildi.")',
      options: ["was sent", "were sent", "was send", "was sends"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was sent**: The letter was sent by email. (by)",
      speakText: "The letter was sent by email.",
    },
    {
      id: "58-mc-6",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The window _____.** ("Pencere kırıldı.")',
      options: ["was breaks", "was break", "was broke", "was broken"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was broken**: The window was broken. (past passive)",
      speakText: "The window was broken.",
    },
    {
      id: "58-mc-7",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        '"Bu arabalar Türkiye\'de üretiliyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "These cars are makes in Turkey.",
        "These cars are make in Turkey.",
        "These cars are made in Turkey.",
        "The letter was sent by email.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **These cars are made in Turkey.** (are + V3)",
    },
    {
      id: "58-mc-8",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        '"These cars are made in Turkey." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada İngilizce konuşulur.",
        "Bu arabalar Türkiye'de üretiliyor.",
        "Pencere kırıldı.",
        "Mektup e-postayla gönderildi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bu arabalar Türkiye'de üretiliyor.**",
      speakText: "These cars are made in Turkey.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "58-fb-1",
      subtopicId: "58-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **These cars _____ (make) in Turkey.** ("Bu arabalar Türkiye\'de üretiliyor.")',
      answer: "are made",
      acceptedAnswers: ["are made"],
      explanation:
        "Doğru cevap **are made**: These cars are made in Turkey. (are + V3)",
      speakText: "These cars are made in Turkey.",
    },
    {
      id: "58-fb-2",
      subtopicId: "58-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The letter _____ (send) by email.** ("Mektup e-postayla gönderildi.")',
      answer: "was sent",
      acceptedAnswers: ["was sent"],
      explanation:
        "Doğru cevap **was sent**: The letter was sent by email. (by)",
      speakText: "The letter was sent by email.",
    },
    {
      id: "58-fb-3",
      subtopicId: "58-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The letter was sent _____.** ("Mektup e-postayla gönderildi.")',
      answer: "by email",
      acceptedAnswers: ["by email"],
      explanation:
        "Doğru cevap **by email**: The letter was sent by email. (by)",
      speakText: "The letter was sent by email.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "58-tf-1",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"English is spoke here." cümlesi ("Burada İngilizce konuşulur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **is spoke** yerine **is spoken** gelmeli: English is spoken here.",
    },
    {
      id: "58-tf-2",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"The letter was send by email." cümlesi ("Mektup e-postayla gönderildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was send** yerine **was sent** gelmeli: The letter was sent by email.",
    },
    {
      id: "58-tf-3",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"The window was broke." cümlesi ("Pencere kırıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was broke** yerine **was broken** gelmeli: The window was broken.",
    },
    {
      id: "58-tf-4",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"The letter was sent by email." cümlesi ("Mektup e-postayla gönderildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The letter was sent by email.** (by)",
      speakText: "The letter was sent by email.",
    },
    {
      id: "58-tf-5",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"English is spoken here." cümlesi ("Burada İngilizce konuşulur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **English is spoken here.** (present passive)",
      speakText: "English is spoken here.",
    },
    {
      id: "58-tf-6",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"These cars are made in Turkey." cümlesi ("Bu arabalar Türkiye\'de üretiliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **These cars are made in Turkey.** (are + V3)",
      speakText: "These cars are made in Turkey.",
    },
  ],
  exercisesMatching: [
    {
      id: "58-match-1",
      subtopicId: "58-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The window was broken.",
          right: "Pencere kırıldı.",
        },
        {
          left: "The letter was sent by email.",
          right: "Mektup e-postayla gönderildi.",
        },
        {
          left: "English is spoken here.",
          right: "Burada İngilizce konuşulur.",
        },
        {
          left: "These cars are made in Turkey.",
          right: "Bu arabalar Türkiye'de üretiliyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "58-listen-1",
      subtopicId: "58-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "These cars are made in Turkey.",
      answer: "These cars are made in Turkey.",
      acceptedAnswers: [
        "These cars are made in Turkey.",
        "These cars are made in Turkey",
      ],
      explanation:
        'Duyulan cümle: **These cars are made in Turkey.** ("Bu arabalar Türkiye\'de üretiliyor.")',
    },
    {
      id: "58-listen-2",
      subtopicId: "58-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "English is spoken here.",
      answer: "English is spoken here.",
      acceptedAnswers: ["English is spoken here.", "English is spoken here"],
      explanation:
        'Duyulan cümle: **English is spoken here.** ("Burada İngilizce konuşulur.")',
    },
  ],
  test: [
    {
      id: "test-58-mc-1",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        '"Mektup e-postayla gönderildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The letter was send by email.",
        "The letter was sent by email.",
        "The window was broken.",
        "The letter was sends by email.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **The letter was sent by email.** (by)",
    },
    {
      id: "test-58-mc-2",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **English _____ here.** ("Burada İngilizce konuşulur.")',
      options: ["is speaks", "is spoke", "is spoken", "is speak"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is spoken**: English is spoken here. (present passive)",
      speakText: "English is spoken here.",
    },
    {
      id: "test-58-mc-3",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        '"Burada İngilizce konuşulur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "English is spoke here.",
        "These cars are made in Turkey.",
        "English is speak here.",
        "English is spoken here.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **English is spoken here.** (present passive)",
    },
    {
      id: "test-58-mc-4",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **These cars _____ in Turkey.** ("Bu arabalar Türkiye\'de üretiliyor.")',
      options: ["are makes", "am made", "are make", "are made"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **are made**: These cars are made in Turkey. (are + V3)",
      speakText: "These cars are made in Turkey.",
    },
    {
      id: "test-58-fb-1",
      subtopicId: "58-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **English _____ (speak) here.** ("Burada İngilizce konuşulur.")',
      answer: "is spoken",
      acceptedAnswers: ["is spoken"],
      explanation:
        "Doğru cevap **is spoken**: English is spoken here. (present passive)",
      speakText: "English is spoken here.",
    },
    {
      id: "test-58-fb-2",
      subtopicId: "58-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The window _____ (break).** ("Pencere kırıldı.")',
      answer: "was broken",
      acceptedAnswers: ["was broken"],
      explanation:
        "Doğru cevap **was broken**: The window was broken. (past passive)",
      speakText: "The window was broken.",
    },
    {
      id: "test-58-tf-1",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"These cars are make in Turkey." cümlesi ("Bu arabalar Türkiye\'de üretiliyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are make** yerine **are made** gelmeli: These cars are made in Turkey.",
    },
    {
      id: "test-58-tf-2",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"The window was broken." cümlesi ("Pencere kırıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The window was broken.** (past passive)",
      speakText: "The window was broken.",
    },
    {
      id: "test-58-listen-1",
      subtopicId: "58-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The letter was sent by email.",
      answer: "The letter was sent by email.",
      acceptedAnswers: [
        "The letter was sent by email.",
        "The letter was sent by email",
      ],
      explanation:
        'Duyulan cümle: **The letter was sent by email.** ("Mektup e-postayla gönderildi.")',
    },
    {
      id: "test-58-listen-2",
      subtopicId: "58-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The window was broken.",
      answer: "The window was broken.",
      acceptedAnswers: ["The window was broken.", "The window was broken"],
      explanation:
        'Duyulan cümle: **The window was broken.** ("Pencere kırıldı.")',
    },
  ],
};
