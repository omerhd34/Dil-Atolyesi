import type { TopicContent } from "@/data/grammar/types";

export const topicContent47: TopicContent = {
  topicId: "47",
  level: "A2",
  title: "Belirsiz Zamirler",
  titleEng: "Indefinite Pronouns",
  titleEx:
    "Someone, Anyone, No One, Everyone, Something, Anything, Nothing, Everything",
  intro:
    "Belirsiz zamirler kimden ya da neden söz edildiğini açıkça söylemez: **\\someone\\** (birisi), **\\something\\** (bir şey), **\\everyone\\** (herkes), **\\nothing\\** (hiçbir şey). **\\Some-\\** çoğunlukla olumlu, **\\any-\\** olumsuz ve soru cümlelerinde kullanılır. **\\No one\\** ve **\\nothing\\** zaten olumsuzdur, bu yüzden fiil olumlu kalır: **\\Nobody knows.\\** **\\Everyone\\** «herkes» anlamına gelse de tekil fiil alır: **\\Everyone is here.\\**",
  testIntro:
    "Bu test, **Belirsiz Zamirler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "47-1",
        title: "Belirsiz Zamirler",
        titleEn: "Indefinite Pronouns",
        paragraphs: [
          "Olumlu cümlede çoğunlukla **\\some-\\**: **\\Someone called you.\\** **\\Something\\** isim yerine geçer.",
          "Olumsuz ve soruda **\\any-\\**: **\\I didn't see anyone.\\** **\\Is there anything to eat?\\**",
          "**\\No one\\** / **\\nobody\\** = hiç kimse; **\\everyone\\** = herkes. Tekil fiil sık görülür: **\\Everyone is here.\\**",
          "Parti veya okul ortamında **some-/any-/every-** ile dört cümle yaz.",
        ],
        examplesTitle: "Indefinite pronouns",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Someone\\ left a message.",
            tr: "Biri mesaj bıraktı.",
            note: "someone",
          },
          {
            en: "I didn't buy \\anything\\.",
            tr: "Hiçbir şey almadım.",
            note: "anything — olumsuz",
          },
          {
            en: "\\Everyone\\ enjoyed the party.",
            tr: "Herkes partiden keyif aldı.",
            note: "everyone",
          },
          {
            en: "Is \\anybody\\ home?",
            tr: "Evde kimse var mı?",
            note: "anybody — soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "47-mc-1",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"Hiçbir şey almadım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Someone left a message.",
        "I didn't buy nothing.",
        "I didn't buy everything.",
        "I didn't buy anything.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I didn't buy anything.** (anything — olumsuz)",
    },
    {
      id: "47-mc-2",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"Is anybody home?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Herkes partiden keyif aldı.",
        "Hiçbir şey almadım.",
        "Evde kimse var mı?",
        "Biri mesaj bıraktı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Evde kimse var mı?**",
      speakText: "Is anybody home?",
    },
    {
      id: "47-mc-3",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"Everyone enjoyed the party." ifadesinin Türkçesi hangisidir?',
      options: [
        "Herkes partiden keyif aldı.",
        "Biri mesaj bıraktı.",
        "Hiçbir şey almadım.",
        "Evde kimse var mı?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Herkes partiden keyif aldı.**",
      speakText: "Everyone enjoyed the party.",
    },
    {
      id: "47-mc-4",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"Biri mesaj bıraktı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Anyone left a message.",
        "No one left a message.",
        "Someone left a message.",
        "Everyone enjoyed the party.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Someone left a message.** (someone)",
    },
    {
      id: "47-mc-5",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ enjoyed the party.** ("Herkes partiden keyif aldı.")',
      options: ["Anyone", "Someone", "Everyone", "No one"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Everyone**: Everyone enjoyed the party. (everyone)",
      speakText: "Everyone enjoyed the party.",
    },
    {
      id: "47-mc-6",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Is _____ home?** ("Evde kimse var mı?")',
      options: ["anybody", "nobody", "everybody"],
      correctIndex: 0,
      explanation: "Doğru cevap **anybody**: Is anybody home? (anybody — soru)",
      speakText: "Is anybody home?",
    },
    {
      id: "47-mc-7",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"I didn\'t buy anything." ifadesinin Türkçesi hangisidir?',
      options: [
        "Evde kimse var mı?",
        "Biri mesaj bıraktı.",
        "Herkes partiden keyif aldı.",
        "Hiçbir şey almadım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Hiçbir şey almadım.**",
      speakText: "I didn't buy anything.",
    },
    {
      id: "47-mc-8",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"Someone left a message." ifadesinin Türkçesi hangisidir?',
      options: [
        "Biri mesaj bıraktı.",
        "Herkes partiden keyif aldı.",
        "Evde kimse var mı?",
        "Hiçbir şey almadım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Biri mesaj bıraktı.**",
      speakText: "Someone left a message.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "47-fb-1",
      subtopicId: "47-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I didn\'t buy _____.** ("Hiçbir şey almadım.")',
      answer: "anything",
      acceptedAnswers: ["anything"],
      explanation:
        "Doğru cevap **anything**: I didn't buy anything. (anything — olumsuz)",
      speakText: "I didn't buy anything.",
    },
    {
      id: "47-fb-2",
      subtopicId: "47-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ left a message.** ("Biri mesaj bıraktı.")',
      answer: "Someone",
      acceptedAnswers: ["Someone"],
      explanation: "Doğru cevap **Someone**: Someone left a message. (someone)",
      speakText: "Someone left a message.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "47-tf-1",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"Everyone enjoyed the party." cümlesi ("Herkes partiden keyif aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Everyone enjoyed the party.** (everyone)",
      speakText: "Everyone enjoyed the party.",
    },
    {
      id: "47-tf-2",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"Someone left a message." cümlesi ("Biri mesaj bıraktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Someone left a message.** (someone)",
      speakText: "Someone left a message.",
    },
    {
      id: "47-tf-3",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"Is nobody home?" cümlesi ("Evde kimse var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **nobody** yerine **anybody** gelmeli: Is anybody home?",
    },
    {
      id: "47-tf-4",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"Is anybody home?" cümlesi ("Evde kimse var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Is anybody home?** (anybody — soru)",
      speakText: "Is anybody home?",
    },
    {
      id: "47-tf-5",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"I didn\'t buy nothing." cümlesi ("Hiçbir şey almadım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **nothing** yerine **anything** gelmeli: I didn't buy anything.",
    },
    {
      id: "47-tf-6",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"Anyone enjoyed the party." cümlesi ("Herkes partiden keyif aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Anyone** yerine **Everyone** gelmeli: Everyone enjoyed the party.",
    },
  ],
  exercisesMatching: [
    {
      id: "47-match-1",
      subtopicId: "47-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Everyone enjoyed the party.",
          right: "Herkes partiden keyif aldı.",
        },
        {
          left: "I didn't buy anything.",
          right: "Hiçbir şey almadım.",
        },
        {
          left: "Someone left a message.",
          right: "Biri mesaj bıraktı.",
        },
        {
          left: "Is anybody home?",
          right: "Evde kimse var mı?",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "47-cw-1",
      subtopicId: "47-1",
      type: "crossword",
      rows: 4,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ left a message. ("Biri mesaj bıraktı.")',
          answer: "SOMEONE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I didn\'t buy _____. ("Hiçbir şey almadım.")',
          answer: "ANYTHING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ enjoyed the party. ("Herkes partiden keyif aldı.")',
          answer: "EVERYONE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Is _____ home? ("Evde kimse var mı?")',
          answer: "ANYBODY",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "47-listen-1",
      subtopicId: "47-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I didn't buy anything.",
      answer: "I didn't buy anything.",
      acceptedAnswers: [
        "I didn't buy anything.",
        "I didn't buy anything",
        "I did not buy anything.",
        "I did not buy anything",
      ],
      explanation:
        'Duyulan cümle: **I didn\'t buy anything.** ("Hiçbir şey almadım.")',
    },
    {
      id: "47-listen-2",
      subtopicId: "47-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Everyone enjoyed the party.",
      answer: "Everyone enjoyed the party.",
      acceptedAnswers: [
        "Everyone enjoyed the party.",
        "Everyone enjoyed the party",
      ],
      explanation:
        'Duyulan cümle: **Everyone enjoyed the party.** ("Herkes partiden keyif aldı.")',
    },
  ],
  test: [
    {
      id: "test-47-mc-1",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ left a message.** ("Biri mesaj bıraktı.")',
      options: ["Anyone", "Someone", "Everyone", "No one"],
      correctIndex: 1,
      explanation: "Doğru cevap **Someone**: Someone left a message. (someone)",
      speakText: "Someone left a message.",
    },
    {
      id: "test-47-mc-2",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I didn\'t buy _____.** ("Hiçbir şey almadım.")',
      options: ["everything", "nothing", "anything"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **anything**: I didn't buy anything. (anything — olumsuz)",
      speakText: "I didn't buy anything.",
    },
    {
      id: "test-47-mc-3",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt:
        '"Herkes partiden keyif aldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Everyone enjoyed the party.",
        "Anyone enjoyed the party.",
        "Is anybody home?",
        "No one enjoyed the party.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Everyone enjoyed the party.** (everyone)",
    },
    {
      id: "test-47-mc-4",
      subtopicId: "47-1",
      type: "multiple_choice",
      prompt: '"Evde kimse var mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Is nobody home?",
        "Is anybody home?",
        "Someone left a message.",
        "Is everybody home?",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Is anybody home?** (anybody — soru)",
    },
    {
      id: "test-47-fb-1",
      subtopicId: "47-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ enjoyed the party.** ("Herkes partiden keyif aldı.")',
      answer: "Everyone",
      acceptedAnswers: ["Everyone"],
      explanation:
        "Doğru cevap **Everyone**: Everyone enjoyed the party. (everyone)",
      speakText: "Everyone enjoyed the party.",
    },
    {
      id: "test-47-fb-2",
      subtopicId: "47-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **Is _____ home?** ("Evde kimse var mı?")',
      answer: "anybody",
      acceptedAnswers: ["anybody"],
      explanation: "Doğru cevap **anybody**: Is anybody home? (anybody — soru)",
      speakText: "Is anybody home?",
    },
    {
      id: "test-47-tf-1",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"Anyone left a message." cümlesi ("Biri mesaj bıraktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Anyone** yerine **Someone** gelmeli: Someone left a message.",
    },
    {
      id: "test-47-tf-2",
      subtopicId: "47-1",
      type: "true_false",
      prompt:
        '"I didn\'t buy anything." cümlesi ("Hiçbir şey almadım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I didn't buy anything.** (anything — olumsuz)",
      speakText: "I didn't buy anything.",
    },
    {
      id: "test-47-listen-1",
      subtopicId: "47-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Is anybody home?",
      answer: "Is anybody home?",
      acceptedAnswers: ["Is anybody home?", "Is anybody home"],
      explanation: 'Duyulan cümle: **Is anybody home?** ("Evde kimse var mı?")',
    },
    {
      id: "test-47-listen-2",
      subtopicId: "47-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Someone left a message.",
      answer: "Someone left a message.",
      acceptedAnswers: ["Someone left a message.", "Someone left a message"],
      explanation:
        'Duyulan cümle: **Someone left a message.** ("Biri mesaj bıraktı.")',
    },
  ],
};
