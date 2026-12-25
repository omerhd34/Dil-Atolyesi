import type { TopicContent } from "@/data/grammar/types";

export const topicContent189: TopicContent = {
  topicId: "189",
  level: "C2",
  title: "İleri Vurgu Cümleleri",
  titleEng: "Advanced Cleft Constructions",
  titleEx: "Cleft, Pseudo-Cleft, Emphasis",
  intro:
    "Vurgu cümleleri, okurun gözünü tam istediğin noktaya çevirir. **\\It was only then that I understood.\\** zamanı, **\\What matters is honesty.\\** kavramı, **\\All I want is some peace.\\** ise sınırlı bir isteği öne çıkarır. Tersine çevrilmiş biçimi de vardır: **\\Honesty is what matters.\\** Etkisi seyrek kullanıldığında güçlüdür; her cümlede vurgu varsa hiçbirinde yoktur.",
  testIntro:
    "Bu test, **İleri Vurgu Cümleleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "189-1",
        title: "İleri Vurgu Cümleleri",
        titleEn: "Advanced Cleft Constructions",
        paragraphs: [
          "**İleri Vurgu Cümleleri** **\\Cleft\\**, **\\Pseudo-Cleft\\**, **\\Emphasis\\** cümlede vurgulanacak ögeyi ayırır.",
          "**\\It-Cleft\\**: **\\It was Ömer who called.\\** **\\Wh-Cleft\\** / **\\What I Need Is\\** konuşmada vurguludur.",
          "**\\Pseudo-Cleft\\** «ne … o» yapısına yakındır. **\\Emphasis\\** için ton ve odak birlikte kullanılır.",
          "Olayı anlat, ardından aynı bilgiyi **\\Cleft\\** ile yeniden vurgula.",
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
            en: "\\Cleft\\ sentences highlight one constituent.",
            tr: "Cleft cümleler tek bir ögeyi vurgular.",
            note: "Cleft",
          },
          {
            en: "It was the budget that \\cleft\\ the committee.",
            tr: "Bütçü komiteyi ikiye böldü.",
            note: "wordplay",
          },
          {
            en: "What I hate is waiting without explanation.",
            tr: "Nefret ettiğim şey açıklama olmadan beklemektir.",
            note: "Pseudo-Cleft",
          },
          {
            en: "What she did was call the supplier.",
            tr: "Yaptığı şey tedarikçiyi aramaktı.",
            note: "Pseudo-Cleft",
          },
          {
            en: "I do want to help, \\emphasis\\ on do.",
            tr: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
            note: "Emphasis",
          },
          {
            en: "What we need is \\emphasis\\ on clarity, not length.",
            tr: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
            note: "Emphasis",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "189-mc-1",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"What I hate is waiting without explanation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Bütçü komiteyi ikiye böldü.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Nefret ettiğim şey açıklama olmadan beklemektir.**",
      speakText: "What I hate is waiting without explanation.",
    },
    {
      id: "189-mc-2",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bütçü komiteyi ikiye böldü.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İhtiyacımız olan uzunluk değil açıklığa vurgu.**",
      speakText: "What we need is emphasis on clarity, not length.",
    },
    {
      id: "189-mc-3",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"It was the budget that cleft the committee." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bütçü komiteyi ikiye böldü.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Cleft cümleler tek bir ögeyi vurgular.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bütçü komiteyi ikiye böldü.**",
      speakText: "It was the budget that cleft the committee.",
    },
    {
      id: "189-mc-4",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What I _____ is waiting without explanation.** ("Nefret ettiğim şey açıklama olmadan beklemektir.")',
      options: ["hates", "hating", "to hate", "hate"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **hate**: What I hate is waiting without explanation. (Pseudo-Cleft)",
      speakText: "What I hate is waiting without explanation.",
    },
    {
      id: "189-mc-5",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Gerçekten yardım etmek istiyorum; vurgu do üzerinde.**",
      speakText: "I do want to help, emphasis on do.",
    },
    {
      id: "189-mc-6",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Cleft sentences highlight one constituent." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Cleft cümleler tek bir ögeyi vurgular.**",
      speakText: "Cleft sentences highlight one constituent.",
    },
    {
      id: "189-mc-7",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"What she did was call the supplier." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yaptığı şey tedarikçiyi aramaktı.**",
      speakText: "What she did was call the supplier.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "189-fb-1",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ sentences highlight one constituent.** ("Cleft cümleler tek bir ögeyi vurgular.")',
      answer: "Cleft",
      acceptedAnswers: ["Cleft"],
      explanation:
        "Doğru cevap **Cleft**: Cleft sentences highlight one constituent. (Cleft)",
      speakText: "Cleft sentences highlight one constituent.",
    },
    {
      id: "189-fb-2",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was the budget that _____ the committee.** ("Bütçü komiteyi ikiye böldü.")',
      answer: "cleft",
      acceptedAnswers: ["cleft"],
      explanation:
        "Doğru cevap **cleft**: It was the budget that cleft the committee. (wordplay)",
      speakText: "It was the budget that cleft the committee.",
    },
    {
      id: "189-fb-3",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What she _____ was call the supplier.** ("Yaptığı şey tedarikçiyi aramaktı.")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation:
        "Doğru cevap **did**: What she did was call the supplier. (Pseudo-Cleft)",
      speakText: "What she did was call the supplier.",
    },
    {
      id: "189-fb-4",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What we need is _____ on clarity, not length.** ("İhtiyacımız olan uzunluk değil açıklığa vurgu.")',
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation:
        "Doğru cevap **emphasis**: What we need is emphasis on clarity, not length. (Emphasis)",
      speakText: "What we need is emphasis on clarity, not length.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "189-tf-1",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." cümlesi ("İhtiyacımız olan uzunluk değil açıklığa vurgu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What we need is emphasis on clarity, not length.** (Emphasis)",
      speakText: "What we need is emphasis on clarity, not length.",
    },
    {
      id: "189-tf-2",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It was the budget that cleft the committee." cümlesi ("Bütçü komiteyi ikiye böldü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was the budget that cleft the committee.** (wordplay)",
      speakText: "It was the budget that cleft the committee.",
    },
    {
      id: "189-tf-3",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What I hate is waiting without explanation." cümlesi ("Nefret ettiğim şey açıklama olmadan beklemektir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What I hate is waiting without explanation.** (Pseudo-Cleft)",
      speakText: "What I hate is waiting without explanation.",
    },
    {
      id: "189-tf-4",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." cümlesi ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I do want to help, emphasis on do.** (Emphasis)",
      speakText: "I do want to help, emphasis on do.",
    },
    {
      id: "189-tf-5",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What she did was call the supplier." cümlesi ("Yaptığı şey tedarikçiyi aramaktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What she did was call the supplier.** (Pseudo-Cleft)",
      speakText: "What she did was call the supplier.",
    },
    {
      id: "189-tf-6",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What I hates is waiting without explanation." cümlesi ("Nefret ettiğim şey açıklama olmadan beklemektir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hates** yerine **hate** gelmeli: What I hate is waiting without explanation.",
    },
  ],
  exercisesMatching: [
    {
      id: "189-match-1",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
      ],
    },
    {
      id: "189-match-2",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
      ],
    },
    {
      id: "189-match-3",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
      ],
    },
    {
      id: "189-match-4",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "189-match-5",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
      ],
    },
    {
      id: "189-match-6",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "189-match-7",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
      ],
    },
    {
      id: "189-match-8",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
      ],
    },
    {
      id: "189-match-9",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
      ],
    },
    {
      id: "189-match-10",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "189-match-11",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
      ],
    },
    {
      id: "189-match-12",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "189-match-13",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
      ],
    },
    {
      id: "189-match-14",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
      ],
    },
    {
      id: "189-match-15",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "189-cw-1",
      subtopicId: "189-1",
      type: "crossword",
      rows: 4,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'What I _____ is waiting without explanation. ("Nefret ettiğim şey açıklama olmadan beklemektir.")',
          answer: "HATE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I do want to help, _____ on do. ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.")',
          answer: "EMPHASIS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ sentences highlight one constituent. ("Cleft cümleler tek bir ögeyi vurgular.")',
          answer: "CLEFT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'What she _____ was call the supplier. ("Yaptığı şey tedarikçiyi aramaktı.")',
          answer: "DID",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "189-listen-1",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Cleft sentences highlight one constituent.",
      answer: "Cleft sentences highlight one constituent.",
      acceptedAnswers: [
        "Cleft sentences highlight one constituent.",
        "Cleft sentences highlight one constituent",
      ],
      explanation:
        'Duyulan cümle: **Cleft sentences highlight one constituent.** ("Cleft cümleler tek bir ögeyi vurgular.")',
    },
    {
      id: "189-listen-2",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "What she did was call the supplier.",
      answer: "What she did was call the supplier.",
      acceptedAnswers: [
        "What she did was call the supplier.",
        "What she did was call the supplier",
      ],
      explanation:
        'Duyulan cümle: **What she did was call the supplier.** ("Yaptığı şey tedarikçiyi aramaktı.")',
    },
    {
      id: "189-listen-3",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It was the budget that cleft the committee.",
      answer: "It was the budget that cleft the committee.",
      acceptedAnswers: [
        "It was the budget that cleft the committee.",
        "It was the budget that cleft the committee",
      ],
      explanation:
        'Duyulan cümle: **It was the budget that cleft the committee.** ("Bütçü komiteyi ikiye böldü.")',
    },
    {
      id: "189-listen-4",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "I do want to help emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation:
        'Duyulan cümle: **I do want to help, emphasis on do.** ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.")',
    },
  ],
  test: [
    {
      id: "test-189-mc-1",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What she _____ was call the supplier.** ("Yaptığı şey tedarikçiyi aramaktı.")',
      options: ["did", "do", "was", "does"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **did**: What she did was call the supplier. (Pseudo-Cleft)",
      speakText: "What she did was call the supplier.",
    },
    {
      id: "test-189-mc-2",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Yaptığı şey tedarikçiyi aramaktı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I do want to help, emphasis on do.",
        "What she did was call the supplier.",
        "What she does was call the supplier.",
        "What she do was call the supplier.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **What she did was call the supplier.** (Pseudo-Cleft)",
    },
    {
      id: "test-189-mc-3",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Nefret ettiğim şey açıklama olmadan beklemektir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What I hate is waiting without explanation.",
        "What I hates is waiting without explanation.",
        "What I hating is waiting without explanation.",
        "What we need is emphasis on clarity, not length.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **What I hate is waiting without explanation.** (Pseudo-Cleft)",
    },
    {
      id: "test-189-fb-1",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What I _____ is waiting without explanation.** ("Nefret ettiğim şey açıklama olmadan beklemektir.")',
      answer: "hate",
      acceptedAnswers: ["hate"],
      explanation:
        "Doğru cevap **hate**: What I hate is waiting without explanation. (Pseudo-Cleft)",
      speakText: "What I hate is waiting without explanation.",
    },
    {
      id: "test-189-fb-2",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I do want to help, _____ on do.** ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.")',
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation:
        "Doğru cevap **emphasis**: I do want to help, emphasis on do. (Emphasis)",
      speakText: "I do want to help, emphasis on do.",
    },
    {
      id: "test-189-tf-1",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Cleft sentences highlight one constituent." cümlesi ("Cleft cümleler tek bir ögeyi vurgular.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Cleft sentences highlight one constituent.** (Cleft)",
      speakText: "Cleft sentences highlight one constituent.",
    },
    {
      id: "test-189-tf-2",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What she does was call the supplier." cümlesi ("Yaptığı şey tedarikçiyi aramaktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: What she did was call the supplier.",
    },
    {
      id: "test-189-listen-1",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What we need is emphasis on clarity, not length.",
      answer: "What we need is emphasis on clarity, not length.",
      acceptedAnswers: [
        "What we need is emphasis on clarity, not length.",
        "What we need is emphasis on clarity not length.",
        "What we need is emphasis on clarity, not length",
      ],
      explanation:
        'Duyulan cümle: **What we need is emphasis on clarity, not length.** ("İhtiyacımız olan uzunluk değil açıklığa vurgu.")',
    },
    {
      id: "test-189-listen-2",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What I hate is waiting without explanation.",
      answer: "What I hate is waiting without explanation.",
      acceptedAnswers: [
        "What I hate is waiting without explanation.",
        "What I hate is waiting without explanation",
      ],
      explanation:
        'Duyulan cümle: **What I hate is waiting without explanation.** ("Nefret ettiğim şey açıklama olmadan beklemektir.")',
    },
  ],
};
