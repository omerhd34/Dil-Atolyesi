import type { TopicContent } from "@/data/grammar/types";

export const topicContent29: TopicContent = {
  topicId: "29",
  level: "A2",
  title: "Durum Fiilleri",
  titleEng: "Stative Verbs",
  titleEx: "Know, Like, Believe, Understand, Stative Verbs",
  intro:
    "Durum fiilleri bir hareketi değil; düşünceyi, duyguyu, algıyı veya sahipliği anlatır: **\\know, like, believe, understand\\**. Ortada süren bir eylem olmadığı için genellikle **\\-ing\\** almazlar. Türkçede «biliyorum» ya da «anlıyorum» deriz, İngilizcede ise **\\I know\\** ve **\\I understand\\** denir; **\\I am knowing\\** yanlıştır. **\\Think\\** ve **\\have\\** gibi bazı fiiller anlama göre iki şekilde de kullanılabilir.",
  testIntro:
    "Bu test, **Durum Fiilleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "29-1",
        title: "Durum Fiilleri",
        titleEn: "Stative Verbs",
        paragraphs: [
          "Durum fiilleri **süregelen durum** anlatır; fiziksel hareket değil zihinsel veya duygusal hâl vurgular. **\\Know\\**, **\\like\\**, **\\believe\\**, **\\understand\\**, **\\want\\**, **\\need\\** bu grupta sık görülür.",
          "Bu fiiller genelde **şimdiki zamanda \\-ing\\ almaz**: **\\I know the answer.\\** ( **\\I am knowing\\** yanlış). Durum geçici değilse **Present Simple** kullan: **\\I like chocolate.\\**",
          "Konuşmada bazı fiiller geçici davranış için **\\-ing\\** alabilir (**\\I'm having\\** lunch = yemek yiyor); A2'de kuralı basit tut: duygu/düşünce listesinde **\\-ing\\** kullanma.",
          "Cümle kurarken fiilin «hareket mi durum mu?» diye sor. Durumsa **V1 / Simple**, hareketse **Continuous** düşün.",
        ],
        examplesTitle: "Durum fiilleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\know\\ her name.",
            tr: "Adını biliyorum.",
            note: "know — stative",
          },
          {
            en: "We \\like\\ this song.",
            tr: "Bu şarkıyı seviyoruz.",
            note: "like",
          },
          {
            en: "They \\believe\\ you.",
            tr: "Sana inanıyorlar.",
            note: "believe",
          },
          {
            en: "I \\understand\\ the rule.",
            tr: "Kuralı anlıyorum.",
            note: "understand",
          },
          {
            en: "She \\wants\\ a coffee.",
            tr: "Bir kahve istiyor.",
            note: "want",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "29-mc-1",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ the rule.** ("Kuralı anlıyorum.")',
      options: ["understanding", "to understand", "understands", "understand"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **understand**: I understand the rule. (understand)",
      speakText: "I understand the rule.",
    },
    {
      id: "29-mc-2",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"They believe you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu şarkıyı seviyoruz.",
        "Sana inanıyorlar.",
        "Bir kahve istiyor.",
        "Adını biliyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sana inanıyorlar.**",
      speakText: "They believe you.",
    },
    {
      id: "29-mc-3",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"I know her name." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sana inanıyorlar.",
        "Kuralı anlıyorum.",
        "Bir kahve istiyor.",
        "Adını biliyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Adını biliyorum.**",
      speakText: "I know her name.",
    },
    {
      id: "29-mc-4",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"I understand the rule." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kuralı anlıyorum.",
        "Sana inanıyorlar.",
        "Bir kahve istiyor.",
        "Adını biliyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kuralı anlıyorum.**",
      speakText: "I understand the rule.",
    },
    {
      id: "29-mc-5",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Bir kahve istiyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She want a coffee.",
        "I know her name.",
        "She wants a coffee.",
        "She wanting a coffee.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She wants a coffee.** (want)",
    },
    {
      id: "29-mc-6",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ this song.** ("Bu şarkıyı seviyoruz.")',
      options: ["likes", "like", "liking", "to like"],
      correctIndex: 1,
      explanation: "Doğru cevap **like**: We like this song. (like)",
      speakText: "We like this song.",
    },
    {
      id: "29-mc-7",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ a coffee.** ("Bir kahve istiyor.")',
      options: ["is want", "want", "wanting", "wants"],
      correctIndex: 3,
      explanation: "Doğru cevap **wants**: She wants a coffee. (want)",
      speakText: "She wants a coffee.",
    },
    {
      id: "29-mc-8",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"We like this song." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sana inanıyorlar.",
        "Kuralı anlıyorum.",
        "Bu şarkıyı seviyoruz.",
        "Adını biliyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bu şarkıyı seviyoruz.**",
      speakText: "We like this song.",
    },
    {
      id: "29-mc-9",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"She wants a coffee." ifadesinin Türkçesi hangisidir?',
      options: [
        "Adını biliyorum.",
        "Bir kahve istiyor.",
        "Kuralı anlıyorum.",
        "Sana inanıyorlar.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bir kahve istiyor.**",
      speakText: "She wants a coffee.",
    },
    {
      id: "29-mc-10",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        '"Bu şarkıyı seviyoruz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She wants a coffee.",
        "We like this song.",
        "We likes this song.",
        "We liking this song.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **We like this song.** (like)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "29-fb-1",
      subtopicId: "29-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **They _____ you.** ("Sana inanıyorlar.")',
      answer: "believe",
      acceptedAnswers: ["believe"],
      explanation: "Doğru cevap **believe**: They believe you. (believe)",
      speakText: "They believe you.",
    },
    {
      id: "29-fb-2",
      subtopicId: "29-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ this song.** ("Bu şarkıyı seviyoruz.")',
      answer: "like",
      acceptedAnswers: ["like"],
      explanation: "Doğru cevap **like**: We like this song. (like)",
      speakText: "We like this song.",
    },
    {
      id: "29-fb-3",
      subtopicId: "29-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (want) a coffee.** ("Bir kahve istiyor.")',
      answer: "wants",
      acceptedAnswers: ["wants"],
      explanation: "Doğru cevap **wants**: She wants a coffee. (want)",
      speakText: "She wants a coffee.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "29-tf-1",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"I know her name." cümlesi ("Adını biliyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I know her name.** (know — stative)",
      speakText: "I know her name.",
    },
    {
      id: "29-tf-2",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"We likes this song." cümlesi ("Bu şarkıyı seviyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **likes** yerine **like** gelmeli: We like this song.",
    },
    {
      id: "29-tf-3",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"I understand the rule." cümlesi ("Kuralı anlıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I understand the rule.** (understand)",
      speakText: "I understand the rule.",
    },
    {
      id: "29-tf-4",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"I understands the rule." cümlesi ("Kuralı anlıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **understands** yerine **understand** gelmeli: I understand the rule.",
    },
    {
      id: "29-tf-5",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"They believe you." cümlesi ("Sana inanıyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They believe you.** (believe)",
      speakText: "They believe you.",
    },
    {
      id: "29-tf-6",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"I knows her name." cümlesi ("Adını biliyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **knows** yerine **know** gelmeli: I know her name.",
    },
    {
      id: "29-tf-7",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"We like this song." cümlesi ("Bu şarkıyı seviyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We like this song.** (like)",
      speakText: "We like this song.",
    },
  ],
  exercisesMatching: [
    {
      id: "29-match-1",
      subtopicId: "29-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She wants a coffee.",
          right: "Bir kahve istiyor.",
        },
        {
          left: "I understand the rule.",
          right: "Kuralı anlıyorum.",
        },
        {
          left: "I know her name.",
          right: "Adını biliyorum.",
        },
        {
          left: "They believe you.",
          right: "Sana inanıyorlar.",
        },
      ],
    },
    {
      id: "29-match-2",
      subtopicId: "29-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She wants a coffee.",
          right: "Bir kahve istiyor.",
        },
        {
          left: "They believe you.",
          right: "Sana inanıyorlar.",
        },
        {
          left: "I understand the rule.",
          right: "Kuralı anlıyorum.",
        },
        {
          left: "We like this song.",
          right: "Bu şarkıyı seviyoruz.",
        },
      ],
    },
    {
      id: "29-match-3",
      subtopicId: "29-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We like this song.",
          right: "Bu şarkıyı seviyoruz.",
        },
        {
          left: "They believe you.",
          right: "Sana inanıyorlar.",
        },
        {
          left: "I understand the rule.",
          right: "Kuralı anlıyorum.",
        },
        {
          left: "I know her name.",
          right: "Adını biliyorum.",
        },
      ],
    },
    {
      id: "29-match-4",
      subtopicId: "29-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I know her name.",
          right: "Adını biliyorum.",
        },
        {
          left: "They believe you.",
          right: "Sana inanıyorlar.",
        },
        {
          left: "We like this song.",
          right: "Bu şarkıyı seviyoruz.",
        },
        {
          left: "She wants a coffee.",
          right: "Bir kahve istiyor.",
        },
      ],
    },
    {
      id: "29-match-5",
      subtopicId: "29-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I know her name.",
          right: "Adını biliyorum.",
        },
        {
          left: "She wants a coffee.",
          right: "Bir kahve istiyor.",
        },
        {
          left: "We like this song.",
          right: "Bu şarkıyı seviyoruz.",
        },
        {
          left: "I understand the rule.",
          right: "Kuralı anlıyorum.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "29-cw-1",
      subtopicId: "29-1",
      type: "crossword",
      rows: 5,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She _____ (want) a coffee. ("Bir kahve istiyor.")',
          answer: "WANTS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I _____ her name. ("Adını biliyorum.")',
          answer: "KNOW",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I _____ the rule. ("Kuralı anlıyorum.")',
          answer: "UNDERSTAND",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'They _____ you. ("Sana inanıyorlar.")',
          answer: "BELIEVE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'We _____ this song. ("Bu şarkıyı seviyoruz.")',
          answer: "LIKE",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "29-listen-1",
      subtopicId: "29-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They believe you.",
      answer: "They believe you.",
      acceptedAnswers: ["They believe you.", "They believe you"],
      explanation: 'Duyulan cümle: **They believe you.** ("Sana inanıyorlar.")',
    },
    {
      id: "29-listen-2",
      subtopicId: "29-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I know her name.",
      answer: "I know her name.",
      acceptedAnswers: ["I know her name.", "I know her name"],
      explanation: 'Duyulan cümle: **I know her name.** ("Adını biliyorum.")',
    },
    {
      id: "29-listen-3",
      subtopicId: "29-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We like this song.",
      answer: "We like this song.",
      acceptedAnswers: ["We like this song.", "We like this song"],
      explanation:
        'Duyulan cümle: **We like this song.** ("Bu şarkıyı seviyoruz.")',
    },
  ],
  test: [
    {
      id: "test-29-mc-1",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Adını biliyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I knows her name.",
        "She wants a coffee.",
        "I know her name.",
        "I knowing her name.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I know her name.** (know — stative)",
    },
    {
      id: "test-29-mc-2",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ her name.** ("Adını biliyorum.")',
      options: ["knowing", "knows", "know", "to know"],
      correctIndex: 2,
      explanation: "Doğru cevap **know**: I know her name. (know — stative)",
      speakText: "I know her name.",
    },
    {
      id: "test-29-mc-3",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ you.** ("Sana inanıyorlar.")',
      options: ["believing", "believe", "to believe", "believes"],
      correctIndex: 1,
      explanation: "Doğru cevap **believe**: They believe you. (believe)",
      speakText: "They believe you.",
    },
    {
      id: "test-29-mc-4",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Kuralı anlıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I understanding the rule.",
        "I know her name.",
        "I understands the rule.",
        "I understand the rule.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I understand the rule.** (understand)",
    },
    {
      id: "test-29-mc-5",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Sana inanıyorlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They believe you.",
        "They believing you.",
        "They believes you.",
        "She wants a coffee.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **They believe you.** (believe)",
    },
    {
      id: "test-29-fb-1",
      subtopicId: "29-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ the rule.** ("Kuralı anlıyorum.")',
      answer: "understand",
      acceptedAnswers: ["understand"],
      explanation:
        "Doğru cevap **understand**: I understand the rule. (understand)",
      speakText: "I understand the rule.",
    },
    {
      id: "test-29-fb-2",
      subtopicId: "29-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ her name.** ("Adını biliyorum.")',
      answer: "know",
      acceptedAnswers: ["know"],
      explanation: "Doğru cevap **know**: I know her name. (know — stative)",
      speakText: "I know her name.",
    },
    {
      id: "test-29-tf-1",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"They believes you." cümlesi ("Sana inanıyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **believes** yerine **believe** gelmeli: They believe you.",
    },
    {
      id: "test-29-tf-2",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"She wants a coffee." cümlesi ("Bir kahve istiyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She wants a coffee.** (want)",
      speakText: "She wants a coffee.",
    },
    {
      id: "test-29-tf-3",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"She want a coffee." cümlesi ("Bir kahve istiyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **want** yerine **wants** gelmeli: She wants a coffee.",
    },
    {
      id: "test-29-listen-1",
      subtopicId: "29-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She wants a coffee.",
      answer: "She wants a coffee.",
      acceptedAnswers: ["She wants a coffee.", "She wants a coffee"],
      explanation:
        'Duyulan cümle: **She wants a coffee.** ("Bir kahve istiyor.")',
    },
    {
      id: "test-29-listen-2",
      subtopicId: "29-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I understand the rule.",
      answer: "I understand the rule.",
      acceptedAnswers: ["I understand the rule.", "I understand the rule"],
      explanation:
        'Duyulan cümle: **I understand the rule.** ("Kuralı anlıyorum.")',
    },
  ],
};
