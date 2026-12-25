import type { TopicContent } from "@/data/grammar/types";

export const topicContent72: TopicContent = {
  topicId: "72",
  level: "B1",
  title: "İleri Gelecek Zaman Yapıları",
  titleEng: "Advanced Future Forms",
  titleEx: "Will Be Doing, Will Have Done, By",
  intro:
    "Geleceğe iki farklı pencereden bakılabilir. **\\Will be doing\\**, o anda işin **sürüyor** olacağını söyler: **\\At nine, I will be working.\\** **\\Will have done\\** ise o ana kadar işin **bitmiş** olacağını bildirir: **\\By nine, I will have finished.\\** Burada **\\by\\** «en geç, -e kadar» anlamı taşır ve tamamlanma sınırını çizer.",
  testIntro:
    "Bu test, **İleri Gelecek Zaman Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "72-1",
        title: "İleri Gelecek Zaman Yapıları",
        titleEn: "Advanced Future Forms",
        paragraphs: [
          "**\\Future Continuous\\** gelecekte süren eylemi; **\\Future Perfect\\** (**\\will have + V3\\**) gelecekteki bir ana kadar tamamlanmış eylemi anlatır: **\\By June, I will have finished the course.\\**",
          "**\\By\\** + zaman ifadesi **\\Future Perfect\\** ile eşleşir: **\\By then, they will have left.\\**",
          "**\\Will be doing\\** plan veya tahminde yumuşak anlatım sağlar; kesin randevu yerine süreç vurgulanır.",
          "Üç aylık hedefini yaz: bir cümle **\\Future Perfect\\**, bir cümle **\\Future Continuous\\** kullan.",
        ],
        examplesTitle: "İleri gelecek zaman",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\By 2030\\, they \\will have built\\ a new bridge.",
            tr: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
            note: "Future Perfect",
          },
          {
            en: "I \\will be working\\ all day tomorrow.",
            tr: "Yarın bütün gün çalışıyor olacağım.",
            note: "Future Continuous",
          },
          {
            en: "She \\will have graduated\\ \\by next year\\.",
            tr: "Gelecek yıla kadar mezun olmuş olacak.",
            note: "by + Perfect",
          },
          {
            en: "\\By the time\\ you \\read\\ this, I \\will have left\\.",
            tr: "Bunu okuduğunda çoktan gitmiş olacağım.",
            note: "by the time",
          },
          {
            en: "We \\will be celebrating\\ at midnight.",
            tr: "Gece yarısı kutluyor olacağız.",
            note: "süreç",
          },
          {
            en: "He \\won't have finished\\ \\by Friday\\.",
            tr: "Cumaya kadar bitirmiş olmayacak.",
            note: "olumsuz Perfect",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "72-mc-1",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"Cumaya kadar bitirmiş olmayacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He won't have finish by Friday.",
        "I will be working all day tomorrow.",
        "He won't have finishing by Friday.",
        "He won't have finished by Friday.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He won't have finished by Friday.** (olumsuz Perfect)",
    },
    {
      id: "72-mc-2",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ by Friday.** ("Cumaya kadar bitirmiş olmayacak.")',
      options: [
        "won't have finished",
        "won't have finishing",
        "don't will have finished",
        "won't have finish",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **won't have finished**: He won't have finished by Friday. (olumsuz Perfect)",
      speakText: "He won't have finished by Friday.",
    },
    {
      id: "72-mc-3",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"Gece yarısı kutluyor olacağız." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We will be celebrating at midnight.",
        "We will to be celebrating at midnight.",
        "We wills be celebrating at midnight.",
        "By the time you read this, I will have left.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **We will be celebrating at midnight.** (süreç)",
    },
    {
      id: "72-mc-4",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"By the time you read this, I will have left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bunu okuduğunda çoktan gitmiş olacağım.",
        "Cumaya kadar bitirmiş olmayacak.",
        "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        "Yarın bütün gün çalışıyor olacağım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bunu okuduğunda çoktan gitmiş olacağım.**",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "72-mc-5",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"2030\'a kadar yeni bir köprü inşa etmiş olacaklar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He won't have finished by Friday.",
        "By 2030, they will have build a new bridge.",
        "By 2030, they will have building a new bridge.",
        "By 2030, they will have built a new bridge.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **By 2030, they will have built a new bridge.** (Future Perfect)",
    },
    {
      id: "72-mc-6",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"We will be celebrating at midnight." ifadesinin Türkçesi hangisidir?',
      options: [
        "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        "Gece yarısı kutluyor olacağız.",
        "Yarın bütün gün çalışıyor olacağım.",
        "Cumaya kadar bitirmiş olmayacak.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Gece yarısı kutluyor olacağız.**",
      speakText: "We will be celebrating at midnight.",
    },
    {
      id: "72-mc-7",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"She will have graduated by next year." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yarın bütün gün çalışıyor olacağım.",
        "Gelecek yıla kadar mezun olmuş olacak.",
        "Bunu okuduğunda çoktan gitmiş olacağım.",
        "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Gelecek yıla kadar mezun olmuş olacak.**",
      speakText: "She will have graduated by next year.",
    },
    {
      id: "72-mc-8",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"Bunu okuduğunda çoktan gitmiş olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By the time you reading this, I will have left.",
        "By the time you reads this, I will have left.",
        "By the time you read this, I will have left.",
        "By the time you read this, I will have leaving.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **By the time you read this, I will have left.** (by the time)",
    },
    {
      id: "72-mc-9",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"I will be working all day tomorrow." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cumaya kadar bitirmiş olmayacak.",
        "Bunu okuduğunda çoktan gitmiş olacağım.",
        "Yarın bütün gün çalışıyor olacağım.",
        "Gece yarısı kutluyor olacağız.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yarın bütün gün çalışıyor olacağım.**",
      speakText: "I will be working all day tomorrow.",
    },
    {
      id: "72-mc-10",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ at midnight.** ("Gece yarısı kutluyor olacağız.")',
      options: [
        "will be celebrating",
        "wills be celebrating",
        "does will be celebrating",
        "will to be celebrating",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will be celebrating**: We will be celebrating at midnight. (süreç)",
      speakText: "We will be celebrating at midnight.",
    },
    {
      id: "72-mc-11",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ by next year.** ("Gelecek yıla kadar mezun olmuş olacak.")',
      options: [
        "will to have graduated",
        "wills have graduated",
        "will has graduated",
        "will have graduated",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will have graduated**: She will have graduated by next year. (by + Perfect)",
      speakText: "She will have graduated by next year.",
    },
    {
      id: "72-mc-12",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"By 2030, they will have built a new bridge." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cumaya kadar bitirmiş olmayacak.",
        "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        "Yarın bütün gün çalışıyor olacağım.",
        "Gece yarısı kutluyor olacağız.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **2030'a kadar yeni bir köprü inşa etmiş olacaklar.**",
      speakText: "By 2030, they will have built a new bridge.",
    },
    {
      id: "72-mc-13",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"He won\'t have finished by Friday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bunu okuduğunda çoktan gitmiş olacağım.",
        "Gece yarısı kutluyor olacağız.",
        "Cumaya kadar bitirmiş olmayacak.",
        "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Cumaya kadar bitirmiş olmayacak.**",
      speakText: "He won't have finished by Friday.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "72-fb-1",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (work) all day tomorrow.** ("Yarın bütün gün çalışıyor olacağım.")',
      answer: "will be working",
      acceptedAnswers: ["will be working"],
      explanation:
        "Doğru cevap **will be working**: I will be working all day tomorrow. (Future Continuous)",
      speakText: "I will be working all day tomorrow.",
    },
    {
      id: "72-fb-2",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you read this, I will have left.** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
      answer: "By the time",
      acceptedAnswers: ["By the time"],
      explanation:
        "Doğru cevap **By the time**: By the time you read this, I will have left. (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "72-fb-3",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, they will have built a new bridge.** ("2030\'a kadar yeni bir köprü inşa etmiş olacaklar.")',
      answer: "By 2030",
      acceptedAnswers: ["By 2030"],
      explanation:
        "Doğru cevap **By 2030**: By 2030, they will have built a new bridge. (Future Perfect)",
      speakText: "By 2030, they will have built a new bridge.",
    },
    {
      id: "72-fb-4",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He won\'t have finished _____.** ("Cumaya kadar bitirmiş olmayacak.")',
      answer: "by Friday",
      acceptedAnswers: ["by Friday"],
      explanation:
        "Doğru cevap **by Friday**: He won't have finished by Friday. (olumsuz Perfect)",
      speakText: "He won't have finished by Friday.",
    },
    {
      id: "72-fb-5",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ by next year.** ("Gelecek yıla kadar mezun olmuş olacak.")',
      answer: "will have graduated",
      acceptedAnswers: ["will have graduated"],
      explanation:
        "Doğru cevap **will have graduated**: She will have graduated by next year. (by + Perfect)",
      speakText: "She will have graduated by next year.",
    },
    {
      id: "72-fb-6",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time you _____ this, I will have left.** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
      answer: "read",
      acceptedAnswers: ["read"],
      explanation:
        "Doğru cevap **read**: By the time you read this, I will have left. (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "72-fb-7",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ at midnight.** ("Gece yarısı kutluyor olacağız.")',
      answer: "will be celebrating",
      acceptedAnswers: ["will be celebrating"],
      explanation:
        "Doğru cevap **will be celebrating**: We will be celebrating at midnight. (süreç)",
      speakText: "We will be celebrating at midnight.",
    },
    {
      id: "72-fb-8",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By 2030, they _____ (build) a new bridge.** ("2030\'a kadar yeni bir köprü inşa etmiş olacaklar.")',
      answer: "will have built",
      acceptedAnswers: ["will have built"],
      explanation:
        "Doğru cevap **will have built**: By 2030, they will have built a new bridge. (Future Perfect)",
      speakText: "By 2030, they will have built a new bridge.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "72-tf-1",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"We wills be celebrating at midnight." cümlesi ("Gece yarısı kutluyor olacağız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills be celebrating** yerine **will be celebrating** gelmeli: We will be celebrating at midnight.",
    },
    {
      id: "72-tf-2",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"I will be work all day tomorrow." cümlesi ("Yarın bütün gün çalışıyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will be work** yerine **will be working** gelmeli: I will be working all day tomorrow.",
    },
    {
      id: "72-tf-3",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"He won\'t have finished by Friday." cümlesi ("Cumaya kadar bitirmiş olmayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He won't have finished by Friday.** (olumsuz Perfect)",
      speakText: "He won't have finished by Friday.",
    },
    {
      id: "72-tf-4",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"By the time you read this, I will have left." cümlesi ("Bunu okuduğunda çoktan gitmiş olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By the time you read this, I will have left.** (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "72-tf-5",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"We will be celebrating at midnight." cümlesi ("Gece yarısı kutluyor olacağız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We will be celebrating at midnight.** (süreç)",
      speakText: "We will be celebrating at midnight.",
    },
    {
      id: "72-tf-6",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"By the time you reads this, I will have left." cümlesi ("Bunu okuduğunda çoktan gitmiş olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **reads** yerine **read** gelmeli: By the time you read this, I will have left.",
    },
    {
      id: "72-tf-7",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"By 2030, they will have built a new bridge." cümlesi ("2030\'a kadar yeni bir köprü inşa etmiş olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By 2030, they will have built a new bridge.** (Future Perfect)",
      speakText: "By 2030, they will have built a new bridge.",
    },
    {
      id: "72-tf-8",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"By 2030, they will have build a new bridge." cümlesi ("2030\'a kadar yeni bir köprü inşa etmiş olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will have build** yerine **will have built** gelmeli: By 2030, they will have built a new bridge.",
    },
  ],
  exercisesMatching: [
    {
      id: "72-match-1",
      subtopicId: "72-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
      ],
    },
    {
      id: "72-match-2",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
      ],
    },
    {
      id: "72-match-3",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
      ],
    },
    {
      id: "72-match-4",
      subtopicId: "72-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
      ],
    },
    {
      id: "72-match-5",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
      ],
    },
    {
      id: "72-match-6",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
      ],
    },
    {
      id: "72-match-7",
      subtopicId: "72-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
      ],
    },
    {
      id: "72-match-8",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
      ],
    },
    {
      id: "72-match-9",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
      ],
    },
    {
      id: "72-match-10",
      subtopicId: "72-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
      ],
    },
    {
      id: "72-match-11",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
      ],
    },
    {
      id: "72-match-12",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
      ],
    },
    {
      id: "72-match-13",
      subtopicId: "72-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "We will be celebrating at midnight.",
          right: "Gece yarısı kutluyor olacağız.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
      ],
    },
    {
      id: "72-match-14",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "She will have graduated by next year.",
          right: "Gelecek yıla kadar mezun olmuş olacak.",
        },
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
      ],
    },
    {
      id: "72-match-15",
      subtopicId: "72-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By 2030, they will have built a new bridge.",
          right: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
        },
        {
          left: "He won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacak.",
        },
        {
          left: "I will be working all day tomorrow.",
          right: "Yarın bütün gün çalışıyor olacağım.",
        },
        {
          left: "By the time you read this, I will have left.",
          right: "Bunu okuduğunda çoktan gitmiş olacağım.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "72-listen-1",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By 2030, they will have built a new bridge.",
      answer: "By 2030, they will have built a new bridge.",
      acceptedAnswers: [
        "By 2030, they will have built a new bridge.",
        "By 2030 they will have built a new bridge.",
        "By 2030, they will have built a new bridge",
        "By 2030, they'll have built a new bridge.",
        "By 2030 they'll have built a new bridge.",
        "By 2030, they'll have built a new bridge",
      ],
      explanation:
        'Duyulan cümle: **By 2030, they will have built a new bridge.** ("2030\'a kadar yeni bir köprü inşa etmiş olacaklar.")',
    },
    {
      id: "72-listen-2",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We will be celebrating at midnight.",
      answer: "We will be celebrating at midnight.",
      acceptedAnswers: [
        "We will be celebrating at midnight.",
        "We will be celebrating at midnight",
        "We'll be celebrating at midnight.",
        "We'll be celebrating at midnight",
      ],
      explanation:
        'Duyulan cümle: **We will be celebrating at midnight.** ("Gece yarısı kutluyor olacağız.")',
    },
    {
      id: "72-listen-3",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He won't have finished by Friday.",
      answer: "He won't have finished by Friday.",
      acceptedAnswers: [
        "He won't have finished by Friday.",
        "He won't have finished by Friday",
        "He will not have finished by Friday.",
        "He will not have finished by Friday",
        "He'll not have finished by Friday.",
        "He'll not have finished by Friday",
      ],
      explanation:
        'Duyulan cümle: **He won\'t have finished by Friday.** ("Cumaya kadar bitirmiş olmayacak.")',
    },
    {
      id: "72-listen-4",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She will have graduated by next year.",
      answer: "She will have graduated by next year.",
      acceptedAnswers: [
        "She will have graduated by next year.",
        "She will have graduated by next year",
        "She'll have graduated by next year.",
        "She'll have graduated by next year",
      ],
      explanation:
        'Duyulan cümle: **She will have graduated by next year.** ("Gelecek yıla kadar mezun olmuş olacak.")',
    },
  ],
  test: [
    {
      id: "test-72-mc-1",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"Yarın bütün gün çalışıyor olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will have graduated by next year.",
        "I will be working all day tomorrow.",
        "I will be work all day tomorrow.",
        "I will be works all day tomorrow.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I will be working all day tomorrow.** (Future Continuous)",
    },
    {
      id: "test-72-mc-2",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time you read this, I _____.** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
      options: [
        "will have left",
        "will have leave",
        "will have leaving",
        "will have leaved",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will have left**: By the time you read this, I will have left. (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "test-72-mc-3",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By 2030, they _____ a new bridge.** ("2030\'a kadar yeni bir köprü inşa etmiş olacaklar.")',
      options: [
        "will have built",
        "will have build",
        "will have builded",
        "will have building",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will have built**: By 2030, they will have built a new bridge. (Future Perfect)",
      speakText: "By 2030, they will have built a new bridge.",
    },
    {
      id: "test-72-mc-4",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time you _____ this, I will have left.** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
      options: ["to read", "reads", "read", "reading"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **read**: By the time you read this, I will have left. (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "test-72-mc-5",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you read this, I will have left.** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
      options: ["By the time", "By an time"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **By the time**: By the time you read this, I will have left. (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "test-72-mc-6",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ all day tomorrow.** ("Yarın bütün gün çalışıyor olacağım.")',
      options: [
        "will be working",
        "wills be working",
        "will be works",
        "will be work",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will be working**: I will be working all day tomorrow. (Future Continuous)",
      speakText: "I will be working all day tomorrow.",
    },
    {
      id: "test-72-mc-7",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek yıla kadar mezun olmuş olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He won't have finished by Friday.",
        "She wills have graduated by next year.",
        "She will have graduated by next year.",
        "She will has graduated by next year.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She will have graduated by next year.** (by + Perfect)",
    },
    {
      id: "test-72-fb-1",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time you read this, I _____ (leave).** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
      answer: "will have left",
      acceptedAnswers: ["will have left"],
      explanation:
        "Doğru cevap **will have left**: By the time you read this, I will have left. (by the time)",
      speakText: "By the time you read this, I will have left.",
    },
    {
      id: "test-72-fb-2",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (finish) by Friday.** ("Cumaya kadar bitirmiş olmayacak.")',
      answer: "won't have finished",
      acceptedAnswers: ["won't have finished", "will not have finished"],
      explanation:
        "Doğru cevap **won't have finished**: He won't have finished by Friday. (olumsuz Perfect)",
      speakText: "He won't have finished by Friday.",
    },
    {
      id: "test-72-fb-3",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will have graduated _____.** ("Gelecek yıla kadar mezun olmuş olacak.")',
      answer: "by next year",
      acceptedAnswers: ["by next year"],
      explanation:
        "Doğru cevap **by next year**: She will have graduated by next year. (by + Perfect)",
      speakText: "She will have graduated by next year.",
    },
    {
      id: "test-72-tf-1",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"He won\'t have finish by Friday." cümlesi ("Cumaya kadar bitirmiş olmayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **won't have finish** yerine **won't have finished** gelmeli: He won't have finished by Friday.",
    },
    {
      id: "test-72-tf-2",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"She will have graduated by next year." cümlesi ("Gelecek yıla kadar mezun olmuş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She will have graduated by next year.** (by + Perfect)",
      speakText: "She will have graduated by next year.",
    },
    {
      id: "test-72-tf-3",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"I will be working all day tomorrow." cümlesi ("Yarın bütün gün çalışıyor olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I will be working all day tomorrow.** (Future Continuous)",
      speakText: "I will be working all day tomorrow.",
    },
    {
      id: "test-72-tf-4",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"She wills have graduated by next year." cümlesi ("Gelecek yıla kadar mezun olmuş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills have graduated** yerine **will have graduated** gelmeli: She will have graduated by next year.",
    },
    {
      id: "test-72-listen-1",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I will be working all day tomorrow.",
      answer: "I will be working all day tomorrow.",
      acceptedAnswers: [
        "I will be working all day tomorrow.",
        "I will be working all day tomorrow",
        "I'll be working all day tomorrow.",
        "I'll be working all day tomorrow",
      ],
      explanation:
        'Duyulan cümle: **I will be working all day tomorrow.** ("Yarın bütün gün çalışıyor olacağım.")',
    },
    {
      id: "test-72-listen-2",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By the time you read this, I will have left.",
      answer: "By the time you read this, I will have left.",
      acceptedAnswers: [
        "By the time you read this, I will have left.",
        "By the time you read this I will have left.",
        "By the time you read this, I will have left",
        "By the time you read this, I'll have left.",
        "By the time you read this I'll have left.",
        "By the time you read this, I'll have left",
      ],
      explanation:
        'Duyulan cümle: **By the time you read this, I will have left.** ("Bunu okuduğunda çoktan gitmiş olacağım.")',
    },
  ],
};
