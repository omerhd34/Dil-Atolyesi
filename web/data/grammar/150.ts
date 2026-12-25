import type { TopicContent } from "@/data/grammar/types";

export const topicContent150: TopicContent = {
  topicId: "150",
  level: "C1",
  title: "İleri Subjunctive",
  titleEng: "Advanced Subjunctive Mood",
  titleEx: "Subjunctive, Were, Be, Mandative",
  intro:
    "**Subjunctive**, gerçeği değil isteneni, önerileni ya da varsayılanı anlatan fiil biçimidir. **\\Demand, recommend, insist\\** gibi fiillerden sonra fiil bütün öznelerde yalın kalır: **\\They demanded that he be present.\\** Varsayımlarda ise **\\were\\** kullanılır: **\\If I were rich…\\** **\\He be\\** ya da **\\she go\\** gibi ifadeler ilk bakışta hatalı görünse de bu yapının doğru biçimleridir.",
  testIntro:
    "Bu test, **İleri Subjunctive** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "150-1",
        title: "İleri Subjunctive",
        titleEn: "Advanced Subjunctive Mood",
        paragraphs: [
          "**İleri Subjunctive** **\\Subjunctive\\**, **\\Were\\**, **\\Be\\**, **\\Mandative\\** resmî istek, öneri ve sabit kalıplarda kullanılır.",
          "**\\Subjunctive\\** özellikle **\\that\\** yan cümlesinde **yalın fiil** ister. **\\Were\\** ve **\\Be\\** hayali durumlarda görülür.",
          "**\\Suggest That He Be\\** / **\\Insist That She Go\\** mandative örnekleridir. **\\Fixed Subjunctive\\** deyimsel kalıplarda kalır.",
          "Toplantı notu yaz: bir **\\Subjunctive\\** önerisi ve bir **\\were\\** hayali cümle ekle.",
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
            en: "It is vital that every student be present.",
            tr: "Her öğrencinin hazır bulunması şarttır.",
            note: "Subjunctive",
          },
          {
            en: "They requested that the fee be reduced.",
            tr: "Ücretin düşürülmesini talep ettiler.",
            note: "Subjunctive",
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
            en: "It is essential that he \\be\\ informed immediately.",
            tr: "Derhal bilgilendirilmesi şarttır.",
            note: "Be",
          },
          {
            en: "The rules require that all guests \\be\\ escorted.",
            tr: "Kurallar tüm konukların refakat edilmesini gerektirir.",
            note: "Be",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "150-mc-1",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"It is vital that every student be present." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her öğrencinin hazır bulunması şarttır.",
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
        "Ücretin düşürülmesini talep ettiler.",
        "Senin yerinde olsam reddederdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Her öğrencinin hazır bulunması şarttır.**",
      speakText: "It is vital that every student be present.",
    },
    {
      id: "150-mc-2",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
        "Burada olsaydı kabul ederdi.",
        "Senin yerinde olsam reddederdim.",
        "Derhal bilgilendirilmesi şarttır.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Senin yerinde olsam reddederdim.**",
      speakText: "Were I in your place, I would decline.",
    },
    {
      id: "150-mc-3",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam reddederdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Were I in your place, I would decline.",
        "Was I in your place, I would decline.",
        "The rules require that all guests be escorted.",
        "Be I in your place, I would decline.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Were I in your place, I would decline.** (Were)",
    },
    {
      id: "150-mc-4",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"The rules require that all guests be escorted." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ücretin düşürülmesini talep ettiler.",
        "Derhal bilgilendirilmesi şarttır.",
        "Senin yerinde olsam reddederdim.",
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Kurallar tüm konukların refakat edilmesini gerektirir.**",
      speakText: "The rules require that all guests be escorted.",
    },
    {
      id: "150-mc-5",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"It is essential that he be informed immediately." ifadesinin Türkçesi hangisidir?',
      options: [
        "Derhal bilgilendirilmesi şarttır.",
        "Burada olsaydı kabul ederdi.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Ücretin düşürülmesini talep ettiler.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Derhal bilgilendirilmesi şarttır.**",
      speakText: "It is essential that he be informed immediately.",
    },
    {
      id: "150-mc-6",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"They requested that the fee be reduced." ifadesinin Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Ücretin düşürülmesini talep ettiler.",
        "Derhal bilgilendirilmesi şarttır.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ücretin düşürülmesini talep ettiler.**",
      speakText: "They requested that the fee be reduced.",
    },
    {
      id: "150-mc-7",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi hangisidir?',
      options: [
        "Derhal bilgilendirilmesi şarttır.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Burada olsaydı kabul ederdi.",
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Burada olsaydı kabul ederdi.**",
      speakText: "If she were here, she would agree.",
    },
    {
      id: "150-mc-8",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ I in your place, I would decline.** ("Senin yerinde olsam reddederdim.")',
      options: ["Were", "Be", "Been", "Was"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Were**: Were I in your place, I would decline. (Were)",
      speakText: "Were I in your place, I would decline.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "150-fb-1",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The rules require that all guests _____ escorted.** ("Kurallar tüm konukların refakat edilmesini gerektirir.")',
      answer: "be",
      acceptedAnswers: ["be"],
      explanation:
        "Doğru cevap **be**: The rules require that all guests be escorted. (Be)",
      speakText: "The rules require that all guests be escorted.",
    },
    {
      id: "150-fb-2",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It is essential that he _____ informed immediately.** ("Derhal bilgilendirilmesi şarttır.")',
      answer: "be",
      acceptedAnswers: ["be"],
      explanation:
        "Doğru cevap **be**: It is essential that he be informed immediately. (Be)",
      speakText: "It is essential that he be informed immediately.",
    },
    {
      id: "150-fb-3",
      subtopicId: "150-1",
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
      id: "150-tf-1",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is essential that he be informed immediately." cümlesi ("Derhal bilgilendirilmesi şarttır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It is essential that he be informed immediately.** (Be)",
      speakText: "It is essential that he be informed immediately.",
    },
    {
      id: "150-tf-2",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Was I in your place, I would decline." cümlesi ("Senin yerinde olsam reddederdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Was** yerine **Were** gelmeli: Were I in your place, I would decline.",
    },
    {
      id: "150-tf-3",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." cümlesi ("Senin yerinde olsam reddederdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Were I in your place, I would decline.** (Were)",
      speakText: "Were I in your place, I would decline.",
    },
    {
      id: "150-tf-4",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." cümlesi ("Burada olsaydı kabul ederdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If she were here, she would agree.** (Were)",
      speakText: "If she were here, she would agree.",
    },
    {
      id: "150-tf-5",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"The rules require that all guests be escorted." cümlesi ("Kurallar tüm konukların refakat edilmesini gerektirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The rules require that all guests be escorted.** (Be)",
      speakText: "The rules require that all guests be escorted.",
    },
    {
      id: "150-tf-6",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is vital that every student be present." cümlesi ("Her öğrencinin hazır bulunması şarttır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It is vital that every student be present.** (Subjunctive)",
      speakText: "It is vital that every student be present.",
    },
  ],
  exercisesMatching: [
    {
      id: "150-match-1",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "150-match-2",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
      ],
    },
    {
      id: "150-match-3",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
    {
      id: "150-match-4",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
      ],
    },
    {
      id: "150-match-5",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
      ],
    },
    {
      id: "150-match-6",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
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
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
      ],
    },
    {
      id: "150-match-7",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "150-match-8",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
      ],
    },
    {
      id: "150-match-9",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
    {
      id: "150-match-10",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
      ],
    },
    {
      id: "150-match-11",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "150-match-12",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
    {
      id: "150-match-13",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "150-match-14",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
      ],
    },
    {
      id: "150-match-15",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "150-cw-1",
      subtopicId: "150-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'It _____ (be) vital that every student be present. ("Her öğrencinin hazır bulunması şarttır.")',
          answer: "IS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ (be) I in your place, I would decline. ("Senin yerinde olsam reddederdim.")',
          answer: "WERE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'It is essential that he _____ informed immediately. ("Derhal bilgilendirilmesi şarttır.")',
          answer: "BE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "150-listen-1",
      subtopicId: "150-1",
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
      id: "150-listen-2",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It is vital that every student be present.",
      answer: "It is vital that every student be present.",
      acceptedAnswers: [
        "It is vital that every student be present.",
        "It is vital that every student be present",
        "It's vital that every student be present.",
        "It's vital that every student be present",
      ],
      explanation:
        'Duyulan cümle: **It is vital that every student be present.** ("Her öğrencinin hazır bulunması şarttır.")',
    },
    {
      id: "150-listen-3",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It is essential that he be informed immediately.",
      answer: "It is essential that he be informed immediately.",
      acceptedAnswers: [
        "It is essential that he be informed immediately.",
        "It is essential that he be informed immediately",
        "It's essential that he be informed immediately.",
        "It's essential that he be informed immediately",
      ],
      explanation:
        'Duyulan cümle: **It is essential that he be informed immediately.** ("Derhal bilgilendirilmesi şarttır.")',
    },
    {
      id: "150-listen-4",
      subtopicId: "150-1",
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
  test: [
    {
      id: "test-150-mc-1",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If she _____ here, she would agree.** ("Burada olsaydı kabul ederdi.")',
      options: ["been", "are", "were", "be"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **were**: If she were here, she would agree. (Were)",
      speakText: "If she were here, she would agree.",
    },
    {
      id: "test-150-mc-2",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ vital that every student be present.** ("Her öğrencinin hazır bulunması şarttır.")',
      options: ["be", "are", "is", "am"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is**: It is vital that every student be present. (Subjunctive)",
      speakText: "It is vital that every student be present.",
    },
    {
      id: "test-150-mc-3",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Her öğrencinin hazır bulunması şarttır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It are vital that every student be present.",
        "It am vital that every student be present.",
        "It is vital that every student be present.",
        "If she were here, she would agree.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **It is vital that every student be present.** (Subjunctive)",
    },
    {
      id: "test-150-mc-4",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Burada olsaydı kabul ederdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If she are here, she would agree.",
        "Were I in your place, I would decline.",
        "If she be here, she would agree.",
        "If she were here, she would agree.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **If she were here, she would agree.** (Were)",
    },
    {
      id: "test-150-fb-1",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) vital that every student be present.** ("Her öğrencinin hazır bulunması şarttır.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: It is vital that every student be present. (Subjunctive)",
      speakText: "It is vital that every student be present.",
    },
    {
      id: "test-150-fb-2",
      subtopicId: "150-1",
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
      id: "test-150-tf-1",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she are here, she would agree." cümlesi ("Burada olsaydı kabul ederdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are** yerine **were** gelmeli: If she were here, she would agree.",
    },
    {
      id: "test-150-tf-2",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It am vital that every student be present." cümlesi ("Her öğrencinin hazır bulunması şarttır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: It is vital that every student be present.",
    },
    {
      id: "test-150-tf-3",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"They requested that the fee be reduced." cümlesi ("Ücretin düşürülmesini talep ettiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They requested that the fee be reduced.** (Subjunctive)",
      speakText: "They requested that the fee be reduced.",
    },
    {
      id: "test-150-listen-1",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "They requested that the fee be reduced.",
      answer: "They requested that the fee be reduced.",
      acceptedAnswers: [
        "They requested that the fee be reduced.",
        "They requested that the fee be reduced",
      ],
      explanation:
        'Duyulan cümle: **They requested that the fee be reduced.** ("Ücretin düşürülmesini talep ettiler.")',
    },
    {
      id: "test-150-listen-2",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The rules require that all guests be escorted.",
      answer: "The rules require that all guests be escorted.",
      acceptedAnswers: [
        "The rules require that all guests be escorted.",
        "The rules require that all guests be escorted",
      ],
      explanation:
        'Duyulan cümle: **The rules require that all guests be escorted.** ("Kurallar tüm konukların refakat edilmesini gerektirir.")',
    },
  ],
};
