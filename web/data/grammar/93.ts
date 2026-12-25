import type { TopicContent } from "@/data/grammar/types";

export const topicContent93: TopicContent = {
  topicId: "93",
  level: "B1",
  title: "Bir İşi Başkasına Yaptırma",
  titleEng: "Causative Have / Get",
  titleEx: "Have Something Done, Get Someone To",
  intro:
    "Türkçede «saçımı kestirdim» derken işi bir başkasının yaptığını ek belirtir; İngilizcede bunu **\\have something done\\** kalıbı yapar: **\\I had my hair cut.\\** Nesne ortada, **V3** sonda durur. **\\I cut my hair\\** dersen saçını kendin kesmiş olursun. **\\Get someone to do\\** ise birini ikna ederek ya da rica ederek işi yaptırmaktır: **\\I got my brother to help me.\\**",
  testIntro:
    "Bu test, **Bir İşi Başkasına Yaptırma** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "93-1",
        title: "Bir İşi Başkasına Yaptırma",
        titleEn: "Causative Have / Get",
        paragraphs: [
          "**\\Have + object + V3\\**: **\\I had my hair cut.\\** (= bir kuaför kesti) Sonuç önemli, fail belirsiz.",
          "**\\Get + someone + to + V1\\**: **\\I got him to fix the computer.\\** Fail vurgulanır.",
          "**\\Get something done\\** de mümkün: **\\I need to get this document signed.\\**",
          "Ev veya araç bakımından iki **\\have something done\\** cümlesi kur.",
        ],
        examplesTitle: "Yaptırma yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\had my car repaired\\.",
            tr: "Arabamı tamir ettirdim.",
            note: "have + obj + V3",
          },
          {
            en: "She \\got her brother to help\\ her.",
            tr: "Kardeşinden yardım etmesini sağladı.",
            note: "get sb to do",
          },
          {
            en: "We \\had the house painted\\ last summer.",
            tr: "Geçen yaz evi boyattık.",
            note: "have + V3",
          },
          {
            en: "He \\got\\ a mechanic \\to check\\ the engine.",
            tr: "Bir tamirciye motoru kontrol ettirdi.",
            note: "get + to",
          },
          {
            en: "I need \\to get\\ these photos \\printed\\.",
            tr: "Bu fotoğrafları bastırmam lazım.",
            note: "get + done",
          },
          {
            en: "They \\had their wedding filmed\\.",
            tr: "Düğünlerini video çektirdiler.",
            note: "have + filmed",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "93-mc-1",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"She got her brother to help her." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir tamirciye motoru kontrol ettirdi.",
        "Geçen yaz evi boyattık.",
        "Kardeşinden yardım etmesini sağladı.",
        "Bu fotoğrafları bastırmam lazım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kardeşinden yardım etmesini sağladı.**",
      speakText: "She got her brother to help her.",
    },
    {
      id: "93-mc-2",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt: '"I had my car repaired." ifadesinin Türkçesi hangisidir?',
      options: [
        "Arabamı tamir ettirdim.",
        "Kardeşinden yardım etmesini sağladı.",
        "Geçen yaz evi boyattık.",
        "Bu fotoğrafları bastırmam lazım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Arabamı tamir ettirdim.**",
      speakText: "I had my car repaired.",
    },
    {
      id: "93-mc-3",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"Geçen yaz evi boyattık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They had their wedding filmed.",
        "We had the house painting last summer.",
        "We had the house painted last summer.",
        "We had the house paint last summer.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We had the house painted last summer.** (have + V3)",
    },
    {
      id: "93-mc-4",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"We had the house painted last summer." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yaz evi boyattık.",
        "Arabamı tamir ettirdim.",
        "Düğünlerini video çektirdiler.",
        "Bu fotoğrafları bastırmam lazım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Geçen yaz evi boyattık.**",
      speakText: "We had the house painted last summer.",
    },
    {
      id: "93-mc-5",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____.** ("Düğünlerini video çektirdiler.")',
      options: [
        "has their wedding filmed",
        "have their wedding filmed",
        "had their wedding filmed",
        "had they wedding filmed",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had their wedding filmed**: They had their wedding filmed. (have + filmed)",
      speakText: "They had their wedding filmed.",
    },
    {
      id: "93-mc-6",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I need _____ these photos printed.** ("Bu fotoğrafları bastırmam lazım.")',
      options: ["to get", "getting", "get", "to getting"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **to get**: I need to get these photos printed. (get + done)",
      speakText: "I need to get these photos printed.",
    },
    {
      id: "93-mc-7",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"I need to get these photos printed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu fotoğrafları bastırmam lazım.",
        "Kardeşinden yardım etmesini sağladı.",
        "Geçen yaz evi boyattık.",
        "Arabamı tamir ettirdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu fotoğrafları bastırmam lazım.**",
      speakText: "I need to get these photos printed.",
    },
    {
      id: "93-mc-8",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"They had their wedding filmed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yaz evi boyattık.",
        "Kardeşinden yardım etmesini sağladı.",
        "Düğünlerini video çektirdiler.",
        "Bir tamirciye motoru kontrol ettirdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Düğünlerini video çektirdiler.**",
      speakText: "They had their wedding filmed.",
    },
    {
      id: "93-mc-9",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He got a mechanic _____ the engine.** ("Bir tamirciye motoru kontrol ettirdi.")',
      options: ["checking", "to checking", "to check", "check"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **to check**: He got a mechanic to check the engine. (get + to)",
      speakText: "He got a mechanic to check the engine.",
    },
    {
      id: "93-mc-10",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"He got a mechanic to check the engine." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yaz evi boyattık.",
        "Bir tamirciye motoru kontrol ettirdi.",
        "Düğünlerini video çektirdiler.",
        "Kardeşinden yardım etmesini sağladı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bir tamirciye motoru kontrol ettirdi.**",
      speakText: "He got a mechanic to check the engine.",
    },
    {
      id: "93-mc-11",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"Arabamı tamir ettirdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I had my car repair.",
        "I had my car repaired.",
        "I had my car repairing.",
        "We had the house painted last summer.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I had my car repaired.** (have + obj + V3)",
    },
    {
      id: "93-mc-12",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____.** ("Arabamı tamir ettirdim.")',
      options: [
        "had my car repair",
        "had my car repaired",
        "had my car repairing",
        "has my car repaired",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had my car repaired**: I had my car repaired. (have + obj + V3)",
      speakText: "I had my car repaired.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "93-fb-1",
      subtopicId: "93-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I need _____ (get) these photos printed.** ("Bu fotoğrafları bastırmam lazım.")',
      answer: "to get",
      acceptedAnswers: ["to get"],
      explanation:
        "Doğru cevap **to get**: I need to get these photos printed. (get + done)",
      speakText: "I need to get these photos printed.",
    },
    {
      id: "93-fb-2",
      subtopicId: "93-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He got a mechanic _____ (check) the engine.** ("Bir tamirciye motoru kontrol ettirdi.")',
      answer: "to check",
      acceptedAnswers: ["to check"],
      explanation:
        "Doğru cevap **to check**: He got a mechanic to check the engine. (get + to)",
      speakText: "He got a mechanic to check the engine.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "93-tf-1",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"He got a mechanic to check the engine." cümlesi ("Bir tamirciye motoru kontrol ettirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He got a mechanic to check the engine.** (get + to)",
      speakText: "He got a mechanic to check the engine.",
    },
    {
      id: "93-tf-2",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"I had my car repaired." cümlesi ("Arabamı tamir ettirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I had my car repaired.** (have + obj + V3)",
      speakText: "I had my car repaired.",
    },
    {
      id: "93-tf-3",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"He getted a mechanic to check the engine." cümlesi ("Bir tamirciye motoru kontrol ettirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted** yerine **got** gelmeli: He got a mechanic to check the engine.",
    },
    {
      id: "93-tf-4",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"They has their wedding filmed." cümlesi ("Düğünlerini video çektirdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has their wedding filmed** yerine **had their wedding filmed** gelmeli: They had their wedding filmed.",
    },
    {
      id: "93-tf-5",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"We had the house painted last summer." cümlesi ("Geçen yaz evi boyattık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We had the house painted last summer.** (have + V3)",
      speakText: "We had the house painted last summer.",
    },
    {
      id: "93-tf-6",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"We had the house painting last summer." cümlesi ("Geçen yaz evi boyattık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had the house painting** yerine **had the house painted** gelmeli: We had the house painted last summer.",
    },
    {
      id: "93-tf-7",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"I need to get these photos printed." cümlesi ("Bu fotoğrafları bastırmam lazım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I need to get these photos printed.** (get + done)",
      speakText: "I need to get these photos printed.",
    },
    {
      id: "93-tf-8",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"She got her brother to help her." cümlesi ("Kardeşinden yardım etmesini sağladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She got her brother to help her.** (get sb to do)",
      speakText: "She got her brother to help her.",
    },
  ],
  exercisesMatching: [
    {
      id: "93-match-1",
      subtopicId: "93-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
      ],
    },
    {
      id: "93-match-2",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
      ],
    },
    {
      id: "93-match-3",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
      ],
    },
    {
      id: "93-match-4",
      subtopicId: "93-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
      ],
    },
    {
      id: "93-match-5",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
      ],
    },
    {
      id: "93-match-6",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
      ],
    },
    {
      id: "93-match-7",
      subtopicId: "93-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
      ],
    },
    {
      id: "93-match-8",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
      ],
    },
    {
      id: "93-match-9",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
      ],
    },
    {
      id: "93-match-10",
      subtopicId: "93-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
      ],
    },
    {
      id: "93-match-11",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
      ],
    },
    {
      id: "93-match-12",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
      ],
    },
    {
      id: "93-match-13",
      subtopicId: "93-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
      ],
    },
    {
      id: "93-match-14",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She got her brother to help her.",
          right: "Kardeşinden yardım etmesini sağladı.",
        },
        {
          left: "I need to get these photos printed.",
          right: "Bu fotoğrafları bastırmam lazım.",
        },
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
      ],
    },
    {
      id: "93-match-15",
      subtopicId: "93-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I had my car repaired.",
          right: "Arabamı tamir ettirdim.",
        },
        {
          left: "He got a mechanic to check the engine.",
          right: "Bir tamirciye motoru kontrol ettirdi.",
        },
        {
          left: "They had their wedding filmed.",
          right: "Düğünlerini video çektirdiler.",
        },
        {
          left: "We had the house painted last summer.",
          right: "Geçen yaz evi boyattık.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "93-listen-1",
      subtopicId: "93-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He got a mechanic to check the engine.",
      answer: "He got a mechanic to check the engine.",
      acceptedAnswers: [
        "He got a mechanic to check the engine.",
        "He got a mechanic to check the engine",
      ],
      explanation:
        'Duyulan cümle: **He got a mechanic to check the engine.** ("Bir tamirciye motoru kontrol ettirdi.")',
    },
    {
      id: "93-listen-2",
      subtopicId: "93-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She got her brother to help her.",
      answer: "She got her brother to help her.",
      acceptedAnswers: [
        "She got her brother to help her.",
        "She got her brother to help her",
      ],
      explanation:
        'Duyulan cümle: **She got her brother to help her.** ("Kardeşinden yardım etmesini sağladı.")',
    },
    {
      id: "93-listen-3",
      subtopicId: "93-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I had my car repaired.",
      answer: "I had my car repaired.",
      acceptedAnswers: ["I had my car repaired.", "I had my car repaired"],
      explanation:
        'Duyulan cümle: **I had my car repaired.** ("Arabamı tamir ettirdim.")',
    },
    {
      id: "93-listen-4",
      subtopicId: "93-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I need to get these photos printed.",
      answer: "I need to get these photos printed.",
      acceptedAnswers: [
        "I need to get these photos printed.",
        "I need to get these photos printed",
      ],
      explanation:
        'Duyulan cümle: **I need to get these photos printed.** ("Bu fotoğrafları bastırmam lazım.")',
    },
  ],
  test: [
    {
      id: "test-93-mc-1",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ a mechanic to check the engine.** ("Bir tamirciye motoru kontrol ettirdi.")',
      options: ["getted", "got", "getting", "get"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **got**: He got a mechanic to check the engine. (get + to)",
      speakText: "He got a mechanic to check the engine.",
    },
    {
      id: "test-93-mc-2",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"Bu fotoğrafları bastırmam lazım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I need get these photos printed.",
        "They had their wedding filmed.",
        "I need getting these photos printed.",
        "I need to get these photos printed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I need to get these photos printed.** (get + done)",
    },
    {
      id: "test-93-mc-3",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ last summer.** ("Geçen yaz evi boyattık.")',
      options: [
        "had the house painting",
        "had the house painted",
        "has the house painted",
        "had the house paint",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had the house painted**: We had the house painted last summer. (have + V3)",
      speakText: "We had the house painted last summer.",
    },
    {
      id: "test-93-mc-4",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"Düğünlerini video çektirdiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They had their wedding filmed.",
        "They had they wedding filmed.",
        "They has their wedding filmed.",
        "He got a mechanic to check the engine.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **They had their wedding filmed.** (have + filmed)",
    },
    {
      id: "test-93-mc-5",
      subtopicId: "93-1",
      type: "multiple_choice",
      prompt:
        '"Bir tamirciye motoru kontrol ettirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He got a mechanic to check the engine.",
        "He got a mechanic checking the engine.",
        "He got a mechanic check the engine.",
        "He getted a mechanic to check the engine.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He got a mechanic to check the engine.** (get + to)",
    },
    {
      id: "test-93-fb-1",
      subtopicId: "93-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I need to get these photos _____.** ("Bu fotoğrafları bastırmam lazım.")',
      answer: "printed",
      acceptedAnswers: ["printed"],
      explanation:
        "Doğru cevap **printed**: I need to get these photos printed. (get + done)",
      speakText: "I need to get these photos printed.",
    },
    {
      id: "test-93-fb-2",
      subtopicId: "93-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (get) a mechanic to check the engine.** ("Bir tamirciye motoru kontrol ettirdi.")',
      answer: "got",
      acceptedAnswers: ["got"],
      explanation:
        "Doğru cevap **got**: He got a mechanic to check the engine. (get + to)",
      speakText: "He got a mechanic to check the engine.",
    },
    {
      id: "test-93-tf-1",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"I had my car repairing." cümlesi ("Arabamı tamir ettirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had my car repairing** yerine **had my car repaired** gelmeli: I had my car repaired.",
    },
    {
      id: "test-93-tf-2",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"They had their wedding filmed." cümlesi ("Düğünlerini video çektirdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They had their wedding filmed.** (have + filmed)",
      speakText: "They had their wedding filmed.",
    },
    {
      id: "test-93-tf-3",
      subtopicId: "93-1",
      type: "true_false",
      prompt:
        '"I need getting these photos printed." cümlesi ("Bu fotoğrafları bastırmam lazım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getting** yerine **to get** gelmeli: I need to get these photos printed.",
    },
    {
      id: "test-93-listen-1",
      subtopicId: "93-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They had their wedding filmed.",
      answer: "They had their wedding filmed.",
      acceptedAnswers: [
        "They had their wedding filmed.",
        "They had their wedding filmed",
      ],
      explanation:
        'Duyulan cümle: **They had their wedding filmed.** ("Düğünlerini video çektirdiler.")',
    },
    {
      id: "test-93-listen-2",
      subtopicId: "93-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We had the house painted last summer.",
      answer: "We had the house painted last summer.",
      acceptedAnswers: [
        "We had the house painted last summer.",
        "We had the house painted last summer",
      ],
      explanation:
        'Duyulan cümle: **We had the house painted last summer.** ("Geçen yaz evi boyattık.")',
    },
  ],
};
