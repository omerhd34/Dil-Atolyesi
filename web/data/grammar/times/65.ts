import type { TopicContent } from "@/data/grammar/types";

export const topicContent65: TopicContent = {
  topicId: "65",
  level: "B1",
  title: "Yakın Geçmişten Günümüze Süregelen Zaman",
  titleEng: "Present Perfect Continuous",
  titleEx: "Have / Has Been + V-ing, For, Since",
  intro:
    "**Present Perfect Continuous**, geçmişte başlayıp hâlâ süren ya da etkisi yeni hissedilen eylemleri anlatır: **\\I have been waiting for two hours.\\** (İki saattir bekliyorum.) Kalıbı **\\have / has been\\** + fiil + **\\-ing\\** şeklindedir. Türkçedeki «-dir … -yor» anlamı burada **\\for\\** ve **\\since\\** ile verilir. Vurgu sonuçta değil, eylemin sürecinde ve ne kadar devam ettiğindedir.",
  testIntro:
    "Bu test, **Yakın Geçmişten Günümüze Süregelen Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "65-1",
        title: "Yakın Geçmişten Günümüze Süregelen Zaman",
        titleEn: "Present Perfect Continuous",
        paragraphs: [
          "**\\Present Perfect Continuous\\**: **\\have/has been + V-ing\\**. Geçmişte başlayıp şimdiye kadar süren veya sonucu belli eylemi vurgular: **\\I have been waiting for an hour.\\**",
          "**\\For\\** ve **\\since\\** ile sık kullanılır: **\\She has been studying since morning.\\** Yorulma, ıslanma gibi görünür sonuçlar bu zamanla doğal gelir.",
          "**\\Present Perfect Simple\\** tamamlanmış sonuca; **\\Continuous\\** süreç ve devam eden faaliyete odaklanır: **\\I have read the book.\\** (bitti) / **\\I have been reading the book.\\** (hâlâ okuyor olabilir).",
          "Kendi aktiviteni anlat: **\\for\\** veya **\\since\\** ile en az iki **\\Present Perfect Continuous\\** cümlesi kur.",
        ],
        examplesTitle: "Present Perfect Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\have been waiting\\ for twenty minutes.",
            tr: "Yirmi dakikadır bekliyorum.",
            note: "süren eylem",
          },
          {
            en: "She \\has been working\\ here since May.",
            tr: "Mayıs'tan beri burada çalışıyor.",
            note: "since",
          },
          {
            en: "They \\have been playing\\ football all afternoon.",
            tr: "Bütün öğleden sonra futbol oynuyorlar.",
            note: "all afternoon",
          },
          {
            en: "It \\has been raining\\.",
            tr: "Yağmur yağıyor (bir süredir).",
            note: "hava",
          },
          {
            en: "How long \\have you been learning\\ English?",
            tr: "Ne kadar süredir İngilizce öğreniyorsun?",
            note: "how long",
          },
          {
            en: "He looks tired. He \\has been running\\.",
            tr: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
            note: "görünür sonuç",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "65-mc-1",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____.** ("Yağmur yağıyor (bir süredir).")',
      options: [
        "has been raining",
        "has been rains",
        "has been rain",
        "have been raining",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **has been raining**: It has been raining. (hava)",
      speakText: "It has been raining.",
    },
    {
      id: "65-mc-2",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"Bütün öğleden sonra futbol oynuyorlar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They have been play football all afternoon.",
        "She has been working here since May.",
        "They have been plays football all afternoon.",
        "They have been playing football all afternoon.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **They have been playing football all afternoon.** (all afternoon)",
    },
    {
      id: "65-mc-3",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar süredir İngilizce öğreniyorsun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "How long have you been learn English?",
        "How long have you been learning English?",
        "I have been waiting for twenty minutes.",
        "How long have you been learns English?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **How long have you been learning English?** (how long)",
    },
    {
      id: "65-mc-4",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"I have been waiting for twenty minutes." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        "Ne kadar süredir İngilizce öğreniyorsun?",
        "Yirmi dakikadır bekliyorum.",
        "Bütün öğleden sonra futbol oynuyorlar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yirmi dakikadır bekliyorum.**",
      speakText: "I have been waiting for twenty minutes.",
    },
    {
      id: "65-mc-5",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **How long _____ English?** ("Ne kadar süredir İngilizce öğreniyorsun?")',
      options: [
        "have you been learn",
        "have you been learns",
        "has you been learning",
        "have you been learning",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **have you been learning**: How long have you been learning English? (how long)",
      speakText: "How long have you been learning English?",
    },
    {
      id: "65-mc-6",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ here since May.** ("Mayıs\'tan beri burada çalışıyor.")',
      options: [
        "has been work",
        "has been works",
        "has been working",
        "have been working",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **has been working**: She has been working here since May. (since)",
      speakText: "She has been working here since May.",
    },
    {
      id: "65-mc-7",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"She has been working here since May." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mayıs'tan beri burada çalışıyor.",
        "Yağmur yağıyor (bir süredir).",
        "Yirmi dakikadır bekliyorum.",
        "Yorgun görünüyor. Koşuyordu / koşmuştur.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Mayıs'tan beri burada çalışıyor.**",
      speakText: "She has been working here since May.",
    },
    {
      id: "65-mc-8",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ football all afternoon.** ("Bütün öğleden sonra futbol oynuyorlar.")',
      options: [
        "has been playing",
        "have been play",
        "have been plays",
        "have been playing",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **have been playing**: They have been playing football all afternoon. (all afternoon)",
      speakText: "They have been playing football all afternoon.",
    },
    {
      id: "65-mc-9",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"How long have you been learning English?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün öğleden sonra futbol oynuyorlar.",
        "Yirmi dakikadır bekliyorum.",
        "Ne kadar süredir İngilizce öğreniyorsun?",
        "Yorgun görünüyor. Koşuyordu / koşmuştur.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Ne kadar süredir İngilizce öğreniyorsun?**",
      speakText: "How long have you been learning English?",
    },
    {
      id: "65-mc-10",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt: '"It has been raining." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağıyor (bir süredir).",
        "Yirmi dakikadır bekliyorum.",
        "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        "Bütün öğleden sonra futbol oynuyorlar.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yağmur yağıyor (bir süredir).**",
      speakText: "It has been raining.",
    },
    {
      id: "65-mc-11",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"He looks tired. He has been running." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne kadar süredir İngilizce öğreniyorsun?",
        "Mayıs'tan beri burada çalışıyor.",
        "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        "Yağmur yağıyor (bir süredir).",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yorgun görünüyor. Koşuyordu / koşmuştur.**",
      speakText: "He looks tired. He has been running.",
    },
    {
      id: "65-mc-12",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"They have been playing football all afternoon." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne kadar süredir İngilizce öğreniyorsun?",
        "Bütün öğleden sonra futbol oynuyorlar.",
        "Yirmi dakikadır bekliyorum.",
        "Mayıs'tan beri burada çalışıyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bütün öğleden sonra futbol oynuyorlar.**",
      speakText: "They have been playing football all afternoon.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "65-fb-1",
      subtopicId: "65-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (play) football all afternoon.** ("Bütün öğleden sonra futbol oynuyorlar.")',
      answer: "have been playing",
      acceptedAnswers: ["have been playing"],
      explanation:
        "Doğru cevap **have been playing**: They have been playing football all afternoon. (all afternoon)",
      speakText: "They have been playing football all afternoon.",
    },
    {
      id: "65-fb-2",
      subtopicId: "65-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He looks tired. He _____ (run).** ("Yorgun görünüyor. Koşuyordu / koşmuştur.")',
      answer: "has been running",
      acceptedAnswers: ["has been running"],
      explanation:
        "Doğru cevap **has been running**: He looks tired. He has been running. (görünür sonuç)",
      speakText: "He looks tired. He has been running.",
    },
    {
      id: "65-fb-3",
      subtopicId: "65-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (rain).** ("Yağmur yağıyor (bir süredir).")',
      answer: "has been raining",
      acceptedAnswers: ["has been raining"],
      explanation:
        "Doğru cevap **has been raining**: It has been raining. (hava)",
      speakText: "It has been raining.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "65-tf-1",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"He looks tired. He has been run." cümlesi ("Yorgun görünüyor. Koşuyordu / koşmuştur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has been run** yerine **has been running** gelmeli: He looks tired. He has been running.",
    },
    {
      id: "65-tf-2",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"She has been working here since May." cümlesi ("Mayıs\'tan beri burada çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She has been working here since May.** (since)",
      speakText: "She has been working here since May.",
    },
    {
      id: "65-tf-3",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"It has been rain." cümlesi ("Yağmur yağıyor (bir süredir).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has been rain** yerine **has been raining** gelmeli: It has been raining.",
    },
    {
      id: "65-tf-4",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"He looks tired. He has been running." cümlesi ("Yorgun görünüyor. Koşuyordu / koşmuştur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He looks tired. He has been running.** (görünür sonuç)",
      speakText: "He looks tired. He has been running.",
    },
    {
      id: "65-tf-5",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"It has been raining." cümlesi ("Yağmur yağıyor (bir süredir).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It has been raining.** (hava)",
      speakText: "It has been raining.",
    },
    {
      id: "65-tf-6",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"How long have you been learn English?" cümlesi ("Ne kadar süredir İngilizce öğreniyorsun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have you been learn** yerine **have you been learning** gelmeli: How long have you been learning English?",
    },
    {
      id: "65-tf-7",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"I have been waiting for twenty minutes." cümlesi ("Yirmi dakikadır bekliyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I have been waiting for twenty minutes.** (süren eylem)",
      speakText: "I have been waiting for twenty minutes.",
    },
    {
      id: "65-tf-8",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"I have been wait for twenty minutes." cümlesi ("Yirmi dakikadır bekliyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have been wait** yerine **have been waiting** gelmeli: I have been waiting for twenty minutes.",
    },
  ],
  exercisesMatching: [
    {
      id: "65-match-1",
      subtopicId: "65-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
      ],
    },
    {
      id: "65-match-2",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
      ],
    },
    {
      id: "65-match-3",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
      ],
    },
    {
      id: "65-match-4",
      subtopicId: "65-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
      ],
    },
    {
      id: "65-match-5",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
      ],
    },
    {
      id: "65-match-6",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
      ],
    },
    {
      id: "65-match-7",
      subtopicId: "65-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
      ],
    },
    {
      id: "65-match-8",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
      ],
    },
    {
      id: "65-match-9",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
      ],
    },
    {
      id: "65-match-10",
      subtopicId: "65-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
      ],
    },
    {
      id: "65-match-11",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
      ],
    },
    {
      id: "65-match-12",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
      ],
    },
    {
      id: "65-match-13",
      subtopicId: "65-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
      ],
    },
    {
      id: "65-match-14",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It has been raining.",
          right: "Yağmur yağıyor (bir süredir).",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "I have been waiting for twenty minutes.",
          right: "Yirmi dakikadır bekliyorum.",
        },
      ],
    },
    {
      id: "65-match-15",
      subtopicId: "65-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She has been working here since May.",
          right: "Mayıs'tan beri burada çalışıyor.",
        },
        {
          left: "He looks tired. He has been running.",
          right: "Yorgun görünüyor. Koşuyordu / koşmuştur.",
        },
        {
          left: "How long have you been learning English?",
          right: "Ne kadar süredir İngilizce öğreniyorsun?",
        },
        {
          left: "They have been playing football all afternoon.",
          right: "Bütün öğleden sonra futbol oynuyorlar.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "65-listen-1",
      subtopicId: "65-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He looks tired. He has been running.",
      answer: "He looks tired. He has been running.",
      acceptedAnswers: [
        "He looks tired. He has been running.",
        "He looks tired. He has been running",
      ],
      explanation:
        'Duyulan cümle: **He looks tired. He has been running.** ("Yorgun görünüyor. Koşuyordu / koşmuştur.")',
    },
    {
      id: "65-listen-2",
      subtopicId: "65-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It has been raining.",
      answer: "It has been raining.",
      acceptedAnswers: ["It has been raining.", "It has been raining"],
      explanation:
        'Duyulan cümle: **It has been raining.** ("Yağmur yağıyor (bir süredir).")',
    },
    {
      id: "65-listen-3",
      subtopicId: "65-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She has been working here since May.",
      answer: "She has been working here since May.",
      acceptedAnswers: [
        "She has been working here since May.",
        "She has been working here since May",
      ],
      explanation:
        'Duyulan cümle: **She has been working here since May.** ("Mayıs\'tan beri burada çalışıyor.")',
    },
    {
      id: "65-listen-4",
      subtopicId: "65-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They have been playing football all afternoon.",
      answer: "They have been playing football all afternoon.",
      acceptedAnswers: [
        "They have been playing football all afternoon.",
        "They have been playing football all afternoon",
        "They've been playing football all afternoon.",
        "They've been playing football all afternoon",
      ],
      explanation:
        'Duyulan cümle: **They have been playing football all afternoon.** ("Bütün öğleden sonra futbol oynuyorlar.")',
    },
  ],
  test: [
    {
      id: "test-65-mc-1",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun görünüyor. Koşuyordu / koşmuştur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He looks tired. He has been runs.",
        "He looks tired. He has been run.",
        "He looks tired. He has been running.",
        "I have been waiting for twenty minutes.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He looks tired. He has been running.** (görünür sonuç)",
    },
    {
      id: "test-65-mc-2",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ for twenty minutes.** ("Yirmi dakikadır bekliyorum.")',
      options: [
        "has been waiting",
        "have been waits",
        "have been waiting",
        "have been wait",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **have been waiting**: I have been waiting for twenty minutes. (süren eylem)",
      speakText: "I have been waiting for twenty minutes.",
    },
    {
      id: "test-65-mc-3",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"Yirmi dakikadır bekliyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have been wait for twenty minutes.",
        "I have been waits for twenty minutes.",
        "I have been waiting for twenty minutes.",
        "They have been playing football all afternoon.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I have been waiting for twenty minutes.** (süren eylem)",
    },
    {
      id: "test-65-mc-4",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağıyor (bir süredir)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It has been raining.",
        "How long have you been learning English?",
        "It has been rain.",
        "It has been rains.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **It has been raining.** (hava)",
    },
    {
      id: "test-65-mc-5",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        '"Mayıs\'tan beri burada çalışıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has been works here since May.",
        "She has been work here since May.",
        "She has been working here since May.",
        "How long have you been learning English?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She has been working here since May.** (since)",
    },
    {
      id: "test-65-mc-6",
      subtopicId: "65-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He looks tired. He _____.** ("Yorgun görünüyor. Koşuyordu / koşmuştur.")',
      options: [
        "has been runs",
        "has been run",
        "has been ran",
        "has been running",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **has been running**: He looks tired. He has been running. (görünür sonuç)",
      speakText: "He looks tired. He has been running.",
    },
    {
      id: "test-65-fb-1",
      subtopicId: "65-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (work) here since May.** ("Mayıs\'tan beri burada çalışıyor.")',
      answer: "has been working",
      acceptedAnswers: ["has been working"],
      explanation:
        "Doğru cevap **has been working**: She has been working here since May. (since)",
      speakText: "She has been working here since May.",
    },
    {
      id: "test-65-fb-2",
      subtopicId: "65-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (wait) for twenty minutes.** ("Yirmi dakikadır bekliyorum.")',
      answer: "have been waiting",
      acceptedAnswers: ["have been waiting"],
      explanation:
        "Doğru cevap **have been waiting**: I have been waiting for twenty minutes. (süren eylem)",
      speakText: "I have been waiting for twenty minutes.",
    },
    {
      id: "test-65-tf-1",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"They have been playing football all afternoon." cümlesi ("Bütün öğleden sonra futbol oynuyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They have been playing football all afternoon.** (all afternoon)",
      speakText: "They have been playing football all afternoon.",
    },
    {
      id: "test-65-tf-2",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"They have been play football all afternoon." cümlesi ("Bütün öğleden sonra futbol oynuyorlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have been play** yerine **have been playing** gelmeli: They have been playing football all afternoon.",
    },
    {
      id: "test-65-tf-3",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"She has been work here since May." cümlesi ("Mayıs\'tan beri burada çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has been work** yerine **has been working** gelmeli: She has been working here since May.",
    },
    {
      id: "test-65-tf-4",
      subtopicId: "65-1",
      type: "true_false",
      prompt:
        '"How long have you been learning English?" cümlesi ("Ne kadar süredir İngilizce öğreniyorsun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **How long have you been learning English?** (how long)",
      speakText: "How long have you been learning English?",
    },
    {
      id: "test-65-listen-1",
      subtopicId: "65-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have been waiting for twenty minutes.",
      answer: "I have been waiting for twenty minutes.",
      acceptedAnswers: [
        "I have been waiting for twenty minutes.",
        "I have been waiting for twenty minutes",
        "I've been waiting for twenty minutes.",
        "I've been waiting for twenty minutes",
      ],
      explanation:
        'Duyulan cümle: **I have been waiting for twenty minutes.** ("Yirmi dakikadır bekliyorum.")',
    },
    {
      id: "test-65-listen-2",
      subtopicId: "65-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "How long have you been learning English?",
      answer: "How long have you been learning English?",
      acceptedAnswers: [
        "How long have you been learning English?",
        "How long have you been learning English",
      ],
      explanation:
        'Duyulan cümle: **How long have you been learning English?** ("Ne kadar süredir İngilizce öğreniyorsun?")',
    },
  ],
};
