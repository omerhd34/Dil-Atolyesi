import type { TopicContent } from "@/data/grammar/types";

export const topicContent13: TopicContent = {
  topicId: "13",
  level: "A1",
  title: "Zaman Edatları",
  titleEng: "Prepositions of Time",
  titleEx: "In, On, At, For, Since, Until, From ... To",
  intro:
    "Zaman edatları bir olayın ne zaman olduğunu veya ne kadar sürdüğünü gösterir. **\\At\\** saatlerle, **\\on\\** gün ve tarihlerle, **\\in\\** ay, mevsim ve yıllarla kullanılır: **\\at 7 o'clock\\**, **\\on Monday\\**, **\\in July\\**. **\\For\\** sürenin uzunluğunu, **\\since\\** başlangıç noktasını, **\\until\\** bitiş noktasını bildirir. **\\From … to\\** ise iki ucu birlikte verir: **\\from 9 to 5\\**.",
  testIntro:
    "Bu test, **Zaman Edatları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "13-1",
        title: "Zaman Edatları",
        titleEn: "Prepositions of Time",
        paragraphs: [
          "Zaman edatları bir olayın **ne zaman** veya **ne kadar süreyle** olduğunu isim veya zaman ifadesine bağlar. Yer edatlarına benzer şekilde İngilizcede **\\in\\**, **\\on\\**, **\\at\\** üçlüsü zaman için de farklı ölçekler seçer.",
          "**\\In\\** ay, yıl, mevsim ve günün bir bölümü için: **\\in May\\**, **\\in 2024\\**, **\\in the morning\\**. **\\On\\** belirli gün ve tarihler için: **\\on Monday\\**, **\\on 12 June\\**. **\\At\\** saat ve kısa zaman dilimleri için: **\\at 9 o'clock\\**, **\\at night\\**, **\\at the weekend\\** (BrE; AmE'de **\\on the weekend\\** da yaygındır).",
          "**\\For\\** süre boyunca anlatır: **\\for two hours\\**, **\\for a week\\**. **\\Since\\** belirli bir başlangıç noktasından bu yana: **\\since 2020\\**, **\\since Monday\\**. **\\Until\\** «…-e kadar»: **\\until Friday\\**. **\\From … to …\\** başlangıç ve bitişi birlikte verir: **\\from 9 to 5\\**.",
          "Takvimine bakarak kendi haftanı anlatmayı dene: hangi gün **\\on\\**, hangi saat **\\at\\**, hangi ay **\\in\\** ile gider? Karttaki örnekleri günlük planına uyarlamak hatırlamayı kolaylaştırır.",
        ],
        examplesTitle: "Zaman edatları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I study \\in\\ the evening.",
            tr: "Akşamları ders çalışırım.",
            note: "in — gün bölümü",
          },
          {
            en: "The class is \\on\\ Monday.",
            tr: "Ders Pazartesi günü.",
            note: "on — gün",
          },
          {
            en: "We start \\at\\ 8 a.m.",
            tr: "Saat 8'de başlıyoruz.",
            note: "at — saat",
          },
          {
            en: "She slept \\for\\ three hours.",
            tr: "Üç saat uyudu.",
            note: "for — süre",
          },
          {
            en: "I have lived here \\since\\ 2019.",
            tr: "2019'dan beri burada yaşıyorum.",
            note: "since — başlangıç",
          },
          {
            en: "Open \\from\\ 9 \\to\\ 5.",
            tr: "9'dan 5'e kadar açık.",
            note: "from … to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "13-mc-1",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I study _____ the evening.** ("Akşamları ders çalışırım.")',
      options: ["in", "on", "at"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **in**: I study in the evening. (in — gün bölümü)",
      speakText: "I study in the evening.",
    },
    {
      id: "13-mc-2",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"Open from 9 to 5." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üç saat uyudu.",
        "Ders Pazartesi günü.",
        "9'dan 5'e kadar açık.",
        "2019'dan beri burada yaşıyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **9'dan 5'e kadar açık.**",
      speakText: "Open from 9 to 5.",
    },
    {
      id: "13-mc-3",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"I study in the evening." ifadesinin Türkçesi hangisidir?',
      options: [
        "Akşamları ders çalışırım.",
        "Üç saat uyudu.",
        "Ders Pazartesi günü.",
        "9'dan 5'e kadar açık.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Akşamları ders çalışırım.**",
      speakText: "I study in the evening.",
    },
    {
      id: "13-mc-4",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt:
        '"Akşamları ders çalışırım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I study on the evening.",
        "The class is on Monday.",
        "I study in the evening.",
        "I study at the evening.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I study in the evening.** (in — gün bölümü)",
    },
    {
      id: "13-mc-5",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"The class is on Monday." ifadesinin Türkçesi hangisidir?',
      options: [
        "9'dan 5'e kadar açık.",
        "2019'dan beri burada yaşıyorum.",
        "Ders Pazartesi günü.",
        "Saat 8'de başlıyoruz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Ders Pazartesi günü.**",
      speakText: "The class is on Monday.",
    },
    {
      id: "13-mc-6",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"She slept for three hours." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ders Pazartesi günü.",
        "2019'dan beri burada yaşıyorum.",
        "9'dan 5'e kadar açık.",
        "Üç saat uyudu.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üç saat uyudu.**",
      speakText: "She slept for three hours.",
    },
    {
      id: "13-mc-7",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt:
        '"2019\'dan beri burada yaşıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We start at 8 a.m.",
        "I have lived here for 2019.",
        "I have lived here since 2019.",
        "Open from 9 to 5.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I have lived here since 2019.** (since — başlangıç)",
    },
    {
      id: "13-mc-8",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"We start at 8 a.m." ifadesinin Türkçesi hangisidir?',
      options: [
        "Saat 8'de başlıyoruz.",
        "2019'dan beri burada yaşıyorum.",
        "Akşamları ders çalışırım.",
        "Ders Pazartesi günü.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Saat 8'de başlıyoruz.**",
      speakText: "We start at 8 a.m.",
    },
    {
      id: "13-mc-9",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"I have lived here since 2019." ifadesinin Türkçesi hangisidir?',
      options: [
        "Saat 8'de başlıyoruz.",
        "9'dan 5'e kadar açık.",
        "Akşamları ders çalışırım.",
        "2019'dan beri burada yaşıyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **2019'dan beri burada yaşıyorum.**",
      speakText: "I have lived here since 2019.",
    },
    {
      id: "13-mc-10",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I have lived here _____ 2019.** ("2019\'dan beri burada yaşıyorum.")',
      options: ["since", "for"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **since**: I have lived here since 2019. (since — başlangıç)",
      speakText: "I have lived here since 2019.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "13-fb-1",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        "Boşluğu doldur: **Open from 9 _____ 5.** (\"9'dan 5'e kadar açık.\")",
      answer: "to",
      acceptedAnswers: ["to"],
      explanation: "Doğru cevap **to**: Open from 9 to 5. (from … to)",
      speakText: "Open from 9 to 5.",
    },
    {
      id: "13-fb-2",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We start _____ 8 a.m.** ("Saat 8\'de başlıyoruz.")',
      answer: "at",
      acceptedAnswers: ["at"],
      explanation: "Doğru cevap **at**: We start at 8 a.m. (at — saat)",
      speakText: "We start at 8 a.m.",
    },
    {
      id: "13-fb-3",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        "Boşluğu doldur: **Open _____ 9 to 5.** (\"9'dan 5'e kadar açık.\")",
      answer: "from",
      acceptedAnswers: ["from"],
      explanation: "Doğru cevap **from**: Open from 9 to 5. (from … to)",
      speakText: "Open from 9 to 5.",
    },
    {
      id: "13-fb-4",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She slept _____ three hours.** ("Üç saat uyudu.")',
      answer: "for",
      acceptedAnswers: ["for"],
      explanation:
        "Doğru cevap **for**: She slept for three hours. (for — süre)",
      speakText: "She slept for three hours.",
    },
    {
      id: "13-fb-5",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I have lived here _____ 2019.** ("2019\'dan beri burada yaşıyorum.")',
      answer: "since",
      acceptedAnswers: ["since"],
      explanation:
        "Doğru cevap **since**: I have lived here since 2019. (since — başlangıç)",
      speakText: "I have lived here since 2019.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "13-tf-1",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"Open from 9 to 5." cümlesi ("9\'dan 5\'e kadar açık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Open from 9 to 5.** (from … to)",
      speakText: "Open from 9 to 5.",
    },
    {
      id: "13-tf-2",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"I study on the evening." cümlesi ("Akşamları ders çalışırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **on** yerine **in** gelmeli: I study in the evening.",
    },
    {
      id: "13-tf-3",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"She slept since three hours." cümlesi ("Üç saat uyudu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **since** yerine **for** gelmeli: She slept for three hours.",
    },
    {
      id: "13-tf-4",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"I have lived here since 2019." cümlesi ("2019\'dan beri burada yaşıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I have lived here since 2019.** (since — başlangıç)",
      speakText: "I have lived here since 2019.",
    },
    {
      id: "13-tf-5",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"We start at 8 a.m." cümlesi ("Saat 8\'de başlıyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We start at 8 a.m.** (at — saat)",
      speakText: "We start at 8 a.m.",
    },
    {
      id: "13-tf-6",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"The class is in Monday." cümlesi ("Ders Pazartesi günü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **in** yerine **on** gelmeli: The class is on Monday.",
    },
    {
      id: "13-tf-7",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"I have lived here for 2019." cümlesi ("2019\'dan beri burada yaşıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **for** yerine **since** gelmeli: I have lived here since 2019.",
    },
  ],
  exercisesMatching: [
    {
      id: "13-match-1",
      subtopicId: "13-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
      ],
    },
    {
      id: "13-match-2",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
      ],
    },
    {
      id: "13-match-3",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
      ],
    },
    {
      id: "13-match-4",
      subtopicId: "13-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
      ],
    },
    {
      id: "13-match-5",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
      ],
    },
    {
      id: "13-match-6",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
      ],
    },
    {
      id: "13-match-7",
      subtopicId: "13-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
      ],
    },
    {
      id: "13-match-8",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
      ],
    },
    {
      id: "13-match-9",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
      ],
    },
    {
      id: "13-match-10",
      subtopicId: "13-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
      ],
    },
    {
      id: "13-match-11",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
      ],
    },
    {
      id: "13-match-12",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
      ],
    },
    {
      id: "13-match-13",
      subtopicId: "13-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have lived here since 2019.",
          right: "2019'dan beri burada yaşıyorum.",
        },
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
      ],
    },
    {
      id: "13-match-14",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
        {
          left: "Open from 9 to 5.",
          right: "9'dan 5'e kadar açık.",
        },
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
      ],
    },
    {
      id: "13-match-15",
      subtopicId: "13-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We start at 8 a.m.",
          right: "Saat 8'de başlıyoruz.",
        },
        {
          left: "I study in the evening.",
          right: "Akşamları ders çalışırım.",
        },
        {
          left: "She slept for three hours.",
          right: "Üç saat uyudu.",
        },
        {
          left: "The class is on Monday.",
          right: "Ders Pazartesi günü.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "13-cw-1",
      subtopicId: "13-1",
      type: "crossword",
      rows: 7,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: "Open _____ 9 to 5. (\"9'dan 5'e kadar açık.\")",
          answer: "FROM",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'She slept _____ three hours. ("Üç saat uyudu.")',
          answer: "FOR",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'We start _____ 8 a.m. ("Saat 8\'de başlıyoruz.")',
          answer: "AT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The class is _____ Monday. ("Ders Pazartesi günü.")',
          answer: "ON",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I have lived here _____ 2019. ("2019\'dan beri burada yaşıyorum.")',
          answer: "SINCE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: "Open from 9 _____ 5. (\"9'dan 5'e kadar açık.\")",
          answer: "TO",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'I study _____ the evening. ("Akşamları ders çalışırım.")',
          answer: "IN",
          row: 6,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "13-listen-1",
      subtopicId: "13-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Open from 9 to 5.",
      answer: "Open from 9 to 5.",
      acceptedAnswers: ["Open from 9 to 5.", "Open from 9 to 5"],
      explanation:
        "Duyulan cümle: **Open from 9 to 5.** (\"9'dan 5'e kadar açık.\")",
    },
    {
      id: "13-listen-2",
      subtopicId: "13-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I study in the evening.",
      answer: "I study in the evening.",
      acceptedAnswers: ["I study in the evening.", "I study in the evening"],
      explanation:
        'Duyulan cümle: **I study in the evening.** ("Akşamları ders çalışırım.")',
    },
    {
      id: "13-listen-3",
      subtopicId: "13-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She slept for three hours.",
      answer: "She slept for three hours.",
      acceptedAnswers: [
        "She slept for three hours.",
        "She slept for three hours",
      ],
      explanation:
        'Duyulan cümle: **She slept for three hours.** ("Üç saat uyudu.")',
    },
    {
      id: "13-listen-4",
      subtopicId: "13-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We start at 8 a.m.",
      answer: "We start at 8 a.m.",
      acceptedAnswers: ["We start at 8 a.m.", "We start at 8 a.m"],
      explanation:
        'Duyulan cümle: **We start at 8 a.m.** ("Saat 8\'de başlıyoruz.")',
    },
  ],
  test: [
    {
      id: "test-13-mc-1",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"Üç saat uyudu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The class is on Monday.",
        "She slept for three hours.",
        "She slept since three hours.",
        "I study in the evening.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She slept for three hours.** (for — süre)",
    },
    {
      id: "test-13-mc-2",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She slept _____ three hours.** ("Üç saat uyudu.")',
      options: ["for", "since"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **for**: She slept for three hours. (for — süre)",
      speakText: "She slept for three hours.",
    },
    {
      id: "test-13-mc-3",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The class is _____ Monday.** ("Ders Pazartesi günü.")',
      options: ["in", "at", "on"],
      correctIndex: 2,
      explanation: "Doğru cevap **on**: The class is on Monday. (on — gün)",
      speakText: "The class is on Monday.",
    },
    {
      id: "test-13-mc-4",
      subtopicId: "13-1",
      type: "multiple_choice",
      prompt: '"Ders Pazartesi günü." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The class is at Monday.",
        "I study in the evening.",
        "The class is in Monday.",
        "The class is on Monday.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **The class is on Monday.** (on — gün)",
    },
    {
      id: "test-13-fb-1",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I study _____ the evening.** ("Akşamları ders çalışırım.")',
      answer: "in",
      acceptedAnswers: ["in"],
      explanation:
        "Doğru cevap **in**: I study in the evening. (in — gün bölümü)",
      speakText: "I study in the evening.",
    },
    {
      id: "test-13-fb-2",
      subtopicId: "13-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The class is _____ Monday.** ("Ders Pazartesi günü.")',
      answer: "on",
      acceptedAnswers: ["on"],
      explanation: "Doğru cevap **on**: The class is on Monday. (on — gün)",
      speakText: "The class is on Monday.",
    },
    {
      id: "test-13-tf-1",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"The class is on Monday." cümlesi ("Ders Pazartesi günü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The class is on Monday.** (on — gün)",
      speakText: "The class is on Monday.",
    },
    {
      id: "test-13-tf-2",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"I study in the evening." cümlesi ("Akşamları ders çalışırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I study in the evening.** (in — gün bölümü)",
      speakText: "I study in the evening.",
    },
    {
      id: "test-13-tf-3",
      subtopicId: "13-1",
      type: "true_false",
      prompt:
        '"She slept for three hours." cümlesi ("Üç saat uyudu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She slept for three hours.** (for — süre)",
      speakText: "She slept for three hours.",
    },
    {
      id: "test-13-listen-1",
      subtopicId: "13-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The class is on Monday.",
      answer: "The class is on Monday.",
      acceptedAnswers: ["The class is on Monday.", "The class is on Monday"],
      explanation:
        'Duyulan cümle: **The class is on Monday.** ("Ders Pazartesi günü.")',
    },
    {
      id: "test-13-listen-2",
      subtopicId: "13-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I have lived here since 2019.",
      answer: "I have lived here since 2019.",
      acceptedAnswers: [
        "I have lived here since 2019.",
        "I have lived here since 2019",
        "I've lived here since 2019.",
        "I've lived here since 2019",
      ],
      explanation:
        'Duyulan cümle: **I have lived here since 2019.** ("2019\'dan beri burada yaşıyorum.")',
    },
  ],
};
