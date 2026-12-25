import type { TopicContent } from "@/data/grammar/types";

export const topicContent82: TopicContent = {
  topicId: "82",
  level: "B1",
  title: "Dolaylı Anlatım",
  titleEng: "Reported Speech",
  titleEx: "Say, Tell, Backshift, That-Clause",
  intro:
    "Dolaylı anlatım, birinin söylediğini kendi cümlemizin içinde aktarmaktır: **\\She said that she was tired.\\** (Yorgun olduğunu söyledi.) Aktaran fiil geçmişteyse asıl cümlenin zamanı genellikle bir basamak geriye kayar: **\\am\\** yerine **\\was\\**, **\\will\\** yerine **\\would\\** gelir. Zamirler ve **\\today\\**, **\\here\\** gibi ifadeler de bakış açısına göre değişir. **\\Say\\** doğrudan sözle, **\\tell\\** ise sözün söylendiği kişiyle kullanılır: **\\She told me\\**.",
  testIntro:
    "Bu test, **Dolaylı Anlatım** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "82-1",
        title: "Dolaylı Anlatım",
        titleEn: "Reported Speech",
        paragraphs: [
          'Doğrudan: **\\She said, "I am tired."\\** Dolaylı: **\\She said (that) she was tired.\\** Fiil genelde bir zaman geri kayar (**\\backshift\\**).',
          "**\\Say\\** + **\\that\\** cümlesi; nesne kişi yok. **\\Tell\\** + kişi + **\\that\\**: **\\He told me that…\\**",
          "Genel gerçeklerde zaman kayması yapılmayabilir: **\\She said that the earth is round.\\**",
          "Üç doğrudan alıntıyı dolaylı anlatıma çevir; zamir ve zaman değişimini işaretle.",
        ],
        examplesTitle: "Dolaylı anlatım",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\said\\ (that) he \\was\\ busy.",
            tr: "Meşgul olduğunu söyledi.",
            note: "say + that",
          },
          {
            en: "She \\told\\ me (that) she \\would\\ call.",
            tr: "Bana arayacağını söyledi.",
            note: "tell + object",
          },
          {
            en: "They \\said\\ they \\had finished\\.",
            tr: "Bitirdiklerini söylediler.",
            note: "Perfect → backshift",
          },
          {
            en: "I \\said\\ I \\didn't know\\.",
            tr: "Bilmediğimi söyledim.",
            note: "olumsuz",
          },
          {
            en: "She \\told\\ us the truth \\yesterday\\.",
            tr: "Bize dün gerçeği anlattı.",
            note: "tell + truth",
          },
          {
            en: "He \\said\\ (that) he \\lived\\ in Ankara.",
            tr: "Ankara'da yaşadığını söyledi.",
            note: "am → was",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "82-mc-1",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt: '"He said (that) he was busy." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bize dün gerçeği anlattı.",
        "Ankara'da yaşadığını söyledi.",
        "Meşgul olduğunu söyledi.",
        "Bana arayacağını söyledi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Meşgul olduğunu söyledi.**",
      speakText: "He said (that) he was busy.",
    },
    {
      id: "82-mc-2",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"She told us the truth yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Meşgul olduğunu söyledi.",
        "Ankara'da yaşadığını söyledi.",
        "Bize dün gerçeği anlattı.",
        "Bitirdiklerini söylediler.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bize dün gerçeği anlattı.**",
      speakText: "She told us the truth yesterday.",
    },
    {
      id: "82-mc-3",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"She told me (that) she would call." ifadesinin Türkçesi hangisidir?',
      options: [
        "Meşgul olduğunu söyledi.",
        "Bana arayacağını söyledi.",
        "Bize dün gerçeği anlattı.",
        "Ankara'da yaşadığını söyledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bana arayacağını söyledi.**",
      speakText: "She told me (that) she would call.",
    },
    {
      id: "82-mc-4",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"Bilmediğimi söyledim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I saying I didn't know.",
        "I said I didn't knows.",
        "I said I didn't knowing.",
        "I said I didn't know.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I said I didn't know.** (olumsuz)",
    },
    {
      id: "82-mc-5",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ I didn\'t know.** ("Bilmediğimi söyledim.")',
      options: ["saying", "sayed", "say", "said"],
      correctIndex: 3,
      explanation: "Doğru cevap **said**: I said I didn't know. (olumsuz)",
      speakText: "I said I didn't know.",
    },
    {
      id: "82-mc-6",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"He said (that) he lived in Ankara." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bana arayacağını söyledi.",
        "Ankara'da yaşadığını söyledi.",
        "Meşgul olduğunu söyledi.",
        "Bize dün gerçeği anlattı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ankara'da yaşadığını söyledi.**",
      speakText: "He said (that) he lived in Ankara.",
    },
    {
      id: "82-mc-7",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I said I _____.** ("Bilmediğimi söyledim.")',
      options: ["didn't know", "didn't knowing", "didn't knew", "didn't knows"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **didn't know**: I said I didn't know. (olumsuz)",
      speakText: "I said I didn't know.",
    },
    {
      id: "82-mc-8",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He said (that) he _____ busy.** ("Meşgul olduğunu söyledi.")',
      options: ["been", "was", "were", "be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **was**: He said (that) he was busy. (say + that)",
      speakText: "He said (that) he was busy.",
    },
    {
      id: "82-mc-9",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"Bitirdiklerini söylediler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They said they had finishing.",
        "They sayed they had finished.",
        "They said they had finished.",
        "They said they had finish.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They said they had finished.** (Perfect → backshift)",
    },
    {
      id: "82-mc-10",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They said they _____.** ("Bitirdiklerini söylediler.")',
      options: ["had finishing", "had finished", "had finish", "has finished"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had finished**: They said they had finished. (Perfect → backshift)",
      speakText: "They said they had finished.",
    },
    {
      id: "82-mc-11",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"Meşgul olduğunu söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He said (that) he was busy.",
        "He sayed (that) he was busy.",
        "He saying (that) he was busy.",
        "He said (that) he were busy.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He said (that) he was busy.** (say + that)",
    },
    {
      id: "82-mc-12",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"Ankara\'da yaşadığını söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He sayed (that) he lived in Ankara.",
        "He said (that) he living in Ankara.",
        "He said (that) he lived in Ankara.",
        "He said (that) he live in Ankara.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He said (that) he lived in Ankara.** (am → was)",
    },
    {
      id: "82-mc-13",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"Bana arayacağını söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She telling me (that) she would call.",
        "She told me (that) she would call.",
        "She told me (that) she would to call.",
        "She telled me (that) she would call.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She told me (that) she would call.** (tell + object)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "82-fb-1",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (tell) us the truth yesterday.** ("Bize dün gerçeği anlattı.")',
      answer: "told",
      acceptedAnswers: ["told"],
      explanation:
        "Doğru cevap **told**: She told us the truth yesterday. (tell + truth)",
      speakText: "She told us the truth yesterday.",
    },
    {
      id: "82-fb-2",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (say) (that) he was busy.** ("Meşgul olduğunu söyledi.")',
      answer: "said",
      acceptedAnswers: ["said"],
      explanation:
        "Doğru cevap **said**: He said (that) he was busy. (say + that)",
      speakText: "He said (that) he was busy.",
    },
    {
      id: "82-fb-3",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (tell) me (that) she would call.** ("Bana arayacağını söyledi.")',
      answer: "told",
      acceptedAnswers: ["told"],
      explanation:
        "Doğru cevap **told**: She told me (that) she would call. (tell + object)",
      speakText: "She told me (that) she would call.",
    },
    {
      id: "82-fb-4",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (say) they had finished.** ("Bitirdiklerini söylediler.")',
      answer: "said",
      acceptedAnswers: ["said"],
      explanation:
        "Doğru cevap **said**: They said they had finished. (Perfect → backshift)",
      speakText: "They said they had finished.",
    },
    {
      id: "82-fb-5",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (say) (that) he lived in Ankara.** ("Ankara\'da yaşadığını söyledi.")',
      answer: "said",
      acceptedAnswers: ["said"],
      explanation:
        "Doğru cevap **said**: He said (that) he lived in Ankara. (am → was)",
      speakText: "He said (that) he lived in Ankara.",
    },
    {
      id: "82-fb-6",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He said (that) he _____ (live) in Ankara.** ("Ankara\'da yaşadığını söyledi.")',
      answer: "lived",
      acceptedAnswers: ["lived"],
      explanation:
        "Doğru cevap **lived**: He said (that) he lived in Ankara. (am → was)",
      speakText: "He said (that) he lived in Ankara.",
    },
    {
      id: "82-fb-7",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She told us the truth _____.** ("Bize dün gerçeği anlattı.")',
      answer: "yesterday",
      acceptedAnswers: ["yesterday"],
      explanation:
        "Doğru cevap **yesterday**: She told us the truth yesterday. (tell + truth)",
      speakText: "She told us the truth yesterday.",
    },
    {
      id: "82-fb-8",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They said they _____ (finish).** ("Bitirdiklerini söylediler.")',
      answer: "had finished",
      acceptedAnswers: ["had finished"],
      explanation:
        "Doğru cevap **had finished**: They said they had finished. (Perfect → backshift)",
      speakText: "They said they had finished.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "82-tf-1",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"She telled me (that) she would call." cümlesi ("Bana arayacağını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **telled** yerine **told** gelmeli: She told me (that) she would call.",
    },
    {
      id: "82-tf-2",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"They sayed they had finished." cümlesi ("Bitirdiklerini söylediler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **sayed** yerine **said** gelmeli: They said they had finished.",
    },
    {
      id: "82-tf-3",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"He said (that) he was busy." cümlesi ("Meşgul olduğunu söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He said (that) he was busy.** (say + that)",
      speakText: "He said (that) he was busy.",
    },
    {
      id: "82-tf-4",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"He said (that) he living in Ankara." cümlesi ("Ankara\'da yaşadığını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **living** yerine **lived** gelmeli: He said (that) he lived in Ankara.",
    },
    {
      id: "82-tf-5",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"She telled us the truth yesterday." cümlesi ("Bize dün gerçeği anlattı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **telled** yerine **told** gelmeli: She told us the truth yesterday.",
    },
    {
      id: "82-tf-6",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"I said I didn\'t know." cümlesi ("Bilmediğimi söyledim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I said I didn't know.** (olumsuz)",
      speakText: "I said I didn't know.",
    },
    {
      id: "82-tf-7",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"She told me (that) she would call." cümlesi ("Bana arayacağını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She told me (that) she would call.** (tell + object)",
      speakText: "She told me (that) she would call.",
    },
    {
      id: "82-tf-8",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"They said they had finished." cümlesi ("Bitirdiklerini söylediler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They said they had finished.** (Perfect → backshift)",
      speakText: "They said they had finished.",
    },
  ],
  exercisesMatching: [
    {
      id: "82-match-1",
      subtopicId: "82-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
      ],
    },
    {
      id: "82-match-2",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
      ],
    },
    {
      id: "82-match-3",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
      ],
    },
    {
      id: "82-match-4",
      subtopicId: "82-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
      ],
    },
    {
      id: "82-match-5",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
      ],
    },
    {
      id: "82-match-6",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
      ],
    },
    {
      id: "82-match-7",
      subtopicId: "82-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
      ],
    },
    {
      id: "82-match-8",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
      ],
    },
    {
      id: "82-match-9",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
      ],
    },
    {
      id: "82-match-10",
      subtopicId: "82-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
      ],
    },
    {
      id: "82-match-11",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
      ],
    },
    {
      id: "82-match-12",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
      ],
    },
    {
      id: "82-match-13",
      subtopicId: "82-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
      ],
    },
    {
      id: "82-match-14",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He said (that) he lived in Ankara.",
          right: "Ankara'da yaşadığını söyledi.",
        },
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "He said (that) he was busy.",
          right: "Meşgul olduğunu söyledi.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
      ],
    },
    {
      id: "82-match-15",
      subtopicId: "82-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She told me (that) she would call.",
          right: "Bana arayacağını söyledi.",
        },
        {
          left: "They said they had finished.",
          right: "Bitirdiklerini söylediler.",
        },
        {
          left: "She told us the truth yesterday.",
          right: "Bize dün gerçeği anlattı.",
        },
        {
          left: "I said I didn't know.",
          right: "Bilmediğimi söyledim.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "82-cw-1",
      subtopicId: "82-1",
      type: "crossword",
      rows: 6,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She told me (that) she _____ call. ("Bana arayacağını söyledi.")',
          answer: "WOULD",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He said (that) he _____ (live) in Ankara. ("Ankara\'da yaşadığını söyledi.")',
          answer: "LIVED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She told us the truth _____. ("Bize dün gerçeği anlattı.")',
          answer: "YESTERDAY",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'He _____ (say) (that) he was busy. ("Meşgul olduğunu söyledi.")',
          answer: "SAID",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'He said (that) he _____ (be) busy. ("Meşgul olduğunu söyledi.")',
          answer: "WAS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'She _____ (tell) me (that) she would call. ("Bana arayacağını söyledi.")',
          answer: "TOLD",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "82-listen-1",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She told us the truth yesterday.",
      answer: "She told us the truth yesterday.",
      acceptedAnswers: [
        "She told us the truth yesterday.",
        "She told us the truth yesterday",
      ],
      explanation:
        'Duyulan cümle: **She told us the truth yesterday.** ("Bize dün gerçeği anlattı.")',
    },
    {
      id: "82-listen-2",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She told me (that) she would call.",
      answer: "She told me (that) she would call.",
      acceptedAnswers: [
        "She told me (that) she would call.",
        "She told me (that) she would call",
      ],
      explanation:
        'Duyulan cümle: **She told me (that) she would call.** ("Bana arayacağını söyledi.")',
    },
    {
      id: "82-listen-3",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I said I didn't know.",
      answer: "I said I didn't know.",
      acceptedAnswers: [
        "I said I didn't know.",
        "I said I didn't know",
        "I said I did not know.",
        "I said I did not know",
      ],
      explanation:
        'Duyulan cümle: **I said I didn\'t know.** ("Bilmediğimi söyledim.")',
    },
    {
      id: "82-listen-4",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He said (that) he lived in Ankara.",
      answer: "He said (that) he lived in Ankara.",
      acceptedAnswers: [
        "He said (that) he lived in Ankara.",
        "He said (that) he lived in Ankara",
      ],
      explanation:
        'Duyulan cümle: **He said (that) he lived in Ankara.** ("Ankara\'da yaşadığını söyledi.")',
    },
  ],
  test: [
    {
      id: "test-82-mc-1",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        '"Bize dün gerçeği anlattı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She told us the truth yesterday.",
        "He said (that) he was busy.",
        "She telled us the truth yesterday.",
        "She telling us the truth yesterday.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She told us the truth yesterday.** (tell + truth)",
    },
    {
      id: "test-82-mc-2",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ they had finished.** ("Bitirdiklerini söylediler.")',
      options: ["saying", "said", "sayed", "say"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **said**: They said they had finished. (Perfect → backshift)",
      speakText: "They said they had finished.",
    },
    {
      id: "test-82-mc-3",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ me (that) she would call.** ("Bana arayacağını söyledi.")',
      options: ["telling", "telled", "told", "tell"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **told**: She told me (that) she would call. (tell + object)",
      speakText: "She told me (that) she would call.",
    },
    {
      id: "test-82-mc-4",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He said (that) he _____ in Ankara.** ("Ankara\'da yaşadığını söyledi.")',
      options: ["lived", "living", "live"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **lived**: He said (that) he lived in Ankara. (am → was)",
      speakText: "He said (that) he lived in Ankara.",
    },
    {
      id: "test-82-mc-5",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ (that) he lived in Ankara.** ("Ankara\'da yaşadığını söyledi.")',
      options: ["said", "saying", "sayed", "say"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **said**: He said (that) he lived in Ankara. (am → was)",
      speakText: "He said (that) he lived in Ankara.",
    },
    {
      id: "test-82-mc-6",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She told me (that) she _____ call.** ("Bana arayacağını söyledi.")',
      options: ["would to", "woulds", "would", "does would"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would**: She told me (that) she would call. (tell + object)",
      speakText: "She told me (that) she would call.",
    },
    {
      id: "test-82-mc-7",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ us the truth yesterday.** ("Bize dün gerçeği anlattı.")',
      options: ["tell", "telled", "telling", "told"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **told**: She told us the truth yesterday. (tell + truth)",
      speakText: "She told us the truth yesterday.",
    },
    {
      id: "test-82-fb-1",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I said I _____ (know).** ("Bilmediğimi söyledim.")',
      answer: "didn't know",
      acceptedAnswers: ["didn't know", "did not know"],
      explanation:
        "Doğru cevap **didn't know**: I said I didn't know. (olumsuz)",
      speakText: "I said I didn't know.",
    },
    {
      id: "test-82-fb-2",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She told me (that) she _____ call.** ("Bana arayacağını söyledi.")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: She told me (that) she would call. (tell + object)",
      speakText: "She told me (that) she would call.",
    },
    {
      id: "test-82-fb-3",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He said (that) he _____ (be) busy.** ("Meşgul olduğunu söyledi.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: He said (that) he was busy. (say + that)",
      speakText: "He said (that) he was busy.",
    },
    {
      id: "test-82-tf-1",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"He said (that) he lived in Ankara." cümlesi ("Ankara\'da yaşadığını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He said (that) he lived in Ankara.** (am → was)",
      speakText: "He said (that) he lived in Ankara.",
    },
    {
      id: "test-82-tf-2",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"She told us the truth yesterday." cümlesi ("Bize dün gerçeği anlattı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She told us the truth yesterday.** (tell + truth)",
      speakText: "She told us the truth yesterday.",
    },
    {
      id: "test-82-tf-3",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"I said I didn\'t knows." cümlesi ("Bilmediğimi söyledim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **didn't knows** yerine **didn't know** gelmeli: I said I didn't know.",
    },
    {
      id: "test-82-tf-4",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"He said (that) he were busy." cümlesi ("Meşgul olduğunu söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: He said (that) he was busy.",
    },
    {
      id: "test-82-listen-1",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They said they had finished.",
      answer: "They said they had finished.",
      acceptedAnswers: [
        "They said they had finished.",
        "They said they had finished",
      ],
      explanation:
        'Duyulan cümle: **They said they had finished.** ("Bitirdiklerini söylediler.")',
    },
    {
      id: "test-82-listen-2",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He said (that) he was busy.",
      answer: "He said (that) he was busy.",
      acceptedAnswers: [
        "He said (that) he was busy.",
        "He said (that) he was busy",
      ],
      explanation:
        'Duyulan cümle: **He said (that) he was busy.** ("Meşgul olduğunu söyledi.")',
    },
  ],
};
