import type { TopicContent } from "@/data/grammar/types";

export const topicContent99: TopicContent = {
  topicId: "99",
  level: "B1",
  title: "Vurgulu Do / Does / Did",
  titleEng: "Emphatic Do",
  titleEx: "Do / Does / Did + Base Verb",
  intro:
    "Olumlu bir cümlede **\\do\\**, **\\does\\** veya **\\did\\** normalde görünmez; göründüğünde vurgu yapar: **\\I do like it!\\** (Gerçekten beğendim!) Özellikle bir itirazı düzeltirken ya da söylediğini pekiştirirken kullanılır: **\\You didn't call. – I did call!\\** Çekimi yardımcı fiil üstlendiği için ana fiil yalın kalır: **\\She does know\\**, **\\She does knows\\** değil.",
  testIntro:
    "Bu test, **Vurgulu Do / Does / Did** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "99-1",
        title: "Vurgulu Do / Does / Did",
        titleEn: "Emphatic Do",
        paragraphs: [
          "Olumlu cümlede vurgu: **\\I do like your idea.\\** (= gerçekten beğeniyorum)",
          "Karşı çıkma: **\\He does know the answer.\\** (biliyor, sanılmasın)",
          "Geçmiş: **\\She did try to call.\\** **\\Do\\** sadece vurgu taşır; **\\did\\** geçmişte.",
          "Bir yanlış anlaşılmayı düzeltmek için **\\do\\** veya **\\did\\** ile vurgulu cümle yaz.",
        ],
        examplesTitle: "Vurgulu do",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\do\\ agree with you.",
            tr: "Sana gerçekten katılıyorum.",
            note: "do (vurgu)",
          },
          {
            en: "She \\does\\ work hard.",
            tr: "Gerçekten çok çalışıyor.",
            note: "does",
          },
          {
            en: "They \\did\\ enjoy the concert.",
            tr: "Konseri gerçekten beğendiler.",
            note: "did",
          },
          {
            en: "I \\do\\ want to help.",
            tr: "Yardım etmek gerçekten istiyorum.",
            note: "olumlu vurgu",
          },
          {
            en: "He \\does\\ speak three languages.",
            tr: "Üç dil gerçekten konuşuyor.",
            note: "yetkinlik vurgusu",
          },
          {
            en: "We \\did\\ warn you.",
            tr: "Seni gerçekten uyardık.",
            note: "did + geçmiş",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "99-mc-1",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"I do want to help." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç dil gerçekten konuşuyor.",
        "Sana gerçekten katılıyorum.",
        "Yardım etmek gerçekten istiyorum.",
        "Seni gerçekten uyardık.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yardım etmek gerçekten istiyorum.**",
      speakText: "I do want to help.",
    },
    {
      id: "99-mc-2",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"Seni gerçekten uyardık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We did warn you.",
        "We does warn you.",
        "We do warn you.",
        "He does speak three languages.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We did warn you.** (did + geçmiş)",
    },
    {
      id: "99-mc-3",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"She does work hard." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım etmek gerçekten istiyorum.",
        "Seni gerçekten uyardık.",
        "Konseri gerçekten beğendiler.",
        "Gerçekten çok çalışıyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Gerçekten çok çalışıyor.**",
      speakText: "She does work hard.",
    },
    {
      id: "99-mc-4",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ speak three languages.** ("Üç dil gerçekten konuşuyor.")',
      options: ["do", "is", "dos", "does"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **does**: He does speak three languages. (yetkinlik vurgusu)",
      speakText: "He does speak three languages.",
    },
    {
      id: "99-mc-5",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ agree with you.** ("Sana gerçekten katılıyorum.")',
      options: ["do", "are", "does"],
      correctIndex: 0,
      explanation: "Doğru cevap **do**: I do agree with you. (do (vurgu))",
      speakText: "I do agree with you.",
    },
    {
      id: "99-mc-6",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ enjoy the concert.** ("Konseri gerçekten beğendiler.")',
      options: ["did", "was", "does", "do"],
      correctIndex: 0,
      explanation: "Doğru cevap **did**: They did enjoy the concert. (did)",
      speakText: "They did enjoy the concert.",
    },
    {
      id: "99-mc-7",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten çok çalışıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She is work hard.",
        "She do work hard.",
        "I do want to help.",
        "She does work hard.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **She does work hard.** (does)",
    },
    {
      id: "99-mc-8",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"They did enjoy the concert." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç dil gerçekten konuşuyor.",
        "Yardım etmek gerçekten istiyorum.",
        "Konseri gerçekten beğendiler.",
        "Seni gerçekten uyardık.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Konseri gerçekten beğendiler.**",
      speakText: "They did enjoy the concert.",
    },
    {
      id: "99-mc-9",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"We did warn you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım etmek gerçekten istiyorum.",
        "Üç dil gerçekten konuşuyor.",
        "Seni gerçekten uyardık.",
        "Konseri gerçekten beğendiler.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Seni gerçekten uyardık.**",
      speakText: "We did warn you.",
    },
    {
      id: "99-mc-10",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"Konseri gerçekten beğendiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They did enjoy the concert.",
        "They does enjoy the concert.",
        "We did warn you.",
        "They do enjoy the concert.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **They did enjoy the concert.** (did)",
    },
    {
      id: "99-mc-11",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"He does speak three languages." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gerçekten çok çalışıyor.",
        "Konseri gerçekten beğendiler.",
        "Seni gerçekten uyardık.",
        "Üç dil gerçekten konuşuyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üç dil gerçekten konuşuyor.**",
      speakText: "He does speak three languages.",
    },
    {
      id: "99-mc-12",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"I do agree with you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sana gerçekten katılıyorum.",
        "Üç dil gerçekten konuşuyor.",
        "Gerçekten çok çalışıyor.",
        "Konseri gerçekten beğendiler.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Sana gerçekten katılıyorum.**",
      speakText: "I do agree with you.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "99-fb-1",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ warn you.** ("Seni gerçekten uyardık.")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation: "Doğru cevap **did**: We did warn you. (did + geçmiş)",
      speakText: "We did warn you.",
    },
    {
      id: "99-fb-2",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ work hard.** ("Gerçekten çok çalışıyor.")',
      answer: "does",
      acceptedAnswers: ["does"],
      explanation: "Doğru cevap **does**: She does work hard. (does)",
      speakText: "She does work hard.",
    },
    {
      id: "99-fb-3",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ enjoy the concert.** ("Konseri gerçekten beğendiler.")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation: "Doğru cevap **did**: They did enjoy the concert. (did)",
      speakText: "They did enjoy the concert.",
    },
    {
      id: "99-fb-4",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ want to help.** ("Yardım etmek gerçekten istiyorum.")',
      answer: "do",
      acceptedAnswers: ["do"],
      explanation: "Doğru cevap **do**: I do want to help. (olumlu vurgu)",
      speakText: "I do want to help.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "99-tf-1",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"She do work hard." cümlesi ("Gerçekten çok çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **do** yerine **does** gelmeli: She does work hard.",
    },
    {
      id: "99-tf-2",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"She does work hard." cümlesi ("Gerçekten çok çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She does work hard.** (does)",
      speakText: "She does work hard.",
    },
    {
      id: "99-tf-3",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"He does speak three languages." cümlesi ("Üç dil gerçekten konuşuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He does speak three languages.** (yetkinlik vurgusu)",
      speakText: "He does speak three languages.",
    },
    {
      id: "99-tf-4",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"They does enjoy the concert." cümlesi ("Konseri gerçekten beğendiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: They did enjoy the concert.",
    },
    {
      id: "99-tf-5",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"They did enjoy the concert." cümlesi ("Konseri gerçekten beğendiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They did enjoy the concert.** (did)",
      speakText: "They did enjoy the concert.",
    },
    {
      id: "99-tf-6",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"I does agree with you." cümlesi ("Sana gerçekten katılıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **do** gelmeli: I do agree with you.",
    },
    {
      id: "99-tf-7",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"I do agree with you." cümlesi ("Sana gerçekten katılıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I do agree with you.** (do (vurgu))",
      speakText: "I do agree with you.",
    },
    {
      id: "99-tf-8",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"We does warn you." cümlesi ("Seni gerçekten uyardık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **does** yerine **did** gelmeli: We did warn you.",
    },
  ],
  exercisesMatching: [
    {
      id: "99-match-1",
      subtopicId: "99-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
      ],
    },
    {
      id: "99-match-2",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
      ],
    },
    {
      id: "99-match-3",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
      ],
    },
    {
      id: "99-match-4",
      subtopicId: "99-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
      ],
    },
    {
      id: "99-match-5",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
      ],
    },
    {
      id: "99-match-6",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
      ],
    },
    {
      id: "99-match-7",
      subtopicId: "99-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
      ],
    },
    {
      id: "99-match-8",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
      ],
    },
    {
      id: "99-match-9",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
      ],
    },
    {
      id: "99-match-10",
      subtopicId: "99-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
      ],
    },
    {
      id: "99-match-11",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
      ],
    },
    {
      id: "99-match-12",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "We did warn you.",
          right: "Seni gerçekten uyardık.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
      ],
    },
    {
      id: "99-match-13",
      subtopicId: "99-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
      ],
    },
    {
      id: "99-match-14",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "He does speak three languages.",
          right: "Üç dil gerçekten konuşuyor.",
        },
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
      ],
    },
    {
      id: "99-match-15",
      subtopicId: "99-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I do agree with you.",
          right: "Sana gerçekten katılıyorum.",
        },
        {
          left: "I do want to help.",
          right: "Yardım etmek gerçekten istiyorum.",
        },
        {
          left: "She does work hard.",
          right: "Gerçekten çok çalışıyor.",
        },
        {
          left: "They did enjoy the concert.",
          right: "Konseri gerçekten beğendiler.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "99-cw-1",
      subtopicId: "99-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'They _____ enjoy the concert. ("Konseri gerçekten beğendiler.")',
          answer: "DID",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I _____ agree with you. ("Sana gerçekten katılıyorum.")',
          answer: "DO",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ work hard. ("Gerçekten çok çalışıyor.")',
          answer: "DOES",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "99-listen-1",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He does speak three languages.",
      answer: "He does speak three languages.",
      acceptedAnswers: [
        "He does speak three languages.",
        "He does speak three languages",
      ],
      explanation:
        'Duyulan cümle: **He does speak three languages.** ("Üç dil gerçekten konuşuyor.")',
    },
    {
      id: "99-listen-2",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We did warn you.",
      answer: "We did warn you.",
      acceptedAnswers: ["We did warn you.", "We did warn you"],
      explanation:
        'Duyulan cümle: **We did warn you.** ("Seni gerçekten uyardık.")',
    },
    {
      id: "99-listen-3",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She does work hard.",
      answer: "She does work hard.",
      acceptedAnswers: ["She does work hard.", "She does work hard"],
      explanation:
        'Duyulan cümle: **She does work hard.** ("Gerçekten çok çalışıyor.")',
    },
    {
      id: "99-listen-4",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I do agree with you.",
      answer: "I do agree with you.",
      acceptedAnswers: ["I do agree with you.", "I do agree with you"],
      explanation:
        'Duyulan cümle: **I do agree with you.** ("Sana gerçekten katılıyorum.")',
    },
  ],
  test: [
    {
      id: "test-99-mc-1",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ warn you.** ("Seni gerçekten uyardık.")',
      options: ["do", "does", "did", "was"],
      correctIndex: 2,
      explanation: "Doğru cevap **did**: We did warn you. (did + geçmiş)",
      speakText: "We did warn you.",
    },
    {
      id: "test-99-mc-2",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"Üç dil gerçekten konuşuyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He is speak three languages.",
        "He do speak three languages.",
        "I do want to help.",
        "He does speak three languages.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He does speak three languages.** (yetkinlik vurgusu)",
    },
    {
      id: "test-99-mc-3",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"Sana gerçekten katılıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I does agree with you.",
        "I are agree with you.",
        "We did warn you.",
        "I do agree with you.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I do agree with you.** (do (vurgu))",
    },
    {
      id: "test-99-mc-4",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ want to help.** ("Yardım etmek gerçekten istiyorum.")',
      options: ["are", "does", "do"],
      correctIndex: 2,
      explanation: "Doğru cevap **do**: I do want to help. (olumlu vurgu)",
      speakText: "I do want to help.",
    },
    {
      id: "test-99-mc-5",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        '"Yardım etmek gerçekten istiyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I does want to help.",
        "I do want to help.",
        "They did enjoy the concert.",
        "I are want to help.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I do want to help.** (olumlu vurgu)",
    },
    {
      id: "test-99-mc-6",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ work hard.** ("Gerçekten çok çalışıyor.")',
      options: ["do", "dos", "does", "is"],
      correctIndex: 2,
      explanation: "Doğru cevap **does**: She does work hard. (does)",
      speakText: "She does work hard.",
    },
    {
      id: "test-99-fb-1",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ agree with you.** ("Sana gerçekten katılıyorum.")',
      answer: "do",
      acceptedAnswers: ["do"],
      explanation: "Doğru cevap **do**: I do agree with you. (do (vurgu))",
      speakText: "I do agree with you.",
    },
    {
      id: "test-99-fb-2",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ speak three languages.** ("Üç dil gerçekten konuşuyor.")',
      answer: "does",
      acceptedAnswers: ["does"],
      explanation:
        "Doğru cevap **does**: He does speak three languages. (yetkinlik vurgusu)",
      speakText: "He does speak three languages.",
    },
    {
      id: "test-99-tf-1",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"I does want to help." cümlesi ("Yardım etmek gerçekten istiyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **does** yerine **do** gelmeli: I do want to help.",
    },
    {
      id: "test-99-tf-2",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"He do speak three languages." cümlesi ("Üç dil gerçekten konuşuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **do** yerine **does** gelmeli: He does speak three languages.",
    },
    {
      id: "test-99-tf-3",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"We did warn you." cümlesi ("Seni gerçekten uyardık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We did warn you.** (did + geçmiş)",
      speakText: "We did warn you.",
    },
    {
      id: "test-99-tf-4",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"I do want to help." cümlesi ("Yardım etmek gerçekten istiyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I do want to help.** (olumlu vurgu)",
      speakText: "I do want to help.",
    },
    {
      id: "test-99-listen-1",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They did enjoy the concert.",
      answer: "They did enjoy the concert.",
      acceptedAnswers: [
        "They did enjoy the concert.",
        "They did enjoy the concert",
      ],
      explanation:
        'Duyulan cümle: **They did enjoy the concert.** ("Konseri gerçekten beğendiler.")',
    },
    {
      id: "test-99-listen-2",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I do want to help.",
      answer: "I do want to help.",
      acceptedAnswers: ["I do want to help.", "I do want to help"],
      explanation:
        'Duyulan cümle: **I do want to help.** ("Yardım etmek gerçekten istiyorum.")',
    },
  ],
};
