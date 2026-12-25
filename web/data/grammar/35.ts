import type { TopicContent } from "@/data/grammar/types";

export const topicContent35: TopicContent = {
  topicId: "35",
  level: "A2",
  title: "Be Going To – Gelecek Planları ve Niyetleri",
  titleEng: "Be Going To – Future Plans and Intentions",
  titleEx: "Be Going To, Plans, Intentions, Evidence",
  intro:
    "**\\Be going to\\**, konuşmadan önce verilmiş kararları ve planları anlatır: **\\I am going to visit my family this weekend.\\** Gözle görülür bir işarete dayanan tahminlerde de kullanılır: **\\Look at the clouds! It is going to rain.\\** Kalıbı **\\am / is / are\\** + **\\going to\\** + yalın fiildir. Günlük konuşmada **\\gonna\\** diye kısaltıldığı sık duyulur.",
  testIntro:
    "Bu test, **Be Going To – Gelecek Planları ve Niyetleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "35-1",
        title: "Be Going To – Gelecek Planları ve Niyetleri",
        titleEn: "Be Going To – Future Plans and Intentions",
        paragraphs: [
          "Kalıp: **\\am / is / are + going to + V1\\**. **\\I'm going to study medicine.\\** = Tıp okumayı planlıyorum. **\\She is going to visit her grandma.\\** önceden düşünülmüş bir niyet bildirir.",
          "Olumsuz **\\isn't / aren't going to\\**; soru **\\Are you going to…?\\** şeklindedir. Asıl fiil her zaman **V1** kalır; **\\going\\** değişmez.",
          "Elinde **gözle görülür kanıt** varsa tahmin için de kullanılır: **\\Look at those clouds — it's going to rain.\\** Burada **\\will\\** ile ince ayrım sonraki derste karşılaştırılır.",
          "Hafta sonu planlarını üç cümleyle yaz: iki plan (**\\going to\\**), biri kanıta dayalı tahmin olsun.",
        ],
        examplesTitle: "Be going to",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "We \\are going to\\ travel \\next month\\.",
            tr: "Gelecek ay seyahat edeceğiz.",
            note: "plan",
          },
          {
            en: "He \\isn't going to\\ work today.",
            tr: "Bugün çalışmayacak.",
            note: "olumsuz",
          },
          {
            en: "\\Are you going to\\ join us?",
            tr: "Bize katılacak mısın?",
            note: "soru",
          },
          {
            en: "Look — it \\is going to\\ snow.",
            tr: "Bak — kar yağacak.",
            note: "kanıtlı tahmin",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "35-mc-1",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek ay seyahat edeceğiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We am going to travel next month.",
        "We are go to travel next month.",
        "He isn't going to work today.",
        "We are going to travel next month.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **We are going to travel next month.** (plan)",
    },
    {
      id: "35-mc-2",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt: '"Look — it is going to snow." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gelecek ay seyahat edeceğiz.",
        "Bugün çalışmayacak.",
        "Bak — kar yağacak.",
        "Bize katılacak mısın?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bak — kar yağacak.**",
      speakText: "Look — it is going to snow.",
    },
    {
      id: "35-mc-3",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Look — it _____ snow.** ("Bak — kar yağacak.")',
      options: ["is go to", "am going to", "are going to", "is going to"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **is going to**: Look — it is going to snow. (kanıtlı tahmin)",
      speakText: "Look — it is going to snow.",
    },
    {
      id: "35-mc-4",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt: '"Are you going to join us?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Gelecek ay seyahat edeceğiz.",
        "Bize katılacak mısın?",
        "Bak — kar yağacak.",
        "Bugün çalışmayacak.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bize katılacak mısın?**",
      speakText: "Are you going to join us?",
    },
    {
      id: "35-mc-5",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        '"We are going to travel next month." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bize katılacak mısın?",
        "Bak — kar yağacak.",
        "Bugün çalışmayacak.",
        "Gelecek ay seyahat edeceğiz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Gelecek ay seyahat edeceğiz.**",
      speakText: "We are going to travel next month.",
    },
    {
      id: "35-mc-6",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt: '"Bak — kar yağacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Look — it am going to snow.",
        "Look — it is going to snow.",
        "We are going to travel next month.",
        "Look — it is go to snow.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Look — it is going to snow.** (kanıtlı tahmin)",
    },
    {
      id: "35-mc-7",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ join us?** ("Bize katılacak mısın?")',
      options: [
        "Are your going to",
        "Are you going to",
        "Is you going to",
        "Am you going to",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Are you going to**: Are you going to join us? (soru)",
      speakText: "Are you going to join us?",
    },
    {
      id: "35-mc-8",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        '"He isn\'t going to work today." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bugün çalışmayacak.",
        "Bak — kar yağacak.",
        "Gelecek ay seyahat edeceğiz.",
        "Bize katılacak mısın?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bugün çalışmayacak.**",
      speakText: "He isn't going to work today.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "35-fb-1",
      subtopicId: "35-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (go) work today.** ("Bugün çalışmayacak.")',
      answer: "isn't going to",
      acceptedAnswers: ["isn't going to", "is not going to"],
      explanation:
        "Doğru cevap **isn't going to**: He isn't going to work today. (olumsuz)",
      speakText: "He isn't going to work today.",
    },
    {
      id: "35-fb-2",
      subtopicId: "35-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (go) travel next month.** ("Gelecek ay seyahat edeceğiz.")',
      answer: "are going to",
      acceptedAnswers: ["are going to"],
      explanation:
        "Doğru cevap **are going to**: We are going to travel next month. (plan)",
      speakText: "We are going to travel next month.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "35-tf-1",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"Are you going to join us?" cümlesi ("Bize katılacak mısın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Are you going to join us?** (soru)",
      speakText: "Are you going to join us?",
    },
    {
      id: "35-tf-2",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"He isn\'t going to work today." cümlesi ("Bugün çalışmayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He isn't going to work today.** (olumsuz)",
      speakText: "He isn't going to work today.",
    },
    {
      id: "35-tf-3",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"He aren\'t going to work today." cümlesi ("Bugün çalışmayacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **aren't going to** yerine **isn't going to** gelmeli: He isn't going to work today.",
    },
    {
      id: "35-tf-4",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"Look — it am going to snow." cümlesi ("Bak — kar yağacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am going to** yerine **is going to** gelmeli: Look — it is going to snow.",
    },
    {
      id: "35-tf-5",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"Am you going to join us?" cümlesi ("Bize katılacak mısın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Am you going to** yerine **Are you going to** gelmeli: Are you going to join us?",
    },
    {
      id: "35-tf-6",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"We am going to travel next month." cümlesi ("Gelecek ay seyahat edeceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am going to** yerine **are going to** gelmeli: We are going to travel next month.",
    },
  ],
  exercisesMatching: [
    {
      id: "35-match-1",
      subtopicId: "35-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Are you going to join us?",
          right: "Bize katılacak mısın?",
        },
        {
          left: "He isn't going to work today.",
          right: "Bugün çalışmayacak.",
        },
        {
          left: "We are going to travel next month.",
          right: "Gelecek ay seyahat edeceğiz.",
        },
        {
          left: "Look — it is going to snow.",
          right: "Bak — kar yağacak.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "35-listen-1",
      subtopicId: "35-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Are you going to join us?",
      answer: "Are you going to join us?",
      acceptedAnswers: [
        "Are you going to join us?",
        "Are you going to join us",
      ],
      explanation:
        'Duyulan cümle: **Are you going to join us?** ("Bize katılacak mısın?")',
    },
    {
      id: "35-listen-2",
      subtopicId: "35-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He isn't going to work today.",
      answer: "He isn't going to work today.",
      acceptedAnswers: [
        "He isn't going to work today.",
        "He isn't going to work today",
        "He is not going to work today.",
        "He is not going to work today",
        "He's not going to work today.",
        "He's not going to work today",
      ],
      explanation:
        'Duyulan cümle: **He isn\'t going to work today.** ("Bugün çalışmayacak.")',
    },
  ],
  test: [
    {
      id: "test-35-mc-1",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ work today.** ("Bugün çalışmayacak.")',
      options: [
        "isn't going to",
        "isn't go to",
        "aren't going to",
        "doesn't going to",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **isn't going to**: He isn't going to work today. (olumsuz)",
      speakText: "He isn't going to work today.",
    },
    {
      id: "test-35-mc-2",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ travel next month.** ("Gelecek ay seyahat edeceğiz.")',
      options: ["am going to", "is going to", "are going to", "are go to"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **are going to**: We are going to travel next month. (plan)",
      speakText: "We are going to travel next month.",
    },
    {
      id: "test-35-mc-3",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt:
        '"Bize katılacak mısın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Are you going to join us?",
        "Am you going to join us?",
        "We are going to travel next month.",
        "Are your going to join us?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Are you going to join us?** (soru)",
    },
    {
      id: "test-35-mc-4",
      subtopicId: "35-1",
      type: "multiple_choice",
      prompt: '"Bugün çalışmayacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He aren't going to work today.",
        "He isn't go to work today.",
        "He isn't going to work today.",
        "Are you going to join us?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **He isn't going to work today.** (olumsuz)",
    },
    {
      id: "test-35-fb-1",
      subtopicId: "35-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Look — it _____ (go) snow.** ("Bak — kar yağacak.")',
      answer: "is going to",
      acceptedAnswers: ["is going to"],
      explanation:
        "Doğru cevap **is going to**: Look — it is going to snow. (kanıtlı tahmin)",
      speakText: "Look — it is going to snow.",
    },
    {
      id: "test-35-fb-2",
      subtopicId: "35-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We are going to travel _____.** ("Gelecek ay seyahat edeceğiz.")',
      answer: "next month",
      acceptedAnswers: ["next month"],
      explanation:
        "Doğru cevap **next month**: We are going to travel next month. (plan)",
      speakText: "We are going to travel next month.",
    },
    {
      id: "test-35-tf-1",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"We are going to travel next month." cümlesi ("Gelecek ay seyahat edeceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We are going to travel next month.** (plan)",
      speakText: "We are going to travel next month.",
    },
    {
      id: "test-35-tf-2",
      subtopicId: "35-1",
      type: "true_false",
      prompt:
        '"Look — it is going to snow." cümlesi ("Bak — kar yağacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Look — it is going to snow.** (kanıtlı tahmin)",
      speakText: "Look — it is going to snow.",
    },
    {
      id: "test-35-listen-1",
      subtopicId: "35-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Look — it is going to snow.",
      answer: "Look — it is going to snow.",
      acceptedAnswers: [
        "Look — it is going to snow.",
        "Look — it is going to snow",
        "Look — it's going to snow.",
        "Look — it's going to snow",
      ],
      explanation:
        'Duyulan cümle: **Look — it is going to snow.** ("Bak — kar yağacak.")',
    },
    {
      id: "test-35-listen-2",
      subtopicId: "35-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We are going to travel next month.",
      answer: "We are going to travel next month.",
      acceptedAnswers: [
        "We are going to travel next month.",
        "We are going to travel next month",
        "We're going to travel next month.",
        "We're going to travel next month",
      ],
      explanation:
        'Duyulan cümle: **We are going to travel next month.** ("Gelecek ay seyahat edeceğiz.")',
    },
  ],
};
