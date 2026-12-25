import type { TopicContent } from "@/data/grammar/types";

export const topicContent87: TopicContent = {
  topicId: "87",
  level: "B1",
  title: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
  titleEng: "Non-Defining Relative Clauses",
  titleEx: "Commas, Who, Which, Non-Defining",
  intro:
    "Tanımlayıcı olmayan ilgi cümlecikleri, zaten bilinen bir kişi ya da şey hakkında ek bilgi verir: **\\My brother, who lives in Ankara, is a pilot.\\** Virgüller arasındaki bölüm çıkarılsa da cümlenin ana anlamı korunur. Bu yapıda **\\that\\** kullanılmaz ve ilgi zamiri atılamaz. Virgül anlamı değiştirebilir: virgüllü cümlede tek kardeş vardır, virgülsüzünde ise birden fazla kardeşten biri kastedilir.",
  testIntro:
    "Bu test, **Tanımlayıcı Olmayan İlgi Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **13 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "87-1",
        title: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
        titleEn: "Non-Defining Relative Clauses",
        paragraphs: [
          "Ek bilgi verir; ismi zaten bellidir, virgül zorunludur: **\\My brother, who lives in İzmir, is visiting.\\**",
          "Tanımlayıcı olmayanda **\\that\\** kullanılmaz; **\\who\\** / **\\which\\** tercih edilir.",
          "Tüm cümle ilgi cümleciği olabilir: **\\He passed the exam, which surprised everyone.\\**",
          "Aile üyesi veya şehir hakkında virgüllü ek bilgi içeren bir cümle yaz.",
        ],
        examplesTitle: "Tanımlayıcı olmayan ilgi",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "My sister, \\who is a nurse\\, works nights.",
            tr: "Hemşire olan kız kardeşim gece çalışıyor.",
            note: "virgül + who",
          },
          {
            en: "London, \\which\\ I love, is expensive.",
            tr: "Sevdiğim Londra pahalı.",
            note: "which",
          },
          {
            en: "He failed the test, \\which\\ was a shock.",
            tr: "Sınavı kaldı; bu şoktu.",
            note: "tüm cümle",
          },
          {
            en: "Our teacher, \\who\\ is very patient, helped us.",
            tr: "Çok sabırlı öğretmenimiz bize yardım etti.",
            note: "ek bilgi",
          },
          {
            en: "The Eiffel Tower, \\which\\ is in Paris, is famous.",
            tr: "Paris'teki Eyfel Kulesi ünlüdür.",
            note: "tekil isim",
          },
          {
            en: "She bought a new phone, \\which\\ \\cost\\ a lot.",
            tr: "Pahalıya mal olan yeni bir telefon aldı.",
            note: "which + fiil",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "87-mc-1",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"He failed the test, which was a shock." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sevdiğim Londra pahalı.",
        "Pahalıya mal olan yeni bir telefon aldı.",
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Sınavı kaldı; bu şoktu.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sınavı kaldı; bu şoktu.**",
      speakText: "He failed the test, which was a shock.",
    },
    {
      id: "87-mc-2",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Sevdiğim Londra pahalı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "London, what I love, is expensive.",
        "London, which I love, is expensive.",
        "London, who I love, is expensive.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **London, which I love, is expensive.** (which)",
    },
    {
      id: "87-mc-3",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The Eiffel Tower, _____ is in Paris, is famous.** ("Paris\'teki Eyfel Kulesi ünlüdür.")',
      options: ["which", "who", "what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **which**: The Eiffel Tower, which is in Paris, is famous. (tekil isim)",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
    },
    {
      id: "87-mc-4",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"London, which I love, is expensive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sınavı kaldı; bu şoktu.",
        "Paris'teki Eyfel Kulesi ünlüdür.",
        "Sevdiğim Londra pahalı.",
        "Pahalıya mal olan yeni bir telefon aldı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sevdiğim Londra pahalı.**",
      speakText: "London, which I love, is expensive.",
    },
    {
      id: "87-mc-5",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sevdiğim Londra pahalı.",
        "Pahalıya mal olan yeni bir telefon aldı.",
        "Paris'teki Eyfel Kulesi ünlüdür.",
        "Sınavı kaldı; bu şoktu.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Paris'teki Eyfel Kulesi ünlüdür.**",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
    },
    {
      id: "87-mc-6",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Sevdiğim Londra pahalı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Pahalıya mal olan yeni bir telefon aldı.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Hemşire olan kız kardeşim gece çalışıyor.**",
      speakText: "My sister, who is a nurse, works nights.",
    },
    {
      id: "87-mc-7",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Our teacher, who is very patient, helped us." ifadesinin Türkçesi hangisidir?',
      options: [
        "Paris'teki Eyfel Kulesi ünlüdür.",
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Sevdiğim Londra pahalı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Çok sabırlı öğretmenimiz bize yardım etti.**",
      speakText: "Our teacher, who is very patient, helped us.",
    },
    {
      id: "87-mc-8",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She bought a new phone, _____ cost a lot.** ("Pahalıya mal olan yeni bir telefon aldı.")',
      options: ["which", "who", "what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **which**: She bought a new phone, which cost a lot. (which + fiil)",
      speakText: "She bought a new phone, which cost a lot.",
    },
    {
      id: "87-mc-9",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Hemşire olan kız kardeşim gece çalışıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She bought a new phone, which cost a lot.",
        "My sister, which is a nurse, works nights.",
        "My sister, who is a nurse, works nights.",
        "My sister, who am a nurse, works nights.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **My sister, who is a nurse, works nights.** (virgül + who)",
    },
    {
      id: "87-mc-10",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Çok sabırlı öğretmenimiz bize yardım etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Our teacher, what is very patient, helped us.",
        "My sister, who is a nurse, works nights.",
        "Our teacher, which is very patient, helped us.",
        "Our teacher, who is very patient, helped us.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Our teacher, who is very patient, helped us.** (ek bilgi)",
    },
    {
      id: "87-mc-11",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"She bought a new phone, which cost a lot." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Pahalıya mal olan yeni bir telefon aldı.",
        "Paris'teki Eyfel Kulesi ünlüdür.",
        "Sevdiğim Londra pahalı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Pahalıya mal olan yeni bir telefon aldı.**",
      speakText: "She bought a new phone, which cost a lot.",
    },
    {
      id: "87-mc-12",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Our teacher, _____ is very patient, helped us.** ("Çok sabırlı öğretmenimiz bize yardım etti.")',
      options: ["which", "who", "what"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **who**: Our teacher, who is very patient, helped us. (ek bilgi)",
      speakText: "Our teacher, who is very patient, helped us.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "87-fb-1",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She bought a new phone, which _____ a lot.** ("Pahalıya mal olan yeni bir telefon aldı.")',
      answer: "cost",
      acceptedAnswers: ["cost"],
      explanation:
        "Doğru cevap **cost**: She bought a new phone, which cost a lot. (which + fiil)",
      speakText: "She bought a new phone, which cost a lot.",
    },
    {
      id: "87-fb-2",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Our teacher, _____ is very patient, helped us.** ("Çok sabırlı öğretmenimiz bize yardım etti.")',
      answer: "who",
      acceptedAnswers: ["who"],
      explanation:
        "Doğru cevap **who**: Our teacher, who is very patient, helped us. (ek bilgi)",
      speakText: "Our teacher, who is very patient, helped us.",
    },
    {
      id: "87-fb-3",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She bought a new phone, _____ cost a lot.** ("Pahalıya mal olan yeni bir telefon aldı.")',
      answer: "which",
      acceptedAnswers: ["which"],
      explanation:
        "Doğru cevap **which**: She bought a new phone, which cost a lot. (which + fiil)",
      speakText: "She bought a new phone, which cost a lot.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "87-tf-1",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, which is very patient, helped us." cümlesi ("Çok sabırlı öğretmenimiz bize yardım etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which** yerine **who** gelmeli: Our teacher, who is very patient, helped us.",
    },
    {
      id: "87-tf-2",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, who was a shock." cümlesi ("Sınavı kaldı; bu şoktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: He failed the test, which was a shock.",
    },
    {
      id: "87-tf-3",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, who is very patient, helped us." cümlesi ("Çok sabırlı öğretmenimiz bize yardım etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Our teacher, who is very patient, helped us.** (ek bilgi)",
      speakText: "Our teacher, who is very patient, helped us.",
    },
    {
      id: "87-tf-4",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." cümlesi ("Paris\'teki Eyfel Kulesi ünlüdür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The Eiffel Tower, which is in Paris, is famous.** (tekil isim)",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
    },
    {
      id: "87-tf-5",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." cümlesi ("Hemşire olan kız kardeşim gece çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **My sister, who is a nurse, works nights.** (virgül + who)",
      speakText: "My sister, who is a nurse, works nights.",
    },
    {
      id: "87-tf-6",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, which cost a lot." cümlesi ("Pahalıya mal olan yeni bir telefon aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She bought a new phone, which cost a lot.** (which + fiil)",
      speakText: "She bought a new phone, which cost a lot.",
    },
    {
      id: "87-tf-7",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, who cost a lot." cümlesi ("Pahalıya mal olan yeni bir telefon aldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: She bought a new phone, which cost a lot.",
    },
    {
      id: "87-tf-8",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, who is in Paris, is famous." cümlesi ("Paris\'teki Eyfel Kulesi ünlüdür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: The Eiffel Tower, which is in Paris, is famous.",
    },
  ],
  exercisesMatching: [
    {
      id: "87-match-1",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-2",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
      ],
    },
    {
      id: "87-match-3",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-4",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
      ],
    },
    {
      id: "87-match-5",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-6",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
      ],
    },
    {
      id: "87-match-7",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
      ],
    },
    {
      id: "87-match-8",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
      ],
    },
    {
      id: "87-match-9",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-10",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
      ],
    },
    {
      id: "87-match-11",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
      ],
    },
    {
      id: "87-match-12",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-13",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
      ],
    },
    {
      id: "87-match-14",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
      ],
    },
    {
      id: "87-match-15",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "87-cw-1",
      subtopicId: "87-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She bought a new phone, which _____ a lot. ("Pahalıya mal olan yeni bir telefon aldı.")',
          answer: "COST",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'London, _____ I love, is expensive. ("Sevdiğim Londra pahalı.")',
          answer: "WHICH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Our teacher, _____ is very patient, helped us. ("Çok sabırlı öğretmenimiz bize yardım etti.")',
          answer: "WHO",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "87-listen-1",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
      answer: "The Eiffel Tower, which is in Paris, is famous.",
      acceptedAnswers: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower which is in Paris is famous.",
        "The Eiffel Tower, which is in Paris, is famous",
      ],
      explanation:
        'Duyulan cümle: **The Eiffel Tower, which is in Paris, is famous.** ("Paris\'teki Eyfel Kulesi ünlüdür.")',
    },
    {
      id: "87-listen-2",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He failed the test, which was a shock.",
      answer: "He failed the test, which was a shock.",
      acceptedAnswers: [
        "He failed the test, which was a shock.",
        "He failed the test which was a shock.",
        "He failed the test, which was a shock",
      ],
      explanation:
        'Duyulan cümle: **He failed the test, which was a shock.** ("Sınavı kaldı; bu şoktu.")',
    },
    {
      id: "87-listen-3",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "London, which I love, is expensive.",
      answer: "London, which I love, is expensive.",
      acceptedAnswers: [
        "London, which I love, is expensive.",
        "London which I love is expensive.",
        "London, which I love, is expensive",
      ],
      explanation:
        'Duyulan cümle: **London, which I love, is expensive.** ("Sevdiğim Londra pahalı.")',
    },
    {
      id: "87-listen-4",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister who is a nurse works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation:
        'Duyulan cümle: **My sister, who is a nurse, works nights.** ("Hemşire olan kız kardeşim gece çalışıyor.")',
    },
  ],
  test: [
    {
      id: "test-87-mc-1",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **London, _____ I love, is expensive.** ("Sevdiğim Londra pahalı.")',
      options: ["what", "which", "who"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **which**: London, which I love, is expensive. (which)",
      speakText: "London, which I love, is expensive.",
    },
    {
      id: "test-87-mc-2",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **My sister, _____, works nights.** ("Hemşire olan kız kardeşim gece çalışıyor.")',
      options: [
        "who is an nurse",
        "which is a nurse",
        "who is a nurse",
        "who am a nurse",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **who is a nurse**: My sister, who is a nurse, works nights. (virgül + who)",
      speakText: "My sister, who is a nurse, works nights.",
    },
    {
      id: "test-87-mc-3",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıya mal olan yeni bir telefon aldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She bought a new phone, what cost a lot.",
        "She bought a new phone, which cost a lot.",
        "She bought a new phone, who cost a lot.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She bought a new phone, which cost a lot.** (which + fiil)",
    },
    {
      id: "test-87-mc-4",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Paris\'teki Eyfel Kulesi ünlüdür." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "The Eiffel Tower, who is in Paris, is famous.",
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower, what is in Paris, is famous.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The Eiffel Tower, which is in Paris, is famous.** (tekil isim)",
    },
    {
      id: "test-87-mc-5",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Sınavı kaldı; bu şoktu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He failed the test, which was a shock.",
        "He failed the test, what was a shock.",
        "He failed the test, who was a shock.",
        "Our teacher, who is very patient, helped us.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He failed the test, which was a shock.** (tüm cümle)",
    },
    {
      id: "test-87-fb-1",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He failed the test, _____ was a shock.** ("Sınavı kaldı; bu şoktu.")',
      answer: "which",
      acceptedAnswers: ["which"],
      explanation:
        "Doğru cevap **which**: He failed the test, which was a shock. (tüm cümle)",
      speakText: "He failed the test, which was a shock.",
    },
    {
      id: "test-87-fb-2",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The Eiffel Tower, _____ is in Paris, is famous.** ("Paris\'teki Eyfel Kulesi ünlüdür.")',
      answer: "which",
      acceptedAnswers: ["which"],
      explanation:
        "Doğru cevap **which**: The Eiffel Tower, which is in Paris, is famous. (tekil isim)",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
    },
    {
      id: "test-87-tf-1",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, which was a shock." cümlesi ("Sınavı kaldı; bu şoktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He failed the test, which was a shock.** (tüm cümle)",
      speakText: "He failed the test, which was a shock.",
    },
    {
      id: "test-87-tf-2",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, which is a nurse, works nights." cümlesi ("Hemşire olan kız kardeşim gece çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which is a nurse** yerine **who is a nurse** gelmeli: My sister, who is a nurse, works nights.",
    },
    {
      id: "test-87-tf-3",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, who I love, is expensive." cümlesi ("Sevdiğim Londra pahalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: London, which I love, is expensive.",
    },
    {
      id: "test-87-tf-4",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, which I love, is expensive." cümlesi ("Sevdiğim Londra pahalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **London, which I love, is expensive.** (which)",
      speakText: "London, which I love, is expensive.",
    },
    {
      id: "test-87-listen-1",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Our teacher, who is very patient, helped us.",
      answer: "Our teacher, who is very patient, helped us.",
      acceptedAnswers: [
        "Our teacher, who is very patient, helped us.",
        "Our teacher who is very patient helped us.",
        "Our teacher, who is very patient, helped us",
      ],
      explanation:
        'Duyulan cümle: **Our teacher, who is very patient, helped us.** ("Çok sabırlı öğretmenimiz bize yardım etti.")',
    },
    {
      id: "test-87-listen-2",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She bought a new phone, which cost a lot.",
      answer: "She bought a new phone, which cost a lot.",
      acceptedAnswers: [
        "She bought a new phone, which cost a lot.",
        "She bought a new phone which cost a lot.",
        "She bought a new phone, which cost a lot",
      ],
      explanation:
        'Duyulan cümle: **She bought a new phone, which cost a lot.** ("Pahalıya mal olan yeni bir telefon aldı.")',
    },
  ],
};
