import type { TopicContent } from "@/data/grammar/types";

export const topicContent147: TopicContent = {
  topicId: "147",
  level: "C1",
  title: "İleri Modal Çıkarım Yapıları",
  titleEng: "Advanced Modal Deduction",
  titleEx: "Must Have, Can't Have, Deduction",
  intro:
    "Çıkarım yaparken seçilen modal, konuşanın ne kadar emin olduğunu gösterir. Geçmiş için **\\must have\\** neredeyse kesinliği, **\\can't have\\** ve **\\couldn't have\\** imkânsızlığı, **\\may have\\** ve **\\might have\\** açık ihtimali bildirir. **\\The lights are off; they must have gone out.\\** cümlesinde kanıt da sonuç da bellidir. **\\Surely\\**, **\\presumably\\** ve **\\in all likelihood\\** gibi ifadeler bu dereceyi daha da inceltir.",
  testIntro:
    "Bu test, **İleri Modal Çıkarım Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "147-1",
        title: "İleri Modal Çıkarım Yapıları",
        titleEn: "Advanced Modal Deduction",
        paragraphs: [
          "**İleri Modal Çıkarım Yapıları** **\\Must Have\\**, **\\Can't Have\\**, **\\Deduction\\** geçmişe dönük olasılık ve çıkarım kurar.",
          "**\\Could Have Been\\** / **\\Might Have Been\\** düşük kesinlikli geçmiş olasılık verir.",
          "**\\Must Have\\** güçlü çıkarım, **\\Can't Have\\** imkânsızlık bildirir. **\\Deduction\\** bağlam kanıtıyla güçlenir.",
          "Olay anlat: izlerden **\\Must Have\\** ile kesin, **\\Can't Have\\** ile elenen yorum yap.",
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
            en: "You \\must have\\ left your bag on the bus.",
            tr: "Çantanı otobüste bırakmış olmalısın.",
            note: "Must Have",
          },
          {
            en: "She \\must have\\ studied hard to score that high.",
            tr: "Bu kadar yüksek almak için çok çalışmış olmalı.",
            note: "Must Have",
          },
          {
            en: "He \\can't have\\ forgotten; he wrote it down.",
            tr: "Unutmuş olamaz; yazmıştı.",
            note: "Can't Have",
          },
          {
            en: "They \\can't have\\ arrived yet; the flight landed ten minutes ago.",
            tr: "Henüz varmış olamazlar; uçak on dakika önce indi.",
            note: "Can't Have",
          },
          {
            en: "From muddy footprints, \\deduction\\ pointed to the garden path.",
            tr: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
            note: "Deduction",
          },
          {
            en: "Logical \\deduction\\ often beats wild guessing.",
            tr: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
            note: "Deduction",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "147-mc-1",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Unutmuş olamaz; yazmıştı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He can't have forgotten; he wrote it down.",
        "He can't has forgotten; he wrote it down.",
        "He can't having forgotten; he wrote it down.",
        "From muddy footprints, deduction pointed to the garden path.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He can't have forgotten; he wrote it down.** (Can't Have)",
    },
    {
      id: "147-mc-2",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Logical deduction often beats wild guessing." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çantanı otobüste bırakmış olmalısın.",
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Unutmuş olamaz; yazmıştı.",
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.**",
      speakText: "Logical deduction often beats wild guessing.",
    },
    {
      id: "147-mc-3",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"She must have studied hard to score that high." ifadesinin Türkçesi hangisidir?',
      options: [
        "Unutmuş olamaz; yazmıştı.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        "Çantanı otobüste bırakmış olmalısın.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Bu kadar yüksek almak için çok çalışmış olmalı.**",
      speakText: "She must have studied hard to score that high.",
    },
    {
      id: "147-mc-4",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ studied hard to score that high.** ("Bu kadar yüksek almak için çok çalışmış olmalı.")',
      options: ["must have", "must having", "must has", "must is"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must have**: She must have studied hard to score that high. (Must Have)",
      speakText: "She must have studied hard to score that high.",
    },
    {
      id: "147-mc-5",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Bu kadar yüksek almak için çok çalışmış olmalı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She must having studied hard to score that high.",
        "She must has studied hard to score that high.",
        "You must have left your bag on the bus.",
        "She must have studied hard to score that high.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She must have studied hard to score that high.** (Must Have)",
    },
    {
      id: "147-mc-6",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." ifadesinin Türkçesi hangisidir?',
      options: [
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        "Çantanı otobüste bırakmış olmalısın.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.**",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
    },
    {
      id: "147-mc-7",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"He can\'t have forgotten; he wrote it down." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Unutmuş olamaz; yazmıştı.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Unutmuş olamaz; yazmıştı.**",
      speakText: "He can't have forgotten; he wrote it down.",
    },
    {
      id: "147-mc-8",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"You must have left your bag on the bus." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Çantanı otobüste bırakmış olmalısın.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Çantanı otobüste bırakmış olmalısın.**",
      speakText: "You must have left your bag on the bus.",
    },
    {
      id: "147-mc-9",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ arrived yet; the flight landed ten minutes ago.** ("Henüz varmış olamazlar; uçak on dakika önce indi.")',
      options: ["can't have", "can't having", "can't has", "can't is"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **can't have**: They can't have arrived yet; the flight landed ten minutes ago. (Can't Have)",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
    },
    {
      id: "147-mc-10",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu kadar yüksek almak için çok çalışmış olmalı.",
        "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        "Henüz varmış olamazlar; uçak on dakika önce indi.",
        "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Henüz varmış olamazlar; uçak on dakika önce indi.**",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "147-fb-1",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ forgotten; he wrote it down.** ("Unutmuş olamaz; yazmıştı.")',
      answer: "can't have",
      acceptedAnswers: ["can't have", "cannot have"],
      explanation:
        "Doğru cevap **can't have**: He can't have forgotten; he wrote it down. (Can't Have)",
      speakText: "He can't have forgotten; he wrote it down.",
    },
    {
      id: "147-fb-2",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **From muddy footprints, _____ pointed to the garden path.** ("Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.")',
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation:
        "Doğru cevap **deduction**: From muddy footprints, deduction pointed to the garden path. (Deduction)",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
    },
    {
      id: "147-fb-3",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Logical _____ often beats wild guessing.** ("Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.")',
      answer: "deduction",
      acceptedAnswers: ["deduction"],
      explanation:
        "Doğru cevap **deduction**: Logical deduction often beats wild guessing. (Deduction)",
      speakText: "Logical deduction often beats wild guessing.",
    },
    {
      id: "147-fb-4",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ arrived yet; the flight landed ten minutes ago.** ("Henüz varmış olamazlar; uçak on dakika önce indi.")',
      answer: "can't have",
      acceptedAnswers: ["can't have", "cannot have"],
      explanation:
        "Doğru cevap **can't have**: They can't have arrived yet; the flight landed ten minutes ago. (Can't Have)",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "147-tf-1",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must have left your bag on the bus." cümlesi ("Çantanı otobüste bırakmış olmalısın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **You must have left your bag on the bus.** (Must Have)",
      speakText: "You must have left your bag on the bus.",
    },
    {
      id: "147-tf-2",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t has arrived yet; the flight landed ten minutes ago." cümlesi ("Henüz varmış olamazlar; uçak on dakika önce indi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can't has** yerine **can't have** gelmeli: They can't have arrived yet; the flight landed ten minutes ago.",
    },
    {
      id: "147-tf-3",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t has forgotten; he wrote it down." cümlesi ("Unutmuş olamaz; yazmıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can't has** yerine **can't have** gelmeli: He can't have forgotten; he wrote it down.",
    },
    {
      id: "147-tf-4",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"From muddy footprints, deduction pointed to the garden path." cümlesi ("Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **From muddy footprints, deduction pointed to the garden path.** (Deduction)",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
    },
    {
      id: "147-tf-5",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must has studied hard to score that high." cümlesi ("Bu kadar yüksek almak için çok çalışmış olmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **must has** yerine **must have** gelmeli: She must have studied hard to score that high.",
    },
    {
      id: "147-tf-6",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"They can\'t have arrived yet; the flight landed ten minutes ago." cümlesi ("Henüz varmış olamazlar; uçak on dakika önce indi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They can't have arrived yet; the flight landed ten minutes ago.** (Can't Have)",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
    },
    {
      id: "147-tf-7",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"She must have studied hard to score that high." cümlesi ("Bu kadar yüksek almak için çok çalışmış olmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She must have studied hard to score that high.** (Must Have)",
      speakText: "She must have studied hard to score that high.",
    },
  ],
  exercisesMatching: [
    {
      id: "147-match-1",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
      ],
    },
    {
      id: "147-match-2",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-3",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
      ],
    },
    {
      id: "147-match-4",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-5",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
      ],
    },
    {
      id: "147-match-6",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-7",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-8",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
      ],
    },
    {
      id: "147-match-9",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-10",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
      ],
    },
    {
      id: "147-match-11",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
      ],
    },
    {
      id: "147-match-12",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
      ],
    },
    {
      id: "147-match-13",
      subtopicId: "147-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She must have studied hard to score that high.",
          right: "Bu kadar yüksek almak için çok çalışmış olmalı.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
      ],
    },
    {
      id: "147-match-14",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "You must have left your bag on the bus.",
          right: "Çantanı otobüste bırakmış olmalısın.",
        },
      ],
    },
    {
      id: "147-match-15",
      subtopicId: "147-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They can't have arrived yet; the flight landed ten minutes ago.",
          right: "Henüz varmış olamazlar; uçak on dakika önce indi.",
        },
        {
          left: "He can't have forgotten; he wrote it down.",
          right: "Unutmuş olamaz; yazmıştı.",
        },
        {
          left: "Logical deduction often beats wild guessing.",
          right: "Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.",
        },
        {
          left: "From muddy footprints, deduction pointed to the garden path.",
          right: "Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "147-listen-1",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Logical deduction often beats wild guessing.",
      answer: "Logical deduction often beats wild guessing.",
      acceptedAnswers: [
        "Logical deduction often beats wild guessing.",
        "Logical deduction often beats wild guessing",
      ],
      explanation:
        'Duyulan cümle: **Logical deduction often beats wild guessing.** ("Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.")',
    },
    {
      id: "147-listen-2",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You must have left your bag on the bus.",
      answer: "You must have left your bag on the bus.",
      acceptedAnswers: [
        "You must have left your bag on the bus.",
        "You must have left your bag on the bus",
      ],
      explanation:
        'Duyulan cümle: **You must have left your bag on the bus.** ("Çantanı otobüste bırakmış olmalısın.")',
    },
    {
      id: "147-listen-3",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText:
        "They can't have arrived yet; the flight landed ten minutes ago.",
      answer: "They can't have arrived yet; the flight landed ten minutes ago.",
      acceptedAnswers: [
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't have arrived yet the flight landed ten minutes ago.",
        "They can't have arrived yet; the flight landed ten minutes ago",
        "They cannot have arrived yet; the flight landed ten minutes ago.",
        "They cannot have arrived yet the flight landed ten minutes ago.",
        "They cannot have arrived yet; the flight landed ten minutes ago",
      ],
      explanation:
        'Duyulan cümle: **They can\'t have arrived yet; the flight landed ten minutes ago.** ("Henüz varmış olamazlar; uçak on dakika önce indi.")',
    },
    {
      id: "147-listen-4",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She must have studied hard to score that high.",
      answer: "She must have studied hard to score that high.",
      acceptedAnswers: [
        "She must have studied hard to score that high.",
        "She must have studied hard to score that high",
      ],
      explanation:
        'Duyulan cümle: **She must have studied hard to score that high.** ("Bu kadar yüksek almak için çok çalışmış olmalı.")',
    },
  ],
  test: [
    {
      id: "test-147-mc-1",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ forgotten; he wrote it down.** ("Unutmuş olamaz; yazmıştı.")',
      options: ["can't have", "can't having", "can't has", "can't is"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **can't have**: He can't have forgotten; he wrote it down. (Can't Have)",
      speakText: "He can't have forgotten; he wrote it down.",
    },
    {
      id: "test-147-mc-2",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Çantanı otobüste bırakmış olmalısın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He can't have forgotten; he wrote it down.",
        "You must has left your bag on the bus.",
        "You must have left your bag on the bus.",
        "You must having left your bag on the bus.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **You must have left your bag on the bus.** (Must Have)",
    },
    {
      id: "test-147-mc-3",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        '"Henüz varmış olamazlar; uçak on dakika önce indi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You must have left your bag on the bus.",
        "They can't have arrived yet; the flight landed ten minutes ago.",
        "They can't has arrived yet; the flight landed ten minutes ago.",
        "They can't having arrived yet; the flight landed ten minutes ago.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They can't have arrived yet; the flight landed ten minutes ago.** (Can't Have)",
    },
    {
      id: "test-147-mc-4",
      subtopicId: "147-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ left your bag on the bus.** ("Çantanı otobüste bırakmış olmalısın.")',
      options: ["must is", "must have", "must has", "must having"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **must have**: You must have left your bag on the bus. (Must Have)",
      speakText: "You must have left your bag on the bus.",
    },
    {
      id: "test-147-fb-1",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ left your bag on the bus.** ("Çantanı otobüste bırakmış olmalısın.")',
      answer: "must have",
      acceptedAnswers: ["must have"],
      explanation:
        "Doğru cevap **must have**: You must have left your bag on the bus. (Must Have)",
      speakText: "You must have left your bag on the bus.",
    },
    {
      id: "test-147-fb-2",
      subtopicId: "147-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ studied hard to score that high.** ("Bu kadar yüksek almak için çok çalışmış olmalı.")',
      answer: "must have",
      acceptedAnswers: ["must have"],
      explanation:
        "Doğru cevap **must have**: She must have studied hard to score that high. (Must Have)",
      speakText: "She must have studied hard to score that high.",
    },
    {
      id: "test-147-tf-1",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"Logical deduction often beats wild guessing." cümlesi ("Mantıksal çıkarım çoğu zaman rastgele tahminden iyidir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Logical deduction often beats wild guessing.** (Deduction)",
      speakText: "Logical deduction often beats wild guessing.",
    },
    {
      id: "test-147-tf-2",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"You must has left your bag on the bus." cümlesi ("Çantanı otobüste bırakmış olmalısın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **must has** yerine **must have** gelmeli: You must have left your bag on the bus.",
    },
    {
      id: "test-147-tf-3",
      subtopicId: "147-1",
      type: "true_false",
      prompt:
        '"He can\'t have forgotten; he wrote it down." cümlesi ("Unutmuş olamaz; yazmıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He can't have forgotten; he wrote it down.** (Can't Have)",
      speakText: "He can't have forgotten; he wrote it down.",
    },
    {
      id: "test-147-listen-1",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "From muddy footprints, deduction pointed to the garden path.",
      answer: "From muddy footprints, deduction pointed to the garden path.",
      acceptedAnswers: [
        "From muddy footprints, deduction pointed to the garden path.",
        "From muddy footprints deduction pointed to the garden path.",
        "From muddy footprints, deduction pointed to the garden path",
      ],
      explanation:
        'Duyulan cümle: **From muddy footprints, deduction pointed to the garden path.** ("Çamurlu ayak izlerinden çıkarım bahçe yolunu gösterdi.")',
    },
    {
      id: "test-147-listen-2",
      subtopicId: "147-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He can't have forgotten; he wrote it down.",
      answer: "He can't have forgotten; he wrote it down.",
      acceptedAnswers: [
        "He can't have forgotten; he wrote it down.",
        "He can't have forgotten he wrote it down.",
        "He can't have forgotten; he wrote it down",
        "He cannot have forgotten; he wrote it down.",
        "He cannot have forgotten he wrote it down.",
        "He cannot have forgotten; he wrote it down",
      ],
      explanation:
        'Duyulan cümle: **He can\'t have forgotten; he wrote it down.** ("Unutmuş olamaz; yazmıştı.")',
    },
  ],
};
