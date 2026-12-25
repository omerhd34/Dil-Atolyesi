import type { TopicContent } from "@/data/grammar/types";

export const topicContent86: TopicContent = {
  topicId: "86",
  level: "B1",
  title: "Tanımlayıcı İlgi Cümlecikleri",
  titleEng: "Defining Relative Clauses",
  titleEx: "Who, Which, That, Defining",
  intro:
    "Tanımlayıcı ilgi cümlecikleri hangi kişi ya da nesneden söz edildiğini belirler; çıkarılırsa cümle eksik kalır: **\\The book that you lent me was great.\\** (Bana ödünç verdiğin kitap.) Kişiler için **\\who / that\\**, nesneler için **\\which / that\\** kullanılır ve virgül konmaz. İlgi zamiri cümleciğin nesnesiyse atılabilir: **\\the book you lent me\\**. Öznesiyse mutlaka söylenir.",
  testIntro:
    "Bu test, **Tanımlayıcı İlgi Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "86-1",
        title: "Tanımlayıcı İlgi Cümlecikleri",
        titleEn: "Defining Relative Clauses",
        paragraphs: [
          "Tanımlayıcı ilgi cümleciği ismi **ayırt etmek** için kullanılır; virgül yok: **\\The woman who lives next door is a doctor.\\**",
          "İnsan → **\\who\\** / **\\that\\**; nesne → **\\which\\** / **\\that\\**. **\\That\\** tanımlayıcıda insanda da kullanılabilir.",
          "İlgi cümleciğinde özne rolünde **\\who/which\\** varken fiil çekilir; nesne rolünde zamir düşebilir: **\\The book (that) I bought…\\**",
          "En az iki ismi **\\who\\** ve **\\which\\** ile tanımlayan cümle yaz.",
        ],
        examplesTitle: "Tanımlayıcı ilgi cümlecikleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The man \\who called\\ you is my uncle.",
            tr: "Seni arayan adam amcam.",
            note: "who (özne)",
          },
          {
            en: "The car \\that\\ I \\bought\\ is red.",
            tr: "Aldığım araba kırmızı.",
            note: "that + nesne",
          },
          {
            en: "Students \\who study\\ hard usually succeed.",
            tr: "Çok çalışan öğrenciler genelde başarılı olur.",
            note: "who",
          },
          {
            en: "This is the house \\which\\ \\was built\\ in 1950.",
            tr: "Bu, 1950'de inşa edilen ev.",
            note: "which + passive",
          },
          {
            en: "The film \\that\\ we \\saw\\ was boring.",
            tr: "İzlediğimiz film sıkıcıydı.",
            note: "that (nesne)",
          },
          {
            en: "Anyone \\who wants\\ help can ask.",
            tr: "Yardım isteyen herkes sorabilir.",
            note: "anyone who",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "86-mc-1",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Seni arayan adam amcam." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The man who calling you is my uncle.",
        "The car that I bought is red.",
        "The man who call you is my uncle.",
        "The man who called you is my uncle.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The man who called you is my uncle.** (who (özne))",
    },
    {
      id: "86-mc-2",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Students _____ hard usually succeed.** ("Çok çalışan öğrenciler genelde başarılı olur.")',
      options: ["what study", "who study", "which study"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **who study**: Students who study hard usually succeed. (who)",
      speakText: "Students who study hard usually succeed.",
    },
    {
      id: "86-mc-3",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"The man who called you is my uncle." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım isteyen herkes sorabilir.",
        "Seni arayan adam amcam.",
        "Aldığım araba kırmızı.",
        "Çok çalışan öğrenciler genelde başarılı olur.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Seni arayan adam amcam.**",
      speakText: "The man who called you is my uncle.",
    },
    {
      id: "86-mc-4",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Çok çalışan öğrenciler genelde başarılı olur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Students which study hard usually succeed.",
        "Anyone who wants help can ask.",
        "Students who study hard usually succeed.",
        "Students what study hard usually succeed.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Students who study hard usually succeed.** (who)",
    },
    {
      id: "86-mc-5",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The car that I _____ is red.** ("Aldığım araba kırmızı.")',
      options: ["buyed", "buy", "bought", "buying"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **bought**: The car that I bought is red. (that + nesne)",
      speakText: "The car that I bought is red.",
    },
    {
      id: "86-mc-6",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The man _____ you is my uncle.** ("Seni arayan adam amcam.")',
      options: ["who called", "which called", "who call", "who calling"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **who called**: The man who called you is my uncle. (who (özne))",
      speakText: "The man who called you is my uncle.",
    },
    {
      id: "86-mc-7",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Yardım isteyen herkes sorabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Students who study hard usually succeed.",
        "Anyone who want help can ask.",
        "Anyone who wanting help can ask.",
        "Anyone who wants help can ask.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Anyone who wants help can ask.** (anyone who)",
    },
    {
      id: "86-mc-8",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"This is the house which was built in 1950." ifadesinin Türkçesi hangisidir?',
      options: [
        "İzlediğimiz film sıkıcıydı.",
        "Seni arayan adam amcam.",
        "Çok çalışan öğrenciler genelde başarılı olur.",
        "Bu, 1950'de inşa edilen ev.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bu, 1950'de inşa edilen ev.**",
      speakText: "This is the house which was built in 1950.",
    },
    {
      id: "86-mc-9",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Students who study hard usually succeed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu, 1950'de inşa edilen ev.",
        "Aldığım araba kırmızı.",
        "İzlediğimiz film sıkıcıydı.",
        "Çok çalışan öğrenciler genelde başarılı olur.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Çok çalışan öğrenciler genelde başarılı olur.**",
      speakText: "Students who study hard usually succeed.",
    },
    {
      id: "86-mc-10",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt: '"The car that I bought is red." ifadesinin Türkçesi hangisidir?',
      options: [
        "Aldığım araba kırmızı.",
        "Bu, 1950'de inşa edilen ev.",
        "Seni arayan adam amcam.",
        "Çok çalışan öğrenciler genelde başarılı olur.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Aldığım araba kırmızı.**",
      speakText: "The car that I bought is red.",
    },
    {
      id: "86-mc-11",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Aldığım araba kırmızı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The car that I bought is red.",
        "The car what I bought is red.",
        "The car that I buyed is red.",
        "The car that I buying is red.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **The car that I bought is red.** (that + nesne)",
    },
    {
      id: "86-mc-12",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"The film that we saw was boring." ifadesinin Türkçesi hangisidir?',
      options: [
        "Aldığım araba kırmızı.",
        "İzlediğimiz film sıkıcıydı.",
        "Seni arayan adam amcam.",
        "Bu, 1950'de inşa edilen ev.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İzlediğimiz film sıkıcıydı.**",
      speakText: "The film that we saw was boring.",
    },
    {
      id: "86-mc-13",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Anyone who wants help can ask." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım isteyen herkes sorabilir.",
        "Çok çalışan öğrenciler genelde başarılı olur.",
        "Aldığım araba kırmızı.",
        "Seni arayan adam amcam.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yardım isteyen herkes sorabilir.**",
      speakText: "Anyone who wants help can ask.",
    },
    {
      id: "86-mc-14",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The car _____ I bought is red.** ("Aldığım araba kırmızı.")',
      options: ["what", "that"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **that**: The car that I bought is red. (that + nesne)",
      speakText: "The car that I bought is red.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "86-fb-1",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The car _____ I bought is red.** ("Aldığım araba kırmızı.")',
      answer: "that",
      acceptedAnswers: ["that"],
      explanation:
        "Doğru cevap **that**: The car that I bought is red. (that + nesne)",
      speakText: "The car that I bought is red.",
    },
    {
      id: "86-fb-2",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Students _____ (study) hard usually succeed.** ("Çok çalışan öğrenciler genelde başarılı olur.")',
      answer: "who study",
      acceptedAnswers: ["who study"],
      explanation:
        "Doğru cevap **who study**: Students who study hard usually succeed. (who)",
      speakText: "Students who study hard usually succeed.",
    },
    {
      id: "86-fb-3",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The film that we _____ (see) was boring.** ("İzlediğimiz film sıkıcıydı.")',
      answer: "saw",
      acceptedAnswers: ["saw"],
      explanation:
        "Doğru cevap **saw**: The film that we saw was boring. (that (nesne))",
      speakText: "The film that we saw was boring.",
    },
    {
      id: "86-fb-4",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The film _____ we saw was boring.** ("İzlediğimiz film sıkıcıydı.")',
      answer: "that",
      acceptedAnswers: ["that"],
      explanation:
        "Doğru cevap **that**: The film that we saw was boring. (that (nesne))",
      speakText: "The film that we saw was boring.",
    },
    {
      id: "86-fb-5",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This is the house _____ was built in 1950.** ("Bu, 1950\'de inşa edilen ev.")',
      answer: "which",
      acceptedAnswers: ["which"],
      explanation:
        "Doğru cevap **which**: This is the house which was built in 1950. (which + passive)",
      speakText: "This is the house which was built in 1950.",
    },
    {
      id: "86-fb-6",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The car that I _____ (buy) is red.** ("Aldığım araba kırmızı.")',
      answer: "bought",
      acceptedAnswers: ["bought"],
      explanation:
        "Doğru cevap **bought**: The car that I bought is red. (that + nesne)",
      speakText: "The car that I bought is red.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "86-tf-1",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"Anyone who want help can ask." cümlesi ("Yardım isteyen herkes sorabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who want** yerine **who wants** gelmeli: Anyone who wants help can ask.",
    },
    {
      id: "86-tf-2",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"Students who study hard usually succeed." cümlesi ("Çok çalışan öğrenciler genelde başarılı olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Students who study hard usually succeed.** (who)",
      speakText: "Students who study hard usually succeed.",
    },
    {
      id: "86-tf-3",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"The man who calling you is my uncle." cümlesi ("Seni arayan adam amcam.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who calling** yerine **who called** gelmeli: The man who called you is my uncle.",
    },
    {
      id: "86-tf-4",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"The film that we seed was boring." cümlesi ("İzlediğimiz film sıkıcıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **seed** yerine **saw** gelmeli: The film that we saw was boring.",
    },
    {
      id: "86-tf-5",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"Students which study hard usually succeed." cümlesi ("Çok çalışan öğrenciler genelde başarılı olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which study** yerine **who study** gelmeli: Students who study hard usually succeed.",
    },
    {
      id: "86-tf-6",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"This is the house who was built in 1950." cümlesi ("Bu, 1950\'de inşa edilen ev.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: This is the house which was built in 1950.",
    },
    {
      id: "86-tf-7",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"The car that I buyed is red." cümlesi ("Aldığım araba kırmızı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **buyed** yerine **bought** gelmeli: The car that I bought is red.",
    },
    {
      id: "86-tf-8",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"The car that I bought is red." cümlesi ("Aldığım araba kırmızı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The car that I bought is red.** (that + nesne)",
      speakText: "The car that I bought is red.",
    },
  ],
  exercisesMatching: [
    {
      id: "86-match-1",
      subtopicId: "86-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
      ],
    },
    {
      id: "86-match-2",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
      ],
    },
    {
      id: "86-match-3",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
      ],
    },
    {
      id: "86-match-4",
      subtopicId: "86-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
      ],
    },
    {
      id: "86-match-5",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
      ],
    },
    {
      id: "86-match-6",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
      ],
    },
    {
      id: "86-match-7",
      subtopicId: "86-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
      ],
    },
    {
      id: "86-match-8",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
      ],
    },
    {
      id: "86-match-9",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
      ],
    },
    {
      id: "86-match-10",
      subtopicId: "86-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
      ],
    },
    {
      id: "86-match-11",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
      ],
    },
    {
      id: "86-match-12",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
      ],
    },
    {
      id: "86-match-13",
      subtopicId: "86-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "Anyone who wants help can ask.",
          right: "Yardım isteyen herkes sorabilir.",
        },
      ],
    },
    {
      id: "86-match-14",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "The man who called you is my uncle.",
          right: "Seni arayan adam amcam.",
        },
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
      ],
    },
    {
      id: "86-match-15",
      subtopicId: "86-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The car that I bought is red.",
          right: "Aldığım araba kırmızı.",
        },
        {
          left: "This is the house which was built in 1950.",
          right: "Bu, 1950'de inşa edilen ev.",
        },
        {
          left: "Students who study hard usually succeed.",
          right: "Çok çalışan öğrenciler genelde başarılı olur.",
        },
        {
          left: "The film that we saw was boring.",
          right: "İzlediğimiz film sıkıcıydı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "86-cw-1",
      subtopicId: "86-1",
      type: "crossword",
      rows: 4,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The car _____ I bought is red. ("Aldığım araba kırmızı.")',
          answer: "THAT",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'This is the house _____ was built in 1950. ("Bu, 1950\'de inşa edilen ev.")',
          answer: "WHICH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The car that I _____ (buy) is red. ("Aldığım araba kırmızı.")',
          answer: "BOUGHT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The film that we _____ (see) was boring. ("İzlediğimiz film sıkıcıydı.")',
          answer: "SAW",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "86-listen-1",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Anyone who wants help can ask.",
      answer: "Anyone who wants help can ask.",
      acceptedAnswers: [
        "Anyone who wants help can ask.",
        "Anyone who wants help can ask",
      ],
      explanation:
        'Duyulan cümle: **Anyone who wants help can ask.** ("Yardım isteyen herkes sorabilir.")',
    },
    {
      id: "86-listen-2",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The film that we saw was boring.",
      answer: "The film that we saw was boring.",
      acceptedAnswers: [
        "The film that we saw was boring.",
        "The film that we saw was boring",
      ],
      explanation:
        'Duyulan cümle: **The film that we saw was boring.** ("İzlediğimiz film sıkıcıydı.")',
    },
    {
      id: "86-listen-3",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "This is the house which was built in 1950.",
      answer: "This is the house which was built in 1950.",
      acceptedAnswers: [
        "This is the house which was built in 1950.",
        "This is the house which was built in 1950",
      ],
      explanation:
        'Duyulan cümle: **This is the house which was built in 1950.** ("Bu, 1950\'de inşa edilen ev.")',
    },
    {
      id: "86-listen-4",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Students who study hard usually succeed.",
      answer: "Students who study hard usually succeed.",
      acceptedAnswers: [
        "Students who study hard usually succeed.",
        "Students who study hard usually succeed",
      ],
      explanation:
        'Duyulan cümle: **Students who study hard usually succeed.** ("Çok çalışan öğrenciler genelde başarılı olur.")',
    },
  ],
  test: [
    {
      id: "test-86-mc-1",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This is the house _____ was built in 1950.** ("Bu, 1950\'de inşa edilen ev.")',
      options: ["who", "what", "which"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **which**: This is the house which was built in 1950. (which + passive)",
      speakText: "This is the house which was built in 1950.",
    },
    {
      id: "test-86-mc-2",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The film that we _____ was boring.** ("İzlediğimiz film sıkıcıydı.")',
      options: ["seed", "seeing", "saw", "seen"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **saw**: The film that we saw was boring. (that (nesne))",
      speakText: "The film that we saw was boring.",
    },
    {
      id: "test-86-mc-3",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Bu, 1950\'de inşa edilen ev." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This is the house which was built in 1950.",
        "This is the house which was build in 1950.",
        "This is the house which was builds in 1950.",
        "This is the house who was built in 1950.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **This is the house which was built in 1950.** (which + passive)",
    },
    {
      id: "test-86-mc-4",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This is the house which _____ in 1950.** ("Bu, 1950\'de inşa edilen ev.")',
      options: ["was builds", "was build", "were built", "was built"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was built**: This is the house which was built in 1950. (which + passive)",
      speakText: "This is the house which was built in 1950.",
    },
    {
      id: "test-86-mc-5",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"İzlediğimiz film sıkıcıydı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The film what we saw was boring.",
        "The film that we saw was boring.",
        "The film that we seed was boring.",
        "The film that we seen was boring.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The film that we saw was boring.** (that (nesne))",
    },
    {
      id: "test-86-mc-6",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Anyone _____ help can ask.** ("Yardım isteyen herkes sorabilir.")',
      options: ["who want", "who wants", "who wanting", "who is want"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **who wants**: Anyone who wants help can ask. (anyone who)",
      speakText: "Anyone who wants help can ask.",
    },
    {
      id: "test-86-mc-7",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The film _____ we saw was boring.** ("İzlediğimiz film sıkıcıydı.")',
      options: ["what", "that"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **that**: The film that we saw was boring. (that (nesne))",
      speakText: "The film that we saw was boring.",
    },
    {
      id: "test-86-fb-1",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Anyone _____ (want) help can ask.** ("Yardım isteyen herkes sorabilir.")',
      answer: "who wants",
      acceptedAnswers: ["who wants"],
      explanation:
        "Doğru cevap **who wants**: Anyone who wants help can ask. (anyone who)",
      speakText: "Anyone who wants help can ask.",
    },
    {
      id: "test-86-fb-2",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The man _____ (call) you is my uncle.** ("Seni arayan adam amcam.")',
      answer: "who called",
      acceptedAnswers: ["who called"],
      explanation:
        "Doğru cevap **who called**: The man who called you is my uncle. (who (özne))",
      speakText: "The man who called you is my uncle.",
    },
    {
      id: "test-86-fb-3",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This is the house which _____ (build) in 1950.** ("Bu, 1950\'de inşa edilen ev.")',
      answer: "was built",
      acceptedAnswers: ["was built"],
      explanation:
        "Doğru cevap **was built**: This is the house which was built in 1950. (which + passive)",
      speakText: "This is the house which was built in 1950.",
    },
    {
      id: "test-86-tf-1",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"The film that we saw was boring." cümlesi ("İzlediğimiz film sıkıcıydı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The film that we saw was boring.** (that (nesne))",
      speakText: "The film that we saw was boring.",
    },
    {
      id: "test-86-tf-2",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"The man who called you is my uncle." cümlesi ("Seni arayan adam amcam.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The man who called you is my uncle.** (who (özne))",
      speakText: "The man who called you is my uncle.",
    },
    {
      id: "test-86-tf-3",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"Anyone who wants help can ask." cümlesi ("Yardım isteyen herkes sorabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Anyone who wants help can ask.** (anyone who)",
      speakText: "Anyone who wants help can ask.",
    },
    {
      id: "test-86-tf-4",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"This is the house which was built in 1950." cümlesi ("Bu, 1950\'de inşa edilen ev.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **This is the house which was built in 1950.** (which + passive)",
      speakText: "This is the house which was built in 1950.",
    },
    {
      id: "test-86-listen-1",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The man who called you is my uncle.",
      answer: "The man who called you is my uncle.",
      acceptedAnswers: [
        "The man who called you is my uncle.",
        "The man who called you is my uncle",
      ],
      explanation:
        'Duyulan cümle: **The man who called you is my uncle.** ("Seni arayan adam amcam.")',
    },
    {
      id: "test-86-listen-2",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The car that I bought is red.",
      answer: "The car that I bought is red.",
      acceptedAnswers: [
        "The car that I bought is red.",
        "The car that I bought is red",
      ],
      explanation:
        'Duyulan cümle: **The car that I bought is red.** ("Aldığım araba kırmızı.")',
    },
  ],
};
