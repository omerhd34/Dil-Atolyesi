import type { TopicContent } from "@/data/grammar/types";

export const topicContent136: TopicContent = {
  topicId: "136",
  level: "B2",
  title: "İleri Miktar Belirteçleri",
  titleEng: "Advanced Quantifiers",
  titleEx: "All Of, None Of, Most Of, Few, Little",
  intro:
    "**\\All of, most of, none of\\** kalıpları belirli bir grubun ne kadarından söz edildiğini anlatır. **\\Of\\** kullanıldığında ismin önüne **\\the, my, these\\** gibi bir belirleyici ya da zamir gelir: **\\most of the students\\**, **\\all of them\\**. Genelleme yaparken **\\of\\** kullanılmaz: **\\most people\\**. **\\Few\\** ve **\\little\\** yetersizliği vurgular; **\\a few\\** ve **\\a little\\** ise az da olsa var olduğunu söyler.",
  testIntro:
    "Bu test, **İleri Miktar Belirteçleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "136-1",
        title: "İleri Miktar Belirteçleri",
        titleEn: "Advanced Quantifiers",
        paragraphs: [
          "**İleri Miktar Belirteçleri** **\\All Of\\**, **\\None Of\\**, **\\Most Of\\**, **\\Few\\** miktar ve kapsam belirtir; tekil/çoğul isim seçimiyle birlikte düşünülür.",
          "**\\All\\** / **\\Every\\** / **\\Each\\** farklı kapsam verir: all toplam, every tekil dağılım, each tekil vurgu. **\\Both\\** ve **\\Either\\** ikili seçimde kullanılır.",
          "**\\All Of\\**, **\\None Of\\**, **\\Most Of\\** belirli grubu işaret eder; **\\Few\\** ve **\\Little\\** olumsuz ton taşıyabilir.",
          "Aynı isimle dört cümle kur; her birinde farklı **\\All Of\\** türevi kullan.",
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
            en: "\\All of\\ the tickets were sold.",
            tr: "Biletlerin hepsi satıldı.",
            note: "all of + belirli grup",
          },
          {
            en: "\\None of\\ us knew the answer.",
            tr: "Hiçbirimiz cevabı bilmiyordu.",
            note: "none of + çoğul",
          },
          {
            en: "\\Most of\\ the work is done.",
            tr: "İşin çoğu bitti.",
            note: "çoğunluk",
          },
          {
            en: "\\Few\\ people understand quantum physics.",
            tr: "Çok az insan kuantum fiziğini anlar.",
            note: "few = olumsuz ton (az sayıda)",
          },
          {
            en: "There is \\little\\ hope left.",
            tr: "Neredeyse hiç umut kalmadı.",
            note: "little + sayılamayan",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "136-mc-1",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        '"Few people understand quantum physics." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok az insan kuantum fiziğini anlar.",
        "Biletlerin hepsi satıldı.",
        "Hiçbirimiz cevabı bilmiyordu.",
        "İşin çoğu bitti.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Çok az insan kuantum fiziğini anlar.**",
      speakText: "Few people understand quantum physics.",
    },
    {
      id: "136-mc-2",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"All of the tickets were sold." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşin çoğu bitti.",
        "Çok az insan kuantum fiziğini anlar.",
        "Neredeyse hiç umut kalmadı.",
        "Biletlerin hepsi satıldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Biletlerin hepsi satıldı.**",
      speakText: "All of the tickets were sold.",
    },
    {
      id: "136-mc-3",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ people understand quantum physics.** ("Çok az insan kuantum fiziğini anlar.")',
      options: ["Few", "Little"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Few**: Few people understand quantum physics. (few = olumsuz ton (az sayıda))",
      speakText: "Few people understand quantum physics.",
    },
    {
      id: "136-mc-4",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"Most of the work is done." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiçbirimiz cevabı bilmiyordu.",
        "İşin çoğu bitti.",
        "Neredeyse hiç umut kalmadı.",
        "Biletlerin hepsi satıldı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İşin çoğu bitti.**",
      speakText: "Most of the work is done.",
    },
    {
      id: "136-mc-5",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        '"Neredeyse hiç umut kalmadı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There is few hope left.",
        "All of the tickets were sold.",
        "There is little hope left.",
        "None of us knew the answer.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **There is little hope left.** (little + sayılamayan)",
    },
    {
      id: "136-mc-6",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"None of us knew the answer." ifadesinin Türkçesi hangisidir?',
      options: [
        "Neredeyse hiç umut kalmadı.",
        "Biletlerin hepsi satıldı.",
        "Hiçbirimiz cevabı bilmiyordu.",
        "Çok az insan kuantum fiziğini anlar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hiçbirimiz cevabı bilmiyordu.**",
      speakText: "None of us knew the answer.",
    },
    {
      id: "136-mc-7",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"There is little hope left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Biletlerin hepsi satıldı.",
        "İşin çoğu bitti.",
        "Neredeyse hiç umut kalmadı.",
        "Çok az insan kuantum fiziğini anlar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Neredeyse hiç umut kalmadı.**",
      speakText: "There is little hope left.",
    },
    {
      id: "136-mc-8",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        '"Çok az insan kuantum fiziğini anlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Most of the work is done.",
        "Little people understand quantum physics.",
        "All of the tickets were sold.",
        "Few people understand quantum physics.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Few people understand quantum physics.** (few = olumsuz ton (az sayıda))",
    },
  ],
  exercisesFillBlank: [
    {
      id: "136-fb-1",
      subtopicId: "136-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ people understand quantum physics.** ("Çok az insan kuantum fiziğini anlar.")',
      answer: "Few",
      acceptedAnswers: ["Few"],
      explanation:
        "Doğru cevap **Few**: Few people understand quantum physics. (few = olumsuz ton (az sayıda))",
      speakText: "Few people understand quantum physics.",
    },
    {
      id: "136-fb-2",
      subtopicId: "136-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ us knew the answer.** ("Hiçbirimiz cevabı bilmiyordu.")',
      answer: "None of",
      acceptedAnswers: ["None of"],
      explanation:
        "Doğru cevap **None of**: None of us knew the answer. (none of + çoğul)",
      speakText: "None of us knew the answer.",
    },
    {
      id: "136-fb-3",
      subtopicId: "136-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **There is _____ hope left.** ("Neredeyse hiç umut kalmadı.")',
      answer: "little",
      acceptedAnswers: ["little"],
      explanation:
        "Doğru cevap **little**: There is little hope left. (little + sayılamayan)",
      speakText: "There is little hope left.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "136-tf-1",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"There is few hope left." cümlesi ("Neredeyse hiç umut kalmadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **few** yerine **little** gelmeli: There is little hope left.",
    },
    {
      id: "136-tf-2",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"More of the work is done." cümlesi ("İşin çoğu bitti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **More of** yerine **Most of** gelmeli: Most of the work is done.",
    },
    {
      id: "136-tf-3",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"There is little hope left." cümlesi ("Neredeyse hiç umut kalmadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There is little hope left.** (little + sayılamayan)",
      speakText: "There is little hope left.",
    },
    {
      id: "136-tf-4",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"Few people understand quantum physics." cümlesi ("Çok az insan kuantum fiziğini anlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Few people understand quantum physics.** (few = olumsuz ton (az sayıda))",
      speakText: "Few people understand quantum physics.",
    },
    {
      id: "136-tf-5",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"Most of the work is done." cümlesi ("İşin çoğu bitti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Most of the work is done.** (çoğunluk)",
      speakText: "Most of the work is done.",
    },
    {
      id: "136-tf-6",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"Little people understand quantum physics." cümlesi ("Çok az insan kuantum fiziğini anlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Little** yerine **Few** gelmeli: Few people understand quantum physics.",
    },
  ],
  exercisesMatching: [
    {
      id: "136-match-1",
      subtopicId: "136-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Few people understand quantum physics.",
          right: "Çok az insan kuantum fiziğini anlar.",
        },
        {
          left: "None of us knew the answer.",
          right: "Hiçbirimiz cevabı bilmiyordu.",
        },
        {
          left: "All of the tickets were sold.",
          right: "Biletlerin hepsi satıldı.",
        },
        {
          left: "There is little hope left.",
          right: "Neredeyse hiç umut kalmadı.",
        },
      ],
    },
    {
      id: "136-match-2",
      subtopicId: "136-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "None of us knew the answer.",
          right: "Hiçbirimiz cevabı bilmiyordu.",
        },
        {
          left: "All of the tickets were sold.",
          right: "Biletlerin hepsi satıldı.",
        },
        {
          left: "Most of the work is done.",
          right: "İşin çoğu bitti.",
        },
        {
          left: "There is little hope left.",
          right: "Neredeyse hiç umut kalmadı.",
        },
      ],
    },
    {
      id: "136-match-3",
      subtopicId: "136-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Most of the work is done.",
          right: "İşin çoğu bitti.",
        },
        {
          left: "None of us knew the answer.",
          right: "Hiçbirimiz cevabı bilmiyordu.",
        },
        {
          left: "Few people understand quantum physics.",
          right: "Çok az insan kuantum fiziğini anlar.",
        },
        {
          left: "All of the tickets were sold.",
          right: "Biletlerin hepsi satıldı.",
        },
      ],
    },
    {
      id: "136-match-4",
      subtopicId: "136-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Few people understand quantum physics.",
          right: "Çok az insan kuantum fiziğini anlar.",
        },
        {
          left: "There is little hope left.",
          right: "Neredeyse hiç umut kalmadı.",
        },
        {
          left: "Most of the work is done.",
          right: "İşin çoğu bitti.",
        },
        {
          left: "None of us knew the answer.",
          right: "Hiçbirimiz cevabı bilmiyordu.",
        },
      ],
    },
    {
      id: "136-match-5",
      subtopicId: "136-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Most of the work is done.",
          right: "İşin çoğu bitti.",
        },
        {
          left: "Few people understand quantum physics.",
          right: "Çok az insan kuantum fiziğini anlar.",
        },
        {
          left: "All of the tickets were sold.",
          right: "Biletlerin hepsi satıldı.",
        },
        {
          left: "There is little hope left.",
          right: "Neredeyse hiç umut kalmadı.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "136-listen-1",
      subtopicId: "136-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Most of the work is done.",
      answer: "Most of the work is done.",
      acceptedAnswers: [
        "Most of the work is done.",
        "Most of the work is done",
      ],
      explanation:
        'Duyulan cümle: **Most of the work is done.** ("İşin çoğu bitti.")',
    },
    {
      id: "136-listen-2",
      subtopicId: "136-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Few people understand quantum physics.",
      answer: "Few people understand quantum physics.",
      acceptedAnswers: [
        "Few people understand quantum physics.",
        "Few people understand quantum physics",
      ],
      explanation:
        'Duyulan cümle: **Few people understand quantum physics.** ("Çok az insan kuantum fiziğini anlar.")',
    },
    {
      id: "136-listen-3",
      subtopicId: "136-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "All of the tickets were sold.",
      answer: "All of the tickets were sold.",
      acceptedAnswers: [
        "All of the tickets were sold.",
        "All of the tickets were sold",
      ],
      explanation:
        'Duyulan cümle: **All of the tickets were sold.** ("Biletlerin hepsi satıldı.")',
    },
  ],
  test: [
    {
      id: "test-136-mc-1",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There is _____ hope left.** ("Neredeyse hiç umut kalmadı.")',
      options: ["little", "few"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **little**: There is little hope left. (little + sayılamayan)",
      speakText: "There is little hope left.",
    },
    {
      id: "test-136-mc-2",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"İşin çoğu bitti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There is little hope left.",
        "Most of the work is done.",
        "More of the work is done.",
        "Much of the work is done.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Most of the work is done.** (çoğunluk)",
    },
    {
      id: "test-136-mc-3",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the work is done.** ("İşin çoğu bitti.")',
      options: ["Much of", "More of", "Most of"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Most of**: Most of the work is done. (çoğunluk)",
      speakText: "Most of the work is done.",
    },
    {
      id: "test-136-fb-1",
      subtopicId: "136-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the tickets were sold.** ("Biletlerin hepsi satıldı.")',
      answer: "All of",
      acceptedAnswers: ["All of"],
      explanation:
        "Doğru cevap **All of**: All of the tickets were sold. (all of + belirli grup)",
      speakText: "All of the tickets were sold.",
    },
    {
      id: "test-136-fb-2",
      subtopicId: "136-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the work is done.** ("İşin çoğu bitti.")',
      answer: "Most of",
      acceptedAnswers: ["Most of"],
      explanation:
        "Doğru cevap **Most of**: Most of the work is done. (çoğunluk)",
      speakText: "Most of the work is done.",
    },
    {
      id: "test-136-tf-1",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"None of us knew the answer." cümlesi ("Hiçbirimiz cevabı bilmiyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **None of us knew the answer.** (none of + çoğul)",
      speakText: "None of us knew the answer.",
    },
    {
      id: "test-136-tf-2",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"All of the tickets were sold." cümlesi ("Biletlerin hepsi satıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **All of the tickets were sold.** (all of + belirli grup)",
      speakText: "All of the tickets were sold.",
    },
    {
      id: "test-136-listen-1",
      subtopicId: "136-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "There is little hope left.",
      answer: "There is little hope left.",
      acceptedAnswers: [
        "There is little hope left.",
        "There is little hope left",
      ],
      explanation:
        'Duyulan cümle: **There is little hope left.** ("Neredeyse hiç umut kalmadı.")',
    },
    {
      id: "test-136-listen-2",
      subtopicId: "136-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "None of us knew the answer.",
      answer: "None of us knew the answer.",
      acceptedAnswers: [
        "None of us knew the answer.",
        "None of us knew the answer",
      ],
      explanation:
        'Duyulan cümle: **None of us knew the answer.** ("Hiçbirimiz cevabı bilmiyordu.")',
    },
  ],
};
