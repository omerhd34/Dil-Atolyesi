import type { TopicContent } from "@/data/grammar/types";

export const topicContent121: TopicContent = {
  topicId: "121",
  level: "B2",
  title: "Participle Cümlecikleri",
  titleEng: "Participle Clauses",
  titleEx: "-ing Clause, V3 Clause, While Doing",
  intro:
    "Participle cümlecikleri, aynı özneye sahip iki cümleden birini kısaltır. Etken anlamda **\\-ing\\**, edilgen anlamda **V3** kullanılır: **\\Walking home, I met Ömer.\\**, **\\Built in 1900, the house needs repairs.\\** Zaman, sebep ya da koşul ilişkisi bağlaçsız da anlaşılır; istenirse **\\while doing\\** gibi açıkça belirtilir. Kısaltılan bölümün öznesi ana cümlenin öznesiyle aynı olmalıdır, yoksa anlam komikleşir.",
  testIntro:
    "Bu test, **Participle Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "121-1",
        title: "Participle Cümlecikleri",
        titleEn: "Participle Clauses",
        paragraphs: [
          "**Participle Cümlecikleri** (Participle Clauses) B2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\-ing Clause\\**, **\\V3 Clause\\**, **\\While Doing\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\While Doing\\** ile eşzamanlı eylem netleşir.",
          "**\\While Doing\\** ile eşzamanlı eylemi **\\-ing\\** biçimiyle yan yana kurarsın. **\\V3\\** cümlecikleri çoğu zaman pasif veya tamamlanmış durum taşır; anlamı ana cümleyle test et.",
          "Önce iki örneği sesli oku; ardından aynı **\\-ing Clause\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Walking\\ down the street, she noticed a familiar face.",
            tr: "Sokakta yürürken tanıdık bir yüz fark etti.",
            note: "present participle (aynı özne)",
          },
          {
            en: "\\Not knowing\\ the answer, he stayed quiet.",
            tr: "Cevabı bilmediği için sessiz kaldı.",
            note: "olumsuz -ing clause",
          },
          {
            en: "\\Built\\ in 1900, the museum attracts tourists.",
            tr: "1900'de inşa edilen müze turist çeker.",
            note: "past participle (pasif anlam)",
          },
          {
            en: "\\Exhausted\\ by the journey, we went straight to bed.",
            tr: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
            note: "durum bildiren V3",
          },
          {
            en: "\\While waiting\\ for the bus, I read the news.",
            tr: "Otobüsü beklerken haberleri okudum.",
            note: "while + -ing",
          },
          {
            en: "She called me \\while cooking\\ dinner.",
            tr: "Akşam yemeği pişirirken beni aradı.",
            note: "eşzamanlı iki eylem",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "121-mc-1",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ifadesinin Türkçesi hangisidir?',
      options: [
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Akşam yemeği pişirirken beni aradı.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Yolculuktan bitkin düştüğümüz için doğruca yattık.**",
      speakText: "Exhausted by the journey, we went straight to bed.",
    },
    {
      id: "121-mc-2",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Not knowing the answer, he stayed quiet." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cevabı bilmediği için sessiz kaldı.",
        "Akşam yemeği pişirirken beni aradı.",
        "Otobüsü beklerken haberleri okudum.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Cevabı bilmediği için sessiz kaldı.**",
      speakText: "Not knowing the answer, he stayed quiet.",
    },
    {
      id: "121-mc-3",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"While waiting for the bus, I read the news." ifadesinin Türkçesi hangisidir?',
      options: [
        "Akşam yemeği pişirirken beni aradı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Otobüsü beklerken haberleri okudum.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Otobüsü beklerken haberleri okudum.**",
      speakText: "While waiting for the bus, I read the news.",
    },
    {
      id: "121-mc-4",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi hangisidir?',
      options: [
        "Akşam yemeği pişirirken beni aradı.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Otobüsü beklerken haberleri okudum.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Sokakta yürürken tanıdık bir yüz fark etti.**",
      speakText: "Walking down the street, she noticed a familiar face.",
    },
    {
      id: "121-mc-5",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Built in 1900, the museum attracts tourists." ifadesinin Türkçesi hangisidir?',
      options: [
        "Otobüsü beklerken haberleri okudum.",
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **1900'de inşa edilen müze turist çeker.**",
      speakText: "Built in 1900, the museum attracts tourists.",
    },
    {
      id: "121-mc-6",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"She called me while cooking dinner." ifadesinin Türkçesi hangisidir?',
      options: [
        "Akşam yemeği pişirirken beni aradı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Otobüsü beklerken haberleri okudum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Akşam yemeği pişirirken beni aradı.**",
      speakText: "She called me while cooking dinner.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "121-fb-1",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (know) the answer, he stayed quiet.** ("Cevabı bilmediği için sessiz kaldı.")',
      answer: "Not knowing",
      acceptedAnswers: ["Not knowing"],
      explanation:
        "Doğru cevap **Not knowing**: Not knowing the answer, he stayed quiet. (olumsuz -ing clause)",
      speakText: "Not knowing the answer, he stayed quiet.",
    },
    {
      id: "121-fb-2",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (wait) for the bus, I read the news.** ("Otobüsü beklerken haberleri okudum.")',
      answer: "While waiting",
      acceptedAnswers: ["While waiting"],
      explanation:
        "Doğru cevap **While waiting**: While waiting for the bus, I read the news. (while + -ing)",
      speakText: "While waiting for the bus, I read the news.",
    },
    {
      id: "121-fb-3",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ by the journey, we went straight to bed.** ("Yolculuktan bitkin düştüğümüz için doğruca yattık.")',
      answer: "Exhausted",
      acceptedAnswers: ["Exhausted"],
      explanation:
        "Doğru cevap **Exhausted**: Exhausted by the journey, we went straight to bed. (durum bildiren V3)",
      speakText: "Exhausted by the journey, we went straight to bed.",
    },
    {
      id: "121-fb-4",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (build) in 1900, the museum attracts tourists.** ("1900\'de inşa edilen müze turist çeker.")',
      answer: "Built",
      acceptedAnswers: ["Built"],
      explanation:
        "Doğru cevap **Built**: Built in 1900, the museum attracts tourists. (past participle (pasif anlam))",
      speakText: "Built in 1900, the museum attracts tourists.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "121-tf-1",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Built in 1900, the museum attracts tourists." cümlesi ("1900\'de inşa edilen müze turist çeker.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Built in 1900, the museum attracts tourists.** (past participle (pasif anlam))",
      speakText: "Built in 1900, the museum attracts tourists.",
    },
    {
      id: "121-tf-2",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"While waiting for the bus, I read the news." cümlesi ("Otobüsü beklerken haberleri okudum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **While waiting for the bus, I read the news.** (while + -ing)",
      speakText: "While waiting for the bus, I read the news.",
    },
    {
      id: "121-tf-3",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Not knowing the answer, he stayed quiet." cümlesi ("Cevabı bilmediği için sessiz kaldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Not knowing the answer, he stayed quiet.** (olumsuz -ing clause)",
      speakText: "Not knowing the answer, he stayed quiet.",
    },
    {
      id: "121-tf-4",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"She called me while cooking dinner." cümlesi ("Akşam yemeği pişirirken beni aradı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She called me while cooking dinner.** (eşzamanlı iki eylem)",
      speakText: "She called me while cooking dinner.",
    },
    {
      id: "121-tf-5",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." cümlesi ("Sokakta yürürken tanıdık bir yüz fark etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Walking down the street, she noticed a familiar face.** (present participle (aynı özne))",
      speakText: "Walking down the street, she noticed a familiar face.",
    },
  ],
  exercisesMatching: [
    {
      id: "121-match-1",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
      ],
    },
    {
      id: "121-match-2",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
    {
      id: "121-match-3",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
      ],
    },
    {
      id: "121-match-4",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
    {
      id: "121-match-5",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
      ],
    },
    {
      id: "121-match-6",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
      ],
    },
    {
      id: "121-match-7",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
      ],
    },
    {
      id: "121-match-8",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
      ],
    },
    {
      id: "121-match-9",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
      ],
    },
    {
      id: "121-match-10",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
    {
      id: "121-match-11",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
      ],
    },
    {
      id: "121-match-12",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
      ],
    },
    {
      id: "121-match-13",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
      ],
    },
    {
      id: "121-match-14",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
    {
      id: "121-match-15",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "121-cw-1",
      subtopicId: "121-1",
      type: "crossword",
      rows: 3,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ (walk) down the street, she noticed a familiar face. ("Sokakta yürürken tanıdık bir yüz fark etti.")',
          answer: "WALKING",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ (build) in 1900, the museum attracts tourists. ("1900\'de inşa edilen müze turist çeker.")',
          answer: "BUILT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ by the journey, we went straight to bed. ("Yolculuktan bitkin düştüğümüz için doğruca yattık.")',
          answer: "EXHAUSTED",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "121-listen-1",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Built in 1900, the museum attracts tourists.",
      answer: "Built in 1900, the museum attracts tourists.",
      acceptedAnswers: [
        "Built in 1900, the museum attracts tourists.",
        "Built in 1900 the museum attracts tourists.",
        "Built in 1900, the museum attracts tourists",
      ],
      explanation:
        'Duyulan cümle: **Built in 1900, the museum attracts tourists.** ("1900\'de inşa edilen müze turist çeker.")',
    },
    {
      id: "121-listen-2",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She called me while cooking dinner.",
      answer: "She called me while cooking dinner.",
      acceptedAnswers: [
        "She called me while cooking dinner.",
        "She called me while cooking dinner",
      ],
      explanation:
        'Duyulan cümle: **She called me while cooking dinner.** ("Akşam yemeği pişirirken beni aradı.")',
    },
    {
      id: "121-listen-3",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Exhausted by the journey, we went straight to bed.",
      answer: "Exhausted by the journey, we went straight to bed.",
      acceptedAnswers: [
        "Exhausted by the journey, we went straight to bed.",
        "Exhausted by the journey we went straight to bed.",
        "Exhausted by the journey, we went straight to bed",
      ],
      explanation:
        'Duyulan cümle: **Exhausted by the journey, we went straight to bed.** ("Yolculuktan bitkin düştüğümüz için doğruca yattık.")',
    },
    {
      id: "121-listen-4",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        'Duyulan cümle: **Walking down the street, she noticed a familiar face.** ("Sokakta yürürken tanıdık bir yüz fark etti.")',
    },
  ],
  test: [
    {
      id: "test-121-mc-1",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ in 1900, the museum attracts tourists.** ("1900\'de inşa edilen müze turist çeker.")',
      options: ["Builded", "Building", "Build", "Built"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **Built**: Built in 1900, the museum attracts tourists. (past participle (pasif anlam))",
      speakText: "Built in 1900, the museum attracts tourists.",
    },
    {
      id: "test-121-mc-2",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"1900\'de inşa edilen müze turist çeker." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
        "Builded in 1900, the museum attracts tourists.",
        "Building in 1900, the museum attracts tourists.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Built in 1900, the museum attracts tourists.** (past participle (pasif anlam))",
    },
    {
      id: "test-121-fb-1",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (walk) down the street, she noticed a familiar face.** ("Sokakta yürürken tanıdık bir yüz fark etti.")',
      answer: "Walking",
      acceptedAnswers: ["Walking"],
      explanation:
        "Doğru cevap **Walking**: Walking down the street, she noticed a familiar face. (present participle (aynı özne))",
      speakText: "Walking down the street, she noticed a familiar face.",
    },
    {
      id: "test-121-fb-2",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She called me _____ (cook) dinner.** ("Akşam yemeği pişirirken beni aradı.")',
      answer: "while cooking",
      acceptedAnswers: ["while cooking"],
      explanation:
        "Doğru cevap **while cooking**: She called me while cooking dinner. (eşzamanlı iki eylem)",
      speakText: "She called me while cooking dinner.",
    },
    {
      id: "test-121-tf-1",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Builded in 1900, the museum attracts tourists." cümlesi ("1900\'de inşa edilen müze turist çeker.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Builded** yerine **Built** gelmeli: Built in 1900, the museum attracts tourists.",
    },
    {
      id: "test-121-tf-2",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Exhausted by the journey, we went straight to bed." cümlesi ("Yolculuktan bitkin düştüğümüz için doğruca yattık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Exhausted by the journey, we went straight to bed.** (durum bildiren V3)",
      speakText: "Exhausted by the journey, we went straight to bed.",
    },
    {
      id: "test-121-listen-1",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Not knowing the answer, he stayed quiet.",
      answer: "Not knowing the answer, he stayed quiet.",
      acceptedAnswers: [
        "Not knowing the answer, he stayed quiet.",
        "Not knowing the answer he stayed quiet.",
        "Not knowing the answer, he stayed quiet",
      ],
      explanation:
        'Duyulan cümle: **Not knowing the answer, he stayed quiet.** ("Cevabı bilmediği için sessiz kaldı.")',
    },
    {
      id: "test-121-listen-2",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "While waiting for the bus, I read the news.",
      answer: "While waiting for the bus, I read the news.",
      acceptedAnswers: [
        "While waiting for the bus, I read the news.",
        "While waiting for the bus I read the news.",
        "While waiting for the bus, I read the news",
      ],
      explanation:
        'Duyulan cümle: **While waiting for the bus, I read the news.** ("Otobüsü beklerken haberleri okudum.")',
    },
  ],
};
