import type { TopicContent } from "@/data/grammar/types";

export const topicContent85: TopicContent = {
  topicId: "85",
  level: "B1",
  title: "Aktarım Fiilleri",
  titleEng: "Reporting Verbs",
  titleEx: "Deny, Admit, Suggest, Advise, Warn, Insist",
  intro:
    "**\\Say\\** ve **\\tell\\** sözü aktarır, aktarım fiilleri ise sözün niyetini de anlatır: inkâr, itiraf, öneri, uyarı. **\\He denied taking the money.\\** cümlesi tek kelimeyle bütün konuşmayı özetler. Her fiilin kendi kalıbı vardır: **\\deny / admit / suggest\\** + **\\-ing\\**, **\\advise / warn\\** + kişi + **\\to\\**, **\\insist on\\** + **\\-ing\\**. **\\Suggest\\** fiilinden sonra **\\to\\** gelmemesi özellikle akılda tutulmalıdır.",
  testIntro:
    "Bu test, **Aktarım Fiilleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "85-1",
        title: "Aktarım Fiilleri",
        titleEn: "Reporting Verbs",
        paragraphs: [
          "Aktarım fiilleri dolaylı anlatımı çeşitlendirir: **\\He denied that he had taken the money.\\** **\\She admitted stealing the pen.\\** (= **\\admitted that she had stolen\\**)",
          "**\\Suggest\\** + **\\‑ing\\** veya **\\that\\** + should: **\\He suggested going home.\\** **\\Warn\\** + object + **\\not to\\**: **\\They warned us not to swim.\\**",
          "Fiil seçimi anlamı netleştirir: inkâr, kabul, öneri, uyarı.",
          "Bir tartışma özetinde **\\deny\\**, **\\admit\\**, **\\suggest\\** içeren üç cümle kur.",
        ],
        examplesTitle: "Aktarım fiilleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\denied\\ (that) he \\had lied\\.",
            tr: "Yalan söylediğini inkâr etti.",
            note: "deny + that",
          },
          {
            en: "She \\admitted\\ \\making\\ a mistake.",
            tr: "Hata yaptığını kabul etti.",
            note: "admit + -ing",
          },
          {
            en: "They \\suggested\\ \\leaving\\ early.",
            tr: "Erken ayrılmayı önerdiler.",
            note: "suggest + -ing",
          },
          {
            en: "The guide \\warned\\ us \\not to feed\\ the animals.",
            tr: "Rehber hayvanları beslemememiz konusunda uyardı.",
            note: "warn + not to",
          },
          {
            en: "He \\insisted\\ (that) we \\should stay\\.",
            tr: "Kalışmamızda ısrar etti.",
            note: "insist + should",
          },
          {
            en: "She \\advised\\ me \\to see\\ a doctor.",
            tr: "Doktora gitmemi tavsiye etti.",
            note: "advise + to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "85-mc-1",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He insisted (that) we _____.** ("Kalışmamızda ısrar etti.")',
      options: [
        "should stays",
        "should stay",
        "should staying",
        "should to stay",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **should stay**: He insisted (that) we should stay. (insist + should)",
      speakText: "He insisted (that) we should stay.",
    },
    {
      id: "85-mc-2",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"Doktora gitmemi tavsiye etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She advise me to see a doctor.",
        "She advised me seeing a doctor.",
        "She advised me see a doctor.",
        "She advised me to see a doctor.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She advised me to see a doctor.** (advise + to)",
    },
    {
      id: "85-mc-3",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She advised me _____ a doctor.** ("Doktora gitmemi tavsiye etti.")',
      options: ["seeing", "to seeing", "to see", "see"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **to see**: She advised me to see a doctor. (advise + to)",
      speakText: "She advised me to see a doctor.",
    },
    {
      id: "85-mc-4",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ (that) he had lied.** ("Yalan söylediğini inkâr etti.")',
      options: ["denied", "denying", "deny"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **denied**: He denied (that) he had lied. (deny + that)",
      speakText: "He denied (that) he had lied.",
    },
    {
      id: "85-mc-5",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"He insisted (that) we should stay." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılmayı önerdiler.",
        "Doktora gitmemi tavsiye etti.",
        "Rehber hayvanları beslemememiz konusunda uyardı.",
        "Kalışmamızda ısrar etti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kalışmamızda ısrar etti.**",
      speakText: "He insisted (that) we should stay.",
    },
    {
      id: "85-mc-6",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"She advised me to see a doctor." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılmayı önerdiler.",
        "Hata yaptığını kabul etti.",
        "Doktora gitmemi tavsiye etti.",
        "Rehber hayvanları beslemememiz konusunda uyardı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Doktora gitmemi tavsiye etti.**",
      speakText: "She advised me to see a doctor.",
    },
    {
      id: "85-mc-7",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The guide _____ us not to feed the animals.** ("Rehber hayvanları beslemememiz konusunda uyardı.")',
      options: ["warning", "warned", "warn"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **warned**: The guide warned us not to feed the animals. (warn + not to)",
      speakText: "The guide warned us not to feed the animals.",
    },
    {
      id: "85-mc-8",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"Yalan söylediğini inkâr etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He deny (that) he had lied.",
        "He denied (that) he has lied.",
        "He denied (that) he have lied.",
        "He denied (that) he had lied.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He denied (that) he had lied.** (deny + that)",
    },
    {
      id: "85-mc-9",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt: '"He denied (that) he had lied." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılmayı önerdiler.",
        "Kalışmamızda ısrar etti.",
        "Rehber hayvanları beslemememiz konusunda uyardı.",
        "Yalan söylediğini inkâr etti.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yalan söylediğini inkâr etti.**",
      speakText: "He denied (that) he had lied.",
    },
    {
      id: "85-mc-10",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"The guide warned us not to feed the animals." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kalışmamızda ısrar etti.",
        "Rehber hayvanları beslemememiz konusunda uyardı.",
        "Yalan söylediğini inkâr etti.",
        "Doktora gitmemi tavsiye etti.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Rehber hayvanları beslemememiz konusunda uyardı.**",
      speakText: "The guide warned us not to feed the animals.",
    },
    {
      id: "85-mc-11",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They suggested _____ early.** ("Erken ayrılmayı önerdiler.")',
      options: ["leave", "leaving", "left", "to leave"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **leaving**: They suggested leaving early. (suggest + -ing)",
      speakText: "They suggested leaving early.",
    },
    {
      id: "85-mc-12",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ (that) we should stay.** ("Kalışmamızda ısrar etti.")',
      options: ["insisting", "insist", "insisted"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **insisted**: He insisted (that) we should stay. (insist + should)",
      speakText: "He insisted (that) we should stay.",
    },
    {
      id: "85-mc-13",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"She admitted making a mistake." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılmayı önerdiler.",
        "Hata yaptığını kabul etti.",
        "Rehber hayvanları beslemememiz konusunda uyardı.",
        "Yalan söylediğini inkâr etti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Hata yaptığını kabul etti.**",
      speakText: "She admitted making a mistake.",
    },
    {
      id: "85-mc-14",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She admitted _____ a mistake.** ("Hata yaptığını kabul etti.")',
      options: ["made", "to make", "making", "make"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **making**: She admitted making a mistake. (admit + -ing)",
      speakText: "She admitted making a mistake.",
    },
    {
      id: "85-mc-15",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He denied (that) he _____.** ("Yalan söylediğini inkâr etti.")',
      options: ["have lied", "having lied", "has lied", "had lied"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had lied**: He denied (that) he had lied. (deny + that)",
      speakText: "He denied (that) he had lied.",
    },
    {
      id: "85-mc-16",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt: '"They suggested leaving early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken ayrılmayı önerdiler.",
        "Yalan söylediğini inkâr etti.",
        "Doktora gitmemi tavsiye etti.",
        "Hata yaptığını kabul etti.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Erken ayrılmayı önerdiler.**",
      speakText: "They suggested leaving early.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "85-fb-1",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He denied (that) he _____.** ("Yalan söylediğini inkâr etti.")',
      answer: "had lied",
      acceptedAnswers: ["had lied"],
      explanation:
        "Doğru cevap **had lied**: He denied (that) he had lied. (deny + that)",
      speakText: "He denied (that) he had lied.",
    },
    {
      id: "85-fb-2",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (insist) (that) we should stay.** ("Kalışmamızda ısrar etti.")',
      answer: "insisted",
      acceptedAnswers: ["insisted"],
      explanation:
        "Doğru cevap **insisted**: He insisted (that) we should stay. (insist + should)",
      speakText: "He insisted (that) we should stay.",
    },
    {
      id: "85-fb-3",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (advise) me to see a doctor.** ("Doktora gitmemi tavsiye etti.")',
      answer: "advised",
      acceptedAnswers: ["advised"],
      explanation:
        "Doğru cevap **advised**: She advised me to see a doctor. (advise + to)",
      speakText: "She advised me to see a doctor.",
    },
    {
      id: "85-fb-4",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The guide warned us _____ (feed) the animals.** ("Rehber hayvanları beslemememiz konusunda uyardı.")',
      answer: "not to feed",
      acceptedAnswers: ["not to feed"],
      explanation:
        "Doğru cevap **not to feed**: The guide warned us not to feed the animals. (warn + not to)",
      speakText: "The guide warned us not to feed the animals.",
    },
    {
      id: "85-fb-5",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He insisted (that) we _____ (stay).** ("Kalışmamızda ısrar etti.")',
      answer: "should stay",
      acceptedAnswers: ["should stay"],
      explanation:
        "Doğru cevap **should stay**: He insisted (that) we should stay. (insist + should)",
      speakText: "He insisted (that) we should stay.",
    },
    {
      id: "85-fb-6",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They suggested _____ (leave) early.** ("Erken ayrılmayı önerdiler.")',
      answer: "leaving",
      acceptedAnswers: ["leaving"],
      explanation:
        "Doğru cevap **leaving**: They suggested leaving early. (suggest + -ing)",
      speakText: "They suggested leaving early.",
    },
    {
      id: "85-fb-7",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ making a mistake.** ("Hata yaptığını kabul etti.")',
      answer: "admitted",
      acceptedAnswers: ["admitted"],
      explanation:
        "Doğru cevap **admitted**: She admitted making a mistake. (admit + -ing)",
      speakText: "She admitted making a mistake.",
    },
    {
      id: "85-fb-8",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She advised me _____ (see) a doctor.** ("Doktora gitmemi tavsiye etti.")',
      answer: "to see",
      acceptedAnswers: ["to see"],
      explanation:
        "Doğru cevap **to see**: She advised me to see a doctor. (advise + to)",
      speakText: "She advised me to see a doctor.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "85-tf-1",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"He insisted (that) we should stay." cümlesi ("Kalışmamızda ısrar etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He insisted (that) we should stay.** (insist + should)",
      speakText: "He insisted (that) we should stay.",
    },
    {
      id: "85-tf-2",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"They suggested to leave early." cümlesi ("Erken ayrılmayı önerdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to leave** yerine **leaving** gelmeli: They suggested leaving early.",
    },
    {
      id: "85-tf-3",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"She admitted making a mistake." cümlesi ("Hata yaptığını kabul etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She admitted making a mistake.** (admit + -ing)",
      speakText: "She admitted making a mistake.",
    },
    {
      id: "85-tf-4",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"She admitted to make a mistake." cümlesi ("Hata yaptığını kabul etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to make** yerine **making** gelmeli: She admitted making a mistake.",
    },
    {
      id: "85-tf-5",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"The guide warned us not to feed the animals." cümlesi ("Rehber hayvanları beslemememiz konusunda uyardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The guide warned us not to feed the animals.** (warn + not to)",
      speakText: "The guide warned us not to feed the animals.",
    },
    {
      id: "85-tf-6",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"The guide warned us not to feeds the animals." cümlesi ("Rehber hayvanları beslemememiz konusunda uyardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **not to feeds** yerine **not to feed** gelmeli: The guide warned us not to feed the animals.",
    },
    {
      id: "85-tf-7",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"They suggested leaving early." cümlesi ("Erken ayrılmayı önerdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They suggested leaving early.** (suggest + -ing)",
      speakText: "They suggested leaving early.",
    },
    {
      id: "85-tf-8",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"She advised me to see a doctor." cümlesi ("Doktora gitmemi tavsiye etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She advised me to see a doctor.** (advise + to)",
      speakText: "She advised me to see a doctor.",
    },
  ],
  exercisesMatching: [
    {
      id: "85-match-1",
      subtopicId: "85-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
      ],
    },
    {
      id: "85-match-2",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
      ],
    },
    {
      id: "85-match-3",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
      ],
    },
    {
      id: "85-match-4",
      subtopicId: "85-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
      ],
    },
    {
      id: "85-match-5",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
      ],
    },
    {
      id: "85-match-6",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
      ],
    },
    {
      id: "85-match-7",
      subtopicId: "85-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
      ],
    },
    {
      id: "85-match-8",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
      ],
    },
    {
      id: "85-match-9",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
      ],
    },
    {
      id: "85-match-10",
      subtopicId: "85-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
      ],
    },
    {
      id: "85-match-11",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
      ],
    },
    {
      id: "85-match-12",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
      ],
    },
    {
      id: "85-match-13",
      subtopicId: "85-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
      ],
    },
    {
      id: "85-match-14",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "He insisted (that) we should stay.",
          right: "Kalışmamızda ısrar etti.",
        },
        {
          left: "She admitted making a mistake.",
          right: "Hata yaptığını kabul etti.",
        },
      ],
    },
    {
      id: "85-match-15",
      subtopicId: "85-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He denied (that) he had lied.",
          right: "Yalan söylediğini inkâr etti.",
        },
        {
          left: "The guide warned us not to feed the animals.",
          right: "Rehber hayvanları beslemememiz konusunda uyardı.",
        },
        {
          left: "She advised me to see a doctor.",
          right: "Doktora gitmemi tavsiye etti.",
        },
        {
          left: "They suggested leaving early.",
          right: "Erken ayrılmayı önerdiler.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "85-cw-1",
      subtopicId: "85-1",
      type: "crossword",
      rows: 8,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'They suggested _____ (leave) early. ("Erken ayrılmayı önerdiler.")',
          answer: "LEAVING",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He _____ (deny) (that) he had lied. ("Yalan söylediğini inkâr etti.")',
          answer: "DENIED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'He _____ (insist) (that) we should stay. ("Kalışmamızda ısrar etti.")',
          answer: "INSISTED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She _____ making a mistake. ("Hata yaptığını kabul etti.")',
          answer: "ADMITTED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'She _____ (advise) me to see a doctor. ("Doktora gitmemi tavsiye etti.")',
          answer: "ADVISED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'The guide _____ (warn) us not to feed the animals. ("Rehber hayvanları beslemememiz konusunda uyardı.")',
          answer: "WARNED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'They _____ (suggest) leaving early. ("Erken ayrılmayı önerdiler.")',
          answer: "SUGGESTED",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'She admitted _____ (make) a mistake. ("Hata yaptığını kabul etti.")',
          answer: "MAKING",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "85-listen-1",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They suggested leaving early.",
      answer: "They suggested leaving early.",
      acceptedAnswers: [
        "They suggested leaving early.",
        "They suggested leaving early",
      ],
      explanation:
        'Duyulan cümle: **They suggested leaving early.** ("Erken ayrılmayı önerdiler.")',
    },
    {
      id: "85-listen-2",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He denied (that) he had lied.",
      answer: "He denied (that) he had lied.",
      acceptedAnswers: [
        "He denied (that) he had lied.",
        "He denied (that) he had lied",
      ],
      explanation:
        'Duyulan cümle: **He denied (that) he had lied.** ("Yalan söylediğini inkâr etti.")',
    },
    {
      id: "85-listen-3",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The guide warned us not to feed the animals.",
      answer: "The guide warned us not to feed the animals.",
      acceptedAnswers: [
        "The guide warned us not to feed the animals.",
        "The guide warned us not to feed the animals",
      ],
      explanation:
        'Duyulan cümle: **The guide warned us not to feed the animals.** ("Rehber hayvanları beslemememiz konusunda uyardı.")',
    },
    {
      id: "85-listen-4",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She advised me to see a doctor.",
      answer: "She advised me to see a doctor.",
      acceptedAnswers: [
        "She advised me to see a doctor.",
        "She advised me to see a doctor",
      ],
      explanation:
        'Duyulan cümle: **She advised me to see a doctor.** ("Doktora gitmemi tavsiye etti.")',
    },
  ],
  test: [
    {
      id: "test-85-mc-1",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"Hata yaptığını kabul etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She admitted make a mistake.",
        "She admitted to make a mistake.",
        "The guide warned us not to feed the animals.",
        "She admitted making a mistake.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She admitted making a mistake.** (admit + -ing)",
    },
    {
      id: "test-85-mc-2",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"Rehber hayvanları beslemememiz konusunda uyardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The guide warn us not to feed the animals.",
        "The guide warned us not to feed the animals.",
        "The guide warning us not to feed the animals.",
        "The guide warned us not to feeds the animals.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The guide warned us not to feed the animals.** (warn + not to)",
    },
    {
      id: "test-85-mc-3",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"Kalışmamızda ısrar etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He insisted (that) we should stay.",
        "He insisting (that) we should stay.",
        "He insist (that) we should stay.",
        "He insisted (that) we should to stay.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He insisted (that) we should stay.** (insist + should)",
    },
    {
      id: "test-85-mc-4",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ leaving early.** ("Erken ayrılmayı önerdiler.")',
      options: ["suggest", "suggesting", "suggested"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **suggested**: They suggested leaving early. (suggest + -ing)",
      speakText: "They suggested leaving early.",
    },
    {
      id: "test-85-mc-5",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The guide warned us _____ the animals.** ("Rehber hayvanları beslemememiz konusunda uyardı.")',
      options: ["not to feed", "not to feeds", "not to fed", "not to feeding"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **not to feed**: The guide warned us not to feed the animals. (warn + not to)",
      speakText: "The guide warned us not to feed the animals.",
    },
    {
      id: "test-85-mc-6",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ me to see a doctor.** ("Doktora gitmemi tavsiye etti.")',
      options: ["advise", "advising", "advised"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **advised**: She advised me to see a doctor. (advise + to)",
      speakText: "She advised me to see a doctor.",
    },
    {
      id: "test-85-mc-7",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        '"Erken ayrılmayı önerdiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They suggested leaving early.",
        "They suggest leaving early.",
        "They suggesting leaving early.",
        "They suggested leave early.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **They suggested leaving early.** (suggest + -ing)",
    },
    {
      id: "test-85-fb-1",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She admitted _____ (make) a mistake.** ("Hata yaptığını kabul etti.")',
      answer: "making",
      acceptedAnswers: ["making"],
      explanation:
        "Doğru cevap **making**: She admitted making a mistake. (admit + -ing)",
      speakText: "She admitted making a mistake.",
    },
    {
      id: "test-85-fb-2",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (suggest) leaving early.** ("Erken ayrılmayı önerdiler.")',
      answer: "suggested",
      acceptedAnswers: ["suggested"],
      explanation:
        "Doğru cevap **suggested**: They suggested leaving early. (suggest + -ing)",
      speakText: "They suggested leaving early.",
    },
    {
      id: "test-85-fb-3",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The guide _____ (warn) us not to feed the animals.** ("Rehber hayvanları beslemememiz konusunda uyardı.")',
      answer: "warned",
      acceptedAnswers: ["warned"],
      explanation:
        "Doğru cevap **warned**: The guide warned us not to feed the animals. (warn + not to)",
      speakText: "The guide warned us not to feed the animals.",
    },
    {
      id: "test-85-fb-4",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (deny) (that) he had lied.** ("Yalan söylediğini inkâr etti.")',
      answer: "denied",
      acceptedAnswers: ["denied"],
      explanation:
        "Doğru cevap **denied**: He denied (that) he had lied. (deny + that)",
      speakText: "He denied (that) he had lied.",
    },
    {
      id: "test-85-tf-1",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"He insisted (that) we should to stay." cümlesi ("Kalışmamızda ısrar etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **should to stay** yerine **should stay** gelmeli: He insisted (that) we should stay.",
    },
    {
      id: "test-85-tf-2",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"He denying (that) he had lied." cümlesi ("Yalan söylediğini inkâr etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **denying** yerine **denied** gelmeli: He denied (that) he had lied.",
    },
    {
      id: "test-85-tf-3",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"He denied (that) he had lied." cümlesi ("Yalan söylediğini inkâr etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He denied (that) he had lied.** (deny + that)",
      speakText: "He denied (that) he had lied.",
    },
    {
      id: "test-85-tf-4",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"She advising me to see a doctor." cümlesi ("Doktora gitmemi tavsiye etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **advising** yerine **advised** gelmeli: She advised me to see a doctor.",
    },
    {
      id: "test-85-listen-1",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She admitted making a mistake.",
      answer: "She admitted making a mistake.",
      acceptedAnswers: [
        "She admitted making a mistake.",
        "She admitted making a mistake",
      ],
      explanation:
        'Duyulan cümle: **She admitted making a mistake.** ("Hata yaptığını kabul etti.")',
    },
    {
      id: "test-85-listen-2",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He insisted (that) we should stay.",
      answer: "He insisted (that) we should stay.",
      acceptedAnswers: [
        "He insisted (that) we should stay.",
        "He insisted (that) we should stay",
      ],
      explanation:
        'Duyulan cümle: **He insisted (that) we should stay.** ("Kalışmamızda ısrar etti.")',
    },
  ],
};
