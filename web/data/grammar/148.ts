import type { TopicContent } from "@/data/grammar/types";

export const topicContent148: TopicContent = {
  topicId: "148",
  level: "C1",
  title: "Devrik Koşul Yapıları",
  titleEng: "Advanced Conditional Inversion",
  titleEx: "Had, Were, Should, Inverted Conditional",
  intro:
    "**\\Had\\**, **\\were\\** ve **\\should\\** özneden önce gelerek **\\if\\** kelimesinin yerini tutabilir: **\\Had we known, we would have acted sooner.\\** Her biri farklı bir koşula aittir: **\\had\\** geçmişteki gerçekleşmemiş şarta, **\\were\\** varsayıma, **\\should\\** düşük bir ihtimale işaret eder. Olumsuzda kısaltma yapılmaz: **\\Had it not been for you…\\** doğrudur, **\\Hadn't it been\\** kullanılmaz. Resmî ve edebî bir ton taşır.",
  testIntro:
    "Bu test, **Devrik Koşul Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "148-1",
        title: "Devrik Koşul Yapıları",
        titleEn: "Advanced Conditional Inversion",
        paragraphs: [
          "**Devrik Koşul Yapıları** **\\Had\\**, **\\Were\\**, **\\Should\\**, **\\Inverted Conditional\\** koşul–sonuç ilişkisini kısaltır veya resmileştirir.",
          "**\\Had\\** / **\\Were\\** / **\\Should\\** devrik koşul cümlesi kurar (**\\Had I known…\\**). **\\Inverted Conditional\\** yazılı üslupta yaygındır.",
          "**\\Implied If\\**, **\\Otherwise\\**, **\\Or Else\\** bağlacı olmadan uyarı verir.",
          "Uyarı cümlesi yaz: biri devrik **\\Had\\**, biri **\\Were\\** ile.",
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
            en: "\\Had\\ I known, I would have warned you.",
            tr: "Bilseydim seni uyardım.",
            note: "inverted conditional",
          },
          {
            en: "\\Had\\ they arrived earlier, they would have seen the ceremony.",
            tr: "Daha erken gelselerdi töreni görürlerdi.",
            note: "Had",
          },
          {
            en: "\\Were\\ I in your place, I would decline.",
            tr: "Senin yerinde olsam reddederdim.",
            note: "Were",
          },
          {
            en: "If she \\were\\ here, she would agree.",
            tr: "Burada olsaydı kabul ederdi.",
            note: "Were",
          },
          {
            en: "\\Should\\ you need help, call this number.",
            tr: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
            note: "Should",
          },
          {
            en: "\\Should\\ they refuse, we have a backup plan.",
            tr: "Reddederlerse yedek planımız var.",
            note: "Should",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "148-mc-1",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Should they refuse, we have a backup plan." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        "Reddederlerse yedek planımız var.",
        "Senin yerinde olsam reddederdim.",
        "Bilseydim seni uyardım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Reddederlerse yedek planımız var.**",
      speakText: "Should they refuse, we have a backup plan.",
    },
    {
      id: "148-mc-2",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Had they arrived earlier, they would have seen the ceremony." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bilseydim seni uyardım.",
        "Daha erken gelselerdi töreni görürlerdi.",
        "Reddederlerse yedek planımız var.",
        "Senin yerinde olsam reddederdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Daha erken gelselerdi töreni görürlerdi.**",
      speakText: "Had they arrived earlier, they would have seen the ceremony.",
    },
    {
      id: "148-mc-3",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Had I known, I would have warned you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bilseydim seni uyardım.",
        "Daha erken gelselerdi töreni görürlerdi.",
        "Senin yerinde olsam reddederdim.",
        "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bilseydim seni uyardım.**",
      speakText: "Had I known, I would have warned you.",
    },
    {
      id: "148-mc-4",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Bilseydim seni uyardım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Were I in your place, I would decline.",
        "Has I known, I would have warned you.",
        "Had I known, I would have warned you.",
        "Have I known, I would have warned you.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Had I known, I would have warned you.** (inverted conditional)",
    },
    {
      id: "148-mc-5",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken gelselerdi töreni görürlerdi.",
        "Reddederlerse yedek planımız var.",
        "Senin yerinde olsam reddederdim.",
        "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Senin yerinde olsam reddederdim.**",
      speakText: "Were I in your place, I would decline.",
    },
    {
      id: "148-mc-6",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ I known, I would have warned you.** ("Bilseydim seni uyardım.")',
      options: ["Having", "Had", "Have", "Has"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Had**: Had I known, I would have warned you. (inverted conditional)",
      speakText: "Had I known, I would have warned you.",
    },
    {
      id: "148-mc-7",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Should you need help, call this number." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        "Bilseydim seni uyardım.",
        "Daha erken gelselerdi töreni görürlerdi.",
        "Burada olsaydı kabul ederdi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Yardıma ihtiyaç duyarsanız bu numarayı arayın.**",
      speakText: "Should you need help, call this number.",
    },
    {
      id: "148-mc-8",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Reddederlerse yedek planımız var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Shoulds they refuse, we have a backup plan.",
        "Had they arrived earlier, they would have seen the ceremony.",
        "Should to they refuse, we have a backup plan.",
        "Should they refuse, we have a backup plan.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Should they refuse, we have a backup plan.** (Should)",
    },
    {
      id: "148-mc-9",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ I in your place, I would decline.** ("Senin yerinde olsam reddederdim.")',
      options: ["Were", "Be", "Was", "Been"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Were**: Were I in your place, I would decline. (Were)",
      speakText: "Were I in your place, I would decline.",
    },
    {
      id: "148-mc-10",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Reddederlerse yedek planımız var.",
        "Bilseydim seni uyardım.",
        "Burada olsaydı kabul ederdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Burada olsaydı kabul ederdi.**",
      speakText: "If she were here, she would agree.",
    },
    {
      id: "148-mc-11",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ they arrived earlier, they would have seen the ceremony.** ("Daha erken gelselerdi töreni görürlerdi.")',
      options: ["Having", "Have", "Has", "Had"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **Had**: Had they arrived earlier, they would have seen the ceremony. (Had)",
      speakText: "Had they arrived earlier, they would have seen the ceremony.",
    },
    {
      id: "148-mc-12",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Burada olsaydı kabul ederdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Should they refuse, we have a backup plan.",
        "If she were here, she would agree.",
        "If she are here, she would agree.",
        "If she be here, she would agree.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **If she were here, she would agree.** (Were)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "148-fb-1",
      subtopicId: "148-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ they refuse, we have a backup plan.** ("Reddederlerse yedek planımız var.")',
      answer: "Should",
      acceptedAnswers: ["Should"],
      explanation:
        "Doğru cevap **Should**: Should they refuse, we have a backup plan. (Should)",
      speakText: "Should they refuse, we have a backup plan.",
    },
    {
      id: "148-fb-2",
      subtopicId: "148-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you need help, call this number.** ("Yardıma ihtiyaç duyarsanız bu numarayı arayın.")',
      answer: "Should",
      acceptedAnswers: ["Should"],
      explanation:
        "Doğru cevap **Should**: Should you need help, call this number. (Should)",
      speakText: "Should you need help, call this number.",
    },
    {
      id: "148-fb-3",
      subtopicId: "148-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (be) I in your place, I would decline.** ("Senin yerinde olsam reddederdim.")',
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation:
        "Doğru cevap **Were**: Were I in your place, I would decline. (Were)",
      speakText: "Were I in your place, I would decline.",
    },
    {
      id: "148-fb-4",
      subtopicId: "148-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If she _____ (be) here, she would agree.** ("Burada olsaydı kabul ederdi.")',
      answer: "were",
      acceptedAnswers: ["were"],
      explanation:
        "Doğru cevap **were**: If she were here, she would agree. (Were)",
      speakText: "If she were here, she would agree.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "148-tf-1",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Should they refuse, we have a backup plan." cümlesi ("Reddederlerse yedek planımız var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Should they refuse, we have a backup plan.** (Should)",
      speakText: "Should they refuse, we have a backup plan.",
    },
    {
      id: "148-tf-2",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Had I known, I would have warned you." cümlesi ("Bilseydim seni uyardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Had I known, I would have warned you.** (inverted conditional)",
      speakText: "Had I known, I would have warned you.",
    },
    {
      id: "148-tf-3",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"If she are here, she would agree." cümlesi ("Burada olsaydı kabul ederdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are** yerine **were** gelmeli: If she were here, she would agree.",
    },
    {
      id: "148-tf-4",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Had they arrived earlier, they would have seen the ceremony." cümlesi ("Daha erken gelselerdi töreni görürlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Had they arrived earlier, they would have seen the ceremony.** (Had)",
      speakText: "Had they arrived earlier, they would have seen the ceremony.",
    },
    {
      id: "148-tf-5",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." cümlesi ("Senin yerinde olsam reddederdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Were I in your place, I would decline.** (Were)",
      speakText: "Were I in your place, I would decline.",
    },
    {
      id: "148-tf-6",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Shoulds you need help, call this number." cümlesi ("Yardıma ihtiyaç duyarsanız bu numarayı arayın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Shoulds** yerine **Should** gelmeli: Should you need help, call this number.",
    },
    {
      id: "148-tf-7",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Shoulds they refuse, we have a backup plan." cümlesi ("Reddederlerse yedek planımız var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Shoulds** yerine **Should** gelmeli: Should they refuse, we have a backup plan.",
    },
    {
      id: "148-tf-8",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." cümlesi ("Burada olsaydı kabul ederdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If she were here, she would agree.** (Were)",
      speakText: "If she were here, she would agree.",
    },
  ],
  exercisesMatching: [
    {
      id: "148-match-1",
      subtopicId: "148-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
      ],
    },
    {
      id: "148-match-2",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
      ],
    },
    {
      id: "148-match-3",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
      ],
    },
    {
      id: "148-match-4",
      subtopicId: "148-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "148-match-5",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
      ],
    },
    {
      id: "148-match-6",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
      ],
    },
    {
      id: "148-match-7",
      subtopicId: "148-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "148-match-8",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
      ],
    },
    {
      id: "148-match-9",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
      ],
    },
    {
      id: "148-match-10",
      subtopicId: "148-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
      ],
    },
    {
      id: "148-match-11",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
      ],
    },
    {
      id: "148-match-12",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "148-match-13",
      subtopicId: "148-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Had I known, I would have warned you.",
          right: "Bilseydim seni uyardım.",
        },
      ],
    },
    {
      id: "148-match-14",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
      ],
    },
    {
      id: "148-match-15",
      subtopicId: "148-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Should you need help, call this number.",
          right: "Yardıma ihtiyaç duyarsanız bu numarayı arayın.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen the ceremony.",
          right: "Daha erken gelselerdi töreni görürlerdi.",
        },
        {
          left: "Should they refuse, we have a backup plan.",
          right: "Reddederlerse yedek planımız var.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "148-cw-1",
      subtopicId: "148-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ (be) I in your place, I would decline. ("Senin yerinde olsam reddederdim.")',
          answer: "WERE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ I known, I would have warned you. ("Bilseydim seni uyardım.")',
          answer: "HAD",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ you need help, call this number. ("Yardıma ihtiyaç duyarsanız bu numarayı arayın.")',
          answer: "SHOULD",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "148-listen-1",
      subtopicId: "148-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Were I in your place, I would decline.",
      answer: "Were I in your place, I would decline.",
      acceptedAnswers: [
        "Were I in your place, I would decline.",
        "Were I in your place I would decline.",
        "Were I in your place, I would decline",
        "Were I in your place, I'd decline.",
        "Were I in your place I'd decline.",
        "Were I in your place, I'd decline",
      ],
      explanation:
        'Duyulan cümle: **Were I in your place, I would decline.** ("Senin yerinde olsam reddederdim.")',
    },
    {
      id: "148-listen-2",
      subtopicId: "148-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Had they arrived earlier, they would have seen the ceremony.",
      answer: "Had they arrived earlier, they would have seen the ceremony.",
      acceptedAnswers: [
        "Had they arrived earlier, they would have seen the ceremony.",
        "Had they arrived earlier they would have seen the ceremony.",
        "Had they arrived earlier, they would have seen the ceremony",
      ],
      explanation:
        'Duyulan cümle: **Had they arrived earlier, they would have seen the ceremony.** ("Daha erken gelselerdi töreni görürlerdi.")',
    },
    {
      id: "148-listen-3",
      subtopicId: "148-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Should they refuse, we have a backup plan.",
      answer: "Should they refuse, we have a backup plan.",
      acceptedAnswers: [
        "Should they refuse, we have a backup plan.",
        "Should they refuse we have a backup plan.",
        "Should they refuse, we have a backup plan",
        "Should they refuse, we've a backup plan.",
        "Should they refuse we've a backup plan.",
        "Should they refuse, we've a backup plan",
      ],
      explanation:
        'Duyulan cümle: **Should they refuse, we have a backup plan.** ("Reddederlerse yedek planımız var.")',
    },
    {
      id: "148-listen-4",
      subtopicId: "148-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Should you need help, call this number.",
      answer: "Should you need help, call this number.",
      acceptedAnswers: [
        "Should you need help, call this number.",
        "Should you need help call this number.",
        "Should you need help, call this number",
      ],
      explanation:
        'Duyulan cümle: **Should you need help, call this number.** ("Yardıma ihtiyaç duyarsanız bu numarayı arayın.")',
    },
  ],
  test: [
    {
      id: "test-148-mc-1",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you need help, call this number.** ("Yardıma ihtiyaç duyarsanız bu numarayı arayın.")',
      options: ["Should", "Should to", "Does should", "Shoulds"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Should**: Should you need help, call this number. (Should)",
      speakText: "Should you need help, call this number.",
    },
    {
      id: "test-148-mc-2",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Yardıma ihtiyaç duyarsanız bu numarayı arayın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Should to you need help, call this number.",
        "Shoulds you need help, call this number.",
        "Should you need help, call this number.",
        "Had they arrived earlier, they would have seen the ceremony.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Should you need help, call this number.** (Should)",
    },
    {
      id: "test-148-mc-3",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam reddederdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Had I known, I would have warned you.",
        "Was I in your place, I would decline.",
        "Be I in your place, I would decline.",
        "Were I in your place, I would decline.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Were I in your place, I would decline.** (Were)",
    },
    {
      id: "test-148-mc-4",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If she _____ here, she would agree.** ("Burada olsaydı kabul ederdi.")',
      options: ["are", "were", "be", "been"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **were**: If she were here, she would agree. (Were)",
      speakText: "If she were here, she would agree.",
    },
    {
      id: "test-148-mc-5",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken gelselerdi töreni görürlerdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Have they arrived earlier, they would have seen the ceremony.",
        "Had they arrived earlier, they would have seen the ceremony.",
        "Has they arrived earlier, they would have seen the ceremony.",
        "Should you need help, call this number.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Had they arrived earlier, they would have seen the ceremony.** (Had)",
    },
    {
      id: "test-148-mc-6",
      subtopicId: "148-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ they refuse, we have a backup plan.** ("Reddederlerse yedek planımız var.")',
      options: ["Does should", "Should", "Should to", "Shoulds"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Should**: Should they refuse, we have a backup plan. (Should)",
      speakText: "Should they refuse, we have a backup plan.",
    },
    {
      id: "test-148-fb-1",
      subtopicId: "148-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ they arrived earlier, they would have seen the ceremony.** ("Daha erken gelselerdi töreni görürlerdi.")',
      answer: "Had",
      acceptedAnswers: ["Had"],
      explanation:
        "Doğru cevap **Had**: Had they arrived earlier, they would have seen the ceremony. (Had)",
      speakText: "Had they arrived earlier, they would have seen the ceremony.",
    },
    {
      id: "test-148-fb-2",
      subtopicId: "148-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I known, I would have warned you.** ("Bilseydim seni uyardım.")',
      answer: "Had",
      acceptedAnswers: ["Had"],
      explanation:
        "Doğru cevap **Had**: Had I known, I would have warned you. (inverted conditional)",
      speakText: "Had I known, I would have warned you.",
    },
    {
      id: "test-148-tf-1",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Should you need help, call this number." cümlesi ("Yardıma ihtiyaç duyarsanız bu numarayı arayın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Should you need help, call this number.** (Should)",
      speakText: "Should you need help, call this number.",
    },
    {
      id: "test-148-tf-2",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Has I known, I would have warned you." cümlesi ("Bilseydim seni uyardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Has** yerine **Had** gelmeli: Had I known, I would have warned you.",
    },
    {
      id: "test-148-tf-3",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Has they arrived earlier, they would have seen the ceremony." cümlesi ("Daha erken gelselerdi töreni görürlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Has** yerine **Had** gelmeli: Had they arrived earlier, they would have seen the ceremony.",
    },
    {
      id: "test-148-tf-4",
      subtopicId: "148-1",
      type: "true_false",
      prompt:
        '"Was I in your place, I would decline." cümlesi ("Senin yerinde olsam reddederdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Was** yerine **Were** gelmeli: Were I in your place, I would decline.",
    },
    {
      id: "test-148-listen-1",
      subtopicId: "148-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Had I known, I would have warned you.",
      answer: "Had I known, I would have warned you.",
      acceptedAnswers: [
        "Had I known, I would have warned you.",
        "Had I known I would have warned you.",
        "Had I known, I would have warned you",
        "Had I known, I'd have warned you.",
        "Had I known I'd have warned you.",
        "Had I known, I'd have warned you",
      ],
      explanation:
        'Duyulan cümle: **Had I known, I would have warned you.** ("Bilseydim seni uyardım.")',
    },
    {
      id: "test-148-listen-2",
      subtopicId: "148-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If she were here, she would agree.",
      answer: "If she were here, she would agree.",
      acceptedAnswers: [
        "If she were here, she would agree.",
        "If she were here she would agree.",
        "If she were here, she would agree",
      ],
      explanation:
        'Duyulan cümle: **If she were here, she would agree.** ("Burada olsaydı kabul ederdi.")',
    },
  ],
};
