import type { TopicContent } from "@/data/grammar/types";

export const topicContent149: TopicContent = {
  topicId: "149",
  level: "C1",
  title: "Örtük Koşul Yapıları",
  titleEng: "Implied Conditionals",
  titleEx: "Implied If, Otherwise, Or Else",
  intro:
    "Koşul bazen **\\if\\** hiç görünmeden de anlaşılır. **\\With more time, I would have done better.\\** cümlesinde şart **\\with\\** öbeğinin içine gizlenmiştir. **\\Otherwise\\** ve **\\or else\\** «yoksa» anlamıyla şartın gerçekleşmediği durumu gösterir: **\\I was ill; otherwise, I would have come.\\** **\\Without\\** ve **\\but for\\** da aynı işi görür. Bu cümleleri çözerken gizli kalan «eğer» kısmını zihinde tamamlamak yeterlidir.",
  testIntro:
    "Bu test, **Örtük Koşul Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "149-1",
        title: "Örtük Koşul Yapıları",
        titleEn: "Implied Conditionals",
        paragraphs: [
          "**Örtük Koşul Yapıları** **\\Implied If\\**, **\\Otherwise\\**, **\\Or Else\\** koşul–sonuç ilişkisini kısaltır veya resmileştirir.",
          "**\\Had\\** / **\\Were\\** / **\\Should\\** devrik koşul cümlesi kurar (**\\Had I known…\\**). **\\Inverted Conditional\\** yazılı üslupta yaygındır.",
          "**\\Implied If\\**, **\\Otherwise\\**, **\\Or Else\\** bağlacı olmadan uyarı verir.",
          "Uyarı cümlesi yaz: biri devrik **\\Implied If\\**, biri **\\Otherwise\\** ile.",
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
            en: "Say that again and you'll regret it.",
            tr: "Bir daha söyle, pişman olursun.",
            note: "implied if",
          },
          {
            en: "One more mistake and the deal is off.",
            tr: "Bir hata daha ve anlaşma biter.",
            note: "Implied If",
          },
          {
            en: "Hurry; \\otherwise\\ we'll miss the train.",
            tr: "Acele et; yoksa treni kaçırırız.",
            note: "Otherwise",
          },
          {
            en: "Write it down; \\otherwise\\ you will forget.",
            tr: "Yaz; yoksa unutursun.",
            note: "Otherwise",
          },
          {
            en: "Be quiet, \\or else\\ leave the room.",
            tr: "Sessiz ol, yoksa odadan çık.",
            note: "Or Else",
          },
          {
            en: "Finish the report, \\or else\\ the deadline will pass.",
            tr: "Raporu bitir, yoksa son tarih geçer.",
            note: "Or Else",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "149-mc-1",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Finish the report, or else the deadline will pass." ifadesinin Türkçesi hangisidir?',
      options: [
        "Acele et; yoksa treni kaçırırız.",
        "Raporu bitir, yoksa son tarih geçer.",
        "Bir daha söyle, pişman olursun.",
        "Sessiz ol, yoksa odadan çık.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Raporu bitir, yoksa son tarih geçer.**",
      speakText: "Finish the report, or else the deadline will pass.",
    },
    {
      id: "149-mc-2",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Say that again and you\'ll regret it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yaz; yoksa unutursun.",
        "Raporu bitir, yoksa son tarih geçer.",
        "Bir daha söyle, pişman olursun.",
        "Bir hata daha ve anlaşma biter.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bir daha söyle, pişman olursun.**",
      speakText: "Say that again and you'll regret it.",
    },
    {
      id: "149-mc-3",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"One more mistake and the deal is off." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yaz; yoksa unutursun.",
        "Bir hata daha ve anlaşma biter.",
        "Bir daha söyle, pişman olursun.",
        "Sessiz ol, yoksa odadan çık.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bir hata daha ve anlaşma biter.**",
      speakText: "One more mistake and the deal is off.",
    },
    {
      id: "149-mc-4",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Hurry; otherwise we\'ll miss the train." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sessiz ol, yoksa odadan çık.",
        "Bir hata daha ve anlaşma biter.",
        "Raporu bitir, yoksa son tarih geçer.",
        "Acele et; yoksa treni kaçırırız.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Acele et; yoksa treni kaçırırız.**",
      speakText: "Hurry; otherwise we'll miss the train.",
    },
    {
      id: "149-mc-5",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Say that again and you\'ll _____ it.** ("Bir daha söyle, pişman olursun.")',
      options: ["regret", "regreting", "regrets", "regreted"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **regret**: Say that again and you'll regret it. (implied if)",
      speakText: "Say that again and you'll regret it.",
    },
    {
      id: "149-mc-6",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Be quiet, or else leave the room." ifadesinin Türkçesi hangisidir?',
      options: [
        "Raporu bitir, yoksa son tarih geçer.",
        "Bir hata daha ve anlaşma biter.",
        "Sessiz ol, yoksa odadan çık.",
        "Yaz; yoksa unutursun.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sessiz ol, yoksa odadan çık.**",
      speakText: "Be quiet, or else leave the room.",
    },
    {
      id: "149-mc-7",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Finish the report, _____ the deadline will pass.** ("Raporu bitir, yoksa son tarih geçer.")',
      options: ["but else", "or else", "and else"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **or else**: Finish the report, or else the deadline will pass. (Or Else)",
      speakText: "Finish the report, or else the deadline will pass.",
    },
    {
      id: "149-mc-8",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Write it down; otherwise you will forget." ifadesinin Türkçesi hangisidir?',
      options: [
        "Raporu bitir, yoksa son tarih geçer.",
        "Yaz; yoksa unutursun.",
        "Acele et; yoksa treni kaçırırız.",
        "Bir daha söyle, pişman olursun.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yaz; yoksa unutursun.**",
      speakText: "Write it down; otherwise you will forget.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "149-fb-1",
      subtopicId: "149-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Say that again and you\'ll _____ it.** ("Bir daha söyle, pişman olursun.")',
      answer: "regret",
      acceptedAnswers: ["regret"],
      explanation:
        "Doğru cevap **regret**: Say that again and you'll regret it. (implied if)",
      speakText: "Say that again and you'll regret it.",
    },
    {
      id: "149-fb-2",
      subtopicId: "149-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Write it down; _____ you will forget.** ("Yaz; yoksa unutursun.")',
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation:
        "Doğru cevap **otherwise**: Write it down; otherwise you will forget. (Otherwise)",
      speakText: "Write it down; otherwise you will forget.",
    },
    {
      id: "149-fb-3",
      subtopicId: "149-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **One more mistake and the _____ is off.** ("Bir hata daha ve anlaşma biter.")',
      answer: "deal",
      acceptedAnswers: ["deal"],
      explanation:
        "Doğru cevap **deal**: One more mistake and the deal is off. (Implied If)",
      speakText: "One more mistake and the deal is off.",
    },
    {
      id: "149-fb-4",
      subtopicId: "149-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Be quiet, _____ leave the room.** ("Sessiz ol, yoksa odadan çık.")',
      answer: "or else",
      acceptedAnswers: ["or else"],
      explanation:
        "Doğru cevap **or else**: Be quiet, or else leave the room. (Or Else)",
      speakText: "Be quiet, or else leave the room.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "149-tf-1",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Hurry; otherwise we\'ll miss the train." cümlesi ("Acele et; yoksa treni kaçırırız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Hurry; otherwise we'll miss the train.** (Otherwise)",
      speakText: "Hurry; otherwise we'll miss the train.",
    },
    {
      id: "149-tf-2",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Finish the report, and else the deadline will pass." cümlesi ("Raporu bitir, yoksa son tarih geçer.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **and else** yerine **or else** gelmeli: Finish the report, or else the deadline will pass.",
    },
    {
      id: "149-tf-3",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Write it down; otherwise you will forget." cümlesi ("Yaz; yoksa unutursun.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Write it down; otherwise you will forget.** (Otherwise)",
      speakText: "Write it down; otherwise you will forget.",
    },
    {
      id: "149-tf-4",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Finish the report, or else the deadline will pass." cümlesi ("Raporu bitir, yoksa son tarih geçer.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Finish the report, or else the deadline will pass.** (Or Else)",
      speakText: "Finish the report, or else the deadline will pass.",
    },
    {
      id: "149-tf-5",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Be quiet, or else leave the room." cümlesi ("Sessiz ol, yoksa odadan çık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Be quiet, or else leave the room.** (Or Else)",
      speakText: "Be quiet, or else leave the room.",
    },
    {
      id: "149-tf-6",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Be quiet, and else leave the room." cümlesi ("Sessiz ol, yoksa odadan çık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **and else** yerine **or else** gelmeli: Be quiet, or else leave the room.",
    },
  ],
  exercisesMatching: [
    {
      id: "149-match-1",
      subtopicId: "149-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
      ],
    },
    {
      id: "149-match-2",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
      ],
    },
    {
      id: "149-match-3",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
      ],
    },
    {
      id: "149-match-4",
      subtopicId: "149-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
      ],
    },
    {
      id: "149-match-5",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
      ],
    },
    {
      id: "149-match-6",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
      ],
    },
    {
      id: "149-match-7",
      subtopicId: "149-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
      ],
    },
    {
      id: "149-match-8",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
      ],
    },
    {
      id: "149-match-9",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
      ],
    },
    {
      id: "149-match-10",
      subtopicId: "149-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
      ],
    },
    {
      id: "149-match-11",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
      ],
    },
    {
      id: "149-match-12",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "Finish the report, or else the deadline will pass.",
          right: "Raporu bitir, yoksa son tarih geçer.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
      ],
    },
    {
      id: "149-match-13",
      subtopicId: "149-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
      ],
    },
    {
      id: "149-match-14",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
        {
          left: "Be quiet, or else leave the room.",
          right: "Sessiz ol, yoksa odadan çık.",
        },
      ],
    },
    {
      id: "149-match-15",
      subtopicId: "149-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "One more mistake and the deal is off.",
          right: "Bir hata daha ve anlaşma biter.",
        },
        {
          left: "Write it down; otherwise you will forget.",
          right: "Yaz; yoksa unutursun.",
        },
        {
          left: "Say that again and you'll regret it.",
          right: "Bir daha söyle, pişman olursun.",
        },
        {
          left: "Hurry; otherwise we'll miss the train.",
          right: "Acele et; yoksa treni kaçırırız.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "149-cw-1",
      subtopicId: "149-1",
      type: "crossword",
      rows: 3,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'One more mistake and the _____ is off. ("Bir hata daha ve anlaşma biter.")',
          answer: "DEAL",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Hurry; _____ we\'ll miss the train. ("Acele et; yoksa treni kaçırırız.")',
          answer: "OTHERWISE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Say that again and you\'ll _____ it. ("Bir daha söyle, pişman olursun.")',
          answer: "REGRET",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "149-listen-1",
      subtopicId: "149-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Hurry; otherwise we'll miss the train.",
      answer: "Hurry; otherwise we'll miss the train.",
      acceptedAnswers: [
        "Hurry; otherwise we'll miss the train.",
        "Hurry otherwise we'll miss the train.",
        "Hurry; otherwise we'll miss the train",
        "Hurry; otherwise we will miss the train.",
        "Hurry otherwise we will miss the train.",
        "Hurry; otherwise we will miss the train",
      ],
      explanation:
        'Duyulan cümle: **Hurry; otherwise we\'ll miss the train.** ("Acele et; yoksa treni kaçırırız.")',
    },
    {
      id: "149-listen-2",
      subtopicId: "149-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Say that again and you'll regret it.",
      answer: "Say that again and you'll regret it.",
      acceptedAnswers: [
        "Say that again and you'll regret it.",
        "Say that again and you'll regret it",
        "Say that again and you will regret it.",
        "Say that again and you will regret it",
      ],
      explanation:
        'Duyulan cümle: **Say that again and you\'ll regret it.** ("Bir daha söyle, pişman olursun.")',
    },
    {
      id: "149-listen-3",
      subtopicId: "149-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "One more mistake and the deal is off.",
      answer: "One more mistake and the deal is off.",
      acceptedAnswers: [
        "One more mistake and the deal is off.",
        "One more mistake and the deal is off",
      ],
      explanation:
        'Duyulan cümle: **One more mistake and the deal is off.** ("Bir hata daha ve anlaşma biter.")',
    },
    {
      id: "149-listen-4",
      subtopicId: "149-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Be quiet, or else leave the room.",
      answer: "Be quiet, or else leave the room.",
      acceptedAnswers: [
        "Be quiet, or else leave the room.",
        "Be quiet or else leave the room.",
        "Be quiet, or else leave the room",
      ],
      explanation:
        'Duyulan cümle: **Be quiet, or else leave the room.** ("Sessiz ol, yoksa odadan çık.")',
    },
  ],
  test: [
    {
      id: "test-149-mc-1",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitir, yoksa son tarih geçer." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Say that again and you'll regret it.",
        "Finish the report, but else the deadline will pass.",
        "Finish the report, and else the deadline will pass.",
        "Finish the report, or else the deadline will pass.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Finish the report, or else the deadline will pass.** (Or Else)",
    },
    {
      id: "test-149-mc-2",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Be quiet, _____ leave the room.** ("Sessiz ol, yoksa odadan çık.")',
      options: ["or else", "and else", "but else"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **or else**: Be quiet, or else leave the room. (Or Else)",
      speakText: "Be quiet, or else leave the room.",
    },
    {
      id: "test-149-mc-3",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Bir daha söyle, pişman olursun." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Say that again and you'll regreting it.",
        "Say that again and you'll regrets it.",
        "Hurry; otherwise we'll miss the train.",
        "Say that again and you'll regret it.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Say that again and you'll regret it.** (implied if)",
    },
    {
      id: "test-149-mc-4",
      subtopicId: "149-1",
      type: "multiple_choice",
      prompt:
        '"Sessiz ol, yoksa odadan çık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Hurry; otherwise we'll miss the train.",
        "Be quiet, and else leave the room.",
        "Be quiet, or else leave the room.",
        "Be quiet, but else leave the room.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Be quiet, or else leave the room.** (Or Else)",
    },
    {
      id: "test-149-fb-1",
      subtopicId: "149-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Hurry; _____ we\'ll miss the train.** ("Acele et; yoksa treni kaçırırız.")',
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation:
        "Doğru cevap **otherwise**: Hurry; otherwise we'll miss the train. (Otherwise)",
      speakText: "Hurry; otherwise we'll miss the train.",
    },
    {
      id: "test-149-fb-2",
      subtopicId: "149-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Finish the report, _____ the deadline will pass.** ("Raporu bitir, yoksa son tarih geçer.")',
      answer: "or else",
      acceptedAnswers: ["or else"],
      explanation:
        "Doğru cevap **or else**: Finish the report, or else the deadline will pass. (Or Else)",
      speakText: "Finish the report, or else the deadline will pass.",
    },
    {
      id: "test-149-tf-1",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Say that again and you\'ll regret it." cümlesi ("Bir daha söyle, pişman olursun.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Say that again and you'll regret it.** (implied if)",
      speakText: "Say that again and you'll regret it.",
    },
    {
      id: "test-149-tf-2",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"Say that again and you\'ll regrets it." cümlesi ("Bir daha söyle, pişman olursun.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **regrets** yerine **regret** gelmeli: Say that again and you'll regret it.",
    },
    {
      id: "test-149-tf-3",
      subtopicId: "149-1",
      type: "true_false",
      prompt:
        '"One more mistake and the deal is off." cümlesi ("Bir hata daha ve anlaşma biter.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **One more mistake and the deal is off.** (Implied If)",
      speakText: "One more mistake and the deal is off.",
    },
    {
      id: "test-149-listen-1",
      subtopicId: "149-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Write it down; otherwise you will forget.",
      answer: "Write it down; otherwise you will forget.",
      acceptedAnswers: [
        "Write it down; otherwise you will forget.",
        "Write it down otherwise you will forget.",
        "Write it down; otherwise you will forget",
        "Write it down; otherwise you'll forget.",
        "Write it down otherwise you'll forget.",
        "Write it down; otherwise you'll forget",
      ],
      explanation:
        'Duyulan cümle: **Write it down; otherwise you will forget.** ("Yaz; yoksa unutursun.")',
    },
    {
      id: "test-149-listen-2",
      subtopicId: "149-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Finish the report, or else the deadline will pass.",
      answer: "Finish the report, or else the deadline will pass.",
      acceptedAnswers: [
        "Finish the report, or else the deadline will pass.",
        "Finish the report or else the deadline will pass.",
        "Finish the report, or else the deadline will pass",
      ],
      explanation:
        'Duyulan cümle: **Finish the report, or else the deadline will pass.** ("Raporu bitir, yoksa son tarih geçer.")',
    },
  ],
};
