import type { TopicContent } from "@/data/grammar/types";

export const topicContent115: TopicContent = {
  topicId: "115",
  level: "B2",
  title: "İleri Modal Perfect Yapıları",
  titleEng: "Advanced Modal Perfects",
  titleEx: "Might Have, Could Have, Should Have, Must Have",
  intro:
    "Geçmiş hakkında konuşurken modal seçimi bütün tonu değiştirir. **\\You might have told me!\\** sitem, **\\You could have been hurt\\** kıl payı atlatılmış bir tehlike, **\\You should have asked\\** eleştiri, **\\You must have been scared\\** ise güçlü bir tahmin bildirir. Yapı hepsinde aynıdır: modal + **\\have\\** + **V3**. Farkı yaratan, konuşanın olaya nereden baktığıdır.",
  testIntro:
    "Bu test, **İleri Modal Perfect Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "115-1",
        title: "İleri Modal Perfect Yapıları",
        titleEn: "Advanced Modal Perfects",
        paragraphs: [
          "Olasılık: **\\He might have forgotten.\\** Eleştiri: **\\You should have called.\\** Çıkarım: **\\She must have left.\\**",
          "**\\Could have\\** hem olasılık hem «yapabilirdim (yapmadım)».",
          "Bağlam hangi anlamın geçerli olduğunu belirler.",
          "Bir olay için olasılık, çıkarım ve eleştiri cümlesi yaz.",
        ],
        examplesTitle: "İleri modal perfect",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\might have missed\\ the email.",
            tr: "E-postayı kaçırmış olabilir.",
            note: "might have",
          },
          {
            en: "You \\could have warned\\ me!",
            tr: "Beni uyarabilirdin!",
            note: "could have",
          },
          {
            en: "She \\should have been\\ more careful.",
            tr: "Daha dikkatli olmalıydı.",
            note: "should have",
          },
          {
            en: "They \\must have arrived\\ by now.",
            tr: "Şimdiye kadar varmış olmalılar.",
            note: "must have",
          },
          {
            en: "I \\could have done\\ better.",
            tr: "Daha iyi yapabilirdim.",
            note: "potansiyel",
          },
          {
            en: "He \\can't have meant\\ that.",
            tr: "Bunu kastetmiş olamaz.",
            note: "can't have",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "115-mc-1",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt: '"Beni uyarabilirdin!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You could have warning me!",
        "You could have warned me!",
        "You could have warn me!",
        "I could have done better.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **You could have warned me!** (could have)",
    },
    {
      id: "115-mc-2",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"They must have arrived by now." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha dikkatli olmalıydı.",
        "Bunu kastetmiş olamaz.",
        "Şimdiye kadar varmış olmalılar.",
        "Beni uyarabilirdin!",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Şimdiye kadar varmış olmalılar.**",
      speakText: "They must have arrived by now.",
    },
    {
      id: "115-mc-3",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ the email.** ("E-postayı kaçırmış olabilir.")',
      options: [
        "might have missing",
        "might have miss",
        "mights have missed",
        "might have missed",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **might have missed**: He might have missed the email. (might have)",
      speakText: "He might have missed the email.",
    },
    {
      id: "115-mc-4",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt: '"I could have done better." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha iyi yapabilirdim.",
        "Bunu kastetmiş olamaz.",
        "Beni uyarabilirdin!",
        "E-postayı kaçırmış olabilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Daha iyi yapabilirdim.**",
      speakText: "I could have done better.",
    },
    {
      id: "115-mc-5",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt: '"He can\'t have meant that." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha iyi yapabilirdim.",
        "Bunu kastetmiş olamaz.",
        "E-postayı kaçırmış olabilir.",
        "Şimdiye kadar varmış olmalılar.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bunu kastetmiş olamaz.**",
      speakText: "He can't have meant that.",
    },
    {
      id: "115-mc-6",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ me!** ("Beni uyarabilirdin!")',
      options: [
        "could have warning",
        "could have warned",
        "coulds have warned",
        "could have warn",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **could have warned**: You could have warned me! (could have)",
      speakText: "You could have warned me!",
    },
    {
      id: "115-mc-7",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt: '"You could have warned me!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha iyi yapabilirdim.",
        "Bunu kastetmiş olamaz.",
        "Şimdiye kadar varmış olmalılar.",
        "Beni uyarabilirdin!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Beni uyarabilirdin!**",
      speakText: "You could have warned me!",
    },
    {
      id: "115-mc-8",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"She should have been more careful." ifadesinin Türkçesi hangisidir?',
      options: [
        "E-postayı kaçırmış olabilir.",
        "Şimdiye kadar varmış olmalılar.",
        "Daha dikkatli olmalıydı.",
        "Daha iyi yapabilirdim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Daha dikkatli olmalıydı.**",
      speakText: "She should have been more careful.",
    },
    {
      id: "115-mc-9",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"He might have missed the email." ifadesinin Türkçesi hangisidir?',
      options: [
        "E-postayı kaçırmış olabilir.",
        "Bunu kastetmiş olamaz.",
        "Beni uyarabilirdin!",
        "Daha iyi yapabilirdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **E-postayı kaçırmış olabilir.**",
      speakText: "He might have missed the email.",
    },
    {
      id: "115-mc-10",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ better.** ("Daha iyi yapabilirdim.")',
      options: [
        "could to have done",
        "could have done",
        "coulds have done",
        "could has done",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **could have done**: I could have done better. (potansiyel)",
      speakText: "I could have done better.",
    },
    {
      id: "115-mc-11",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"Bunu kastetmiş olamaz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He can't have meaning that.",
        "He can't have meant that.",
        "He can't have mean that.",
        "He might have missed the email.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **He can't have meant that.** (can't have)",
    },
    {
      id: "115-mc-12",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"Daha dikkatli olmalıydı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She should have been more careful.",
        "They must have arrived by now.",
        "She shoulds have been more careful.",
        "She should has been more careful.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She should have been more careful.** (should have)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "115-fb-1",
      subtopicId: "115-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ (warn) me!** ("Beni uyarabilirdin!")',
      answer: "could have warned",
      acceptedAnswers: ["could have warned"],
      explanation:
        "Doğru cevap **could have warned**: You could have warned me! (could have)",
      speakText: "You could have warned me!",
    },
    {
      id: "115-fb-2",
      subtopicId: "115-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ better.** ("Daha iyi yapabilirdim.")',
      answer: "could have done",
      acceptedAnswers: ["could have done"],
      explanation:
        "Doğru cevap **could have done**: I could have done better. (potansiyel)",
      speakText: "I could have done better.",
    },
    {
      id: "115-fb-3",
      subtopicId: "115-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ more careful.** ("Daha dikkatli olmalıydı.")',
      answer: "should have been",
      acceptedAnswers: ["should have been"],
      explanation:
        "Doğru cevap **should have been**: She should have been more careful. (should have)",
      speakText: "She should have been more careful.",
    },
    {
      id: "115-fb-4",
      subtopicId: "115-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (arrive) by now.** ("Şimdiye kadar varmış olmalılar.")',
      answer: "must have arrived",
      acceptedAnswers: ["must have arrived"],
      explanation:
        "Doğru cevap **must have arrived**: They must have arrived by now. (must have)",
      speakText: "They must have arrived by now.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "115-tf-1",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"She shoulds have been more careful." cümlesi ("Daha dikkatli olmalıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **shoulds have been** yerine **should have been** gelmeli: She should have been more careful.",
    },
    {
      id: "115-tf-2",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"You could have warn me!" cümlesi ("Beni uyarabilirdin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **could have warn** yerine **could have warned** gelmeli: You could have warned me!",
    },
    {
      id: "115-tf-3",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"He can\'t have mean that." cümlesi ("Bunu kastetmiş olamaz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can't have mean** yerine **can't have meant** gelmeli: He can't have meant that.",
    },
    {
      id: "115-tf-4",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"She should have been more careful." cümlesi ("Daha dikkatli olmalıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She should have been more careful.** (should have)",
      speakText: "She should have been more careful.",
    },
    {
      id: "115-tf-5",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"They must have arrived by now." cümlesi ("Şimdiye kadar varmış olmalılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They must have arrived by now.** (must have)",
      speakText: "They must have arrived by now.",
    },
    {
      id: "115-tf-6",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"I could have done better." cümlesi ("Daha iyi yapabilirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I could have done better.** (potansiyel)",
      speakText: "I could have done better.",
    },
    {
      id: "115-tf-7",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"He might have missed the email." cümlesi ("E-postayı kaçırmış olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He might have missed the email.** (might have)",
      speakText: "He might have missed the email.",
    },
    {
      id: "115-tf-8",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"They must have arrive by now." cümlesi ("Şimdiye kadar varmış olmalılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **must have arrive** yerine **must have arrived** gelmeli: They must have arrived by now.",
    },
  ],
  exercisesMatching: [
    {
      id: "115-match-1",
      subtopicId: "115-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
      ],
    },
    {
      id: "115-match-2",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
      ],
    },
    {
      id: "115-match-3",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
      ],
    },
    {
      id: "115-match-4",
      subtopicId: "115-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
      ],
    },
    {
      id: "115-match-5",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
      ],
    },
    {
      id: "115-match-6",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
      ],
    },
    {
      id: "115-match-7",
      subtopicId: "115-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
      ],
    },
    {
      id: "115-match-8",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
      ],
    },
    {
      id: "115-match-9",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
      ],
    },
    {
      id: "115-match-10",
      subtopicId: "115-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
      ],
    },
    {
      id: "115-match-11",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
      ],
    },
    {
      id: "115-match-12",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
      ],
    },
    {
      id: "115-match-13",
      subtopicId: "115-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
      ],
    },
    {
      id: "115-match-14",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She should have been more careful.",
          right: "Daha dikkatli olmalıydı.",
        },
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
        {
          left: "He can't have meant that.",
          right: "Bunu kastetmiş olamaz.",
        },
      ],
    },
    {
      id: "115-match-15",
      subtopicId: "115-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I could have done better.",
          right: "Daha iyi yapabilirdim.",
        },
        {
          left: "They must have arrived by now.",
          right: "Şimdiye kadar varmış olmalılar.",
        },
        {
          left: "He might have missed the email.",
          right: "E-postayı kaçırmış olabilir.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarabilirdin!",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "115-listen-1",
      subtopicId: "115-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He might have missed the email.",
      answer: "He might have missed the email.",
      acceptedAnswers: [
        "He might have missed the email.",
        "He might have missed the email",
      ],
      explanation:
        'Duyulan cümle: **He might have missed the email.** ("E-postayı kaçırmış olabilir.")',
    },
    {
      id: "115-listen-2",
      subtopicId: "115-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She should have been more careful.",
      answer: "She should have been more careful.",
      acceptedAnswers: [
        "She should have been more careful.",
        "She should have been more careful",
      ],
      explanation:
        'Duyulan cümle: **She should have been more careful.** ("Daha dikkatli olmalıydı.")',
    },
    {
      id: "115-listen-3",
      subtopicId: "115-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He can't have meant that.",
      answer: "He can't have meant that.",
      acceptedAnswers: [
        "He can't have meant that.",
        "He can't have meant that",
        "He cannot have meant that.",
        "He cannot have meant that",
      ],
      explanation:
        'Duyulan cümle: **He can\'t have meant that.** ("Bunu kastetmiş olamaz.")',
    },
    {
      id: "115-listen-4",
      subtopicId: "115-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You could have warned me!",
      answer: "You could have warned me!",
      acceptedAnswers: [
        "You could have warned me!",
        "You could have warned me",
      ],
      explanation:
        'Duyulan cümle: **You could have warned me!** ("Beni uyarabilirdin!")',
    },
  ],
  test: [
    {
      id: "test-115-mc-1",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"Daha iyi yapabilirdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They must have arrived by now.",
        "I coulds have done better.",
        "I could have done better.",
        "I could has done better.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I could have done better.** (potansiyel)",
    },
    {
      id: "test-115-mc-2",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ by now.** ("Şimdiye kadar varmış olmalılar.")',
      options: [
        "must have arrive",
        "musts have arrived",
        "must have arriving",
        "must have arrived",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **must have arrived**: They must have arrived by now. (must have)",
      speakText: "They must have arrived by now.",
    },
    {
      id: "test-115-mc-3",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ more careful.** ("Daha dikkatli olmalıydı.")',
      options: [
        "should to have been",
        "should have been",
        "should has been",
        "shoulds have been",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **should have been**: She should have been more careful. (should have)",
      speakText: "She should have been more careful.",
    },
    {
      id: "test-115-mc-4",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ that.** ("Bunu kastetmiş olamaz.")',
      options: [
        "can't have mean",
        "can't have meant",
        "can't have meaning",
        "can't have meaned",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **can't have meant**: He can't have meant that. (can't have)",
      speakText: "He can't have meant that.",
    },
    {
      id: "test-115-mc-5",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"E-postayı kaçırmış olabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He might have missed the email.",
        "You could have warned me!",
        "He might have miss the email.",
        "He might have missing the email.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He might have missed the email.** (might have)",
    },
    {
      id: "test-115-mc-6",
      subtopicId: "115-1",
      type: "multiple_choice",
      prompt:
        '"Şimdiye kadar varmış olmalılar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They must have arrive by now.",
        "I could have done better.",
        "They must have arrived by now.",
        "They must have arriving by now.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They must have arrived by now.** (must have)",
    },
    {
      id: "test-115-fb-1",
      subtopicId: "115-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (miss) the email.** ("E-postayı kaçırmış olabilir.")',
      answer: "might have missed",
      acceptedAnswers: ["might have missed"],
      explanation:
        "Doğru cevap **might have missed**: He might have missed the email. (might have)",
      speakText: "He might have missed the email.",
    },
    {
      id: "test-115-fb-2",
      subtopicId: "115-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (mean) that.** ("Bunu kastetmiş olamaz.")',
      answer: "can't have meant",
      acceptedAnswers: ["can't have meant", "cannot have meant"],
      explanation:
        "Doğru cevap **can't have meant**: He can't have meant that. (can't have)",
      speakText: "He can't have meant that.",
    },
    {
      id: "test-115-tf-1",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"I coulds have done better." cümlesi ("Daha iyi yapabilirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **coulds have done** yerine **could have done** gelmeli: I could have done better.",
    },
    {
      id: "test-115-tf-2",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"He might have miss the email." cümlesi ("E-postayı kaçırmış olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **might have miss** yerine **might have missed** gelmeli: He might have missed the email.",
    },
    {
      id: "test-115-tf-3",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"He can\'t have meant that." cümlesi ("Bunu kastetmiş olamaz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He can't have meant that.** (can't have)",
      speakText: "He can't have meant that.",
    },
    {
      id: "test-115-tf-4",
      subtopicId: "115-1",
      type: "true_false",
      prompt:
        '"You could have warned me!" cümlesi ("Beni uyarabilirdin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You could have warned me!** (could have)",
      speakText: "You could have warned me!",
    },
    {
      id: "test-115-listen-1",
      subtopicId: "115-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I could have done better.",
      answer: "I could have done better.",
      acceptedAnswers: [
        "I could have done better.",
        "I could have done better",
      ],
      explanation:
        'Duyulan cümle: **I could have done better.** ("Daha iyi yapabilirdim.")',
    },
    {
      id: "test-115-listen-2",
      subtopicId: "115-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They must have arrived by now.",
      answer: "They must have arrived by now.",
      acceptedAnswers: [
        "They must have arrived by now.",
        "They must have arrived by now",
      ],
      explanation:
        'Duyulan cümle: **They must have arrived by now.** ("Şimdiye kadar varmış olmalılar.")',
    },
  ],
};
