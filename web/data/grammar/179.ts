import type { TopicContent } from "@/data/grammar/types";

export const topicContent179: TopicContent = {
  topicId: "179",
  level: "C1",
  title: "İleri Cümle Yapıları",
  titleEng: "Advanced Sentence Structures",
  titleEx: "Sentence Structure, Complexity, Embedding",
  intro:
    "Uzun bir cümle, kelimeleri art arda eklemekle değil, cümlecikleri doğru yere yerleştirmekle kurulur. Eşit fikirler **\\and, but, so\\** ile yan yana durur; bağımlı fikirler **\\because, although, which\\** gibi kelimelerle ana cümleye bağlanır. Bir cümlecik başka birinin içine de girebilir: **\\The idea that he might leave worries me.\\** Ana özne ile fiili gözden kaybetmediğin sürece cümle uzasa da anlaşılır kalır.",
  testIntro:
    "Bu test, **İleri Cümle Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "179-1",
        title: "İleri Cümle Yapıları",
        titleEn: "Advanced Sentence Structures",
        paragraphs: [
          "**İleri Cümle Yapıları** **\\Sentence Structure\\**, **\\Complexity\\**, **\\Embedding\\** ile isim öbeğini ön ve arka eklerle genişletir; C1 metinlerde yoğun bilgi taşır.",
          "**\\Pre-Modifiers\\** sıfat ve belirteç sırasını sabitler (opinion–size–age–shape…). **\\Post-Modifiers\\** participle veya relative clause ile ismi genişletir.",
          "**\\Noun Phrase\\** tek başına özne veya nesne olabilir; çekirdek ismi bulmak için önce post-modifier'ı ayır.",
          "Uzun bir **\\Embedding\\** öznesi seç; Türkçeye çevirirken parçalara bölerek anlamı koru.",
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
            en: "Clear \\sentence structure\\ helps examiners follow your argument.",
            tr: "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
            note: "Sentence Structure",
          },
          {
            en: "Vary \\sentence structure\\ without breaking parallelism.",
            tr: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
            note: "Sentence Structure",
          },
          {
            en: "Controlled \\complexity\\ shows mastery, not confusion.",
            tr: "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
            note: "Complexity",
          },
          {
            en: "Reduce \\complexity\\ when the audience is new to the topic.",
            tr: "Konuya yeni kitlede karmaşıklığı azalt.",
            note: "Complexity",
          },
          {
            en: "\\Embedding\\ several clauses demands clear punctuation.",
            tr: "Birden çok cümleciği gömmek net noktalama ister.",
            note: "Embedding",
          },
          {
            en: "Limit \\embedding\\ so the main verb stays visible.",
            tr: "Ana fiili görünür tutmak için gömmeyi sınırla.",
            note: "Embedding",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "179-mc-1",
      subtopicId: "179-1",
      type: "multiple_choice",
      prompt:
        '"Vary sentence structure without breaking parallelism." ifadesinin Türkçesi hangisidir?',
      options: [
        "Birden çok cümleciği gömmek net noktalama ister.",
        "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        "Ana fiili görünür tutmak için gömmeyi sınırla.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Paralelliği bozmadan cümle yapısını çeşitlendir.**",
      speakText: "Vary sentence structure without breaking parallelism.",
    },
    {
      id: "179-mc-2",
      subtopicId: "179-1",
      type: "multiple_choice",
      prompt:
        '"Reduce complexity when the audience is new to the topic." ifadesinin Türkçesi hangisidir?',
      options: [
        "Birden çok cümleciği gömmek net noktalama ister.",
        "Konuya yeni kitlede karmaşıklığı azalt.",
        "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        "Paralelliği bozmadan cümle yapısını çeşitlendir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Konuya yeni kitlede karmaşıklığı azalt.**",
      speakText: "Reduce complexity when the audience is new to the topic.",
    },
    {
      id: "179-mc-3",
      subtopicId: "179-1",
      type: "multiple_choice",
      prompt:
        '"Controlled complexity shows mastery, not confusion." ifadesinin Türkçesi hangisidir?',
      options: [
        "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        "Ana fiili görünür tutmak için gömmeyi sınırla.",
        "Birden çok cümleciği gömmek net noktalama ister.",
        "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.**",
      speakText: "Controlled complexity shows mastery, not confusion.",
    },
    {
      id: "179-mc-4",
      subtopicId: "179-1",
      type: "multiple_choice",
      prompt:
        '"Limit embedding so the main verb stays visible." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ana fiili görünür tutmak için gömmeyi sınırla.",
        "Birden çok cümleciği gömmek net noktalama ister.",
        "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Ana fiili görünür tutmak için gömmeyi sınırla.**",
      speakText: "Limit embedding so the main verb stays visible.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "179-fb-1",
      subtopicId: "179-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Limit _____ so the main verb stays visible.** ("Ana fiili görünür tutmak için gömmeyi sınırla.")',
      answer: "embedding",
      acceptedAnswers: ["embedding"],
      explanation:
        "Doğru cevap **embedding**: Limit embedding so the main verb stays visible. (Embedding)",
      speakText: "Limit embedding so the main verb stays visible.",
    },
    {
      id: "179-fb-2",
      subtopicId: "179-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ several clauses demands clear punctuation.** ("Birden çok cümleciği gömmek net noktalama ister.")',
      answer: "Embedding",
      acceptedAnswers: ["Embedding"],
      explanation:
        "Doğru cevap **Embedding**: Embedding several clauses demands clear punctuation. (Embedding)",
      speakText: "Embedding several clauses demands clear punctuation.",
    },
    {
      id: "179-fb-3",
      subtopicId: "179-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Clear _____ helps examiners follow your argument.** ("Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.")',
      answer: "sentence structure",
      acceptedAnswers: ["sentence structure"],
      explanation:
        "Doğru cevap **sentence structure**: Clear sentence structure helps examiners follow your argument. (Sentence Structure)",
      speakText:
        "Clear sentence structure helps examiners follow your argument.",
    },
    {
      id: "179-fb-4",
      subtopicId: "179-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Vary _____ without breaking parallelism.** ("Paralelliği bozmadan cümle yapısını çeşitlendir.")',
      answer: "sentence structure",
      acceptedAnswers: ["sentence structure"],
      explanation:
        "Doğru cevap **sentence structure**: Vary sentence structure without breaking parallelism. (Sentence Structure)",
      speakText: "Vary sentence structure without breaking parallelism.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "179-tf-1",
      subtopicId: "179-1",
      type: "true_false",
      prompt:
        '"Limit embedding so the main verb stays visible." cümlesi ("Ana fiili görünür tutmak için gömmeyi sınırla.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Limit embedding so the main verb stays visible.** (Embedding)",
      speakText: "Limit embedding so the main verb stays visible.",
    },
    {
      id: "179-tf-2",
      subtopicId: "179-1",
      type: "true_false",
      prompt:
        '"Vary sentence structure without breaking parallelism." cümlesi ("Paralelliği bozmadan cümle yapısını çeşitlendir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Vary sentence structure without breaking parallelism.** (Sentence Structure)",
      speakText: "Vary sentence structure without breaking parallelism.",
    },
    {
      id: "179-tf-3",
      subtopicId: "179-1",
      type: "true_false",
      prompt:
        '"Controlled complexity shows mastery, not confusion." cümlesi ("Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Controlled complexity shows mastery, not confusion.** (Complexity)",
      speakText: "Controlled complexity shows mastery, not confusion.",
    },
    {
      id: "179-tf-4",
      subtopicId: "179-1",
      type: "true_false",
      prompt:
        '"Reduce complexity when the audience is new to the topic." cümlesi ("Konuya yeni kitlede karmaşıklığı azalt.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Reduce complexity when the audience is new to the topic.** (Complexity)",
      speakText: "Reduce complexity when the audience is new to the topic.",
    },
  ],
  exercisesMatching: [
    {
      id: "179-match-1",
      subtopicId: "179-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
      ],
    },
    {
      id: "179-match-2",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
      ],
    },
    {
      id: "179-match-3",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
      ],
    },
    {
      id: "179-match-4",
      subtopicId: "179-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
      ],
    },
    {
      id: "179-match-5",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
      ],
    },
    {
      id: "179-match-6",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
      ],
    },
    {
      id: "179-match-7",
      subtopicId: "179-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
      ],
    },
    {
      id: "179-match-8",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
      ],
    },
    {
      id: "179-match-9",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
      ],
    },
    {
      id: "179-match-10",
      subtopicId: "179-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
      ],
    },
    {
      id: "179-match-11",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
      ],
    },
    {
      id: "179-match-12",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
      ],
    },
    {
      id: "179-match-13",
      subtopicId: "179-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
        {
          left: "Embedding several clauses demands clear punctuation.",
          right: "Birden çok cümleciği gömmek net noktalama ister.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
      ],
    },
    {
      id: "179-match-14",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Vary sentence structure without breaking parallelism.",
          right: "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        },
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
      ],
    },
    {
      id: "179-match-15",
      subtopicId: "179-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Clear sentence structure helps examiners follow your argument.",
          right:
            "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        },
        {
          left: "Controlled complexity shows mastery, not confusion.",
          right:
            "Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.",
        },
        {
          left: "Limit embedding so the main verb stays visible.",
          right: "Ana fiili görünür tutmak için gömmeyi sınırla.",
        },
        {
          left: "Reduce complexity when the audience is new to the topic.",
          right: "Konuya yeni kitlede karmaşıklığı azalt.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "179-listen-1",
      subtopicId: "179-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText:
        "Clear sentence structure helps examiners follow your argument.",
      answer: "Clear sentence structure helps examiners follow your argument.",
      acceptedAnswers: [
        "Clear sentence structure helps examiners follow your argument.",
        "Clear sentence structure helps examiners follow your argument",
      ],
      explanation:
        'Duyulan cümle: **Clear sentence structure helps examiners follow your argument.** ("Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.")',
    },
    {
      id: "179-listen-2",
      subtopicId: "179-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Reduce complexity when the audience is new to the topic.",
      answer: "Reduce complexity when the audience is new to the topic.",
      acceptedAnswers: [
        "Reduce complexity when the audience is new to the topic.",
        "Reduce complexity when the audience is new to the topic",
      ],
      explanation:
        'Duyulan cümle: **Reduce complexity when the audience is new to the topic.** ("Konuya yeni kitlede karmaşıklığı azalt.")',
    },
    {
      id: "179-listen-3",
      subtopicId: "179-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Controlled complexity shows mastery, not confusion.",
      answer: "Controlled complexity shows mastery, not confusion.",
      acceptedAnswers: [
        "Controlled complexity shows mastery, not confusion.",
        "Controlled complexity shows mastery not confusion.",
        "Controlled complexity shows mastery, not confusion",
      ],
      explanation:
        'Duyulan cümle: **Controlled complexity shows mastery, not confusion.** ("Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.")',
    },
    {
      id: "179-listen-4",
      subtopicId: "179-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Limit embedding so the main verb stays visible.",
      answer: "Limit embedding so the main verb stays visible.",
      acceptedAnswers: [
        "Limit embedding so the main verb stays visible.",
        "Limit embedding so the main verb stays visible",
      ],
      explanation:
        'Duyulan cümle: **Limit embedding so the main verb stays visible.** ("Ana fiili görünür tutmak için gömmeyi sınırla.")',
    },
  ],
  test: [
    {
      id: "test-179-mc-1",
      subtopicId: "179-1",
      type: "multiple_choice",
      prompt:
        '"Embedding several clauses demands clear punctuation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Paralelliği bozmadan cümle yapısını çeşitlendir.",
        "Konuya yeni kitlede karmaşıklığı azalt.",
        "Birden çok cümleciği gömmek net noktalama ister.",
        "Ana fiili görünür tutmak için gömmeyi sınırla.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Birden çok cümleciği gömmek net noktalama ister.**",
      speakText: "Embedding several clauses demands clear punctuation.",
    },
    {
      id: "test-179-mc-2",
      subtopicId: "179-1",
      type: "multiple_choice",
      prompt:
        '"Clear sentence structure helps examiners follow your argument." ifadesinin Türkçesi hangisidir?',
      options: [
        "Konuya yeni kitlede karmaşıklığı azalt.",
        "Ana fiili görünür tutmak için gömmeyi sınırla.",
        "Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.",
        "Paralelliği bozmadan cümle yapısını çeşitlendir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.**",
      speakText:
        "Clear sentence structure helps examiners follow your argument.",
    },
    {
      id: "test-179-fb-1",
      subtopicId: "179-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Reduce _____ when the audience is new to the topic.** ("Konuya yeni kitlede karmaşıklığı azalt.")',
      answer: "complexity",
      acceptedAnswers: ["complexity"],
      explanation:
        "Doğru cevap **complexity**: Reduce complexity when the audience is new to the topic. (Complexity)",
      speakText: "Reduce complexity when the audience is new to the topic.",
    },
    {
      id: "test-179-fb-2",
      subtopicId: "179-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Controlled _____ shows mastery, not confusion.** ("Kontrollü karmaşıklık ustalık gösterir, kafa karışıklığı değil.")',
      answer: "complexity",
      acceptedAnswers: ["complexity"],
      explanation:
        "Doğru cevap **complexity**: Controlled complexity shows mastery, not confusion. (Complexity)",
      speakText: "Controlled complexity shows mastery, not confusion.",
    },
    {
      id: "test-179-tf-1",
      subtopicId: "179-1",
      type: "true_false",
      prompt:
        '"Embedding several clauses demands clear punctuation." cümlesi ("Birden çok cümleciği gömmek net noktalama ister.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Embedding several clauses demands clear punctuation.** (Embedding)",
      speakText: "Embedding several clauses demands clear punctuation.",
    },
    {
      id: "test-179-tf-2",
      subtopicId: "179-1",
      type: "true_false",
      prompt:
        '"Clear sentence structure helps examiners follow your argument." cümlesi ("Net cümle yapısı sınavı değerlendirenin argümanı izlemesine yardım eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Clear sentence structure helps examiners follow your argument.** (Sentence Structure)",
      speakText:
        "Clear sentence structure helps examiners follow your argument.",
    },
    {
      id: "test-179-listen-1",
      subtopicId: "179-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Vary sentence structure without breaking parallelism.",
      answer: "Vary sentence structure without breaking parallelism.",
      acceptedAnswers: [
        "Vary sentence structure without breaking parallelism.",
        "Vary sentence structure without breaking parallelism",
      ],
      explanation:
        'Duyulan cümle: **Vary sentence structure without breaking parallelism.** ("Paralelliği bozmadan cümle yapısını çeşitlendir.")',
    },
    {
      id: "test-179-listen-2",
      subtopicId: "179-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Embedding several clauses demands clear punctuation.",
      answer: "Embedding several clauses demands clear punctuation.",
      acceptedAnswers: [
        "Embedding several clauses demands clear punctuation.",
        "Embedding several clauses demands clear punctuation",
      ],
      explanation:
        'Duyulan cümle: **Embedding several clauses demands clear punctuation.** ("Birden çok cümleciği gömmek net noktalama ister.")',
    },
  ],
};
