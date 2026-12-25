import type { TopicContent } from "@/data/grammar/types";

export const topicContent165: TopicContent = {
  topicId: "165",
  level: "C1",
  title: "Olumsuz Zarflardan Sonra Devrik Yapı",
  titleEng: "Inversion After Negative Adverbials",
  titleEx: "Never, Seldom, Hardly, Scarcely",
  intro:
    "**\\Never\\**, **\\seldom\\**, **\\hardly\\** ve **\\scarcely\\** gibi olumsuz anlamlı zarflar cümlenin başına geldiğinde yardımcı fiil özneden önce söylenir: **\\Never have I seen such a view.\\** Cümlede yardımcı fiil yoksa **\\do / does / did\\** eklenir: **\\Seldom does he complain.\\** **\\Hardly … when\\** ve **\\no sooner … than\\** birbirini hemen izleyen iki olayı anlatır: **\\Hardly had we left when it started to rain.\\**",
  testIntro:
    "Bu test, **Olumsuz Zarflardan Sonra Devrik Yapı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "165-1",
        title: "Olumsuz Zarflardan Sonra Devrik Yapı",
        titleEn: "Inversion After Negative Adverbials",
        paragraphs: [
          "**Olumsuz Zarflardan Sonra Devrik Yapı** (Inversion After Negative Adverbials) C1 düzeyinde **\\Never\\**, **\\Seldom\\**, **\\Hardly\\**, **\\Scarcely\\** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
          "**\\Fronting\\** yer zarfı, nesne veya tamamlayıcıyı öne alır; fiil bazen özneden önce gelir (**\\Down the road came a car.\\**). **\\Topicalisation\\** konuyu konuşmanın merkezine çeker.",
          "**\\Here Comes\\** / **\\There Goes\\** kalıpları sahne anlatımında yaygındır; fiil özneden önce gelir ve dikkati olaya çeker.",
          "Yazılı metinde aşırı devrik yapıdan kaçın; konuşmada kısa bir **\\Never\\** cümlesi doğal vurgu verir. Örnekleri taklit ederek ritmi yakala.",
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
            en: "\\Never\\ have I felt so welcome.",
            tr: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
            note: "Never",
          },
          {
            en: "\\Never\\ will I trust that shortcut again.",
            tr: "Bir daha o kısayola güvenmem.",
            note: "Never",
          },
          {
            en: "\\Seldom\\ does the committee meet on Fridays.",
            tr: "Komite nadiren Cuma günleri toplanır.",
            note: "Seldom",
          },
          {
            en: "\\Seldom\\ have we seen such steady growth.",
            tr: "Bu kadar istikrarlı büyüme nadiren görülür.",
            note: "Seldom",
          },
          {
            en: "\\Hardly\\ had we sat down when the phone rang.",
            tr: "Tam oturduk telefon çaldı.",
            note: "Hardly",
          },
          {
            en: "I \\hardly\\ knew anyone at the party.",
            tr: "Partide kimseyi zar zor tanıyordum.",
            note: "Hardly",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "165-mc-1",
      subtopicId: "165-1",
      type: "multiple_choice",
      prompt:
        '"Never will I trust that shortcut again." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        "Tam oturduk telefon çaldı.",
        "Bu kadar istikrarlı büyüme nadiren görülür.",
        "Bir daha o kısayola güvenmem.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bir daha o kısayola güvenmem.**",
      speakText: "Never will I trust that shortcut again.",
    },
    {
      id: "165-mc-2",
      subtopicId: "165-1",
      type: "multiple_choice",
      prompt:
        '"Hardly had we sat down when the phone rang." ifadesinin Türkçesi hangisidir?',
      options: [
        "Komite nadiren Cuma günleri toplanır.",
        "Bir daha o kısayola güvenmem.",
        "Bu kadar istikrarlı büyüme nadiren görülür.",
        "Tam oturduk telefon çaldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Tam oturduk telefon çaldı.**",
      speakText: "Hardly had we sat down when the phone rang.",
    },
    {
      id: "165-mc-3",
      subtopicId: "165-1",
      type: "multiple_choice",
      prompt:
        '"I hardly knew anyone at the party." ifadesinin Türkçesi hangisidir?',
      options: [
        "Partide kimseyi zar zor tanıyordum.",
        "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        "Bu kadar istikrarlı büyüme nadiren görülür.",
        "Komite nadiren Cuma günleri toplanır.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Partide kimseyi zar zor tanıyordum.**",
      speakText: "I hardly knew anyone at the party.",
    },
    {
      id: "165-mc-4",
      subtopicId: "165-1",
      type: "multiple_choice",
      prompt:
        '"Seldom have we seen such steady growth." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu kadar istikrarlı büyüme nadiren görülür.",
        "Komite nadiren Cuma günleri toplanır.",
        "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        "Bir daha o kısayola güvenmem.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bu kadar istikrarlı büyüme nadiren görülür.**",
      speakText: "Seldom have we seen such steady growth.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "165-fb-1",
      subtopicId: "165-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ had we sat down when the phone rang.** ("Tam oturduk telefon çaldı.")',
      answer: "Hardly",
      acceptedAnswers: ["Hardly"],
      explanation:
        "Doğru cevap **Hardly**: Hardly had we sat down when the phone rang. (Hardly)",
      speakText: "Hardly had we sat down when the phone rang.",
    },
    {
      id: "165-fb-2",
      subtopicId: "165-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ have we seen such steady growth.** ("Bu kadar istikrarlı büyüme nadiren görülür.")',
      answer: "Seldom",
      acceptedAnswers: ["Seldom"],
      explanation:
        "Doğru cevap **Seldom**: Seldom have we seen such steady growth. (Seldom)",
      speakText: "Seldom have we seen such steady growth.",
    },
    {
      id: "165-fb-3",
      subtopicId: "165-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ does the committee meet on Fridays.** ("Komite nadiren Cuma günleri toplanır.")',
      answer: "Seldom",
      acceptedAnswers: ["Seldom"],
      explanation:
        "Doğru cevap **Seldom**: Seldom does the committee meet on Fridays. (Seldom)",
      speakText: "Seldom does the committee meet on Fridays.",
    },
    {
      id: "165-fb-4",
      subtopicId: "165-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ have I felt so welcome.** ("Hiç bu kadar hoş karşılandığımı hissetmedim.")',
      answer: "Never",
      acceptedAnswers: ["Never"],
      explanation:
        "Doğru cevap **Never**: Never have I felt so welcome. (Never)",
      speakText: "Never have I felt so welcome.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "165-tf-1",
      subtopicId: "165-1",
      type: "true_false",
      prompt:
        '"Seldom have we seen such steady growth." cümlesi ("Bu kadar istikrarlı büyüme nadiren görülür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Seldom have we seen such steady growth.** (Seldom)",
      speakText: "Seldom have we seen such steady growth.",
    },
    {
      id: "165-tf-2",
      subtopicId: "165-1",
      type: "true_false",
      prompt:
        '"Seldom does the committee meet on Fridays." cümlesi ("Komite nadiren Cuma günleri toplanır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Seldom does the committee meet on Fridays.** (Seldom)",
      speakText: "Seldom does the committee meet on Fridays.",
    },
    {
      id: "165-tf-3",
      subtopicId: "165-1",
      type: "true_false",
      prompt:
        '"I hardly knew anyone at the party." cümlesi ("Partide kimseyi zar zor tanıyordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I hardly knew anyone at the party.** (Hardly)",
      speakText: "I hardly knew anyone at the party.",
    },
    {
      id: "165-tf-4",
      subtopicId: "165-1",
      type: "true_false",
      prompt:
        '"Never will I trust that shortcut again." cümlesi ("Bir daha o kısayola güvenmem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Never will I trust that shortcut again.** (Never)",
      speakText: "Never will I trust that shortcut again.",
    },
  ],
  exercisesMatching: [
    {
      id: "165-match-1",
      subtopicId: "165-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
      ],
    },
    {
      id: "165-match-2",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
      ],
    },
    {
      id: "165-match-3",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
      ],
    },
    {
      id: "165-match-4",
      subtopicId: "165-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
      ],
    },
    {
      id: "165-match-5",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
      ],
    },
    {
      id: "165-match-6",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
      ],
    },
    {
      id: "165-match-7",
      subtopicId: "165-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
      ],
    },
    {
      id: "165-match-8",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
      ],
    },
    {
      id: "165-match-9",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
      ],
    },
    {
      id: "165-match-10",
      subtopicId: "165-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
      ],
    },
    {
      id: "165-match-11",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
      ],
    },
    {
      id: "165-match-12",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
      ],
    },
    {
      id: "165-match-13",
      subtopicId: "165-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
        {
          left: "I hardly knew anyone at the party.",
          right: "Partide kimseyi zar zor tanıyordum.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
      ],
    },
    {
      id: "165-match-14",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Never have I felt so welcome.",
          right: "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
      ],
    },
    {
      id: "165-match-15",
      subtopicId: "165-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Seldom have we seen such steady growth.",
          right: "Bu kadar istikrarlı büyüme nadiren görülür.",
        },
        {
          left: "Never will I trust that shortcut again.",
          right: "Bir daha o kısayola güvenmem.",
        },
        {
          left: "Hardly had we sat down when the phone rang.",
          right: "Tam oturduk telefon çaldı.",
        },
        {
          left: "Seldom does the committee meet on Fridays.",
          right: "Komite nadiren Cuma günleri toplanır.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "165-cw-1",
      subtopicId: "165-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ had we sat down when the phone rang. ("Tam oturduk telefon çaldı.")',
          answer: "HARDLY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ does the committee meet on Fridays. ("Komite nadiren Cuma günleri toplanır.")',
          answer: "SELDOM",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ have I felt so welcome. ("Hiç bu kadar hoş karşılandığımı hissetmedim.")',
          answer: "NEVER",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "165-listen-1",
      subtopicId: "165-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Seldom does the committee meet on Fridays.",
      answer: "Seldom does the committee meet on Fridays.",
      acceptedAnswers: [
        "Seldom does the committee meet on Fridays.",
        "Seldom does the committee meet on Fridays",
      ],
      explanation:
        'Duyulan cümle: **Seldom does the committee meet on Fridays.** ("Komite nadiren Cuma günleri toplanır.")',
    },
    {
      id: "165-listen-2",
      subtopicId: "165-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Seldom have we seen such steady growth.",
      answer: "Seldom have we seen such steady growth.",
      acceptedAnswers: [
        "Seldom have we seen such steady growth.",
        "Seldom have we seen such steady growth",
      ],
      explanation:
        'Duyulan cümle: **Seldom have we seen such steady growth.** ("Bu kadar istikrarlı büyüme nadiren görülür.")',
    },
    {
      id: "165-listen-3",
      subtopicId: "165-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Never will I trust that shortcut again.",
      answer: "Never will I trust that shortcut again.",
      acceptedAnswers: [
        "Never will I trust that shortcut again.",
        "Never will I trust that shortcut again",
      ],
      explanation:
        'Duyulan cümle: **Never will I trust that shortcut again.** ("Bir daha o kısayola güvenmem.")',
    },
    {
      id: "165-listen-4",
      subtopicId: "165-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Never have I felt so welcome.",
      answer: "Never have I felt so welcome.",
      acceptedAnswers: [
        "Never have I felt so welcome.",
        "Never have I felt so welcome",
      ],
      explanation:
        'Duyulan cümle: **Never have I felt so welcome.** ("Hiç bu kadar hoş karşılandığımı hissetmedim.")',
    },
  ],
  test: [
    {
      id: "test-165-mc-1",
      subtopicId: "165-1",
      type: "multiple_choice",
      prompt:
        '"Seldom does the committee meet on Fridays." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiç bu kadar hoş karşılandığımı hissetmedim.",
        "Komite nadiren Cuma günleri toplanır.",
        "Tam oturduk telefon çaldı.",
        "Bir daha o kısayola güvenmem.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Komite nadiren Cuma günleri toplanır.**",
      speakText: "Seldom does the committee meet on Fridays.",
    },
    {
      id: "test-165-mc-2",
      subtopicId: "165-1",
      type: "multiple_choice",
      prompt: '"Never have I felt so welcome." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu kadar istikrarlı büyüme nadiren görülür.",
        "Komite nadiren Cuma günleri toplanır.",
        "Tam oturduk telefon çaldı.",
        "Hiç bu kadar hoş karşılandığımı hissetmedim.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Hiç bu kadar hoş karşılandığımı hissetmedim.**",
      speakText: "Never have I felt so welcome.",
    },
    {
      id: "test-165-fb-1",
      subtopicId: "165-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ knew anyone at the party.** ("Partide kimseyi zar zor tanıyordum.")',
      answer: "hardly",
      acceptedAnswers: ["hardly"],
      explanation:
        "Doğru cevap **hardly**: I hardly knew anyone at the party. (Hardly)",
      speakText: "I hardly knew anyone at the party.",
    },
    {
      id: "test-165-fb-2",
      subtopicId: "165-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ will I trust that shortcut again.** ("Bir daha o kısayola güvenmem.")',
      answer: "Never",
      acceptedAnswers: ["Never"],
      explanation:
        "Doğru cevap **Never**: Never will I trust that shortcut again. (Never)",
      speakText: "Never will I trust that shortcut again.",
    },
    {
      id: "test-165-tf-1",
      subtopicId: "165-1",
      type: "true_false",
      prompt:
        '"Hardly had we sat down when the phone rang." cümlesi ("Tam oturduk telefon çaldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Hardly had we sat down when the phone rang.** (Hardly)",
      speakText: "Hardly had we sat down when the phone rang.",
    },
    {
      id: "test-165-tf-2",
      subtopicId: "165-1",
      type: "true_false",
      prompt:
        '"Never have I felt so welcome." cümlesi ("Hiç bu kadar hoş karşılandığımı hissetmedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Never have I felt so welcome.** (Never)",
      speakText: "Never have I felt so welcome.",
    },
    {
      id: "test-165-listen-1",
      subtopicId: "165-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I hardly knew anyone at the party.",
      answer: "I hardly knew anyone at the party.",
      acceptedAnswers: [
        "I hardly knew anyone at the party.",
        "I hardly knew anyone at the party",
      ],
      explanation:
        'Duyulan cümle: **I hardly knew anyone at the party.** ("Partide kimseyi zar zor tanıyordum.")',
    },
    {
      id: "test-165-listen-2",
      subtopicId: "165-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Hardly had we sat down when the phone rang.",
      answer: "Hardly had we sat down when the phone rang.",
      acceptedAnswers: [
        "Hardly had we sat down when the phone rang.",
        "Hardly had we sat down when the phone rang",
      ],
      explanation:
        'Duyulan cümle: **Hardly had we sat down when the phone rang.** ("Tam oturduk telefon çaldı.")',
    },
  ],
};
