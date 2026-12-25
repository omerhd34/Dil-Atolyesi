import type { TopicContent } from "@/data/grammar/types";

export const topicContent91: TopicContent = {
  topicId: "91",
  level: "B1",
  title: "Alışkanlık Yapıları",
  titleEng: "Used To / Be Used To / Get Used To",
  titleEx: "Used To, Be Used To, Get Used To",
  intro:
    "Birbirine çok benzeyen üç yapı, üç ayrı anlam taşır. **\\I used to smoke\\** artık sürmeyen eski bir alışkanlığı anlatır. **\\I am used to getting up early\\** buna alışkın olduğunu, **\\I am getting used to it\\** ise alışma sürecini bildirir. İlkinden sonra yalın fiil gelir; diğer ikisinde **\\to\\** edat olduğu için ardından isim ya da **\\-ing\\** gelir.",
  testIntro:
    "Bu test, **Alışkanlık Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "91-1",
        title: "Alışkanlık Yapıları",
        titleEn: "Used To / Be Used To / Get Used To",
        paragraphs: [
          "**\\Used to + V1\\** geçmişte olup artık olmayan alışkanlık: **\\I used to smoke.\\** (artık içmiyorum)",
          "**\\Be used to + noun / -ing\\** «…‑e alışkın olmak»: **\\I am used to getting up early.\\**",
          "**\\Get used to\\** «…‑e alışmak (süreç)»: **\\She is getting used to the noise.\\**",
          "Üç yapıyı karıştırma: geçmiş alışkanlık / alışkınlık / alışma süreci.",
        ],
        examplesTitle: "Alışkanlık yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\used to play\\ football every week.",
            tr: "Her hafta futbol oynardım.",
            note: "used to (geçmiş)",
          },
          {
            en: "We \\are used to\\ the cold weather.",
            tr: "Soğuk havaya alışkınız.",
            note: "be used to + noun",
          },
          {
            en: "He \\is getting used to\\ living alone.",
            tr: "Yalnız yaşamaya alışıyor.",
            note: "get used to + -ing",
          },
          {
            en: "There \\used to be\\ a cinema here.",
            tr: "Burada bir sinema vardı (eskiden).",
            note: "used to be",
          },
          {
            en: "I \\am not used to\\ driving on the left.",
            tr: "Soldan sürmeye alışık değilim.",
            note: "olumsuz",
          },
          {
            en: "She \\got used to\\ the new job quickly.",
            tr: "Yeni işe çabuk alıştı.",
            note: "got used to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "91-mc-1",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"Her hafta futbol oynardım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I used to play football every week.",
        "I used to playing football every week.",
        "I used to plays football every week.",
        "There used to be a cinema here.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I used to play football every week.** (used to (geçmiş))",
    },
    {
      id: "91-mc-2",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"There used to be a cinema here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Soğuk havaya alışkınız.",
        "Yalnız yaşamaya alışıyor.",
        "Soldan sürmeye alışık değilim.",
        "Burada bir sinema vardı (eskiden).",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Burada bir sinema vardı (eskiden).**",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "91-mc-3",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"I used to play football every week." ifadesinin Türkçesi hangisidir?',
      options: [
        "Soldan sürmeye alışık değilim.",
        "Her hafta futbol oynardım.",
        "Yeni işe çabuk alıştı.",
        "Soğuk havaya alışkınız.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Her hafta futbol oynardım.**",
      speakText: "I used to play football every week.",
    },
    {
      id: "91-mc-4",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"Soğuk havaya alışkınız." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We am used to the cold weather.",
        "He is getting used to living alone.",
        "We are used to the cold weather.",
        "We are use to the cold weather.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We are used to the cold weather.** (be used to + noun)",
    },
    {
      id: "91-mc-5",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"He is getting used to living alone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yalnız yaşamaya alışıyor.",
        "Burada bir sinema vardı (eskiden).",
        "Her hafta futbol oynardım.",
        "Soğuk havaya alışkınız.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yalnız yaşamaya alışıyor.**",
      speakText: "He is getting used to living alone.",
    },
    {
      id: "91-mc-6",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"I am not used to driving on the left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Soğuk havaya alışkınız.",
        "Soldan sürmeye alışık değilim.",
        "Yeni işe çabuk alıştı.",
        "Her hafta futbol oynardım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Soldan sürmeye alışık değilim.**",
      speakText: "I am not used to driving on the left.",
    },
    {
      id: "91-mc-7",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"We are used to the cold weather." ifadesinin Türkçesi hangisidir?',
      options: [
        "Soğuk havaya alışkınız.",
        "Yeni işe çabuk alıştı.",
        "Her hafta futbol oynardım.",
        "Yalnız yaşamaya alışıyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Soğuk havaya alışkınız.**",
      speakText: "We are used to the cold weather.",
    },
    {
      id: "91-mc-8",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"She got used to the new job quickly." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni işe çabuk alıştı.",
        "Her hafta futbol oynardım.",
        "Soğuk havaya alışkınız.",
        "Burada bir sinema vardı (eskiden).",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yeni işe çabuk alıştı.**",
      speakText: "She got used to the new job quickly.",
    },
    {
      id: "91-mc-9",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ the new job quickly.** ("Yeni işe çabuk alıştı.")',
      options: [
        "getted used to",
        "got used to",
        "got using to",
        "getting used to",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **got used to**: She got used to the new job quickly. (got used to)",
      speakText: "She got used to the new job quickly.",
    },
    {
      id: "91-mc-10",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ living alone.** ("Yalnız yaşamaya alışıyor.")',
      options: [
        "is getting used to",
        "is get used to",
        "am getting used to",
        "is getting using to",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is getting used to**: He is getting used to living alone. (get used to + -ing)",
      speakText: "He is getting used to living alone.",
    },
    {
      id: "91-mc-11",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ football every week.** ("Her hafta futbol oynardım.")',
      options: [
        "used to playing",
        "used to play",
        "used to plays",
        "used to played",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **used to play**: I used to play football every week. (used to (geçmiş))",
      speakText: "I used to play football every week.",
    },
    {
      id: "91-mc-12",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"Soldan sürmeye alışık değilim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He is getting used to living alone.",
        "I is not used to driving on the left.",
        "I am not used to driving on the left.",
        "I am not using to driving on the left.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I am not used to driving on the left.** (olumsuz)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "91-fb-1",
      subtopicId: "91-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **There _____ (use) a cinema here.** ("Burada bir sinema vardı (eskiden).")',
      answer: "used to be",
      acceptedAnswers: ["used to be"],
      explanation:
        "Doğru cevap **used to be**: There used to be a cinema here. (used to be)",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "91-fb-2",
      subtopicId: "91-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (play) football every week.** ("Her hafta futbol oynardım.")',
      answer: "used to play",
      acceptedAnswers: ["used to play"],
      explanation:
        "Doğru cevap **used to play**: I used to play football every week. (used to (geçmiş))",
      speakText: "I used to play football every week.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "91-tf-1",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"There used to be a cinema here." cümlesi ("Burada bir sinema vardı (eskiden).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **There used to be a cinema here.** (used to be)",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "91-tf-2",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"I used to plays football every week." cümlesi ("Her hafta futbol oynardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **used to plays** yerine **used to play** gelmeli: I used to play football every week.",
    },
    {
      id: "91-tf-3",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"He is getting used to living alone." cümlesi ("Yalnız yaşamaya alışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He is getting used to living alone.** (get used to + -ing)",
      speakText: "He is getting used to living alone.",
    },
    {
      id: "91-tf-4",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"There using to be a cinema here." cümlesi ("Burada bir sinema vardı (eskiden).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **using to be** yerine **used to be** gelmeli: There used to be a cinema here.",
    },
    {
      id: "91-tf-5",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"He am getting used to living alone." cümlesi ("Yalnız yaşamaya alışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am getting used to** yerine **is getting used to** gelmeli: He is getting used to living alone.",
    },
    {
      id: "91-tf-6",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"I am not used to driving on the left." cümlesi ("Soldan sürmeye alışık değilim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I am not used to driving on the left.** (olumsuz)",
      speakText: "I am not used to driving on the left.",
    },
    {
      id: "91-tf-7",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"She getted used to the new job quickly." cümlesi ("Yeni işe çabuk alıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted used to** yerine **got used to** gelmeli: She got used to the new job quickly.",
    },
    {
      id: "91-tf-8",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"I used to play football every week." cümlesi ("Her hafta futbol oynardım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I used to play football every week.** (used to (geçmiş))",
      speakText: "I used to play football every week.",
    },
  ],
  exercisesMatching: [
    {
      id: "91-match-1",
      subtopicId: "91-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
      ],
    },
    {
      id: "91-match-2",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
      ],
    },
    {
      id: "91-match-3",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
      ],
    },
    {
      id: "91-match-4",
      subtopicId: "91-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
      ],
    },
    {
      id: "91-match-5",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
      ],
    },
    {
      id: "91-match-6",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
      ],
    },
    {
      id: "91-match-7",
      subtopicId: "91-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
      ],
    },
    {
      id: "91-match-8",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
      ],
    },
    {
      id: "91-match-9",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
      ],
    },
    {
      id: "91-match-10",
      subtopicId: "91-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
      ],
    },
    {
      id: "91-match-11",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
      ],
    },
    {
      id: "91-match-12",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
      ],
    },
    {
      id: "91-match-13",
      subtopicId: "91-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
      ],
    },
    {
      id: "91-match-14",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
        {
          left: "We are used to the cold weather.",
          right: "Soğuk havaya alışkınız.",
        },
        {
          left: "I used to play football every week.",
          right: "Her hafta futbol oynardım.",
        },
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
      ],
    },
    {
      id: "91-match-15",
      subtopicId: "91-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "There used to be a cinema here.",
          right: "Burada bir sinema vardı (eskiden).",
        },
        {
          left: "I am not used to driving on the left.",
          right: "Soldan sürmeye alışık değilim.",
        },
        {
          left: "She got used to the new job quickly.",
          right: "Yeni işe çabuk alıştı.",
        },
        {
          left: "He is getting used to living alone.",
          right: "Yalnız yaşamaya alışıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "91-listen-1",
      subtopicId: "91-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I used to play football every week.",
      answer: "I used to play football every week.",
      acceptedAnswers: [
        "I used to play football every week.",
        "I used to play football every week",
      ],
      explanation:
        'Duyulan cümle: **I used to play football every week.** ("Her hafta futbol oynardım.")',
    },
    {
      id: "91-listen-2",
      subtopicId: "91-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "There used to be a cinema here.",
      answer: "There used to be a cinema here.",
      acceptedAnswers: [
        "There used to be a cinema here.",
        "There used to be a cinema here",
      ],
      explanation:
        'Duyulan cümle: **There used to be a cinema here.** ("Burada bir sinema vardı (eskiden).")',
    },
    {
      id: "91-listen-3",
      subtopicId: "91-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We are used to the cold weather.",
      answer: "We are used to the cold weather.",
      acceptedAnswers: [
        "We are used to the cold weather.",
        "We are used to the cold weather",
        "We're used to the cold weather.",
        "We're used to the cold weather",
      ],
      explanation:
        'Duyulan cümle: **We are used to the cold weather.** ("Soğuk havaya alışkınız.")',
    },
    {
      id: "91-listen-4",
      subtopicId: "91-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She got used to the new job quickly.",
      answer: "She got used to the new job quickly.",
      acceptedAnswers: [
        "She got used to the new job quickly.",
        "She got used to the new job quickly",
      ],
      explanation:
        'Duyulan cümle: **She got used to the new job quickly.** ("Yeni işe çabuk alıştı.")',
    },
  ],
  test: [
    {
      id: "test-91-mc-1",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"Burada bir sinema vardı (eskiden)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There using to be a cinema here.",
        "There used to be a cinema here.",
        "There use to be a cinema here.",
        "She got used to the new job quickly.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **There used to be a cinema here.** (used to be)",
    },
    {
      id: "test-91-mc-2",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"Yeni işe çabuk alıştı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There used to be a cinema here.",
        "She getted used to the new job quickly.",
        "She got used to the new job quickly.",
        "She got using to the new job quickly.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She got used to the new job quickly.** (got used to)",
    },
    {
      id: "test-91-mc-3",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ the cold weather.** ("Soğuk havaya alışkınız.")',
      options: ["is used to", "are use to", "am used to", "are used to"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **are used to**: We are used to the cold weather. (be used to + noun)",
      speakText: "We are used to the cold weather.",
    },
    {
      id: "test-91-mc-4",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ driving on the left.** ("Soldan sürmeye alışık değilim.")',
      options: [
        "is not used to",
        "am not using to",
        "are not used to",
        "am not used to",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **am not used to**: I am not used to driving on the left. (olumsuz)",
      speakText: "I am not used to driving on the left.",
    },
    {
      id: "test-91-mc-5",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There _____ a cinema here.** ("Burada bir sinema vardı (eskiden).")',
      options: ["used to be", "use to be", "using to be"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **used to be**: There used to be a cinema here. (used to be)",
      speakText: "There used to be a cinema here.",
    },
    {
      id: "test-91-mc-6",
      subtopicId: "91-1",
      type: "multiple_choice",
      prompt:
        '"Yalnız yaşamaya alışıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She got used to the new job quickly.",
        "He is get used to living alone.",
        "He am getting used to living alone.",
        "He is getting used to living alone.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He is getting used to living alone.** (get used to + -ing)",
    },
    {
      id: "test-91-fb-1",
      subtopicId: "91-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (use) the new job quickly.** ("Yeni işe çabuk alıştı.")',
      answer: "got used to",
      acceptedAnswers: ["got used to"],
      explanation:
        "Doğru cevap **got used to**: She got used to the new job quickly. (got used to)",
      speakText: "She got used to the new job quickly.",
    },
    {
      id: "test-91-fb-2",
      subtopicId: "91-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (use) the cold weather.** ("Soğuk havaya alışkınız.")',
      answer: "are used to",
      acceptedAnswers: ["are used to"],
      explanation:
        "Doğru cevap **are used to**: We are used to the cold weather. (be used to + noun)",
      speakText: "We are used to the cold weather.",
    },
    {
      id: "test-91-tf-1",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"She got used to the new job quickly." cümlesi ("Yeni işe çabuk alıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She got used to the new job quickly.** (got used to)",
      speakText: "She got used to the new job quickly.",
    },
    {
      id: "test-91-tf-2",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"We am used to the cold weather." cümlesi ("Soğuk havaya alışkınız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am used to** yerine **are used to** gelmeli: We are used to the cold weather.",
    },
    {
      id: "test-91-tf-3",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"I is not used to driving on the left." cümlesi ("Soldan sürmeye alışık değilim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **is not used to** yerine **am not used to** gelmeli: I am not used to driving on the left.",
    },
    {
      id: "test-91-tf-4",
      subtopicId: "91-1",
      type: "true_false",
      prompt:
        '"We are used to the cold weather." cümlesi ("Soğuk havaya alışkınız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We are used to the cold weather.** (be used to + noun)",
      speakText: "We are used to the cold weather.",
    },
    {
      id: "test-91-listen-1",
      subtopicId: "91-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He is getting used to living alone.",
      answer: "He is getting used to living alone.",
      acceptedAnswers: [
        "He is getting used to living alone.",
        "He is getting used to living alone",
        "He's getting used to living alone.",
        "He's getting used to living alone",
      ],
      explanation:
        'Duyulan cümle: **He is getting used to living alone.** ("Yalnız yaşamaya alışıyor.")',
    },
    {
      id: "test-91-listen-2",
      subtopicId: "91-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I am not used to driving on the left.",
      answer: "I am not used to driving on the left.",
      acceptedAnswers: [
        "I am not used to driving on the left.",
        "I am not used to driving on the left",
        "I'm not used to driving on the left.",
        "I'm not used to driving on the left",
      ],
      explanation:
        'Duyulan cümle: **I am not used to driving on the left.** ("Soldan sürmeye alışık değilim.")',
    },
  ],
};
