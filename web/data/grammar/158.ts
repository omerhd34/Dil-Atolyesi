import type { TopicContent } from "@/data/grammar/types";

export const topicContent158: TopicContent = {
  topicId: "158",
  level: "C1",
  title: "İleri Participle Cümlecikleri",
  titleEng: "Advanced Participle Clauses",
  titleEx: "Participle, Absolute, Reduced",
  intro:
    "Participle cümlecikleri zaman, sebep, koşul ve sonucu bağlaçsız anlatarak yazıyı sıkılaştırır: **\\Seen from above, the city looks tiny.\\** Kısaltılan bölümün gizli öznesi ana cümleninkiyle aynı olmalıdır; değilse «asılı kalan» bir yapı ortaya çıkar. Öznenin farklı olması gerekiyorsa açıkça yazılır ve **absolute** yapı oluşur: **\\The meeting over, everyone left.\\**",
  testIntro:
    "Bu test, **İleri Participle Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "158-1",
        title: "İleri Participle Cümlecikleri",
        titleEn: "Advanced Participle Clauses",
        paragraphs: [
          "**İleri Participle Cümlecikleri** (Advanced Participle Clauses) C1 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\Participle\\**, **\\Absolute\\**, **\\Reduced\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\Reduced\\** ile eşzamanlı eylem netleşir.",
          "Perfect participle (**\\Participle\\**, **\\Absolute\\**) önce tamamlanan eylemi ana cümleden önce gösterir; sırada önce–sonra ilişkisini Türkçe «-dıktan sonra» ile karşılaştır.",
          "Önce iki örneği sesli oku; ardından aynı **\\Participle\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "Glancing at her watch, she hurried out.",
            tr: "Saatine bakarak aceleyle dışarı çıktı.",
            note: "Participle",
          },
          {
            en: "Written in haste, the email contained typos.",
            tr: "Aceleyle yazılan e-postada yazım hataları vardı.",
            note: "Participle",
          },
          {
            en: "The storm over, we continued our walk.",
            tr: "Fırtına bitince yürüyüşe devam ettik.",
            note: "absolute clause",
          },
          {
            en: "All things being equal, option B is cheaper.",
            tr: "Her şey eşitse B seçeneği daha ucuz.",
            note: "Absolute",
          },
          {
            en: "If \\reduced\\ further, the clause would sound abrupt.",
            tr: "Daha da kısaltılırsa cümlecik kesik kalır.",
            note: "Reduced",
          },
          {
            en: "When \\reduced\\ to essentials, the argument is simple.",
            tr: "Özüne indirgenince argüman basittir.",
            note: "Reduced",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "158-mc-1",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"Fırtına bitince yürüyüşe devam ettik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The storm over, we continuing our walk.",
        "The storm over, we continue our walk.",
        "The storm over, we continued our walk.",
        "Written in haste, the email contained typos.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The storm over, we continued our walk.** (absolute clause)",
    },
    {
      id: "158-mc-2",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"If reduced further, the clause would sound abrupt." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fırtına bitince yürüyüşe devam ettik.",
        "Özüne indirgenince argüman basittir.",
        "Aceleyle yazılan e-postada yazım hataları vardı.",
        "Daha da kısaltılırsa cümlecik kesik kalır.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Daha da kısaltılırsa cümlecik kesik kalır.**",
      speakText: "If reduced further, the clause would sound abrupt.",
    },
    {
      id: "158-mc-3",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"When reduced to essentials, the argument is simple." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her şey eşitse B seçeneği daha ucuz.",
        "Fırtına bitince yürüyüşe devam ettik.",
        "Özüne indirgenince argüman basittir.",
        "Daha da kısaltılırsa cümlecik kesik kalır.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Özüne indirgenince argüman basittir.**",
      speakText: "When reduced to essentials, the argument is simple.",
    },
    {
      id: "158-mc-4",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"All things being equal, option B is cheaper." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her şey eşitse B seçeneği daha ucuz.",
        "Özüne indirgenince argüman basittir.",
        "Saatine bakarak aceleyle dışarı çıktı.",
        "Aceleyle yazılan e-postada yazım hataları vardı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Her şey eşitse B seçeneği daha ucuz.**",
      speakText: "All things being equal, option B is cheaper.",
    },
    {
      id: "158-mc-5",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"Glancing at her watch, she hurried out." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fırtına bitince yürüyüşe devam ettik.",
        "Saatine bakarak aceleyle dışarı çıktı.",
        "Daha da kısaltılırsa cümlecik kesik kalır.",
        "Aceleyle yazılan e-postada yazım hataları vardı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Saatine bakarak aceleyle dışarı çıktı.**",
      speakText: "Glancing at her watch, she hurried out.",
    },
    {
      id: "158-mc-6",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"Written in haste, the email contained typos." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her şey eşitse B seçeneği daha ucuz.",
        "Özüne indirgenince argüman basittir.",
        "Fırtına bitince yürüyüşe devam ettik.",
        "Aceleyle yazılan e-postada yazım hataları vardı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Aceleyle yazılan e-postada yazım hataları vardı.**",
      speakText: "Written in haste, the email contained typos.",
    },
    {
      id: "158-mc-7",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"The storm over, we continued our walk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Saatine bakarak aceleyle dışarı çıktı.",
        "Daha da kısaltılırsa cümlecik kesik kalır.",
        "Fırtına bitince yürüyüşe devam ettik.",
        "Özüne indirgenince argüman basittir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Fırtına bitince yürüyüşe devam ettik.**",
      speakText: "The storm over, we continued our walk.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "158-fb-1",
      subtopicId: "158-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **When _____ to essentials, the argument is simple.** ("Özüne indirgenince argüman basittir.")',
      answer: "reduced",
      acceptedAnswers: ["reduced"],
      explanation:
        "Doğru cevap **reduced**: When reduced to essentials, the argument is simple. (Reduced)",
      speakText: "When reduced to essentials, the argument is simple.",
    },
    {
      id: "158-fb-2",
      subtopicId: "158-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If _____ further, the clause would sound abrupt.** ("Daha da kısaltılırsa cümlecik kesik kalır.")',
      answer: "reduced",
      acceptedAnswers: ["reduced"],
      explanation:
        "Doğru cevap **reduced**: If reduced further, the clause would sound abrupt. (Reduced)",
      speakText: "If reduced further, the clause would sound abrupt.",
    },
    {
      id: "158-fb-3",
      subtopicId: "158-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The storm over, we _____ (continue) our walk.** ("Fırtına bitince yürüyüşe devam ettik.")',
      answer: "continued",
      acceptedAnswers: ["continued"],
      explanation:
        "Doğru cevap **continued**: The storm over, we continued our walk. (absolute clause)",
      speakText: "The storm over, we continued our walk.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "158-tf-1",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"All things being equal, option B is cheaper." cümlesi ("Her şey eşitse B seçeneği daha ucuz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **All things being equal, option B is cheaper.** (Absolute)",
      speakText: "All things being equal, option B is cheaper.",
    },
    {
      id: "158-tf-2",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"All things being equal, option B am cheaper." cümlesi ("Her şey eşitse B seçeneği daha ucuz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: All things being equal, option B is cheaper.",
    },
    {
      id: "158-tf-3",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"When reduced to essentials, the argument is simple." cümlesi ("Özüne indirgenince argüman basittir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **When reduced to essentials, the argument is simple.** (Reduced)",
      speakText: "When reduced to essentials, the argument is simple.",
    },
    {
      id: "158-tf-4",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"The storm over, we continued our walk." cümlesi ("Fırtına bitince yürüyüşe devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The storm over, we continued our walk.** (absolute clause)",
      speakText: "The storm over, we continued our walk.",
    },
    {
      id: "158-tf-5",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"The storm over, we continuing our walk." cümlesi ("Fırtına bitince yürüyüşe devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **continuing** yerine **continued** gelmeli: The storm over, we continued our walk.",
    },
    {
      id: "158-tf-6",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"Written in haste, the email contained typos." cümlesi ("Aceleyle yazılan e-postada yazım hataları vardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Written in haste, the email contained typos.** (Participle)",
      speakText: "Written in haste, the email contained typos.",
    },
  ],
  exercisesMatching: [
    {
      id: "158-match-1",
      subtopicId: "158-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
      ],
    },
    {
      id: "158-match-2",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
      ],
    },
    {
      id: "158-match-3",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
      ],
    },
    {
      id: "158-match-4",
      subtopicId: "158-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
      ],
    },
    {
      id: "158-match-5",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
      ],
    },
    {
      id: "158-match-6",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
      ],
    },
    {
      id: "158-match-7",
      subtopicId: "158-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
      ],
    },
    {
      id: "158-match-8",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
      ],
    },
    {
      id: "158-match-9",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
      ],
    },
    {
      id: "158-match-10",
      subtopicId: "158-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
      ],
    },
    {
      id: "158-match-11",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
      ],
    },
    {
      id: "158-match-12",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
      ],
    },
    {
      id: "158-match-13",
      subtopicId: "158-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
      ],
    },
    {
      id: "158-match-14",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "If reduced further, the clause would sound abrupt.",
          right: "Daha da kısaltılırsa cümlecik kesik kalır.",
        },
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
      ],
    },
    {
      id: "158-match-15",
      subtopicId: "158-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Written in haste, the email contained typos.",
          right: "Aceleyle yazılan e-postada yazım hataları vardı.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
        {
          left: "Glancing at her watch, she hurried out.",
          right: "Saatine bakarak aceleyle dışarı çıktı.",
        },
        {
          left: "When reduced to essentials, the argument is simple.",
          right: "Özüne indirgenince argüman basittir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "158-cw-1",
      subtopicId: "158-1",
      type: "crossword",
      rows: 4,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'All things being equal, option B _____ (be) cheaper. ("Her şey eşitse B seçeneği daha ucuz.")',
          answer: "IS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'The storm over, we _____ (continue) our walk. ("Fırtına bitince yürüyüşe devam ettik.")',
          answer: "CONTINUED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'If _____ further, the clause would sound abrupt. ("Daha da kısaltılırsa cümlecik kesik kalır.")',
          answer: "REDUCED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Glancing at her _____, she hurried out. ("Saatine bakarak aceleyle dışarı çıktı.")',
          answer: "WATCH",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "158-listen-1",
      subtopicId: "158-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The storm over, we continued our walk.",
      answer: "The storm over, we continued our walk.",
      acceptedAnswers: [
        "The storm over, we continued our walk.",
        "The storm over we continued our walk.",
        "The storm over, we continued our walk",
      ],
      explanation:
        'Duyulan cümle: **The storm over, we continued our walk.** ("Fırtına bitince yürüyüşe devam ettik.")',
    },
    {
      id: "158-listen-2",
      subtopicId: "158-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Glancing at her watch, she hurried out.",
      answer: "Glancing at her watch, she hurried out.",
      acceptedAnswers: [
        "Glancing at her watch, she hurried out.",
        "Glancing at her watch she hurried out.",
        "Glancing at her watch, she hurried out",
      ],
      explanation:
        'Duyulan cümle: **Glancing at her watch, she hurried out.** ("Saatine bakarak aceleyle dışarı çıktı.")',
    },
    {
      id: "158-listen-3",
      subtopicId: "158-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "When reduced to essentials, the argument is simple.",
      answer: "When reduced to essentials, the argument is simple.",
      acceptedAnswers: [
        "When reduced to essentials, the argument is simple.",
        "When reduced to essentials the argument is simple.",
        "When reduced to essentials, the argument is simple",
      ],
      explanation:
        'Duyulan cümle: **When reduced to essentials, the argument is simple.** ("Özüne indirgenince argüman basittir.")',
    },
    {
      id: "158-listen-4",
      subtopicId: "158-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "All things being equal, option B is cheaper.",
      answer: "All things being equal, option B is cheaper.",
      acceptedAnswers: [
        "All things being equal, option B is cheaper.",
        "All things being equal option B is cheaper.",
        "All things being equal, option B is cheaper",
      ],
      explanation:
        'Duyulan cümle: **All things being equal, option B is cheaper.** ("Her şey eşitse B seçeneği daha ucuz.")',
    },
  ],
  test: [
    {
      id: "test-158-mc-1",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **All things being equal, option B _____ cheaper.** ("Her şey eşitse B seçeneği daha ucuz.")',
      options: ["is", "are", "be", "am"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is**: All things being equal, option B is cheaper. (Absolute)",
      speakText: "All things being equal, option B is cheaper.",
    },
    {
      id: "test-158-mc-2",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        '"Her şey eşitse B seçeneği daha ucuz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "All things being equal, option B is cheaper.",
        "All things being equal, option B am cheaper.",
        "The storm over, we continued our walk.",
        "All things being equal, option B are cheaper.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **All things being equal, option B is cheaper.** (Absolute)",
    },
    {
      id: "test-158-mc-3",
      subtopicId: "158-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The storm over, we _____ our walk.** ("Fırtına bitince yürüyüşe devam ettik.")',
      options: ["continuing", "continue", "continued"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **continued**: The storm over, we continued our walk. (absolute clause)",
      speakText: "The storm over, we continued our walk.",
    },
    {
      id: "test-158-fb-1",
      subtopicId: "158-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **All things being equal, option B _____ (be) cheaper.** ("Her şey eşitse B seçeneği daha ucuz.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: All things being equal, option B is cheaper. (Absolute)",
      speakText: "All things being equal, option B is cheaper.",
    },
    {
      id: "test-158-fb-2",
      subtopicId: "158-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Glancing at her _____, she hurried out.** ("Saatine bakarak aceleyle dışarı çıktı.")',
      answer: "watch",
      acceptedAnswers: ["watch"],
      explanation:
        "Doğru cevap **watch**: Glancing at her watch, she hurried out. (Participle)",
      speakText: "Glancing at her watch, she hurried out.",
    },
    {
      id: "test-158-tf-1",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"Glancing at her watch, she hurried out." cümlesi ("Saatine bakarak aceleyle dışarı çıktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Glancing at her watch, she hurried out.** (Participle)",
      speakText: "Glancing at her watch, she hurried out.",
    },
    {
      id: "test-158-tf-2",
      subtopicId: "158-1",
      type: "true_false",
      prompt:
        '"If reduced further, the clause would sound abrupt." cümlesi ("Daha da kısaltılırsa cümlecik kesik kalır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If reduced further, the clause would sound abrupt.** (Reduced)",
      speakText: "If reduced further, the clause would sound abrupt.",
    },
    {
      id: "test-158-listen-1",
      subtopicId: "158-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Written in haste, the email contained typos.",
      answer: "Written in haste, the email contained typos.",
      acceptedAnswers: [
        "Written in haste, the email contained typos.",
        "Written in haste the email contained typos.",
        "Written in haste, the email contained typos",
      ],
      explanation:
        'Duyulan cümle: **Written in haste, the email contained typos.** ("Aceleyle yazılan e-postada yazım hataları vardı.")',
    },
    {
      id: "test-158-listen-2",
      subtopicId: "158-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If reduced further, the clause would sound abrupt.",
      answer: "If reduced further, the clause would sound abrupt.",
      acceptedAnswers: [
        "If reduced further, the clause would sound abrupt.",
        "If reduced further the clause would sound abrupt.",
        "If reduced further, the clause would sound abrupt",
      ],
      explanation:
        'Duyulan cümle: **If reduced further, the clause would sound abrupt.** ("Daha da kısaltılırsa cümlecik kesik kalır.")',
    },
  ],
};
