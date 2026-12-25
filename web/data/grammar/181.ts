import type { TopicContent } from "@/data/grammar/types";

export const topicContent181: TopicContent = {
  topicId: "181",
  level: "C1",
  title: "İleri Noktalama",
  titleEng: "Advanced Punctuation",
  titleEx: "Semicolon, Colon, Dash, Parentheses",
  intro:
    "Noktalama, konuşmadaki duraklamanın ve tonun yazıdaki karşılığıdır. **Noktalı virgül** yakın anlamlı iki bağımsız cümleyi bağlar: **\\It was late; we went home.\\** **İki nokta** açıklama ya da liste getirir. **Uzun çizgi** ani bir ekleme veya vurgu yaratır, **parantez** ise ikincil bilgiyi geri planda tutar. İki bağımsız cümleyi yalnızca virgülle ayırmak İngilizcede hata sayılır.",
  testIntro:
    "Bu test, **İleri Noktalama** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "181-1",
        title: "İleri Noktalama",
        titleEn: "Advanced Punctuation",
        paragraphs: [
          "**İleri Noktalama** **\\Semicolon\\**, **\\Colon\\**, **\\Dash\\**, **\\Parentheses\\** anlamı netleştiren işaretlerle cümle ritmini kurar.",
          "**\\Semicolon\\** yakın cümleleri bağlar. **\\Colon\\** liste ve açıklama açar. **\\Dash\\** ara düşünce ekler.",
          "**\\Parentheses\\** yan bilgi verir. **\\Typography\\** ve **\\Style\\** yazı tipi ile birlikte okunabilirliği etkiler.",
          "Aynı paragrafı üç kez düzenle: biri **\\Semicolon\\**, biri **\\colon\\**, biri **\\dash\\** ile.",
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
            en: "The results were mixed; however, we proceeded.",
            tr: "Sonuçlar karışıktı; yine de devam ettik.",
            note: "Semicolon",
          },
          {
            en: "Bring apples; she will bring bread.",
            tr: "Sen elma getir; o ekmek getirecek.",
            note: "Semicolon",
          },
          {
            en: "One goal remains: finish on time.",
            tr: "Tek hedef kaldı: zamanında bitirmek.",
            note: "Colon",
          },
          {
            en: "She bought three items: milk, rice, and tea.",
            tr: "Üç şey aldı: süt, pirinç ve çay.",
            note: "Colon",
          },
          {
            en: "The answer—if you can call it that—was vague.",
            tr: "Cevap—buna cevap denebilirse—belirsizdi.",
            note: "Dash",
          },
          {
            en: "We need one thing—honesty.",
            tr: "Bir şeye ihtiyacımız var—dürüstlük.",
            note: "Dash",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "181-mc-1",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Bring apples; she will bring bread." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç şey aldı: süt, pirinç ve çay.",
        "Cevap—buna cevap denebilirse—belirsizdi.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Sen elma getir; o ekmek getirecek.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sen elma getir; o ekmek getirecek.**",
      speakText: "Bring apples; she will bring bread.",
    },
    {
      id: "181-mc-2",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Bring apples; she _____ bring bread.** ("Sen elma getir; o ekmek getirecek.")',
      options: ["will to", "does will", "wills", "will"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will**: Bring apples; she will bring bread. (Semicolon)",
      speakText: "Bring apples; she will bring bread.",
    },
    {
      id: "181-mc-3",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt: '"We need one thing—honesty." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç şey aldı: süt, pirinç ve çay.",
        "Bir şeye ihtiyacımız var—dürüstlük.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Cevap—buna cevap denebilirse—belirsizdi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bir şeye ihtiyacımız var—dürüstlük.**",
      speakText: "We need one thing—honesty.",
    },
    {
      id: "181-mc-4",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"One goal remains: finish on time." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tek hedef kaldı: zamanında bitirmek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Sen elma getir; o ekmek getirecek.",
        "Cevap—buna cevap denebilirse—belirsizdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Tek hedef kaldı: zamanında bitirmek.**",
      speakText: "One goal remains: finish on time.",
    },
    {
      id: "181-mc-5",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"The results were mixed; however, we proceeded." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cevap—buna cevap denebilirse—belirsizdi.",
        "Üç şey aldı: süt, pirinç ve çay.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sonuçlar karışıktı; yine de devam ettik.**",
      speakText: "The results were mixed; however, we proceeded.",
    },
    {
      id: "181-mc-6",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ three items: milk, rice, and tea.** ("Üç şey aldı: süt, pirinç ve çay.")',
      options: ["buyed", "bought", "buy", "buying"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **bought**: She bought three items: milk, rice, and tea. (Colon)",
      speakText: "She bought three items: milk, rice, and tea.",
    },
    {
      id: "181-mc-7",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"She bought three items: milk, rice, and tea." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir şeye ihtiyacımız var—dürüstlük.",
        "Üç şey aldı: süt, pirinç ve çay.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Sen elma getir; o ekmek getirecek.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Üç şey aldı: süt, pirinç ve çay.**",
      speakText: "She bought three items: milk, rice, and tea.",
    },
    {
      id: "181-mc-8",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sen elma getir; o ekmek getirecek." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Bring apples; she will bring bread.",
        "Bring apples; she wills bring bread.",
        "The results were mixed; however, we proceeded.",
        "Bring apples; she will to bring bread.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Bring apples; she will bring bread.** (Semicolon)",
    },
    {
      id: "181-mc-9",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The results _____ mixed; however, we proceeded.** ("Sonuçlar karışıktı; yine de devam ettik.")',
      options: ["were", "was", "been", "be"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **were**: The results were mixed; however, we proceeded. (Semicolon)",
      speakText: "The results were mixed; however, we proceeded.",
    },
    {
      id: "181-mc-10",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"The answer—if you can call it that—was vague." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç şey aldı: süt, pirinç ve çay.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Bir şeye ihtiyacımız var—dürüstlük.",
        "Cevap—buna cevap denebilirse—belirsizdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Cevap—buna cevap denebilirse—belirsizdi.**",
      speakText: "The answer—if you can call it that—was vague.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "181-fb-1",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ one thing—honesty.** ("Bir şeye ihtiyacımız var—dürüstlük.")',
      answer: "need",
      acceptedAnswers: ["need"],
      explanation: "Doğru cevap **need**: We need one thing—honesty. (Dash)",
      speakText: "We need one thing—honesty.",
    },
    {
      id: "181-fb-2",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The results _____ (be) mixed; however, we proceeded.** ("Sonuçlar karışıktı; yine de devam ettik.")',
      answer: "were",
      acceptedAnswers: ["were"],
      explanation:
        "Doğru cevap **were**: The results were mixed; however, we proceeded. (Semicolon)",
      speakText: "The results were mixed; however, we proceeded.",
    },
    {
      id: "181-fb-3",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (buy) three items: milk, rice, and tea.** ("Üç şey aldı: süt, pirinç ve çay.")',
      answer: "bought",
      acceptedAnswers: ["bought"],
      explanation:
        "Doğru cevap **bought**: She bought three items: milk, rice, and tea. (Colon)",
      speakText: "She bought three items: milk, rice, and tea.",
    },
    {
      id: "181-fb-4",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Bring apples; she _____ bring bread.** ("Sen elma getir; o ekmek getirecek.")',
      answer: "will",
      acceptedAnswers: ["will"],
      explanation:
        "Doğru cevap **will**: Bring apples; she will bring bread. (Semicolon)",
      speakText: "Bring apples; she will bring bread.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "181-tf-1",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Bring apples; she will bring bread." cümlesi ("Sen elma getir; o ekmek getirecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Bring apples; she will bring bread.** (Semicolon)",
      speakText: "Bring apples; she will bring bread.",
    },
    {
      id: "181-tf-2",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"The results were mixed; however, we proceeded." cümlesi ("Sonuçlar karışıktı; yine de devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The results were mixed; however, we proceeded.** (Semicolon)",
      speakText: "The results were mixed; however, we proceeded.",
    },
    {
      id: "181-tf-3",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"The results was mixed; however, we proceeded." cümlesi ("Sonuçlar karışıktı; yine de devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was** yerine **were** gelmeli: The results were mixed; however, we proceeded.",
    },
    {
      id: "181-tf-4",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"One goal remains: finish on time." cümlesi ("Tek hedef kaldı: zamanında bitirmek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **One goal remains: finish on time.** (Colon)",
      speakText: "One goal remains: finish on time.",
    },
    {
      id: "181-tf-5",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"We need one thing—honesty." cümlesi ("Bir şeye ihtiyacımız var—dürüstlük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We need one thing—honesty.** (Dash)",
      speakText: "We need one thing—honesty.",
    },
    {
      id: "181-tf-6",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"She buyed three items: milk, rice, and tea." cümlesi ("Üç şey aldı: süt, pirinç ve çay.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **buyed** yerine **bought** gelmeli: She bought three items: milk, rice, and tea.",
    },
    {
      id: "181-tf-7",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"We needs one thing—honesty." cümlesi ("Bir şeye ihtiyacımız var—dürüstlük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needs** yerine **need** gelmeli: We need one thing—honesty.",
    },
  ],
  exercisesMatching: [
    {
      id: "181-match-1",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
      ],
    },
    {
      id: "181-match-2",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
      ],
    },
    {
      id: "181-match-3",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
      ],
    },
    {
      id: "181-match-4",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
      ],
    },
    {
      id: "181-match-5",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
      ],
    },
    {
      id: "181-match-6",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-7",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-8",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
      ],
    },
    {
      id: "181-match-9",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-10",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-11",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
      ],
    },
    {
      id: "181-match-12",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
      ],
    },
    {
      id: "181-match-13",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
      ],
    },
    {
      id: "181-match-14",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
      ],
    },
    {
      id: "181-match-15",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "181-cw-1",
      subtopicId: "181-1",
      type: "crossword",
      rows: 6,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The _____—if you can call it that—was vague. ("Cevap—buna cevap denebilirse—belirsizdi.")',
          answer: "ANSWER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'The results _____ (be) mixed; however, we proceeded. ("Sonuçlar karışıktı; yine de devam ettik.")',
          answer: "WERE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Bring apples; she _____ bring bread. ("Sen elma getir; o ekmek getirecek.")',
          answer: "WILL",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She _____ (buy) three items: milk, rice, and tea. ("Üç şey aldı: süt, pirinç ve çay.")',
          answer: "BOUGHT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'One goal remains: _____ on time. ("Tek hedef kaldı: zamanında bitirmek.")',
          answer: "FINISH",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'We _____ one thing—honesty. ("Bir şeye ihtiyacımız var—dürüstlük.")',
          answer: "NEED",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "181-listen-1",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The results were mixed; however, we proceeded.",
      answer: "The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "The results were mixed; however, we proceeded.",
        "The results were mixed however we proceeded.",
        "The results were mixed; however, we proceeded",
      ],
      explanation:
        'Duyulan cümle: **The results were mixed; however, we proceeded.** ("Sonuçlar karışıktı; yine de devam ettik.")',
    },
    {
      id: "181-listen-2",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She bought three items: milk, rice, and tea.",
      answer: "She bought three items: milk, rice, and tea.",
      acceptedAnswers: [
        "She bought three items: milk, rice, and tea.",
        "She bought three items milk rice and tea.",
        "She bought three items: milk, rice, and tea",
      ],
      explanation:
        'Duyulan cümle: **She bought three items: milk, rice, and tea.** ("Üç şey aldı: süt, pirinç ve çay.")',
    },
    {
      id: "181-listen-3",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Bring apples; she will bring bread.",
      answer: "Bring apples; she will bring bread.",
      acceptedAnswers: [
        "Bring apples; she will bring bread.",
        "Bring apples she will bring bread.",
        "Bring apples; she will bring bread",
        "Bring apples; she'll bring bread.",
        "Bring apples she'll bring bread.",
        "Bring apples; she'll bring bread",
      ],
      explanation:
        'Duyulan cümle: **Bring apples; she will bring bread.** ("Sen elma getir; o ekmek getirecek.")',
    },
    {
      id: "181-listen-4",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The answer—if you can call it that—was vague.",
      answer: "The answer—if you can call it that—was vague.",
      acceptedAnswers: [
        "The answer—if you can call it that—was vague.",
        "The answer—if you can call it that—was vague",
      ],
      explanation:
        'Duyulan cümle: **The answer—if you can call it that—was vague.** ("Cevap—buna cevap denebilirse—belirsizdi.")',
    },
  ],
  test: [
    {
      id: "test-181-mc-1",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ one thing—honesty.** ("Bir şeye ihtiyacımız var—dürüstlük.")',
      options: ["needs", "to need", "need", "needing"],
      correctIndex: 2,
      explanation: "Doğru cevap **need**: We need one thing—honesty. (Dash)",
      speakText: "We need one thing—honesty.",
    },
    {
      id: "test-181-mc-2",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Üç şey aldı: süt, pirinç ve çay." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She buying three items: milk, rice, and tea.",
        "She buyed three items: milk, rice, and tea.",
        "She bought three items: milk, rice, and tea.",
        "The results were mixed; however, we proceeded.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She bought three items: milk, rice, and tea.** (Colon)",
    },
    {
      id: "test-181-mc-3",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sonuçlar karışıktı; yine de devam ettik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The results was mixed; however, we proceeded.",
        "The results were mixed; however, we proceeded.",
        "The results be mixed; however, we proceeded.",
        "Bring apples; she will bring bread.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The results were mixed; however, we proceeded.** (Semicolon)",
    },
    {
      id: "test-181-mc-4",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Bir şeye ihtiyacımız var—dürüstlük." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We need one thing—honesty.",
        "We needs one thing—honesty.",
        "Bring apples; she will bring bread.",
        "We needing one thing—honesty.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We need one thing—honesty.** (Dash)",
    },
    {
      id: "test-181-fb-1",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The _____—if you can call it that—was vague.** ("Cevap—buna cevap denebilirse—belirsizdi.")',
      answer: "answer",
      acceptedAnswers: ["answer"],
      explanation:
        "Doğru cevap **answer**: The answer—if you can call it that—was vague. (Dash)",
      speakText: "The answer—if you can call it that—was vague.",
    },
    {
      id: "test-181-fb-2",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **One goal remains: _____ on time.** ("Tek hedef kaldı: zamanında bitirmek.")',
      answer: "finish",
      acceptedAnswers: ["finish"],
      explanation:
        "Doğru cevap **finish**: One goal remains: finish on time. (Colon)",
      speakText: "One goal remains: finish on time.",
    },
    {
      id: "test-181-tf-1",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Bring apples; she wills bring bread." cümlesi ("Sen elma getir; o ekmek getirecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills** yerine **will** gelmeli: Bring apples; she will bring bread.",
    },
    {
      id: "test-181-tf-2",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"She bought three items: milk, rice, and tea." cümlesi ("Üç şey aldı: süt, pirinç ve çay.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She bought three items: milk, rice, and tea.** (Colon)",
      speakText: "She bought three items: milk, rice, and tea.",
    },
    {
      id: "test-181-tf-3",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"The answer—if you can call it that—was vague." cümlesi ("Cevap—buna cevap denebilirse—belirsizdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The answer—if you can call it that—was vague.** (Dash)",
      speakText: "The answer—if you can call it that—was vague.",
    },
    {
      id: "test-181-listen-1",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "One goal remains: finish on time.",
      answer: "One goal remains: finish on time.",
      acceptedAnswers: [
        "One goal remains: finish on time.",
        "One goal remains finish on time.",
        "One goal remains: finish on time",
      ],
      explanation:
        'Duyulan cümle: **One goal remains: finish on time.** ("Tek hedef kaldı: zamanında bitirmek.")',
    },
    {
      id: "test-181-listen-2",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We need one thing—honesty.",
      answer: "We need one thing—honesty.",
      acceptedAnswers: [
        "We need one thing—honesty.",
        "We need one thing—honesty",
      ],
      explanation:
        'Duyulan cümle: **We need one thing—honesty.** ("Bir şeye ihtiyacımız var—dürüstlük.")',
    },
  ],
};
