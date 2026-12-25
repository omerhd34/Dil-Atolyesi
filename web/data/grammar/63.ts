import type { TopicContent } from "@/data/grammar/types";

export const topicContent63: TopicContent = {
  topicId: "63",
  level: "B1",
  title: "Present Perfect Zaman İfadeleri",
  titleEng: "Present Perfect Time Expressions",
  titleEx: "Since, For, Already, Yet, Just, Ever, Never",
  intro:
    "**Present Perfect** cümlelerinde anlamı çoğu zaman yanındaki küçük kelime belirler. **\\For\\** süreyi, **\\since\\** başlangıç noktasını verir: **\\for three years\\**, **\\since 2020\\**. **\\Already\\** beklenenden önce olanı, **\\yet\\** henüz olmayanı ya da olup olmadığını, **\\just\\** ise az önce olanı anlatır. **\\Already\\** ve **\\just\\** genellikle **\\have\\** ile fiil arasına girer, **\\yet\\** cümlenin sonunda durur.",
  testIntro:
    "Bu test, **Present Perfect Zaman İfadeleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "63-1",
        title: "Present Perfect Zaman İfadeleri",
        titleEn: "Present Perfect Time Expressions",
        paragraphs: [
          "**\\Since\\** + başlangıç noktası (**\\since Monday\\**, **\\since 2019\\**); **\\for\\** + süre (**\\for two hours\\**, **\\for ages\\**). İkisi de **\\Present Perfect\\** ile sık görülür.",
          "**\\Already\\** işin beklenenden erken bittiğini vurgular: **\\I have already eaten.\\** **\\Yet\\** olumsuz ve sorularda «henüz»: **\\I haven't finished yet.\\**",
          "**\\Just\\** «az önce» anlamını taşır ve genelde olumlu cümlede fiilden önce gelir. **\\Ever\\** / **\\never\\** deneyim bağlamında kullanılır.",
          "Kendi haftanı anlat: **\\since\\**, **\\for\\**, **\\already\\** ve **\\yet\\** içeren dört **\\Present Perfect\\** cümlesi kur.",
        ],
        examplesTitle: "Zaman ifadesi örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I have worked here \\since\\ 2021.",
            tr: "2021'den beri burada çalışıyorum.",
            note: "since + nokta",
          },
          {
            en: "She has studied \\for\\ three hours.",
            tr: "Üç saattir ders çalışıyor.",
            note: "for + süre",
          },
          {
            en: "We have \\already\\ left.",
            tr: "Çoktan ayrıldık.",
            note: "already",
          },
          {
            en: "Have you finished \\yet\\?",
            tr: "Henüz bitirdin mi?",
            note: "yet (soru)",
          },
          {
            en: "He hasn't called \\yet\\.",
            tr: "Henüz aramadı.",
            note: "yet (olumsuz)",
          },
          {
            en: "They have \\just\\ moved in.",
            tr: "Az önce taşındılar.",
            note: "just",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "63-mc-1",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt: '"We have already left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Henüz aramadı.",
        "Az önce taşındılar.",
        "Çoktan ayrıldık.",
        "Üç saattir ders çalışıyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çoktan ayrıldık.**",
      speakText: "We have already left.",
    },
    {
      id: "63-mc-2",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt:
        '"She has studied for three hours." ifadesinin Türkçesi hangisidir?',
      options: [
        "Az önce taşındılar.",
        "Üç saattir ders çalışıyor.",
        "2021'den beri burada çalışıyorum.",
        "Henüz bitirdin mi?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Üç saattir ders çalışıyor.**",
      speakText: "She has studied for three hours.",
    },
    {
      id: "63-mc-3",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt: '"Have you finished yet?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Çoktan ayrıldık.",
        "Henüz bitirdin mi?",
        "2021'den beri burada çalışıyorum.",
        "Az önce taşındılar.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Henüz bitirdin mi?**",
      speakText: "Have you finished yet?",
    },
    {
      id: "63-mc-4",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt:
        '"2021\'den beri burada çalışıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have worked here for 2021.",
        "I have worked here since 2021.",
        "He hasn't called yet.",
        "We have already left.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I have worked here since 2021.** (since + nokta)",
    },
    {
      id: "63-mc-5",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt: '"He hasn\'t called yet." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çoktan ayrıldık.",
        "Az önce taşındılar.",
        "Üç saattir ders çalışıyor.",
        "Henüz aramadı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Henüz aramadı.**",
      speakText: "He hasn't called yet.",
    },
    {
      id: "63-mc-6",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt:
        '"I have worked here since 2021." ifadesinin Türkçesi hangisidir?',
      options: [
        "Henüz aramadı.",
        "2021'den beri burada çalışıyorum.",
        "Çoktan ayrıldık.",
        "Üç saattir ders çalışıyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **2021'den beri burada çalışıyorum.**",
      speakText: "I have worked here since 2021.",
    },
    {
      id: "63-mc-7",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt: '"They have just moved in." ifadesinin Türkçesi hangisidir?',
      options: [
        "Henüz bitirdin mi?",
        "Az önce taşındılar.",
        "2021'den beri burada çalışıyorum.",
        "Üç saattir ders çalışıyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Az önce taşındılar.**",
      speakText: "They have just moved in.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "63-fb-1",
      subtopicId: "63-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Have you finished _____?** ("Henüz bitirdin mi?")',
      answer: "yet",
      acceptedAnswers: ["yet"],
      explanation: "Doğru cevap **yet**: Have you finished yet? (yet (soru))",
      speakText: "Have you finished yet?",
    },
    {
      id: "63-fb-2",
      subtopicId: "63-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **We have _____ left.** ("Çoktan ayrıldık.")',
      answer: "already",
      acceptedAnswers: ["already"],
      explanation: "Doğru cevap **already**: We have already left. (already)",
      speakText: "We have already left.",
    },
    {
      id: "63-fb-3",
      subtopicId: "63-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They have _____ moved in.** ("Az önce taşındılar.")',
      answer: "just",
      acceptedAnswers: ["just"],
      explanation: "Doğru cevap **just**: They have just moved in. (just)",
      speakText: "They have just moved in.",
    },
    {
      id: "63-fb-4",
      subtopicId: "63-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **He hasn\'t called _____.** ("Henüz aramadı.")',
      answer: "yet",
      acceptedAnswers: ["yet"],
      explanation: "Doğru cevap **yet**: He hasn't called yet. (yet (olumsuz))",
      speakText: "He hasn't called yet.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "63-tf-1",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"We have already left." cümlesi ("Çoktan ayrıldık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We have already left.** (already)",
      speakText: "We have already left.",
    },
    {
      id: "63-tf-2",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"He hasn\'t called yet." cümlesi ("Henüz aramadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He hasn't called yet.** (yet (olumsuz))",
      speakText: "He hasn't called yet.",
    },
    {
      id: "63-tf-3",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"I have worked here since 2021." cümlesi ("2021\'den beri burada çalışıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have worked here since 2021.** (since + nokta)",
      speakText: "I have worked here since 2021.",
    },
    {
      id: "63-tf-4",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"She has studied since three hours." cümlesi ("Üç saattir ders çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **since** yerine **for** gelmeli: She has studied for three hours.",
    },
    {
      id: "63-tf-5",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"I have worked here for 2021." cümlesi ("2021\'den beri burada çalışıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **for** yerine **since** gelmeli: I have worked here since 2021.",
    },
    {
      id: "63-tf-6",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"Have you finished yet?" cümlesi ("Henüz bitirdin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Have you finished yet?** (yet (soru))",
      speakText: "Have you finished yet?",
    },
  ],
  exercisesMatching: [
    {
      id: "63-match-1",
      subtopicId: "63-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
      ],
    },
    {
      id: "63-match-2",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
      ],
    },
    {
      id: "63-match-3",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
      ],
    },
    {
      id: "63-match-4",
      subtopicId: "63-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
      ],
    },
    {
      id: "63-match-5",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
      ],
    },
    {
      id: "63-match-6",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
      ],
    },
    {
      id: "63-match-7",
      subtopicId: "63-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
      ],
    },
    {
      id: "63-match-8",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
      ],
    },
    {
      id: "63-match-9",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
      ],
    },
    {
      id: "63-match-10",
      subtopicId: "63-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
      ],
    },
    {
      id: "63-match-11",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
      ],
    },
    {
      id: "63-match-12",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
      ],
    },
    {
      id: "63-match-13",
      subtopicId: "63-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
      ],
    },
    {
      id: "63-match-14",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
        {
          left: "He hasn't called yet.",
          right: "Henüz aramadı.",
        },
        {
          left: "She has studied for three hours.",
          right: "Üç saattir ders çalışıyor.",
        },
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
      ],
    },
    {
      id: "63-match-15",
      subtopicId: "63-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have just moved in.",
          right: "Az önce taşındılar.",
        },
        {
          left: "Have you finished yet?",
          right: "Henüz bitirdin mi?",
        },
        {
          left: "I have worked here since 2021.",
          right: "2021'den beri burada çalışıyorum.",
        },
        {
          left: "We have already left.",
          right: "Çoktan ayrıldık.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "63-cw-1",
      subtopicId: "63-1",
      type: "crossword",
      rows: 5,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I have worked here _____ 2021. ("2021\'den beri burada çalışıyorum.")',
          answer: "SINCE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'She has studied _____ three hours. ("Üç saattir ders çalışıyor.")',
          answer: "FOR",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Have you finished _____? ("Henüz bitirdin mi?")',
          answer: "YET",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'They have _____ moved in. ("Az önce taşındılar.")',
          answer: "JUST",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'We have _____ left. ("Çoktan ayrıldık.")',
          answer: "ALREADY",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "63-listen-1",
      subtopicId: "63-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have worked here since 2021.",
      answer: "I have worked here since 2021.",
      acceptedAnswers: [
        "I have worked here since 2021.",
        "I have worked here since 2021",
        "I've worked here since 2021.",
        "I've worked here since 2021",
      ],
      explanation:
        'Duyulan cümle: **I have worked here since 2021.** ("2021\'den beri burada çalışıyorum.")',
    },
    {
      id: "63-listen-2",
      subtopicId: "63-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They have just moved in.",
      answer: "They have just moved in.",
      acceptedAnswers: [
        "They have just moved in.",
        "They have just moved in",
        "They've just moved in.",
        "They've just moved in",
      ],
      explanation:
        'Duyulan cümle: **They have just moved in.** ("Az önce taşındılar.")',
    },
    {
      id: "63-listen-3",
      subtopicId: "63-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She has studied for three hours.",
      answer: "She has studied for three hours.",
      acceptedAnswers: [
        "She has studied for three hours.",
        "She has studied for three hours",
      ],
      explanation:
        'Duyulan cümle: **She has studied for three hours.** ("Üç saattir ders çalışıyor.")',
    },
    {
      id: "63-listen-4",
      subtopicId: "63-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He hasn't called yet.",
      answer: "He hasn't called yet.",
      acceptedAnswers: [
        "He hasn't called yet.",
        "He hasn't called yet",
        "He has not called yet.",
        "He has not called yet",
      ],
      explanation:
        'Duyulan cümle: **He hasn\'t called yet.** ("Henüz aramadı.")',
    },
  ],
  test: [
    {
      id: "test-63-mc-1",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt:
        '"Üç saattir ders çalışıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He hasn't called yet.",
        "She has studied since three hours.",
        "They have just moved in.",
        "She has studied for three hours.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She has studied for three hours.** (for + süre)",
    },
    {
      id: "test-63-mc-2",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I have worked here _____ 2021.** ("2021\'den beri burada çalışıyorum.")',
      options: ["for", "since"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **since**: I have worked here since 2021. (since + nokta)",
      speakText: "I have worked here since 2021.",
    },
    {
      id: "test-63-mc-3",
      subtopicId: "63-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She has studied _____ three hours.** ("Üç saattir ders çalışıyor.")',
      options: ["since", "for"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **for**: She has studied for three hours. (for + süre)",
      speakText: "She has studied for three hours.",
    },
    {
      id: "test-63-fb-1",
      subtopicId: "63-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She has studied _____ three hours.** ("Üç saattir ders çalışıyor.")',
      answer: "for",
      acceptedAnswers: ["for"],
      explanation:
        "Doğru cevap **for**: She has studied for three hours. (for + süre)",
      speakText: "She has studied for three hours.",
    },
    {
      id: "test-63-fb-2",
      subtopicId: "63-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I have worked here _____ 2021.** ("2021\'den beri burada çalışıyorum.")',
      answer: "since",
      acceptedAnswers: ["since"],
      explanation:
        "Doğru cevap **since**: I have worked here since 2021. (since + nokta)",
      speakText: "I have worked here since 2021.",
    },
    {
      id: "test-63-tf-1",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"They have just moved in." cümlesi ("Az önce taşındılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They have just moved in.** (just)",
      speakText: "They have just moved in.",
    },
    {
      id: "test-63-tf-2",
      subtopicId: "63-1",
      type: "true_false",
      prompt:
        '"She has studied for three hours." cümlesi ("Üç saattir ders çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She has studied for three hours.** (for + süre)",
      speakText: "She has studied for three hours.",
    },
    {
      id: "test-63-listen-1",
      subtopicId: "63-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We have already left.",
      answer: "We have already left.",
      acceptedAnswers: [
        "We have already left.",
        "We have already left",
        "We've already left.",
        "We've already left",
      ],
      explanation:
        'Duyulan cümle: **We have already left.** ("Çoktan ayrıldık.")',
    },
    {
      id: "test-63-listen-2",
      subtopicId: "63-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Have you finished yet?",
      answer: "Have you finished yet?",
      acceptedAnswers: ["Have you finished yet?", "Have you finished yet"],
      explanation:
        'Duyulan cümle: **Have you finished yet?** ("Henüz bitirdin mi?")',
    },
  ],
};
