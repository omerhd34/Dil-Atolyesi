import type { TopicContent } from "@/data/grammar/types";

export const topicContent120: TopicContent = {
  topicId: "120",
  level: "B2",
  title: "Kısaltılmış İlgi Cümlecikleri",
  titleEng: "Reduced Relative Clauses",
  titleEx: "V-ing, V3, Standing, Written",
  intro:
    "İlgi zamiri ve **\\be\\** fiili atıldığında ilgi cümleciği kısalır, anlam aynı kalır. Etken anlam **\\-ing\\** ile, edilgen anlam **V3** ile gösterilir: **\\the man who is standing there\\** ifadesi **\\the man standing there\\**, **\\the book which was written in 1950\\** ifadesi **\\the book written in 1950\\** olur. Türkçedeki «orada duran adam» ve «1950'de yazılan kitap» ifadelerine çok benzeyen bu yapı, yazıyı sadeleştirir.",
  testIntro:
    "Bu test, **Kısaltılmış İlgi Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "120-1",
        title: "Kısaltılmış İlgi Cümlecikleri",
        titleEn: "Reduced Relative Clauses",
        paragraphs: [
          "Tam ilgi: **\\The man who is standing there…\\** Kısaltma: **\\The man standing there…\\** (= **\\who is\\** atılır)",
          "Pasif: **\\The letter written in French…\\** (= **\\which was written\\**)",
          "**\\Having finished\\** önce tamamlanan eylem: **\\Having finished dinner, we left.\\**",
          "Tam ve kısaltılmış ilgi cümlecik çifti yaz.",
        ],
        examplesTitle: "Kısaltılmış ilgi cümlecikleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The woman \\standing\\ by the door is my aunt.",
            tr: "Kapıda duran kadın teyzem.",
            note: "V-ing (aktif)",
          },
          {
            en: "The documents \\written\\ in 1990 are lost.",
            tr: "1990'da yazılan belgeler kayıp.",
            note: "V3 (pasif)",
          },
          {
            en: "Anyone \\wanting\\ more information should call.",
            tr: "Daha fazla bilgi isteyen aramalı.",
            note: "wanting",
          },
          {
            en: "\\Having signed\\ the contract, they celebrated.",
            tr: "Sözleşmeyi imzaladıktan sonra kutladılar.",
            note: "Having + V3",
          },
          {
            en: "The cake \\made\\ yesterday was delicious.",
            tr: "Dün yapılan kek lezzetliydi.",
            note: "pasif kısaltma",
          },
          {
            en: "Students \\studying\\ abroad need visas.",
            tr: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
            note: "studying",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "120-mc-1",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"Students studying abroad need visas." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        "Kapıda duran kadın teyzem.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "1990'da yazılan belgeler kayıp.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Yurtdışında okuyan öğrencilerin vizesi gerekir.**",
      speakText: "Students studying abroad need visas.",
    },
    {
      id: "120-mc-2",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"The woman standing by the door is my aunt." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha fazla bilgi isteyen aramalı.",
        "Kapıda duran kadın teyzem.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "1990'da yazılan belgeler kayıp.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Kapıda duran kadın teyzem.**",
      speakText: "The woman standing by the door is my aunt.",
    },
    {
      id: "120-mc-3",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"Anyone wanting more information should call." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        "Daha fazla bilgi isteyen aramalı.",
        "Kapıda duran kadın teyzem.",
        "Dün yapılan kek lezzetliydi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Daha fazla bilgi isteyen aramalı.**",
      speakText: "Anyone wanting more information should call.",
    },
    {
      id: "120-mc-4",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"The documents written in 1990 are lost." ifadesinin Türkçesi hangisidir?',
      options: [
        "1990'da yazılan belgeler kayıp.",
        "Daha fazla bilgi isteyen aramalı.",
        "Kapıda duran kadın teyzem.",
        "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **1990'da yazılan belgeler kayıp.**",
      speakText: "The documents written in 1990 are lost.",
    },
    {
      id: "120-mc-5",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"The cake made yesterday was delicious." ifadesinin Türkçesi hangisidir?',
      options: [
        "1990'da yazılan belgeler kayıp.",
        "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        "Daha fazla bilgi isteyen aramalı.",
        "Dün yapılan kek lezzetliydi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Dün yapılan kek lezzetliydi.**",
      speakText: "The cake made yesterday was delicious.",
    },
    {
      id: "120-mc-6",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha fazla bilgi isteyen aramalı.",
        "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Dün yapılan kek lezzetliydi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Sözleşmeyi imzaladıktan sonra kutladılar.**",
      speakText: "Having signed the contract, they celebrated.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "120-fb-1",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Students _____ (study) abroad need visas.** ("Yurtdışında okuyan öğrencilerin vizesi gerekir.")',
      answer: "studying",
      acceptedAnswers: ["studying"],
      explanation:
        "Doğru cevap **studying**: Students studying abroad need visas. (studying)",
      speakText: "Students studying abroad need visas.",
    },
    {
      id: "120-fb-2",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the contract, they celebrated.** ("Sözleşmeyi imzaladıktan sonra kutladılar.")',
      answer: "Having signed",
      acceptedAnswers: ["Having signed"],
      explanation:
        "Doğru cevap **Having signed**: Having signed the contract, they celebrated. (Having + V3)",
      speakText: "Having signed the contract, they celebrated.",
    },
    {
      id: "120-fb-3",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Anyone _____ (want) more information should call.** ("Daha fazla bilgi isteyen aramalı.")',
      answer: "wanting",
      acceptedAnswers: ["wanting"],
      explanation:
        "Doğru cevap **wanting**: Anyone wanting more information should call. (wanting)",
      speakText: "Anyone wanting more information should call.",
    },
    {
      id: "120-fb-4",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The documents _____ (write) in 1990 are lost.** ("1990\'da yazılan belgeler kayıp.")',
      answer: "written",
      acceptedAnswers: ["written"],
      explanation:
        "Doğru cevap **written**: The documents written in 1990 are lost. (V3 (pasif))",
      speakText: "The documents written in 1990 are lost.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "120-tf-1",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"The documents written in 1990 are lost." cümlesi ("1990\'da yazılan belgeler kayıp.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The documents written in 1990 are lost.** (V3 (pasif))",
      speakText: "The documents written in 1990 are lost.",
    },
    {
      id: "120-tf-2",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"Anyone wanting more information should call." cümlesi ("Daha fazla bilgi isteyen aramalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Anyone wanting more information should call.** (wanting)",
      speakText: "Anyone wanting more information should call.",
    },
    {
      id: "120-tf-3",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"Students studying abroad need visas." cümlesi ("Yurtdışında okuyan öğrencilerin vizesi gerekir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Students studying abroad need visas.** (studying)",
      speakText: "Students studying abroad need visas.",
    },
    {
      id: "120-tf-4",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"The cake maked yesterday was delicious." cümlesi ("Dün yapılan kek lezzetliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **maked** yerine **made** gelmeli: The cake made yesterday was delicious.",
    },
    {
      id: "120-tf-5",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." cümlesi ("Sözleşmeyi imzaladıktan sonra kutladılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Having signed the contract, they celebrated.** (Having + V3)",
      speakText: "Having signed the contract, they celebrated.",
    },
  ],
  exercisesMatching: [
    {
      id: "120-match-1",
      subtopicId: "120-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
      ],
    },
    {
      id: "120-match-2",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
      ],
    },
    {
      id: "120-match-3",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
      ],
    },
    {
      id: "120-match-4",
      subtopicId: "120-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
      ],
    },
    {
      id: "120-match-5",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
      ],
    },
    {
      id: "120-match-6",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
      ],
    },
    {
      id: "120-match-7",
      subtopicId: "120-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
      ],
    },
    {
      id: "120-match-8",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
      ],
    },
    {
      id: "120-match-9",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
      ],
    },
    {
      id: "120-match-10",
      subtopicId: "120-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
      ],
    },
    {
      id: "120-match-11",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
      ],
    },
    {
      id: "120-match-12",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
      ],
    },
    {
      id: "120-match-13",
      subtopicId: "120-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
      ],
    },
    {
      id: "120-match-14",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The cake made yesterday was delicious.",
          right: "Dün yapılan kek lezzetliydi.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
      ],
    },
    {
      id: "120-match-15",
      subtopicId: "120-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Students studying abroad need visas.",
          right: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
        },
        {
          left: "Anyone wanting more information should call.",
          right: "Daha fazla bilgi isteyen aramalı.",
        },
        {
          left: "The woman standing by the door is my aunt.",
          right: "Kapıda duran kadın teyzem.",
        },
        {
          left: "The documents written in 1990 are lost.",
          right: "1990'da yazılan belgeler kayıp.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "120-cw-1",
      subtopicId: "120-1",
      type: "crossword",
      rows: 5,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The cake _____ (make) yesterday was delicious. ("Dün yapılan kek lezzetliydi.")',
          answer: "MADE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Anyone _____ (want) more information should call. ("Daha fazla bilgi isteyen aramalı.")',
          answer: "WANTING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The woman _____ (stand) by the door is my aunt. ("Kapıda duran kadın teyzem.")',
          answer: "STANDING",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Students _____ (study) abroad need visas. ("Yurtdışında okuyan öğrencilerin vizesi gerekir.")',
          answer: "STUDYING",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'The documents _____ (write) in 1990 are lost. ("1990\'da yazılan belgeler kayıp.")',
          answer: "WRITTEN",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "120-listen-1",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Anyone wanting more information should call.",
      answer: "Anyone wanting more information should call.",
      acceptedAnswers: [
        "Anyone wanting more information should call.",
        "Anyone wanting more information should call",
      ],
      explanation:
        'Duyulan cümle: **Anyone wanting more information should call.** ("Daha fazla bilgi isteyen aramalı.")',
    },
    {
      id: "120-listen-2",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        'Duyulan cümle: **Having signed the contract, they celebrated.** ("Sözleşmeyi imzaladıktan sonra kutladılar.")',
    },
    {
      id: "120-listen-3",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Students studying abroad need visas.",
      answer: "Students studying abroad need visas.",
      acceptedAnswers: [
        "Students studying abroad need visas.",
        "Students studying abroad need visas",
      ],
      explanation:
        'Duyulan cümle: **Students studying abroad need visas.** ("Yurtdışında okuyan öğrencilerin vizesi gerekir.")',
    },
    {
      id: "120-listen-4",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The woman standing by the door is my aunt.",
      answer: "The woman standing by the door is my aunt.",
      acceptedAnswers: [
        "The woman standing by the door is my aunt.",
        "The woman standing by the door is my aunt",
      ],
      explanation:
        'Duyulan cümle: **The woman standing by the door is my aunt.** ("Kapıda duran kadın teyzem.")',
    },
  ],
  test: [
    {
      id: "test-120-mc-1",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The cake _____ yesterday was delicious.** ("Dün yapılan kek lezzetliydi.")',
      options: ["maked", "make", "making", "made"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **made**: The cake made yesterday was delicious. (pasif kısaltma)",
      speakText: "The cake made yesterday was delicious.",
    },
    {
      id: "test-120-mc-2",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"Dün yapılan kek lezzetliydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The cake maked yesterday was delicious.",
        "The woman standing by the door is my aunt.",
        "The cake made yesterday was delicious.",
        "The cake making yesterday was delicious.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The cake made yesterday was delicious.** (pasif kısaltma)",
    },
    {
      id: "test-120-fb-1",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The woman _____ (stand) by the door is my aunt.** ("Kapıda duran kadın teyzem.")',
      answer: "standing",
      acceptedAnswers: ["standing"],
      explanation:
        "Doğru cevap **standing**: The woman standing by the door is my aunt. (V-ing (aktif))",
      speakText: "The woman standing by the door is my aunt.",
    },
    {
      id: "test-120-fb-2",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The cake _____ (make) yesterday was delicious.** ("Dün yapılan kek lezzetliydi.")',
      answer: "made",
      acceptedAnswers: ["made"],
      explanation:
        "Doğru cevap **made**: The cake made yesterday was delicious. (pasif kısaltma)",
      speakText: "The cake made yesterday was delicious.",
    },
    {
      id: "test-120-tf-1",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"The cake made yesterday was delicious." cümlesi ("Dün yapılan kek lezzetliydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The cake made yesterday was delicious.** (pasif kısaltma)",
      speakText: "The cake made yesterday was delicious.",
    },
    {
      id: "test-120-tf-2",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"The woman standing by the door is my aunt." cümlesi ("Kapıda duran kadın teyzem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The woman standing by the door is my aunt.** (V-ing (aktif))",
      speakText: "The woman standing by the door is my aunt.",
    },
    {
      id: "test-120-listen-1",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The cake made yesterday was delicious.",
      answer: "The cake made yesterday was delicious.",
      acceptedAnswers: [
        "The cake made yesterday was delicious.",
        "The cake made yesterday was delicious",
      ],
      explanation:
        'Duyulan cümle: **The cake made yesterday was delicious.** ("Dün yapılan kek lezzetliydi.")',
    },
    {
      id: "test-120-listen-2",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The documents written in 1990 are lost.",
      answer: "The documents written in 1990 are lost.",
      acceptedAnswers: [
        "The documents written in 1990 are lost.",
        "The documents written in 1990 are lost",
      ],
      explanation:
        'Duyulan cümle: **The documents written in 1990 are lost.** ("1990\'da yazılan belgeler kayıp.")',
    },
  ],
};
