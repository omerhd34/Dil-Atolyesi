import type { TopicContent } from "@/data/grammar/types";

export const topicContent33: TopicContent = {
  topicId: "33",
  level: "A2",
  title: "Geçmiş Zaman İfadeleri",
  titleEng: "Past Time Expressions",
  titleEx: "Yesterday, Last Week, Ago, In 2020, When I Was",
  intro:
    "Geçmiş zaman ifadeleri bir olayın tam olarak ne zaman olduğunu söyler: **\\yesterday\\** (dün), **\\last week\\** (geçen hafta), **\\in 2020\\** (2020'de), **\\when I was a child\\** (ben çocukken). **\\Ago\\** «önce» demektir ve sürenin ardından gelir: **\\two days ago\\**. Bu ifadeler genellikle cümlenin sonunda durur, vurgu için başa da alınabilir. **\\Last\\** ve **\\yesterday\\** önüne **\\in\\** ya da **\\on\\** gelmez.",
  testIntro:
    "Bu test, **Geçmiş Zaman İfadeleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "33-1",
        title: "Geçmiş Zaman İfadeleri",
        titleEn: "Past Time Expressions",
        paragraphs: [
          "**\\Yesterday\\**, **\\the day before yesterday\\** ve **\\last night\\** tek bir geçmiş günü veya geceyi işaret eder; fiilden önce veya cümlenin sonunda durabilir. **\\I called you yesterday.\\**",
          "**\\Last\\** + zaman birimi (**\\last week\\**, **\\last year\\**, **\\last Monday\\**) takvimde **bir önceki** dönemi gösterir. **\\ago\\** sayıdan **sonra** gelir ve geriye sayar: **\\two hours ago\\**, **\\three years ago\\**.",
          "**\\In + yıl\\** (**\\in 2020\\**) belirli bir geçmiş yılı anlatırken kullanılır. **\\When I was 10\\** gibi yapılar çocukluk veya eski bir dönemi çerçevelemek için **\\was\\** ile birlikte sık görülür.",
          "Geçmişte yaptığın beş şeyi yaz; her cümlede farklı bir zaman ifadesi kullan (**\\yesterday\\**, **\\ago\\**, **\\last…\\**).",
        ],
        examplesTitle: "Zaman ifadeleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I met him \\yesterday\\.",
            tr: "Onunla dün tanıştım.",
            note: "yesterday",
          },
          {
            en: "Nisa moved \\last year\\.",
            tr: "Nisa geçen yıl taşındı.",
            note: "last year",
          },
          {
            en: "We talked \\two days ago\\.",
            tr: "İki gün önce konuştuk.",
            note: "… ago",
          },
          {
            en: "Ömer was born \\in 1998\\.",
            tr: "Ömer 1998'de doğdu.",
            note: "in + year",
          },
          {
            en: "\\When I was\\ young, I played football.",
            tr: "Küçükken futbol oynardım.",
            note: "when I was …",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "33-mc-1",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"Ömer was born in 1998." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nisa geçen yıl taşındı.",
        "İki gün önce konuştuk.",
        "Küçükken futbol oynardım.",
        "Ömer 1998'de doğdu.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Ömer 1998'de doğdu.**",
      speakText: "Ömer was born in 1998.",
    },
    {
      id: "33-mc-2",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"We talked two days ago." ifadesinin Türkçesi hangisidir?',
      options: [
        "İki gün önce konuştuk.",
        "Onunla dün tanıştım.",
        "Nisa geçen yıl taşındı.",
        "Ömer 1998'de doğdu.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **İki gün önce konuştuk.**",
      speakText: "We talked two days ago.",
    },
    {
      id: "33-mc-3",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"Nisa moved last year." ifadesinin Türkçesi hangisidir?',
      options: [
        "İki gün önce konuştuk.",
        "Nisa geçen yıl taşındı.",
        "Onunla dün tanıştım.",
        "Ömer 1998'de doğdu.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Nisa geçen yıl taşındı.**",
      speakText: "Nisa moved last year.",
    },
    {
      id: "33-mc-4",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        '"When I was young, I played football." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ömer 1998'de doğdu.",
        "Onunla dün tanıştım.",
        "Küçükken futbol oynardım.",
        "İki gün önce konuştuk.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Küçükken futbol oynardım.**",
      speakText: "When I was young, I played football.",
    },
    {
      id: "33-mc-5",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"I met him yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onunla dün tanıştım.",
        "İki gün önce konuştuk.",
        "Nisa geçen yıl taşındı.",
        "Küçükken futbol oynardım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Onunla dün tanıştım.**",
      speakText: "I met him yesterday.",
    },
    {
      id: "33-mc-6",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We talked _____.** ("İki gün önce konuştuk.")',
      options: ["two day ago", "two dayes ago", "two days ago"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **two days ago**: We talked two days ago. (… ago)",
      speakText: "We talked two days ago.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "33-fb-1",
      subtopicId: "33-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Nisa moved _____.** ("Nisa geçen yıl taşındı.")',
      answer: "last year",
      acceptedAnswers: ["last year"],
      explanation:
        "Doğru cevap **last year**: Nisa moved last year. (last year)",
      speakText: "Nisa moved last year.",
    },
    {
      id: "33-fb-2",
      subtopicId: "33-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I met him _____.** ("Onunla dün tanıştım.")',
      answer: "yesterday",
      acceptedAnswers: ["yesterday"],
      explanation:
        "Doğru cevap **yesterday**: I met him yesterday. (yesterday)",
      speakText: "I met him yesterday.",
    },
    {
      id: "33-fb-3",
      subtopicId: "33-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ young, I played football.** ("Küçükken futbol oynardım.")',
      answer: "When I was",
      acceptedAnswers: ["When I was"],
      explanation:
        "Doğru cevap **When I was**: When I was young, I played football. (when I was …)",
      speakText: "When I was young, I played football.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "33-tf-1",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"When I were young, I played football." cümlesi ("Küçükken futbol oynardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **When I were** yerine **When I was** gelmeli: When I was young, I played football.",
    },
    {
      id: "33-tf-2",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"We talked two day ago." cümlesi ("İki gün önce konuştuk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **two day ago** yerine **two days ago** gelmeli: We talked two days ago.",
    },
    {
      id: "33-tf-3",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"Ömer was born in 1998." cümlesi ("Ömer 1998\'de doğdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Ömer was born in 1998.** (in + year)",
      speakText: "Ömer was born in 1998.",
    },
    {
      id: "33-tf-4",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"When I was young, I played football." cümlesi ("Küçükken futbol oynardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **When I was young, I played football.** (when I was …)",
      speakText: "When I was young, I played football.",
    },
    {
      id: "33-tf-5",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"I met him yesterday." cümlesi ("Onunla dün tanıştım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I met him yesterday.** (yesterday)",
      speakText: "I met him yesterday.",
    },
  ],
  exercisesMatching: [
    {
      id: "33-match-1",
      subtopicId: "33-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ömer was born in 1998.",
          right: "Ömer 1998'de doğdu.",
        },
        {
          left: "Nisa moved last year.",
          right: "Nisa geçen yıl taşındı.",
        },
        {
          left: "We talked two days ago.",
          right: "İki gün önce konuştuk.",
        },
        {
          left: "When I was young, I played football.",
          right: "Küçükken futbol oynardım.",
        },
      ],
    },
    {
      id: "33-match-2",
      subtopicId: "33-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "When I was young, I played football.",
          right: "Küçükken futbol oynardım.",
        },
        {
          left: "We talked two days ago.",
          right: "İki gün önce konuştuk.",
        },
        {
          left: "Ömer was born in 1998.",
          right: "Ömer 1998'de doğdu.",
        },
        {
          left: "I met him yesterday.",
          right: "Onunla dün tanıştım.",
        },
      ],
    },
    {
      id: "33-match-3",
      subtopicId: "33-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I met him yesterday.",
          right: "Onunla dün tanıştım.",
        },
        {
          left: "Nisa moved last year.",
          right: "Nisa geçen yıl taşındı.",
        },
        {
          left: "When I was young, I played football.",
          right: "Küçükken futbol oynardım.",
        },
        {
          left: "We talked two days ago.",
          right: "İki gün önce konuştuk.",
        },
      ],
    },
    {
      id: "33-match-4",
      subtopicId: "33-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Nisa moved last year.",
          right: "Nisa geçen yıl taşındı.",
        },
        {
          left: "We talked two days ago.",
          right: "İki gün önce konuştuk.",
        },
        {
          left: "I met him yesterday.",
          right: "Onunla dün tanıştım.",
        },
        {
          left: "Ömer was born in 1998.",
          right: "Ömer 1998'de doğdu.",
        },
      ],
    },
    {
      id: "33-match-5",
      subtopicId: "33-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I met him yesterday.",
          right: "Onunla dün tanıştım.",
        },
        {
          left: "Ömer was born in 1998.",
          right: "Ömer 1998'de doğdu.",
        },
        {
          left: "When I was young, I played football.",
          right: "Küçükken futbol oynardım.",
        },
        {
          left: "Nisa moved last year.",
          right: "Nisa geçen yıl taşındı.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "33-listen-1",
      subtopicId: "33-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Nisa moved last year.",
      answer: "Nisa moved last year.",
      acceptedAnswers: ["Nisa moved last year.", "Nisa moved last year"],
      explanation:
        'Duyulan cümle: **Nisa moved last year.** ("Nisa geçen yıl taşındı.")',
    },
    {
      id: "33-listen-2",
      subtopicId: "33-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Ömer was born in 1998.",
      answer: "Ömer was born in 1998.",
      acceptedAnswers: [
        "Ömer was born in 1998.",
        "Omer was born in 1998.",
        "Ömer was born in 1998",
      ],
      explanation:
        'Duyulan cümle: **Ömer was born in 1998.** ("Ömer 1998\'de doğdu.")',
    },
    {
      id: "33-listen-3",
      subtopicId: "33-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I met him yesterday.",
      answer: "I met him yesterday.",
      acceptedAnswers: ["I met him yesterday.", "I met him yesterday"],
      explanation:
        'Duyulan cümle: **I met him yesterday.** ("Onunla dün tanıştım.")',
    },
  ],
  test: [
    {
      id: "test-33-mc-1",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ young, I played football.** ("Küçükken futbol oynardım.")',
      options: ["When I been", "When I were", "When I be", "When I was"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **When I was**: When I was young, I played football. (when I was …)",
      speakText: "When I was young, I played football.",
    },
    {
      id: "test-33-mc-2",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        '"Küçükken futbol oynardım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "When I was young, I played football.",
        "When I were young, I played football.",
        "Ömer was born in 1998.",
        "When I be young, I played football.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **When I was young, I played football.** (when I was …)",
    },
    {
      id: "test-33-mc-3",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        '"İki gün önce konuştuk." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We talked two days ago.",
        "When I was young, I played football.",
        "We talked two day ago.",
        "We talked two dayes ago.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We talked two days ago.** (… ago)",
    },
    {
      id: "test-33-fb-1",
      subtopicId: "33-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Ömer was born _____.** ("Ömer 1998\'de doğdu.")',
      answer: "in 1998",
      acceptedAnswers: ["in 1998"],
      explanation:
        "Doğru cevap **in 1998**: Ömer was born in 1998. (in + year)",
      speakText: "Ömer was born in 1998.",
    },
    {
      id: "test-33-fb-2",
      subtopicId: "33-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **We talked _____.** ("İki gün önce konuştuk.")',
      answer: "two days ago",
      acceptedAnswers: ["two days ago"],
      explanation:
        "Doğru cevap **two days ago**: We talked two days ago. (… ago)",
      speakText: "We talked two days ago.",
    },
    {
      id: "test-33-tf-1",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"Nisa moved last year." cümlesi ("Nisa geçen yıl taşındı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Nisa moved last year.** (last year)",
      speakText: "Nisa moved last year.",
    },
    {
      id: "test-33-tf-2",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"We talked two days ago." cümlesi ("İki gün önce konuştuk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We talked two days ago.** (… ago)",
      speakText: "We talked two days ago.",
    },
    {
      id: "test-33-listen-1",
      subtopicId: "33-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We talked two days ago.",
      answer: "We talked two days ago.",
      acceptedAnswers: ["We talked two days ago.", "We talked two days ago"],
      explanation:
        'Duyulan cümle: **We talked two days ago.** ("İki gün önce konuştuk.")',
    },
    {
      id: "test-33-listen-2",
      subtopicId: "33-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "When I was young, I played football.",
      answer: "When I was young, I played football.",
      acceptedAnswers: [
        "When I was young, I played football.",
        "When I was young I played football.",
        "When I was young, I played football",
      ],
      explanation:
        'Duyulan cümle: **When I was young, I played football.** ("Küçükken futbol oynardım.")',
    },
  ],
};
