import type { TopicContent } from "@/data/grammar/types";

export const topicContent38: TopicContent = {
  topicId: "38",
  level: "A2",
  title: "Zorunluluk ve Yasak",
  titleEng: "Obligation and Prohibition",
  titleEx: "Must / Mustn't / Have To / Has To",
  intro:
    "**\\Must\\** ve **\\have to\\** «-meli, zorunda» anlamı taşır. **\\Must\\** çoğunlukla konuşanın kendi hissettiği gerekliliği, **\\have to\\** ise kural ve koşullardan gelen zorunluluğu anlatır: **\\I must call my mother.\\**, **\\I have to wear a uniform.\\** **\\Mustn't\\** yasak bildirir: **\\You mustn't smoke here.\\** **\\Must\\** hiç çekimlenmez; **\\have to\\** ise **\\he / she / it\\** ile **\\has to\\** olur.",
  testIntro:
    "Bu test, **Zorunluluk ve Yasak** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "38-1",
        title: "Zorunluluk ve Yasak",
        titleEn: "Obligation and Prohibition",
        paragraphs: [
          "**\\Must\\** konuşan kişinin **güçlü gereklilik** bildirir: **\\You must wear a seat belt.\\** **\\Mustn't\\** **yasak**: **\\You mustn't smoke here.\\**",
          "**\\Have to\\** çoğu zaman **kural / durum** zorunluluğudur: **\\I have to work on Saturdays.\\** **\\She has to\\** tekil özne ile.",
          "Soru **\\Do you have to…?\\** — **\\Does she have to…?\\** **\\Must\\** ile genel soru A2'de daha az görülür; günlükte **\\have to\\** soruları yaygındır.",
          "**\\Mustn't\\** ile **\\don't have to\\** karışmaz: biri yasak, diğeri «şart değil» anlamına gelir (sonraki ders).",
        ],
        examplesTitle: "Zorunluluk ve yasak",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You \\must\\ show your ID.",
            tr: "Kimliğini göstermelisin.",
            note: "must",
          },
          {
            en: "Students \\mustn't\\ use phones.",
            tr: "Öğrenciler telefon kullanamaz.",
            note: "mustn't",
          },
          {
            en: "I \\have to\\ get up early.",
            tr: "Erken kalkmak zorundayım.",
            note: "have to",
          },
          {
            en: "Does he \\have to\\ pay?",
            tr: "Ödemek zorunda mı?",
            note: "have to — soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "38-mc-1",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Ödemek zorunda mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Does he has to pay?",
        "Does he having to pay?",
        "Students mustn't use phones.",
        "Does he have to pay?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Does he have to pay?** (have to — soru)",
    },
    {
      id: "38-mc-2",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Students mustn\'t use phones." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kimliğini göstermelisin.",
        "Ödemek zorunda mı?",
        "Erken kalkmak zorundayım.",
        "Öğrenciler telefon kullanamaz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Öğrenciler telefon kullanamaz.**",
      speakText: "Students mustn't use phones.",
    },
    {
      id: "38-mc-3",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ show your ID.** ("Kimliğini göstermelisin.")',
      options: ["musts", "does must", "must to", "must"],
      correctIndex: 3,
      explanation: "Doğru cevap **must**: You must show your ID. (must)",
      speakText: "You must show your ID.",
    },
    {
      id: "38-mc-4",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"You must show your ID." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken kalkmak zorundayım.",
        "Kimliğini göstermelisin.",
        "Ödemek zorunda mı?",
        "Öğrenciler telefon kullanamaz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Kimliğini göstermelisin.**",
      speakText: "You must show your ID.",
    },
    {
      id: "38-mc-5",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Does he have to pay?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Kimliğini göstermelisin.",
        "Ödemek zorunda mı?",
        "Öğrenciler telefon kullanamaz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ödemek zorunda mı?**",
      speakText: "Does he have to pay?",
    },
    {
      id: "38-mc-6",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Does he _____ pay?** ("Ödemek zorunda mı?")',
      options: ["has to", "is to", "having to", "have to"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **have to**: Does he have to pay? (have to — soru)",
      speakText: "Does he have to pay?",
    },
    {
      id: "38-mc-7",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"I have to get up early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kimliğini göstermelisin.",
        "Erken kalkmak zorundayım.",
        "Öğrenciler telefon kullanamaz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Erken kalkmak zorundayım.**",
      speakText: "I have to get up early.",
    },
    {
      id: "38-mc-8",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        '"Öğrenciler telefon kullanamaz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Students mustn't use phones.",
        "Students don't must use phones.",
        "You must show your ID.",
        "Students mustn't to use phones.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Students mustn't use phones.** (mustn't)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "38-fb-1",
      subtopicId: "38-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **Does he _____ pay?** ("Ödemek zorunda mı?")',
      answer: "have to",
      acceptedAnswers: ["have to"],
      explanation:
        "Doğru cevap **have to**: Does he have to pay? (have to — soru)",
      speakText: "Does he have to pay?",
    },
    {
      id: "38-fb-2",
      subtopicId: "38-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ show your ID.** ("Kimliğini göstermelisin.")',
      answer: "must",
      acceptedAnswers: ["must"],
      explanation: "Doğru cevap **must**: You must show your ID. (must)",
      speakText: "You must show your ID.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "38-tf-1",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"Students don\'t must use phones." cümlesi ("Öğrenciler telefon kullanamaz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't must** yerine **mustn't** gelmeli: Students mustn't use phones.",
    },
    {
      id: "38-tf-2",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"You musts show your ID." cümlesi ("Kimliğini göstermelisin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **musts** yerine **must** gelmeli: You must show your ID.",
    },
    {
      id: "38-tf-3",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"Does he have to pay?" cümlesi ("Ödemek zorunda mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Does he have to pay?** (have to — soru)",
      speakText: "Does he have to pay?",
    },
    {
      id: "38-tf-4",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"Students mustn\'t use phones." cümlesi ("Öğrenciler telefon kullanamaz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Students mustn't use phones.** (mustn't)",
      speakText: "Students mustn't use phones.",
    },
    {
      id: "38-tf-5",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"I have to get up early." cümlesi ("Erken kalkmak zorundayım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have to get up early.** (have to)",
      speakText: "I have to get up early.",
    },
    {
      id: "38-tf-6",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"Does he has to pay?" cümlesi ("Ödemek zorunda mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has to** yerine **have to** gelmeli: Does he have to pay?",
    },
  ],
  exercisesMatching: [
    {
      id: "38-match-1",
      subtopicId: "38-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Does he have to pay?",
          right: "Ödemek zorunda mı?",
        },
        {
          left: "You must show your ID.",
          right: "Kimliğini göstermelisin.",
        },
        {
          left: "I have to get up early.",
          right: "Erken kalkmak zorundayım.",
        },
        {
          left: "Students mustn't use phones.",
          right: "Öğrenciler telefon kullanamaz.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "38-listen-1",
      subtopicId: "38-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I have to get up early.",
      answer: "I have to get up early.",
      acceptedAnswers: [
        "I have to get up early.",
        "I have to get up early",
        "I've to get up early.",
        "I've to get up early",
      ],
      explanation:
        'Duyulan cümle: **I have to get up early.** ("Erken kalkmak zorundayım.")',
    },
    {
      id: "38-listen-2",
      subtopicId: "38-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Students mustn't use phones.",
      answer: "Students mustn't use phones.",
      acceptedAnswers: [
        "Students mustn't use phones.",
        "Students mustn't use phones",
        "Students must not use phones.",
        "Students must not use phones",
      ],
      explanation:
        'Duyulan cümle: **Students mustn\'t use phones.** ("Öğrenciler telefon kullanamaz.")',
    },
  ],
  test: [
    {
      id: "test-38-mc-1",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ get up early.** ("Erken kalkmak zorundayım.")',
      options: ["is to", "has to", "having to", "have to"],
      correctIndex: 3,
      explanation: "Doğru cevap **have to**: I have to get up early. (have to)",
      speakText: "I have to get up early.",
    },
    {
      id: "test-38-mc-2",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        '"Erken kalkmak zorundayım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I has to get up early.",
        "I have to get up early.",
        "I having to get up early.",
        "Students mustn't use phones.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I have to get up early.** (have to)",
    },
    {
      id: "test-38-mc-3",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        '"Kimliğini göstermelisin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Students mustn't use phones.",
        "You musts show your ID.",
        "You must show your ID.",
        "You must to show your ID.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **You must show your ID.** (must)",
    },
    {
      id: "test-38-mc-4",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Students _____ use phones.** ("Öğrenciler telefon kullanamaz.")',
      options: ["don't must", "mustn't", "doesn't must", "mustn't to"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **mustn't**: Students mustn't use phones. (mustn't)",
      speakText: "Students mustn't use phones.",
    },
    {
      id: "test-38-fb-1",
      subtopicId: "38-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ get up early.** ("Erken kalkmak zorundayım.")',
      answer: "have to",
      acceptedAnswers: ["have to"],
      explanation: "Doğru cevap **have to**: I have to get up early. (have to)",
      speakText: "I have to get up early.",
    },
    {
      id: "test-38-fb-2",
      subtopicId: "38-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Students _____ use phones.** ("Öğrenciler telefon kullanamaz.")',
      answer: "mustn't",
      acceptedAnswers: ["mustn't", "must not"],
      explanation:
        "Doğru cevap **mustn't**: Students mustn't use phones. (mustn't)",
      speakText: "Students mustn't use phones.",
    },
    {
      id: "test-38-tf-1",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"You must show your ID." cümlesi ("Kimliğini göstermelisin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You must show your ID.** (must)",
      speakText: "You must show your ID.",
    },
    {
      id: "test-38-tf-2",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"I has to get up early." cümlesi ("Erken kalkmak zorundayım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has to** yerine **have to** gelmeli: I have to get up early.",
    },
    {
      id: "test-38-listen-1",
      subtopicId: "38-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You must show your ID.",
      answer: "You must show your ID.",
      acceptedAnswers: ["You must show your ID.", "You must show your ID"],
      explanation:
        'Duyulan cümle: **You must show your ID.** ("Kimliğini göstermelisin.")',
    },
    {
      id: "test-38-listen-2",
      subtopicId: "38-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Does he have to pay?",
      answer: "Does he have to pay?",
      acceptedAnswers: ["Does he have to pay?", "Does he have to pay"],
      explanation:
        'Duyulan cümle: **Does he have to pay?** ("Ödemek zorunda mı?")',
    },
  ],
};
