import type { TopicContent } from "@/data/grammar/types";

export const topicContent39: TopicContent = {
  topicId: "39",
  level: "A2",
  title: "Zorunda Olmama",
  titleEng: "Don't Have To / Doesn't Have To",
  titleEx: "Don't Have To / Doesn't Have To",
  intro:
    "**\\Don't have to\\** ve **\\doesn't have to\\**, bir işin gerekli olmadığını, istersen yapabileceğini söyler: **\\You don't have to come.\\** (Gelmek zorunda değilsin.) **\\Mustn't\\** ile karıştırıldığında anlam tamamen değişir: **\\You mustn't come\\** «gelmen yasak» demektir. Biri seçim özgürlüğü tanır, diğeri kapıyı kapatır. **\\He / she / it\\** ile **\\doesn't have to\\** kullanılır.",
  testIntro:
    "Bu test, **Zorunda Olmama** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "39-1",
        title: "Zorunda Olmama",
        titleEn: "Don't Have To / Doesn't Have To",
        paragraphs: [
          "**\\Don't have to\\** = zorunlu değil, gerek yok: **\\You don't have to come.\\** (Gelmen şart değil.) **\\Mustn't\\** ise yasaktır; aynı cümlede karıştırma.",
          "Olumlu zorunluluk için **\\have to\\**; opsiyonellik için olumsuz **\\don't / doesn't have to\\** kullanılır.",
          "Soru: **\\Do we have to wait?\\** — **\\No, we don't have to.\\** Kısa cevapta **\\have to\\** tekrarlanır.",
          "Okul / iş kurallarını listele: hangileri **\\must\\**, hangileri **\\don't have to\\** ile doğru anlatılır?",
        ],
        examplesTitle: "Don't Have To / Doesn't Have To",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You \\don't have to\\ pay today.",
            tr: "Bugün ödemek zorunda değilsin.",
            note: "gerek yok",
          },
          {
            en: "She \\doesn't have to\\ work \\on Sundays\\.",
            tr: "Pazar günleri çalışmak zorunda değil.",
            note: "doesn't have to",
          },
          {
            en: "\\Do\\ we \\have to\\ finish now?",
            tr: "Şimdi bitirmek zorunda mıyız?",
            note: "soru",
          },
          {
            en: "You \\mustn't\\ run here.",
            tr: "Burada koşamazsın.",
            note: "mustn't — yasak",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "39-mc-1",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        '"She doesn\'t have to work on Sundays." ifadesinin Türkçesi hangisidir?',
      options: [
        "Pazar günleri çalışmak zorunda değil.",
        "Şimdi bitirmek zorunda mıyız?",
        "Burada koşamazsın.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Pazar günleri çalışmak zorunda değil.**",
      speakText: "She doesn't have to work on Sundays.",
    },
    {
      id: "39-mc-2",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"You mustn\'t run here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bugün ödemek zorunda değilsin.",
        "Burada koşamazsın.",
        "Pazar günleri çalışmak zorunda değil.",
        "Şimdi bitirmek zorunda mıyız?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Burada koşamazsın.**",
      speakText: "You mustn't run here.",
    },
    {
      id: "39-mc-3",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        '"Şimdi bitirmek zorunda mıyız?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Do we have to finish now?",
        "Do we has to finish now?",
        "Do we having to finish now?",
        "Does we have to finish now?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Do we have to finish now?** (soru)",
    },
    {
      id: "39-mc-4",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"Burada koşamazsın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You don't must run here.",
        "She doesn't have to work on Sundays.",
        "You mustn't to run here.",
        "You mustn't run here.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **You mustn't run here.** (mustn't — yasak)",
    },
    {
      id: "39-mc-5",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"Do we have to finish now?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada koşamazsın.",
        "Pazar günleri çalışmak zorunda değil.",
        "Bugün ödemek zorunda değilsin.",
        "Şimdi bitirmek zorunda mıyız?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Şimdi bitirmek zorunda mıyız?**",
      speakText: "Do we have to finish now?",
    },
    {
      id: "39-mc-6",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        '"Pazar günleri çalışmak zorunda değil." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She doesn't have to work in Sundays.",
        "She doesn't have to work on Sundays.",
        "She don't have to work on Sundays.",
        "She doesn't have to work at Sundays.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She doesn't have to work on Sundays.** (doesn't have to)",
    },
    {
      id: "39-mc-7",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we have to finish now?** ("Şimdi bitirmek zorunda mıyız?")',
      options: ["Does", "Are", "Do"],
      correctIndex: 2,
      explanation: "Doğru cevap **Do**: Do we have to finish now? (soru)",
      speakText: "Do we have to finish now?",
    },
    {
      id: "39-mc-8",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ run here.** ("Burada koşamazsın.")',
      options: ["don't must", "mustn't to", "mustn't", "doesn't must"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **mustn't**: You mustn't run here. (mustn't — yasak)",
      speakText: "You mustn't run here.",
    },
    {
      id: "39-mc-9",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"You don\'t have to pay today." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bugün ödemek zorunda değilsin.",
        "Burada koşamazsın.",
        "Şimdi bitirmek zorunda mıyız?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bugün ödemek zorunda değilsin.**",
      speakText: "You don't have to pay today.",
    },
    {
      id: "39-mc-10",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Do we _____ finish now?** ("Şimdi bitirmek zorunda mıyız?")',
      options: ["have to", "has to", "having to", "is to"],
      correctIndex: 0,
      explanation: "Doğru cevap **have to**: Do we have to finish now? (soru)",
      speakText: "Do we have to finish now?",
    },
  ],
  exercisesFillBlank: [
    {
      id: "39-fb-1",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **You _____ run here.** ("Burada koşamazsın.")',
      answer: "mustn't",
      acceptedAnswers: ["mustn't", "must not"],
      explanation:
        "Doğru cevap **mustn't**: You mustn't run here. (mustn't — yasak)",
      speakText: "You mustn't run here.",
    },
    {
      id: "39-fb-2",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She doesn\'t have to work _____.** ("Pazar günleri çalışmak zorunda değil.")',
      answer: "on Sundays",
      acceptedAnswers: ["on Sundays"],
      explanation:
        "Doğru cevap **on Sundays**: She doesn't have to work on Sundays. (doesn't have to)",
      speakText: "She doesn't have to work on Sundays.",
    },
    {
      id: "39-fb-3",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we have to finish now?** ("Şimdi bitirmek zorunda mıyız?")',
      answer: "Do",
      acceptedAnswers: ["Do"],
      explanation: "Doğru cevap **Do**: Do we have to finish now? (soru)",
      speakText: "Do we have to finish now?",
    },
    {
      id: "39-fb-4",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ pay today.** ("Bugün ödemek zorunda değilsin.")',
      answer: "don't have to",
      acceptedAnswers: ["don't have to", "do not have to"],
      explanation:
        "Doğru cevap **don't have to**: You don't have to pay today. (gerek yok)",
      speakText: "You don't have to pay today.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "39-tf-1",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"She doesn\'t have to work in Sundays." cümlesi ("Pazar günleri çalışmak zorunda değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **in Sundays** yerine **on Sundays** gelmeli: She doesn't have to work on Sundays.",
    },
    {
      id: "39-tf-2",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"You mustn\'t run here." cümlesi ("Burada koşamazsın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You mustn't run here.** (mustn't — yasak)",
      speakText: "You mustn't run here.",
    },
    {
      id: "39-tf-3",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"You don\'t have to pay today." cümlesi ("Bugün ödemek zorunda değilsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You don't have to pay today.** (gerek yok)",
      speakText: "You don't have to pay today.",
    },
    {
      id: "39-tf-4",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"She doesn\'t have to work on Sundays." cümlesi ("Pazar günleri çalışmak zorunda değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She doesn't have to work on Sundays.** (doesn't have to)",
      speakText: "She doesn't have to work on Sundays.",
    },
    {
      id: "39-tf-5",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"Do we have to finish now?" cümlesi ("Şimdi bitirmek zorunda mıyız?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Do we have to finish now?** (soru)",
      speakText: "Do we have to finish now?",
    },
    {
      id: "39-tf-6",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"Does we have to finish now?" cümlesi ("Şimdi bitirmek zorunda mıyız?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Does** yerine **Do** gelmeli: Do we have to finish now?",
    },
  ],
  exercisesMatching: [
    {
      id: "39-match-1",
      subtopicId: "39-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You don't have to pay today.",
          right: "Bugün ödemek zorunda değilsin.",
        },
        {
          left: "You mustn't run here.",
          right: "Burada koşamazsın.",
        },
        {
          left: "Do we have to finish now?",
          right: "Şimdi bitirmek zorunda mıyız?",
        },
        {
          left: "She doesn't have to work on Sundays.",
          right: "Pazar günleri çalışmak zorunda değil.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "39-listen-1",
      subtopicId: "39-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You mustn't run here.",
      answer: "You mustn't run here.",
      acceptedAnswers: [
        "You mustn't run here.",
        "You mustn't run here",
        "You must not run here.",
        "You must not run here",
      ],
      explanation:
        'Duyulan cümle: **You mustn\'t run here.** ("Burada koşamazsın.")',
    },
    {
      id: "39-listen-2",
      subtopicId: "39-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She doesn't have to work on Sundays.",
      answer: "She doesn't have to work on Sundays.",
      acceptedAnswers: [
        "She doesn't have to work on Sundays.",
        "She doesn't have to work on Sundays",
        "She does not have to work on Sundays.",
        "She does not have to work on Sundays",
      ],
      explanation:
        'Duyulan cümle: **She doesn\'t have to work on Sundays.** ("Pazar günleri çalışmak zorunda değil.")',
    },
  ],
  test: [
    {
      id: "test-39-mc-1",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        '"Bugün ödemek zorunda değilsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You mustn't run here.",
        "You doesn't have to pay today.",
        "You don't have to pay today.",
        "You don't has to pay today.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **You don't have to pay today.** (gerek yok)",
    },
    {
      id: "test-39-mc-2",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She doesn\'t have to work _____.** ("Pazar günleri çalışmak zorunda değil.")',
      options: ["on Sundays", "in Sundays", "at Sundays"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **on Sundays**: She doesn't have to work on Sundays. (doesn't have to)",
      speakText: "She doesn't have to work on Sundays.",
    },
    {
      id: "test-39-mc-3",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ work on Sundays.** ("Pazar günleri çalışmak zorunda değil.")',
      options: [
        "doesn't have to",
        "don't have to",
        "isn't have to",
        "doesn't has to",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **doesn't have to**: She doesn't have to work on Sundays. (doesn't have to)",
      speakText: "She doesn't have to work on Sundays.",
    },
    {
      id: "test-39-mc-4",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ pay today.** ("Bugün ödemek zorunda değilsin.")',
      options: [
        "don't have to",
        "don't has to",
        "aren't have to",
        "doesn't have to",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **don't have to**: You don't have to pay today. (gerek yok)",
      speakText: "You don't have to pay today.",
    },
    {
      id: "test-39-fb-1",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Do we _____ finish now?** ("Şimdi bitirmek zorunda mıyız?")',
      answer: "have to",
      acceptedAnswers: ["have to"],
      explanation: "Doğru cevap **have to**: Do we have to finish now? (soru)",
      speakText: "Do we have to finish now?",
    },
    {
      id: "test-39-fb-2",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ work on Sundays.** ("Pazar günleri çalışmak zorunda değil.")',
      answer: "doesn't have to",
      acceptedAnswers: ["doesn't have to", "does not have to"],
      explanation:
        "Doğru cevap **doesn't have to**: She doesn't have to work on Sundays. (doesn't have to)",
      speakText: "She doesn't have to work on Sundays.",
    },
    {
      id: "test-39-tf-1",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"You don\'t must run here." cümlesi ("Burada koşamazsın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't must** yerine **mustn't** gelmeli: You mustn't run here.",
    },
    {
      id: "test-39-tf-2",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"You doesn\'t have to pay today." cümlesi ("Bugün ödemek zorunda değilsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't have to** yerine **don't have to** gelmeli: You don't have to pay today.",
    },
    {
      id: "test-39-listen-1",
      subtopicId: "39-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You don't have to pay today.",
      answer: "You don't have to pay today.",
      acceptedAnswers: [
        "You don't have to pay today.",
        "You don't have to pay today",
        "You do not have to pay today.",
        "You do not have to pay today",
      ],
      explanation:
        'Duyulan cümle: **You don\'t have to pay today.** ("Bugün ödemek zorunda değilsin.")',
    },
    {
      id: "test-39-listen-2",
      subtopicId: "39-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Do we have to finish now?",
      answer: "Do we have to finish now?",
      acceptedAnswers: [
        "Do we have to finish now?",
        "Do we have to finish now",
        "Do we've to finish now?",
        "Do we've to finish now",
      ],
      explanation:
        'Duyulan cümle: **Do we have to finish now?** ("Şimdi bitirmek zorunda mıyız?")',
    },
  ],
};
