import type { TopicContent } from "@/data/grammar/types";

export const topicContent84: TopicContent = {
  topicId: "84",
  level: "B1",
  title: "Dolaylı Emir ve Rica",
  titleEng: "Reported Commands and Requests",
  titleEx: "Tell + To Infinitive, Ask + Not To",
  intro:
    "Emirler ve ricalar aktarılırken fiil **\\to\\** ile bağlanır: **\\Sit down!\\** cümlesi **\\He told me to sit down.\\** olur. Emirlerde **\\tell\\**, ricalarda **\\ask\\** kullanılır ve ikisinden sonra da kime söylendiği belirtilir. Olumsuzda **\\not\\**, **\\to\\** kelimesinden önce gelir: **\\She asked us not to wait.\\** Burada zaman kaydırması gerekmez, çünkü fiil mastar hâlindedir.",
  testIntro:
    "Bu test, **Dolaylı Emir ve Rica** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "84-1",
        title: "Dolaylı Emir ve Rica",
        titleEn: "Reported Commands and Requests",
        paragraphs: [
          'Doğrudan emir: **\\"Close the door."\\** Dolaylı: **\\He told me to close the door.\\** Yapı: **\\tell/ask + object + (not) to + V1\\**.',
          "Olumsuz: **\\She asked him not to smoke.\\** Soru‑rica: **\\ask\\** tercih edilir; zorunluluk tonunda **\\tell\\**.",
          "Resmi ricada **\\ask\\**, talimattta **\\tell\\** daha doğaldır.",
          "Öğretmeninin üç talimatını dolaylı anlatımla yaz.",
        ],
        examplesTitle: "Dolaylı emir ve rica",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She \\told\\ us \\to wait\\.",
            tr: "Beklememizi söyledi.",
            note: "tell + to",
          },
          {
            en: "He \\asked\\ me \\not to touch\\ anything.",
            tr: "Hiçbir şeye dokunmamamı istedi.",
            note: "not to",
          },
          {
            en: "The doctor \\told\\ him \\to rest\\.",
            tr: "Doktor dinlenmesini söyledi.",
            note: "tavsiye",
          },
          {
            en: "I \\asked\\ her \\to help\\ me.",
            tr: "Bana yardım etmesini rica ettim.",
            note: "ask + rica",
          },
          {
            en: "They \\told\\ the children \\not to run\\.",
            tr: "Çocuklara koşmamalarını söylediler.",
            note: "olumsuz emir",
          },
          {
            en: "He \\asked\\ me \\to send\\ the file.",
            tr: "Dosyayı göndermemi istedi.",
            note: "iş talebi",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "84-mc-1",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"He asked me to send the file." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dosyayı göndermemi istedi.",
        "Bana yardım etmesini rica ettim.",
        "Hiçbir şeye dokunmamamı istedi.",
        "Beklememizi söyledi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Dosyayı göndermemi istedi.**",
      speakText: "He asked me to send the file.",
    },
    {
      id: "84-mc-2",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The doctor _____ him to rest.** ("Doktor dinlenmesini söyledi.")',
      options: ["told", "telling", "tell", "telled"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **told**: The doctor told him to rest. (tavsiye)",
      speakText: "The doctor told him to rest.",
    },
    {
      id: "84-mc-3",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ the children not to run.** ("Çocuklara koşmamalarını söylediler.")',
      options: ["telling", "telled", "tell", "told"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **told**: They told the children not to run. (olumsuz emir)",
      speakText: "They told the children not to run.",
    },
    {
      id: "84-mc-4",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ me to send the file.** ("Dosyayı göndermemi istedi.")',
      options: ["ask", "asking", "asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **asked**: He asked me to send the file. (iş talebi)",
      speakText: "He asked me to send the file.",
    },
    {
      id: "84-mc-5",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"Hiçbir şeye dokunmamamı istedi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He asked me not to touches anything.",
        "He asked me not to touch anything.",
        "He asking me not to touch anything.",
        "He asked me not to touching anything.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **He asked me not to touch anything.** (not to)",
    },
    {
      id: "84-mc-6",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"She told us to wait." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dosyayı göndermemi istedi.",
        "Bana yardım etmesini rica ettim.",
        "Hiçbir şeye dokunmamamı istedi.",
        "Beklememizi söyledi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Beklememizi söyledi.**",
      speakText: "She told us to wait.",
    },
    {
      id: "84-mc-7",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She told us _____.** ("Beklememizi söyledi.")',
      options: ["to wait", "to waiting", "wait", "waiting"],
      correctIndex: 0,
      explanation: "Doğru cevap **to wait**: She told us to wait. (tell + to)",
      speakText: "She told us to wait.",
    },
    {
      id: "84-mc-8",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"They told the children not to run." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiçbir şeye dokunmamamı istedi.",
        "Bana yardım etmesini rica ettim.",
        "Çocuklara koşmamalarını söylediler.",
        "Dosyayı göndermemi istedi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çocuklara koşmamalarını söylediler.**",
      speakText: "They told the children not to run.",
    },
    {
      id: "84-mc-9",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ me not to touch anything.** ("Hiçbir şeye dokunmamamı istedi.")',
      options: ["ask", "asked", "asking"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **asked**: He asked me not to touch anything. (not to)",
      speakText: "He asked me not to touch anything.",
    },
    {
      id: "84-mc-10",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"I asked her to help me." ifadesinin Türkçesi hangisidir?',
      options: [
        "Doktor dinlenmesini söyledi.",
        "Hiçbir şeye dokunmamamı istedi.",
        "Dosyayı göndermemi istedi.",
        "Bana yardım etmesini rica ettim.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bana yardım etmesini rica ettim.**",
      speakText: "I asked her to help me.",
    },
    {
      id: "84-mc-11",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ us to wait.** ("Beklememizi söyledi.")',
      options: ["telling", "told", "tell", "telled"],
      correctIndex: 1,
      explanation: "Doğru cevap **told**: She told us to wait. (tell + to)",
      speakText: "She told us to wait.",
    },
    {
      id: "84-mc-12",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"He asked me not to touch anything." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dosyayı göndermemi istedi.",
        "Hiçbir şeye dokunmamamı istedi.",
        "Beklememizi söyledi.",
        "Çocuklara koşmamalarını söylediler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Hiçbir şeye dokunmamamı istedi.**",
      speakText: "He asked me not to touch anything.",
    },
    {
      id: "84-mc-13",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"The doctor told him to rest." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bana yardım etmesini rica ettim.",
        "Doktor dinlenmesini söyledi.",
        "Hiçbir şeye dokunmamamı istedi.",
        "Çocuklara koşmamalarını söylediler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Doktor dinlenmesini söyledi.**",
      speakText: "The doctor told him to rest.",
    },
    {
      id: "84-mc-14",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He asked me _____ the file.** ("Dosyayı göndermemi istedi.")',
      options: ["send", "to send", "to sending", "sending"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **to send**: He asked me to send the file. (iş talebi)",
      speakText: "He asked me to send the file.",
    },
    {
      id: "84-mc-15",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"Doktor dinlenmesini söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The doctor told him to rest.",
        "The doctor told him resting.",
        "The doctor told him rest.",
        "The doctor telled him to rest.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **The doctor told him to rest.** (tavsiye)",
    },
    {
      id: "84-mc-16",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The doctor told him _____.** ("Doktor dinlenmesini söyledi.")',
      options: ["rest", "to rest", "to resting", "resting"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **to rest**: The doctor told him to rest. (tavsiye)",
      speakText: "The doctor told him to rest.",
    },
    {
      id: "84-mc-17",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I asked her _____ me.** ("Bana yardım etmesini rica ettim.")',
      options: ["to help", "helping", "help", "to helping"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **to help**: I asked her to help me. (ask + rica)",
      speakText: "I asked her to help me.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "84-fb-1",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The doctor told him _____ (rest).** ("Doktor dinlenmesini söyledi.")',
      answer: "to rest",
      acceptedAnswers: ["to rest"],
      explanation:
        "Doğru cevap **to rest**: The doctor told him to rest. (tavsiye)",
      speakText: "The doctor told him to rest.",
    },
    {
      id: "84-fb-2",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (ask) me to send the file.** ("Dosyayı göndermemi istedi.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation:
        "Doğru cevap **asked**: He asked me to send the file. (iş talebi)",
      speakText: "He asked me to send the file.",
    },
    {
      id: "84-fb-3",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They told the children _____ (run).** ("Çocuklara koşmamalarını söylediler.")',
      answer: "not to run",
      acceptedAnswers: ["not to run"],
      explanation:
        "Doğru cevap **not to run**: They told the children not to run. (olumsuz emir)",
      speakText: "They told the children not to run.",
    },
    {
      id: "84-fb-4",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He asked me _____ (send) the file.** ("Dosyayı göndermemi istedi.")',
      answer: "to send",
      acceptedAnswers: ["to send"],
      explanation:
        "Doğru cevap **to send**: He asked me to send the file. (iş talebi)",
      speakText: "He asked me to send the file.",
    },
    {
      id: "84-fb-5",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (ask) her to help me.** ("Bana yardım etmesini rica ettim.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation:
        "Doğru cevap **asked**: I asked her to help me. (ask + rica)",
      speakText: "I asked her to help me.",
    },
    {
      id: "84-fb-6",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (ask) me not to touch anything.** ("Hiçbir şeye dokunmamamı istedi.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation:
        "Doğru cevap **asked**: He asked me not to touch anything. (not to)",
      speakText: "He asked me not to touch anything.",
    },
    {
      id: "84-fb-7",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (tell) the children not to run.** ("Çocuklara koşmamalarını söylediler.")',
      answer: "told",
      acceptedAnswers: ["told"],
      explanation:
        "Doğru cevap **told**: They told the children not to run. (olumsuz emir)",
      speakText: "They told the children not to run.",
    },
    {
      id: "84-fb-8",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The doctor _____ (tell) him to rest.** ("Doktor dinlenmesini söyledi.")',
      answer: "told",
      acceptedAnswers: ["told"],
      explanation:
        "Doğru cevap **told**: The doctor told him to rest. (tavsiye)",
      speakText: "The doctor told him to rest.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "84-tf-1",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"He asked me sending the file." cümlesi ("Dosyayı göndermemi istedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **sending** yerine **to send** gelmeli: He asked me to send the file.",
    },
    {
      id: "84-tf-2",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"The doctor told him to rest." cümlesi ("Doktor dinlenmesini söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The doctor told him to rest.** (tavsiye)",
      speakText: "The doctor told him to rest.",
    },
    {
      id: "84-tf-3",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"They told the children not to run." cümlesi ("Çocuklara koşmamalarını söylediler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They told the children not to run.** (olumsuz emir)",
      speakText: "They told the children not to run.",
    },
    {
      id: "84-tf-4",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"She told us to wait." cümlesi ("Beklememizi söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She told us to wait.** (tell + to)",
      speakText: "She told us to wait.",
    },
    {
      id: "84-tf-5",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"The doctor told him resting." cümlesi ("Doktor dinlenmesini söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **resting** yerine **to rest** gelmeli: The doctor told him to rest.",
    },
    {
      id: "84-tf-6",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"I asking her to help me." cümlesi ("Bana yardım etmesini rica ettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **asking** yerine **asked** gelmeli: I asked her to help me.",
    },
    {
      id: "84-tf-7",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"He asked me to send the file." cümlesi ("Dosyayı göndermemi istedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He asked me to send the file.** (iş talebi)",
      speakText: "He asked me to send the file.",
    },
    {
      id: "84-tf-8",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"He asked me not to touches anything." cümlesi ("Hiçbir şeye dokunmamamı istedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **not to touches** yerine **not to touch** gelmeli: He asked me not to touch anything.",
    },
  ],
  exercisesMatching: [
    {
      id: "84-match-1",
      subtopicId: "84-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
      ],
    },
    {
      id: "84-match-2",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
      ],
    },
    {
      id: "84-match-3",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
      ],
    },
    {
      id: "84-match-4",
      subtopicId: "84-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
      ],
    },
    {
      id: "84-match-5",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
      ],
    },
    {
      id: "84-match-6",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
      ],
    },
    {
      id: "84-match-7",
      subtopicId: "84-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
      ],
    },
    {
      id: "84-match-8",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
      ],
    },
    {
      id: "84-match-9",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
      ],
    },
    {
      id: "84-match-10",
      subtopicId: "84-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
      ],
    },
    {
      id: "84-match-11",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
      ],
    },
    {
      id: "84-match-12",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
      ],
    },
    {
      id: "84-match-13",
      subtopicId: "84-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
      ],
    },
    {
      id: "84-match-14",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "I asked her to help me.",
          right: "Bana yardım etmesini rica ettim.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
        {
          left: "He asked me to send the file.",
          right: "Dosyayı göndermemi istedi.",
        },
      ],
    },
    {
      id: "84-match-15",
      subtopicId: "84-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She told us to wait.",
          right: "Beklememizi söyledi.",
        },
        {
          left: "They told the children not to run.",
          right: "Çocuklara koşmamalarını söylediler.",
        },
        {
          left: "He asked me not to touch anything.",
          right: "Hiçbir şeye dokunmamamı istedi.",
        },
        {
          left: "The doctor told him to rest.",
          right: "Doktor dinlenmesini söyledi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "84-listen-1",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "They told the children not to run.",
      answer: "They told the children not to run.",
      acceptedAnswers: [
        "They told the children not to run.",
        "They told the children not to run",
      ],
      explanation:
        'Duyulan cümle: **They told the children not to run.** ("Çocuklara koşmamalarını söylediler.")',
    },
    {
      id: "84-listen-2",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He asked me to send the file.",
      answer: "He asked me to send the file.",
      acceptedAnswers: [
        "He asked me to send the file.",
        "He asked me to send the file",
      ],
      explanation:
        'Duyulan cümle: **He asked me to send the file.** ("Dosyayı göndermemi istedi.")',
    },
    {
      id: "84-listen-3",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She told us to wait.",
      answer: "She told us to wait.",
      acceptedAnswers: ["She told us to wait.", "She told us to wait"],
      explanation:
        'Duyulan cümle: **She told us to wait.** ("Beklememizi söyledi.")',
    },
    {
      id: "84-listen-4",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I asked her to help me.",
      answer: "I asked her to help me.",
      acceptedAnswers: ["I asked her to help me.", "I asked her to help me"],
      explanation:
        'Duyulan cümle: **I asked her to help me.** ("Bana yardım etmesini rica ettim.")',
    },
  ],
  test: [
    {
      id: "test-84-mc-1",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"Dosyayı göndermemi istedi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He asking me to send the file.",
        "He asked me to send the file.",
        "He asked me send the file.",
        "He asked me sending the file.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **He asked me to send the file.** (iş talebi)",
    },
    {
      id: "test-84-mc-2",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"Beklememizi söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She told us to wait.",
        "She telled us to wait.",
        "She told us wait.",
        "She telling us to wait.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **She told us to wait.** (tell + to)",
    },
    {
      id: "test-84-mc-3",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklara koşmamalarını söylediler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They told the children not to run.",
        "They telled the children not to run.",
        "They told the children not to running.",
        "They telling the children not to run.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **They told the children not to run.** (olumsuz emir)",
    },
    {
      id: "test-84-mc-4",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He asked me _____ anything.** ("Hiçbir şeye dokunmamamı istedi.")',
      options: [
        "not to touching",
        "not to touched",
        "not to touches",
        "not to touch",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **not to touch**: He asked me not to touch anything. (not to)",
      speakText: "He asked me not to touch anything.",
    },
    {
      id: "test-84-mc-5",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ her to help me.** ("Bana yardım etmesini rica ettim.")',
      options: ["asked", "ask", "asking"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **asked**: I asked her to help me. (ask + rica)",
      speakText: "I asked her to help me.",
    },
    {
      id: "test-84-mc-6",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        '"Bana yardım etmesini rica ettim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I ask her to help me.",
        "I asked her helping me.",
        "I asked her help me.",
        "I asked her to help me.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I asked her to help me.** (ask + rica)",
    },
    {
      id: "test-84-mc-7",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They told the children _____.** ("Çocuklara koşmamalarını söylediler.")',
      options: ["not to ran", "not to runs", "not to run", "not to running"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **not to run**: They told the children not to run. (olumsuz emir)",
      speakText: "They told the children not to run.",
    },
    {
      id: "test-84-fb-1",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (tell) us to wait.** ("Beklememizi söyledi.")',
      answer: "told",
      acceptedAnswers: ["told"],
      explanation: "Doğru cevap **told**: She told us to wait. (tell + to)",
      speakText: "She told us to wait.",
    },
    {
      id: "test-84-fb-2",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He asked me _____ (touch) anything.** ("Hiçbir şeye dokunmamamı istedi.")',
      answer: "not to touch",
      acceptedAnswers: ["not to touch"],
      explanation:
        "Doğru cevap **not to touch**: He asked me not to touch anything. (not to)",
      speakText: "He asked me not to touch anything.",
    },
    {
      id: "test-84-fb-3",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She told us _____ (wait).** ("Beklememizi söyledi.")',
      answer: "to wait",
      acceptedAnswers: ["to wait"],
      explanation: "Doğru cevap **to wait**: She told us to wait. (tell + to)",
      speakText: "She told us to wait.",
    },
    {
      id: "test-84-fb-4",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I asked her _____ (help) me.** ("Bana yardım etmesini rica ettim.")',
      answer: "to help",
      acceptedAnswers: ["to help"],
      explanation:
        "Doğru cevap **to help**: I asked her to help me. (ask + rica)",
      speakText: "I asked her to help me.",
    },
    {
      id: "test-84-tf-1",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"He asked me not to touch anything." cümlesi ("Hiçbir şeye dokunmamamı istedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He asked me not to touch anything.** (not to)",
      speakText: "He asked me not to touch anything.",
    },
    {
      id: "test-84-tf-2",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"They told the children not to runs." cümlesi ("Çocuklara koşmamalarını söylediler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **not to runs** yerine **not to run** gelmeli: They told the children not to run.",
    },
    {
      id: "test-84-tf-3",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"I asked her to help me." cümlesi ("Bana yardım etmesini rica ettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I asked her to help me.** (ask + rica)",
      speakText: "I asked her to help me.",
    },
    {
      id: "test-84-tf-4",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"She told us waiting." cümlesi ("Beklememizi söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **waiting** yerine **to wait** gelmeli: She told us to wait.",
    },
    {
      id: "test-84-listen-1",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He asked me not to touch anything.",
      answer: "He asked me not to touch anything.",
      acceptedAnswers: [
        "He asked me not to touch anything.",
        "He asked me not to touch anything",
      ],
      explanation:
        'Duyulan cümle: **He asked me not to touch anything.** ("Hiçbir şeye dokunmamamı istedi.")',
    },
    {
      id: "test-84-listen-2",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The doctor told him to rest.",
      answer: "The doctor told him to rest.",
      acceptedAnswers: [
        "The doctor told him to rest.",
        "The doctor told him to rest",
      ],
      explanation:
        'Duyulan cümle: **The doctor told him to rest.** ("Doktor dinlenmesini söyledi.")',
    },
  ],
};
