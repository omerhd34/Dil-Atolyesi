import type { TopicContent } from "@/data/grammar/types";

export const topicContent156: TopicContent = {
  topicId: "156",
  level: "C1",
  title: "İleri Ettirgen Yapılar",
  titleEng: "Advanced Causative Structures",
  titleEx: "Have Done, Get Done, Causative Patterns",
  intro:
    "**\\Have something done\\** ve **\\get something done\\** çoğunlukla bir hizmet aldırmayı anlatır: **\\We had the house painted.\\** Ama aynı yapı, başa gelen istenmeyen bir olay için de kullanılır: **\\He had his wallet stolen.\\** **\\Get\\** daha gündeliktir ve bir işi zorlukla tamamlamayı da ifade edebilir: **\\I finally got it finished.\\** Zaman yalnızca **\\have / get\\** üzerinde değişir, **V3** sabit kalır.",
  testIntro:
    "Bu test, **İleri Ettirgen Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "156-1",
        title: "İleri Ettirgen Yapılar",
        titleEn: "Advanced Causative Structures",
        paragraphs: [
          "**İleri Ettirgen Yapılar** **\\Have Done\\**, **\\Get Done\\**, **\\Causative Patterns\\** özneyi eylemden çok sürece taşır.",
          "**\\Advanced Passive\\** / **\\Impersonal Passive\\** (ör. **\\It is said that…\\**) raporlarda sıktır. **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** tamamlama kalıplarıdır.",
          "**\\Has Been Done\\** / **\\Had Been Built\\** perfect pasif zinciri kurar. **\\Have Done\\** / **\\Get Done\\** ettirgen varyantlardır.",
          "Haber cümlesi: aktifi pasife çevir; **\\Have Done\\** ile özne bilinmiyorsa impersonel kullan.",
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
            en: "I had the mechanic check the brakes.",
            tr: "Frenleri kontrol ettirmek için tamirciye verdim.",
            note: "causative",
          },
          {
            en: "We will have the documents translated by Friday.",
            tr: "Belgeleri Cuma'ya kadar çevirtiriz.",
            note: "Have Done",
          },
          {
            en: "I need to get my hair done before the interview.",
            tr: "Görüşmeden önce saçımı yaptırmam lazım.",
            note: "Get Done",
          },
          {
            en: "They got the roof repaired after the hail.",
            tr: "Dolu sonrası çatıyı onarttılar.",
            note: "Get Done",
          },
          {
            en: "She made him rewrite the whole paragraph.",
            tr: "Tüm paragrafı yeniden yazmasını sağladı.",
            note: "Causative Patterns",
          },
          {
            en: "Let me have them send the invoice again.",
            tr: "Faturayı yeniden göndermelerini sağlayayım.",
            note: "Causative Patterns",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "156-mc-1",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Tüm paragrafı yeniden yazmasını sağladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She made him rewrite the whole paragraph.",
        "She maked him rewrite the whole paragraph.",
        "I need to get my hair done before the interview.",
        "She making him rewrite the whole paragraph.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She made him rewrite the whole paragraph.** (Causative Patterns)",
    },
    {
      id: "156-mc-2",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ the roof repaired after the hail.** ("Dolu sonrası çatıyı onarttılar.")',
      options: ["get", "got", "getting", "getted"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **got**: They got the roof repaired after the hail. (Get Done)",
      speakText: "They got the roof repaired after the hail.",
    },
    {
      id: "156-mc-3",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Görüşmeden önce saçımı yaptırmam lazım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I need to get my hair done before the interview.",
        "I needs to get my hair done before the interview.",
        "I needing to get my hair done before the interview.",
        "They got the roof repaired after the hail.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I need to get my hair done before the interview.** (Get Done)",
    },
    {
      id: "156-mc-4",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"I need to get my hair done before the interview." ifadesinin Türkçesi hangisidir?',
      options: [
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Dolu sonrası çatıyı onarttılar.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Görüşmeden önce saçımı yaptırmam lazım.**",
      speakText: "I need to get my hair done before the interview.",
    },
    {
      id: "156-mc-5",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"I had the mechanic check the brakes." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dolu sonrası çatıyı onarttılar.",
        "Tüm paragrafı yeniden yazmasını sağladı.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Frenleri kontrol ettirmek için tamirciye verdim.**",
      speakText: "I had the mechanic check the brakes.",
    },
    {
      id: "156-mc-6",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"We will have the documents translated by Friday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tüm paragrafı yeniden yazmasını sağladı.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Belgeleri Cuma'ya kadar çevirtiriz.**",
      speakText: "We will have the documents translated by Friday.",
    },
    {
      id: "156-mc-7",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ have the documents translated by Friday.** ("Belgeleri Cuma\'ya kadar çevirtiriz.")',
      options: ["does will", "wills", "will", "will to"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will**: We will have the documents translated by Friday. (Have Done)",
      speakText: "We will have the documents translated by Friday.",
    },
    {
      id: "156-mc-8",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Let me have them send the invoice again." ifadesinin Türkçesi hangisidir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Faturayı yeniden göndermelerini sağlayayım.",
        "Dolu sonrası çatıyı onarttılar.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Faturayı yeniden göndermelerini sağlayayım.**",
      speakText: "Let me have them send the invoice again.",
    },
    {
      id: "156-mc-9",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Belgeleri Cuma\'ya kadar çevirtiriz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We wills have the documents translated by Friday.",
        "We will have the documents translated by Friday.",
        "She made him rewrite the whole paragraph.",
        "We will to have the documents translated by Friday.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **We will have the documents translated by Friday.** (Have Done)",
    },
    {
      id: "156-mc-10",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"They got the roof repaired after the hail." ifadesinin Türkçesi hangisidir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Dolu sonrası çatıyı onarttılar.",
        "Tüm paragrafı yeniden yazmasını sağladı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Dolu sonrası çatıyı onarttılar.**",
      speakText: "They got the roof repaired after the hail.",
    },
    {
      id: "156-mc-11",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"She made him rewrite the whole paragraph." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tüm paragrafı yeniden yazmasını sağladı.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Dolu sonrası çatıyı onarttılar.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Tüm paragrafı yeniden yazmasını sağladı.**",
      speakText: "She made him rewrite the whole paragraph.",
    },
    {
      id: "156-mc-12",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Faturayı yeniden göndermelerini sağlayayım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Let me having them send the invoice again.",
        "Let me has them send the invoice again.",
        "I had the mechanic check the brakes.",
        "Let me have them send the invoice again.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Let me have them send the invoice again.** (Causative Patterns)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "156-fb-1",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (make) him rewrite the whole paragraph.** ("Tüm paragrafı yeniden yazmasını sağladı.")',
      answer: "made",
      acceptedAnswers: ["made"],
      explanation:
        "Doğru cevap **made**: She made him rewrite the whole paragraph. (Causative Patterns)",
      speakText: "She made him rewrite the whole paragraph.",
    },
    {
      id: "156-fb-2",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ have the documents translated by Friday.** ("Belgeleri Cuma\'ya kadar çevirtiriz.")',
      answer: "will",
      acceptedAnswers: ["will"],
      explanation:
        "Doğru cevap **will**: We will have the documents translated by Friday. (Have Done)",
      speakText: "We will have the documents translated by Friday.",
    },
    {
      id: "156-fb-3",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (get) the roof repaired after the hail.** ("Dolu sonrası çatıyı onarttılar.")',
      answer: "got",
      acceptedAnswers: ["got"],
      explanation:
        "Doğru cevap **got**: They got the roof repaired after the hail. (Get Done)",
      speakText: "They got the roof repaired after the hail.",
    },
    {
      id: "156-fb-4",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ to get my hair done before the interview.** ("Görüşmeden önce saçımı yaptırmam lazım.")',
      answer: "need",
      acceptedAnswers: ["need"],
      explanation:
        "Doğru cevap **need**: I need to get my hair done before the interview. (Get Done)",
      speakText: "I need to get my hair done before the interview.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "156-tf-1",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Let me has them send the invoice again." cümlesi ("Faturayı yeniden göndermelerini sağlayayım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **have** gelmeli: Let me have them send the invoice again.",
    },
    {
      id: "156-tf-2",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"They getted the roof repaired after the hail." cümlesi ("Dolu sonrası çatıyı onarttılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted** yerine **got** gelmeli: They got the roof repaired after the hail.",
    },
    {
      id: "156-tf-3",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Let me have them send the invoice again." cümlesi ("Faturayı yeniden göndermelerini sağlayayım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Let me have them send the invoice again.** (Causative Patterns)",
      speakText: "Let me have them send the invoice again.",
    },
    {
      id: "156-tf-4",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"We will have the documents translated by Friday." cümlesi ("Belgeleri Cuma\'ya kadar çevirtiriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We will have the documents translated by Friday.** (Have Done)",
      speakText: "We will have the documents translated by Friday.",
    },
    {
      id: "156-tf-5",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"I has the mechanic check the brakes." cümlesi ("Frenleri kontrol ettirmek için tamirciye verdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **had** gelmeli: I had the mechanic check the brakes.",
    },
    {
      id: "156-tf-6",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"I needs to get my hair done before the interview." cümlesi ("Görüşmeden önce saçımı yaptırmam lazım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needs** yerine **need** gelmeli: I need to get my hair done before the interview.",
    },
    {
      id: "156-tf-7",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"I need to get my hair done before the interview." cümlesi ("Görüşmeden önce saçımı yaptırmam lazım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I need to get my hair done before the interview.** (Get Done)",
      speakText: "I need to get my hair done before the interview.",
    },
    {
      id: "156-tf-8",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"We wills have the documents translated by Friday." cümlesi ("Belgeleri Cuma\'ya kadar çevirtiriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills** yerine **will** gelmeli: We will have the documents translated by Friday.",
    },
  ],
  exercisesMatching: [
    {
      id: "156-match-1",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-2",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
      ],
    },
    {
      id: "156-match-3",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-4",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
      ],
    },
    {
      id: "156-match-5",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-6",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
      ],
    },
    {
      id: "156-match-7",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-8",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
      ],
    },
    {
      id: "156-match-9",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
      ],
    },
    {
      id: "156-match-10",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-11",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
      ],
    },
    {
      id: "156-match-12",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-13",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
      ],
    },
    {
      id: "156-match-14",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-15",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "156-cw-1",
      subtopicId: "156-1",
      type: "crossword",
      rows: 6,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'We _____ have the documents translated by Friday. ("Belgeleri Cuma\'ya kadar çevirtiriz.")',
          answer: "WILL",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'She _____ (make) him rewrite the whole paragraph. ("Tüm paragrafı yeniden yazmasını sağladı.")',
          answer: "MADE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Let me _____ them send the invoice again. ("Faturayı yeniden göndermelerini sağlayayım.")',
          answer: "HAVE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'They _____ (get) the roof repaired after the hail. ("Dolu sonrası çatıyı onarttılar.")',
          answer: "GOT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I _____ to get my hair done before the interview. ("Görüşmeden önce saçımı yaptırmam lazım.")',
          answer: "NEED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'I _____ the mechanic check the brakes. ("Frenleri kontrol ettirmek için tamirciye verdim.")',
          answer: "HAD",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "156-listen-1",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I had the mechanic check the brakes.",
      answer: "I had the mechanic check the brakes.",
      acceptedAnswers: [
        "I had the mechanic check the brakes.",
        "I had the mechanic check the brakes",
      ],
      explanation:
        'Duyulan cümle: **I had the mechanic check the brakes.** ("Frenleri kontrol ettirmek için tamirciye verdim.")',
    },
    {
      id: "156-listen-2",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She made him rewrite the whole paragraph.",
      answer: "She made him rewrite the whole paragraph.",
      acceptedAnswers: [
        "She made him rewrite the whole paragraph.",
        "She made him rewrite the whole paragraph",
      ],
      explanation:
        'Duyulan cümle: **She made him rewrite the whole paragraph.** ("Tüm paragrafı yeniden yazmasını sağladı.")',
    },
    {
      id: "156-listen-3",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I need to get my hair done before the interview.",
      answer: "I need to get my hair done before the interview.",
      acceptedAnswers: [
        "I need to get my hair done before the interview.",
        "I need to get my hair done before the interview",
      ],
      explanation:
        'Duyulan cümle: **I need to get my hair done before the interview.** ("Görüşmeden önce saçımı yaptırmam lazım.")',
    },
    {
      id: "156-listen-4",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Let me have them send the invoice again.",
      answer: "Let me have them send the invoice again.",
      acceptedAnswers: [
        "Let me have them send the invoice again.",
        "Let me have them send the invoice again",
      ],
      explanation:
        'Duyulan cümle: **Let me have them send the invoice again.** ("Faturayı yeniden göndermelerini sağlayayım.")',
    },
  ],
  test: [
    {
      id: "test-156-mc-1",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Dolu sonrası çatıyı onarttılar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They getted the roof repaired after the hail.",
        "They got the roof repaired after the hail.",
        "I need to get my hair done before the interview.",
        "They getting the roof repaired after the hail.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They got the roof repaired after the hail.** (Get Done)",
    },
    {
      id: "test-156-mc-2",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ the mechanic check the brakes.** ("Frenleri kontrol ettirmek için tamirciye verdim.")',
      options: ["having", "had", "has", "have"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had**: I had the mechanic check the brakes. (causative)",
      speakText: "I had the mechanic check the brakes.",
    },
    {
      id: "test-156-mc-3",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ to get my hair done before the interview.** ("Görüşmeden önce saçımı yaptırmam lazım.")',
      options: ["to need", "needs", "needing", "need"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **need**: I need to get my hair done before the interview. (Get Done)",
      speakText: "I need to get my hair done before the interview.",
    },
    {
      id: "test-156-mc-4",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Frenleri kontrol ettirmek için tamirciye verdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I had the mechanic check the brakes.",
        "I has the mechanic check the brakes.",
        "We will have the documents translated by Friday.",
        "I have the mechanic check the brakes.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I had the mechanic check the brakes.** (causative)",
    },
    {
      id: "test-156-mc-5",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Let me _____ them send the invoice again.** ("Faturayı yeniden göndermelerini sağlayayım.")',
      options: ["has", "have", "having", "is"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **have**: Let me have them send the invoice again. (Causative Patterns)",
      speakText: "Let me have them send the invoice again.",
    },
    {
      id: "test-156-mc-6",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ him rewrite the whole paragraph.** ("Tüm paragrafı yeniden yazmasını sağladı.")',
      options: ["made", "maked", "making", "make"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **made**: She made him rewrite the whole paragraph. (Causative Patterns)",
      speakText: "She made him rewrite the whole paragraph.",
    },
    {
      id: "test-156-fb-1",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Let me _____ them send the invoice again.** ("Faturayı yeniden göndermelerini sağlayayım.")',
      answer: "have",
      acceptedAnswers: ["have"],
      explanation:
        "Doğru cevap **have**: Let me have them send the invoice again. (Causative Patterns)",
      speakText: "Let me have them send the invoice again.",
    },
    {
      id: "test-156-fb-2",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ the mechanic check the brakes.** ("Frenleri kontrol ettirmek için tamirciye verdim.")',
      answer: "had",
      acceptedAnswers: ["had"],
      explanation:
        "Doğru cevap **had**: I had the mechanic check the brakes. (causative)",
      speakText: "I had the mechanic check the brakes.",
    },
    {
      id: "test-156-tf-1",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"They got the roof repaired after the hail." cümlesi ("Dolu sonrası çatıyı onarttılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They got the roof repaired after the hail.** (Get Done)",
      speakText: "They got the roof repaired after the hail.",
    },
    {
      id: "test-156-tf-2",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"She maked him rewrite the whole paragraph." cümlesi ("Tüm paragrafı yeniden yazmasını sağladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **maked** yerine **made** gelmeli: She made him rewrite the whole paragraph.",
    },
    {
      id: "test-156-tf-3",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"I had the mechanic check the brakes." cümlesi ("Frenleri kontrol ettirmek için tamirciye verdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I had the mechanic check the brakes.** (causative)",
      speakText: "I had the mechanic check the brakes.",
    },
    {
      id: "test-156-tf-4",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"She made him rewrite the whole paragraph." cümlesi ("Tüm paragrafı yeniden yazmasını sağladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She made him rewrite the whole paragraph.** (Causative Patterns)",
      speakText: "She made him rewrite the whole paragraph.",
    },
    {
      id: "test-156-listen-1",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They got the roof repaired after the hail.",
      answer: "They got the roof repaired after the hail.",
      acceptedAnswers: [
        "They got the roof repaired after the hail.",
        "They got the roof repaired after the hail",
      ],
      explanation:
        'Duyulan cümle: **They got the roof repaired after the hail.** ("Dolu sonrası çatıyı onarttılar.")',
    },
    {
      id: "test-156-listen-2",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We will have the documents translated by Friday.",
      answer: "We will have the documents translated by Friday.",
      acceptedAnswers: [
        "We will have the documents translated by Friday.",
        "We will have the documents translated by Friday",
        "We'll have the documents translated by Friday.",
        "We'll have the documents translated by Friday",
      ],
      explanation:
        'Duyulan cümle: **We will have the documents translated by Friday.** ("Belgeleri Cuma\'ya kadar çevirtiriz.")',
    },
  ],
};
