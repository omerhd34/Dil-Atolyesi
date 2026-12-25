import type { TopicContent } from "@/data/grammar/types";

export const topicContent55: TopicContent = {
  topicId: "55",
  level: "A2",
  title: "Temel İlgi Cümlecikleri",
  titleEng: "Basic Relative Clauses",
  titleEx: "Who, Which, That, Where, Basic Relative Clauses",
  intro:
    "İlgi cümlecikleri bir isim hakkında ek bilgi verir ve iki cümleyi tek cümlede birleştirir: **\\The man who lives here is a doctor.\\** (Burada yaşayan adam doktordur.) **\\Who\\** kişiler, **\\which\\** nesneler, **\\that\\** her ikisi, **\\where\\** ise yerler için kullanılır. Türkçede bu bilgi ismin önünde yer alır («burada yaşayan adam»), İngilizcede ise isimden hemen sonra gelir.",
  testIntro:
    "Bu test, **Temel İlgi Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "55-1",
        title: "Temel İlgi Cümlecikleri",
        titleEn: "Basic Relative Clauses",
        paragraphs: [
          "**\\Who\\** kişiler için: **\\The woman who called is my teacher.\\** **\\Which\\** hayvan ve eşya için; **\\that\\** ikisi için de kullanılır.",
          "**\\Where\\** yer bildirir: **\\the town where I was born\\**.",
          "İlgi zamiri cümleyi **sıfat cümlesi** gibi tamamlar; iki cümleyi birleştirir.",
          "Aynı kişi veya nesne hakkında iki cümleyi **who / which / where** ile birleştir.",
        ],
        examplesTitle: "Relative clauses",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The man \\who\\ lives next door is friendly.",
            tr: "Yan dairede oturan adam sempatik.",
            note: "who",
          },
          {
            en: "This is the book \\which\\ I bought.",
            tr: "Bu satın aldığım kitap.",
            note: "which",
          },
          {
            en: "I know a place \\where\\ we can sit.",
            tr: "Oturabileceğimiz bir yer biliyorum.",
            note: "where",
          },
          {
            en: "The cake \\that\\ she made was delicious.",
            tr: "Yaptığı kek lezzetliydi.",
            note: "that",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "55-mc-1",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I know a place _____ we can sit.** ("Oturabileceğimiz bir yer biliyorum.")',
      options: ["what", "which", "where"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **where**: I know a place where we can sit. (where)",
      speakText: "I know a place where we can sit.",
    },
    {
      id: "55-mc-2",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"I know a place where we can sit." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yan dairede oturan adam sempatik.",
        "Oturabileceğimiz bir yer biliyorum.",
        "Bu satın aldığım kitap.",
        "Yaptığı kek lezzetliydi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Oturabileceğimiz bir yer biliyorum.**",
      speakText: "I know a place where we can sit.",
    },
    {
      id: "55-mc-3",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This is the book _____ I bought.** ("Bu satın aldığım kitap.")',
      options: ["who", "which", "what"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **which**: This is the book which I bought. (which)",
      speakText: "This is the book which I bought.",
    },
    {
      id: "55-mc-4",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"The cake that she made was delicious." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yaptığı kek lezzetliydi.",
        "Yan dairede oturan adam sempatik.",
        "Bu satın aldığım kitap.",
        "Oturabileceğimiz bir yer biliyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yaptığı kek lezzetliydi.**",
      speakText: "The cake that she made was delicious.",
    },
    {
      id: "55-mc-5",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"The man who lives next door is friendly." ifadesinin Türkçesi hangisidir?',
      options: [
        "Oturabileceğimiz bir yer biliyorum.",
        "Bu satın aldığım kitap.",
        "Yan dairede oturan adam sempatik.",
        "Yaptığı kek lezzetliydi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yan dairede oturan adam sempatik.**",
      speakText: "The man who lives next door is friendly.",
    },
    {
      id: "55-mc-6",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"This is the book which I bought." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yaptığı kek lezzetliydi.",
        "Oturabileceğimiz bir yer biliyorum.",
        "Yan dairede oturan adam sempatik.",
        "Bu satın aldığım kitap.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bu satın aldığım kitap.**",
      speakText: "This is the book which I bought.",
    },
    {
      id: "55-mc-7",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"Oturabileceğimiz bir yer biliyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I know a place which we can sit.",
        "This is the book which I bought.",
        "I know a place where we can sit.",
        "I know a place what we can sit.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I know a place where we can sit.** (where)",
    },
    {
      id: "55-mc-8",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The man _____ lives next door is friendly.** ("Yan dairede oturan adam sempatik.")',
      options: ["who", "what", "which"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **who**: The man who lives next door is friendly. (who)",
      speakText: "The man who lives next door is friendly.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "55-fb-1",
      subtopicId: "55-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The cake _____ she made was delicious.** ("Yaptığı kek lezzetliydi.")',
      answer: "that",
      acceptedAnswers: ["that"],
      explanation:
        "Doğru cevap **that**: The cake that she made was delicious. (that)",
      speakText: "The cake that she made was delicious.",
    },
    {
      id: "55-fb-2",
      subtopicId: "55-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This is the book _____ I bought.** ("Bu satın aldığım kitap.")',
      answer: "which",
      acceptedAnswers: ["which"],
      explanation:
        "Doğru cevap **which**: This is the book which I bought. (which)",
      speakText: "This is the book which I bought.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "55-tf-1",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"The man who lives next door is friendly." cümlesi ("Yan dairede oturan adam sempatik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The man who lives next door is friendly.** (who)",
      speakText: "The man who lives next door is friendly.",
    },
    {
      id: "55-tf-2",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"I know a place where we can sit." cümlesi ("Oturabileceğimiz bir yer biliyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I know a place where we can sit.** (where)",
      speakText: "I know a place where we can sit.",
    },
    {
      id: "55-tf-3",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"The cake that she made was delicious." cümlesi ("Yaptığı kek lezzetliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The cake that she made was delicious.** (that)",
      speakText: "The cake that she made was delicious.",
    },
    {
      id: "55-tf-4",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"This is the book who I bought." cümlesi ("Bu satın aldığım kitap.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: This is the book which I bought.",
    },
    {
      id: "55-tf-5",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"I know a place which we can sit." cümlesi ("Oturabileceğimiz bir yer biliyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which** yerine **where** gelmeli: I know a place where we can sit.",
    },
    {
      id: "55-tf-6",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"This is the book which I bought." cümlesi ("Bu satın aldığım kitap.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **This is the book which I bought.** (which)",
      speakText: "This is the book which I bought.",
    },
  ],
  exercisesMatching: [
    {
      id: "55-match-1",
      subtopicId: "55-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I know a place where we can sit.",
          right: "Oturabileceğimiz bir yer biliyorum.",
        },
        {
          left: "The man who lives next door is friendly.",
          right: "Yan dairede oturan adam sempatik.",
        },
        {
          left: "This is the book which I bought.",
          right: "Bu satın aldığım kitap.",
        },
        {
          left: "The cake that she made was delicious.",
          right: "Yaptığı kek lezzetliydi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "55-cw-1",
      subtopicId: "55-1",
      type: "crossword",
      rows: 4,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'This is the book _____ I bought. ("Bu satın aldığım kitap.")',
          answer: "WHICH",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'The man _____ lives next door is friendly. ("Yan dairede oturan adam sempatik.")',
          answer: "WHO",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I know a place _____ we can sit. ("Oturabileceğimiz bir yer biliyorum.")',
          answer: "WHERE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The cake _____ she made was delicious. ("Yaptığı kek lezzetliydi.")',
          answer: "THAT",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "55-listen-1",
      subtopicId: "55-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I know a place where we can sit.",
      answer: "I know a place where we can sit.",
      acceptedAnswers: [
        "I know a place where we can sit.",
        "I know a place where we can sit",
      ],
      explanation:
        'Duyulan cümle: **I know a place where we can sit.** ("Oturabileceğimiz bir yer biliyorum.")',
    },
    {
      id: "55-listen-2",
      subtopicId: "55-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The man who lives next door is friendly.",
      answer: "The man who lives next door is friendly.",
      acceptedAnswers: [
        "The man who lives next door is friendly.",
        "The man who lives next door is friendly",
      ],
      explanation:
        'Duyulan cümle: **The man who lives next door is friendly.** ("Yan dairede oturan adam sempatik.")',
    },
  ],
  test: [
    {
      id: "test-55-mc-1",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"Bu satın aldığım kitap." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This is the book which I bought.",
        "This is the book what I bought.",
        "This is the book who I bought.",
        "The cake that she made was delicious.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **This is the book which I bought.** (which)",
    },
    {
      id: "test-55-mc-2",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"Yaptığı kek lezzetliydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I know a place where we can sit.",
        "The cake that she made was delicious.",
        "The man who lives next door is friendly.",
        "The cake what she made was delicious.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The cake that she made was delicious.** (that)",
    },
    {
      id: "test-55-mc-3",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        '"Yan dairede oturan adam sempatik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I know a place where we can sit.",
        "The man what lives next door is friendly.",
        "The man which lives next door is friendly.",
        "The man who lives next door is friendly.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The man who lives next door is friendly.** (who)",
    },
    {
      id: "test-55-mc-4",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The cake _____ she made was delicious.** ("Yaptığı kek lezzetliydi.")',
      options: ["that", "what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **that**: The cake that she made was delicious. (that)",
      speakText: "The cake that she made was delicious.",
    },
    {
      id: "test-55-fb-1",
      subtopicId: "55-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I know a place _____ we can sit.** ("Oturabileceğimiz bir yer biliyorum.")',
      answer: "where",
      acceptedAnswers: ["where"],
      explanation:
        "Doğru cevap **where**: I know a place where we can sit. (where)",
      speakText: "I know a place where we can sit.",
    },
    {
      id: "test-55-fb-2",
      subtopicId: "55-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The man _____ lives next door is friendly.** ("Yan dairede oturan adam sempatik.")',
      answer: "who",
      acceptedAnswers: ["who"],
      explanation:
        "Doğru cevap **who**: The man who lives next door is friendly. (who)",
      speakText: "The man who lives next door is friendly.",
    },
    {
      id: "test-55-tf-1",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"The cake what she made was delicious." cümlesi ("Yaptığı kek lezzetliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **what** yerine **that** gelmeli: The cake that she made was delicious.",
    },
    {
      id: "test-55-tf-2",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"The man which lives next door is friendly." cümlesi ("Yan dairede oturan adam sempatik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which** yerine **who** gelmeli: The man who lives next door is friendly.",
    },
    {
      id: "test-55-listen-1",
      subtopicId: "55-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The cake that she made was delicious.",
      answer: "The cake that she made was delicious.",
      acceptedAnswers: [
        "The cake that she made was delicious.",
        "The cake that she made was delicious",
      ],
      explanation:
        'Duyulan cümle: **The cake that she made was delicious.** ("Yaptığı kek lezzetliydi.")',
    },
    {
      id: "test-55-listen-2",
      subtopicId: "55-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "This is the book which I bought.",
      answer: "This is the book which I bought.",
      acceptedAnswers: [
        "This is the book which I bought.",
        "This is the book which I bought",
      ],
      explanation:
        'Duyulan cümle: **This is the book which I bought.** ("Bu satın aldığım kitap.")',
    },
  ],
};
