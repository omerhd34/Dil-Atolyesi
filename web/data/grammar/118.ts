import type { TopicContent } from "@/data/grammar/types";

export const topicContent118: TopicContent = {
  topicId: "118",
  level: "B2",
  title: "İleri Ettirgen Yapılar",
  titleEng: "Advanced Causative Structures",
  titleEx: "Have / Get Something Done, Make / Let / Get",
  intro:
    "Ettirgen yapılar bir işi kimin yaptığını değil, kimin yaptırdığını öne çıkarır. **\\Have\\** görev vermeyi, **\\get\\** ikna etmeyi, **\\make\\** zorlamayı, **\\let\\** izin vermeyi anlatır. Kişiyle kullanıldığında **\\have / make / let\\** yalın fiil, **\\get\\** ise **\\to\\** alır: **\\I had him call you.\\**, **\\I got him to call you.\\** İş ön plandaysa **V3** gelir: **\\I got my car repaired.\\**",
  testIntro:
    "Bu test, **İleri Ettirgen Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **13 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (3), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "118-1",
        title: "İleri Ettirgen Yapılar",
        titleEn: "Advanced Causative Structures",
        paragraphs: [
          "**\\Get someone to do\\** ikna veya zorla: **\\I got him to admit the truth.\\**",
          "**\\Have someone do\\** (Amerikan) / **\\have something done\\** (hizmet).",
          "**\\Make\\** zorunluluk, **\\let\\** izin, **\\get\\** «ikna ederek yaptırma».",
          "Aynı olayı üç farklı fiille ifade etmeyi dene.",
        ],
        examplesTitle: "İleri ettirgen",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\got\\ him \\to confess\\.",
            tr: "İtiraf etmesini sağladım.",
            note: "get to do",
          },
          {
            en: "She \\had\\ her assistant \\type\\ the letter.",
            tr: "Asistanına mektubu yazdırdı.",
            note: "have + do (AE)",
          },
          {
            en: "We \\had the roof repaired\\.",
            tr: "Çatıyı tamir ettirdik.",
            note: "have + V3",
          },
          {
            en: "They \\made\\ him \\sign\\ the contract.",
            tr: "Sözleşmeyi imzalamaya zorladılar.",
            note: "make",
          },
          {
            en: "My parents \\let\\ me \\stay\\ out late.",
            tr: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
            note: "let",
          },
          {
            en: "He \\got\\ his car \\washed\\.",
            tr: "Arabasını yıkattı.",
            note: "get + washed",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "118-mc-1",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"We had the roof repaired." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çatıyı tamir ettirdik.",
        "Asistanına mektubu yazdırdı.",
        "Sözleşmeyi imzalamaya zorladılar.",
        "İtiraf etmesini sağladım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Çatıyı tamir ettirdik.**",
      speakText: "We had the roof repaired.",
    },
    {
      id: "118-mc-2",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"My parents let me stay out late." ifadesinin Türkçesi hangisidir?',
      options: [
        "İtiraf etmesini sağladım.",
        "Sözleşmeyi imzalamaya zorladılar.",
        "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        "Çatıyı tamir ettirdik.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Ailem geç saate kadar dışarıda kalmama izin verdi.**",
      speakText: "My parents let me stay out late.",
    },
    {
      id: "118-mc-3",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"She had her assistant type the letter." ifadesinin Türkçesi hangisidir?',
      options: [
        "Arabasını yıkattı.",
        "Asistanına mektubu yazdırdı.",
        "İtiraf etmesini sağladım.",
        "Ailem geç saate kadar dışarıda kalmama izin verdi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Asistanına mektubu yazdırdı.**",
      speakText: "She had her assistant type the letter.",
    },
    {
      id: "118-mc-4",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"Asistanına mektubu yazdırdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has her assistant type the letter.",
        "She have her assistant type the letter.",
        "She had her assistant type the letter.",
        "He got his car washed.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She had her assistant type the letter.** (have + do (AE))",
    },
    {
      id: "118-mc-5",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"İtiraf etmesini sağladım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "My parents let me stay out late.",
        "I getted him to confess.",
        "I getting him to confess.",
        "I got him to confess.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I got him to confess.** (get to do)",
    },
    {
      id: "118-mc-6",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ him to confess.** ("İtiraf etmesini sağladım.")',
      options: ["get", "got", "getted", "getting"],
      correctIndex: 1,
      explanation: "Doğru cevap **got**: I got him to confess. (get to do)",
      speakText: "I got him to confess.",
    },
    {
      id: "118-mc-7",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"I got him to confess." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sözleşmeyi imzalamaya zorladılar.",
        "Arabasını yıkattı.",
        "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        "İtiraf etmesini sağladım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İtiraf etmesini sağladım.**",
      speakText: "I got him to confess.",
    },
    {
      id: "118-mc-8",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ her assistant type the letter.** ("Asistanına mektubu yazdırdı.")',
      options: ["having", "had", "have", "has"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had**: She had her assistant type the letter. (have + do (AE))",
      speakText: "She had her assistant type the letter.",
    },
    {
      id: "118-mc-9",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"They made him sign the contract." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çatıyı tamir ettirdik.",
        "Asistanına mektubu yazdırdı.",
        "Sözleşmeyi imzalamaya zorladılar.",
        "Ailem geç saate kadar dışarıda kalmama izin verdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sözleşmeyi imzalamaya zorladılar.**",
      speakText: "They made him sign the contract.",
    },
    {
      id: "118-mc-10",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"He got his car washed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çatıyı tamir ettirdik.",
        "Sözleşmeyi imzalamaya zorladılar.",
        "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        "Arabasını yıkattı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Arabasını yıkattı.**",
      speakText: "He got his car washed.",
    },
    {
      id: "118-mc-11",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmeyi imzalamaya zorladılar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They maked him sign the contract.",
        "They made him sign the contract.",
        "She had her assistant type the letter.",
        "They making him sign the contract.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **They made him sign the contract.** (make)",
    },
    {
      id: "118-mc-12",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        '"Çatıyı tamir ettirdik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "My parents let me stay out late.",
        "We had the roof repairing.",
        "We had the roof repaired.",
        "We had the roof repair.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **We had the roof repaired.** (have + V3)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "118-fb-1",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ her assistant type the letter.** ("Asistanına mektubu yazdırdı.")',
      answer: "had",
      acceptedAnswers: ["had"],
      explanation:
        "Doğru cevap **had**: She had her assistant type the letter. (have + do (AE))",
      speakText: "She had her assistant type the letter.",
    },
    {
      id: "118-fb-2",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I got him _____.** ("İtiraf etmesini sağladım.")',
      answer: "to confess",
      acceptedAnswers: ["to confess"],
      explanation:
        "Doğru cevap **to confess**: I got him to confess. (get to do)",
      speakText: "I got him to confess.",
    },
    {
      id: "118-fb-3",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **My parents let me _____ out late.** ("Ailem geç saate kadar dışarıda kalmama izin verdi.")',
      answer: "stay",
      acceptedAnswers: ["stay"],
      explanation:
        "Doğru cevap **stay**: My parents let me stay out late. (let)",
      speakText: "My parents let me stay out late.",
    },
    {
      id: "118-fb-4",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He got his car _____ (wash).** ("Arabasını yıkattı.")',
      answer: "washed",
      acceptedAnswers: ["washed"],
      explanation:
        "Doğru cevap **washed**: He got his car washed. (get + washed)",
      speakText: "He got his car washed.",
    },
    {
      id: "118-fb-5",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They made him _____ the contract.** ("Sözleşmeyi imzalamaya zorladılar.")',
      answer: "sign",
      acceptedAnswers: ["sign"],
      explanation:
        "Doğru cevap **sign**: They made him sign the contract. (make)",
      speakText: "They made him sign the contract.",
    },
    {
      id: "118-fb-6",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She had her assistant _____ the letter.** ("Asistanına mektubu yazdırdı.")',
      answer: "type",
      acceptedAnswers: ["type"],
      explanation:
        "Doğru cevap **type**: She had her assistant type the letter. (have + do (AE))",
      speakText: "She had her assistant type the letter.",
    },
    {
      id: "118-fb-7",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (get) his car washed.** ("Arabasını yıkattı.")',
      answer: "got",
      acceptedAnswers: ["got"],
      explanation: "Doğru cevap **got**: He got his car washed. (get + washed)",
      speakText: "He got his car washed.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "118-tf-1",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"She has her assistant type the letter." cümlesi ("Asistanına mektubu yazdırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **had** gelmeli: She had her assistant type the letter.",
    },
    {
      id: "118-tf-2",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"He got his car washed." cümlesi ("Arabasını yıkattı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He got his car washed.** (get + washed)",
      speakText: "He got his car washed.",
    },
    {
      id: "118-tf-3",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"I getted him to confess." cümlesi ("İtiraf etmesini sağladım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted** yerine **got** gelmeli: I got him to confess.",
    },
    {
      id: "118-tf-4",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"My parents let me stay out late." cümlesi ("Ailem geç saate kadar dışarıda kalmama izin verdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **My parents let me stay out late.** (let)",
      speakText: "My parents let me stay out late.",
    },
    {
      id: "118-tf-5",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"They made him sign the contract." cümlesi ("Sözleşmeyi imzalamaya zorladılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They made him sign the contract.** (make)",
      speakText: "They made him sign the contract.",
    },
    {
      id: "118-tf-6",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"I got him to confess." cümlesi ("İtiraf etmesini sağladım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I got him to confess.** (get to do)",
      speakText: "I got him to confess.",
    },
    {
      id: "118-tf-7",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"We had the roof repairing." cümlesi ("Çatıyı tamir ettirdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had the roof repairing** yerine **had the roof repaired** gelmeli: We had the roof repaired.",
    },
    {
      id: "118-tf-8",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"They maked him sign the contract." cümlesi ("Sözleşmeyi imzalamaya zorladılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **maked** yerine **made** gelmeli: They made him sign the contract.",
    },
  ],
  exercisesMatching: [
    {
      id: "118-match-1",
      subtopicId: "118-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
      ],
    },
    {
      id: "118-match-2",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
      ],
    },
    {
      id: "118-match-3",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
      ],
    },
    {
      id: "118-match-4",
      subtopicId: "118-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
      ],
    },
    {
      id: "118-match-5",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
      ],
    },
    {
      id: "118-match-6",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
      ],
    },
    {
      id: "118-match-7",
      subtopicId: "118-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
      ],
    },
    {
      id: "118-match-8",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
      ],
    },
    {
      id: "118-match-9",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
      ],
    },
    {
      id: "118-match-10",
      subtopicId: "118-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
      ],
    },
    {
      id: "118-match-11",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
      ],
    },
    {
      id: "118-match-12",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
      ],
    },
    {
      id: "118-match-13",
      subtopicId: "118-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "He got his car washed.",
          right: "Arabasını yıkattı.",
        },
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
      ],
    },
    {
      id: "118-match-14",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I got him to confess.",
          right: "İtiraf etmesini sağladım.",
        },
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
      ],
    },
    {
      id: "118-match-15",
      subtopicId: "118-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They made him sign the contract.",
          right: "Sözleşmeyi imzalamaya zorladılar.",
        },
        {
          left: "We had the roof repaired.",
          right: "Çatıyı tamir ettirdik.",
        },
        {
          left: "She had her assistant type the letter.",
          right: "Asistanına mektubu yazdırdı.",
        },
        {
          left: "My parents let me stay out late.",
          right: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "118-cw-1",
      subtopicId: "118-1",
      type: "crossword",
      rows: 8,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She _____ her assistant type the letter. ("Asistanına mektubu yazdırdı.")',
          answer: "HAD",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'My parents _____ me stay out late. ("Ailem geç saate kadar dışarıda kalmama izin verdi.")',
          answer: "LET",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'They made him _____ the contract. ("Sözleşmeyi imzalamaya zorladılar.")',
          answer: "SIGN",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She had her assistant _____ the letter. ("Asistanına mektubu yazdırdı.")',
          answer: "TYPE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'He got his car _____ (wash). ("Arabasını yıkattı.")',
          answer: "WASHED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'They _____ (make) him sign the contract. ("Sözleşmeyi imzalamaya zorladılar.")',
          answer: "MADE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'I _____ (get) him to confess. ("İtiraf etmesini sağladım.")',
          answer: "GOT",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'My parents let me _____ out late. ("Ailem geç saate kadar dışarıda kalmama izin verdi.")',
          answer: "STAY",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "118-listen-1",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "My parents let me stay out late.",
      answer: "My parents let me stay out late.",
      acceptedAnswers: [
        "My parents let me stay out late.",
        "My parents let me stay out late",
      ],
      explanation:
        'Duyulan cümle: **My parents let me stay out late.** ("Ailem geç saate kadar dışarıda kalmama izin verdi.")',
    },
    {
      id: "118-listen-2",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I got him to confess.",
      answer: "I got him to confess.",
      acceptedAnswers: ["I got him to confess.", "I got him to confess"],
      explanation:
        'Duyulan cümle: **I got him to confess.** ("İtiraf etmesini sağladım.")',
    },
    {
      id: "118-listen-3",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We had the roof repaired.",
      answer: "We had the roof repaired.",
      acceptedAnswers: [
        "We had the roof repaired.",
        "We had the roof repaired",
      ],
      explanation:
        'Duyulan cümle: **We had the roof repaired.** ("Çatıyı tamir ettirdik.")',
    },
    {
      id: "118-listen-4",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She had her assistant type the letter.",
      answer: "She had her assistant type the letter.",
      acceptedAnswers: [
        "She had her assistant type the letter.",
        "She had her assistant type the letter",
      ],
      explanation:
        'Duyulan cümle: **She had her assistant type the letter.** ("Asistanına mektubu yazdırdı.")',
    },
  ],
  test: [
    {
      id: "test-118-mc-1",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ him sign the contract.** ("Sözleşmeyi imzalamaya zorladılar.")',
      options: ["make", "making", "maked", "made"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **made**: They made him sign the contract. (make)",
      speakText: "They made him sign the contract.",
    },
    {
      id: "test-118-mc-2",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ his car washed.** ("Arabasını yıkattı.")',
      options: ["get", "got", "getted", "getting"],
      correctIndex: 1,
      explanation: "Doğru cevap **got**: He got his car washed. (get + washed)",
      speakText: "He got his car washed.",
    },
    {
      id: "test-118-mc-3",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He got his car _____.** ("Arabasını yıkattı.")',
      options: ["wash", "washed", "washing"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **washed**: He got his car washed. (get + washed)",
      speakText: "He got his car washed.",
    },
    {
      id: "test-118-mc-4",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____.** ("Çatıyı tamir ettirdik.")',
      options: [
        "had the roof repaired",
        "had the roof repairing",
        "had the roof repair",
        "has the roof repaired",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **had the roof repaired**: We had the roof repaired. (have + V3)",
      speakText: "We had the roof repaired.",
    },
    {
      id: "test-118-mc-5",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"Arabasını yıkattı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He got his car wash.",
        "He getting his car washed.",
        "He got his car washing.",
        "He got his car washed.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **He got his car washed.** (get + washed)",
    },
    {
      id: "test-118-fb-1",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (get) him to confess.** ("İtiraf etmesini sağladım.")',
      answer: "got",
      acceptedAnswers: ["got"],
      explanation: "Doğru cevap **got**: I got him to confess. (get to do)",
      speakText: "I got him to confess.",
    },
    {
      id: "test-118-fb-2",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (make) him sign the contract.** ("Sözleşmeyi imzalamaya zorladılar.")',
      answer: "made",
      acceptedAnswers: ["made"],
      explanation:
        "Doğru cevap **made**: They made him sign the contract. (make)",
      speakText: "They made him sign the contract.",
    },
    {
      id: "test-118-fb-3",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **My parents _____ me stay out late.** ("Ailem geç saate kadar dışarıda kalmama izin verdi.")',
      answer: "let",
      acceptedAnswers: ["let"],
      explanation:
        "Doğru cevap **let**: My parents let me stay out late. (let)",
      speakText: "My parents let me stay out late.",
    },
    {
      id: "test-118-tf-1",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"He getted his car washed." cümlesi ("Arabasını yıkattı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted** yerine **got** gelmeli: He got his car washed.",
    },
    {
      id: "test-118-tf-2",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"She had her assistant type the letter." cümlesi ("Asistanına mektubu yazdırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She had her assistant type the letter.** (have + do (AE))",
      speakText: "She had her assistant type the letter.",
    },
    {
      id: "test-118-tf-3",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"We had the roof repaired." cümlesi ("Çatıyı tamir ettirdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We had the roof repaired.** (have + V3)",
      speakText: "We had the roof repaired.",
    },
    {
      id: "test-118-listen-1",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He got his car washed.",
      answer: "He got his car washed.",
      acceptedAnswers: ["He got his car washed.", "He got his car washed"],
      explanation:
        'Duyulan cümle: **He got his car washed.** ("Arabasını yıkattı.")',
    },
    {
      id: "test-118-listen-2",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They made him sign the contract.",
      answer: "They made him sign the contract.",
      acceptedAnswers: [
        "They made him sign the contract.",
        "They made him sign the contract",
      ],
      explanation:
        'Duyulan cümle: **They made him sign the contract.** ("Sözleşmeyi imzalamaya zorladılar.")',
    },
  ],
};
