import type { TopicContent } from "@/data/grammar/types";

export const topicContent74: TopicContent = {
  topicId: "74",
  level: "B1",
  title: "Üçüncü Koşul",
  titleEng: "Third Conditional",
  titleEx: "If + Past Perfect, Would Have + V3",
  intro:
    "Üçüncü koşul, geçmişte olmamış bir şeyi olmuş gibi düşünür ve sonucunun nasıl değişeceğini anlatır: **\\If I had studied, I would have passed.\\** (Çalışsaydım geçerdim, ama çalışmadım.) **\\If\\** tarafında **Past Perfect**, sonuç tarafında **\\would have\\** + **V3** bulunur. Geçmiş artık değiştirilemeyeceği için bu yapı çoğunlukla pişmanlık, eleştiri ya da rahatlama taşır.",
  testIntro:
    "Bu test, **Üçüncü Koşul** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **15 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "74-1",
        title: "Üçüncü Koşul",
        titleEn: "Third Conditional",
        paragraphs: [
          "**\\Third conditional\\** geçmiş pişmanlık ve imkânsız geri dönüş: **\\If I had studied, I would have passed.\\** **\\If\\** → **\\had + V3\\**; sonuç → **\\would have + V3\\**.",
          "Türkçede «-seydi … -miş olurdu» çevirisi bu yapıya karşılık gelir. İki olay da artık değiştirilemez.",
          "**\\Could have\\** ve **\\might have\\** sonuç kısmında alternatif modal olabilir.",
          "Geçmişteki bir hatayı düşün; **\\Third conditional\\** ile iki cümle kur.",
        ],
        examplesTitle: "Third conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I had known\\, I \\would have told\\ you.",
            tr: "Bilseydim sana söylerdim.",
            note: "bilgi yoktu",
          },
          {
            en: "She \\would have caught\\ the train \\if she had left\\ earlier.",
            tr: "Daha erken çıksaydı trene yetişirdi.",
            note: "ters düzen",
          },
          {
            en: "\\If they hadn't invited\\ us, we \\wouldn't have come\\.",
            tr: "Davet etmeselerdi gelmezdik.",
            note: "olumsuz",
          },
          {
            en: "I \\could have helped\\ \\if you had asked\\.",
            tr: "Sorsaydın yardım edebilirdim.",
            note: "could have",
          },
          {
            en: "\\If he had driven\\ carefully, he \\wouldn't have crashed\\.",
            tr: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
            note: "neden-sonuç",
          },
          {
            en: "What \\would you have done\\ \\if you had been\\ me?",
            tr: "Benim yerimde olsaydın ne yapardın?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "74-mc-1",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ if you had asked.** ("Sorsaydın yardım edebilirdim.")',
      options: [
        "coulds have helped",
        "could have helped",
        "could have helping",
        "could have help",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **could have helped**: I could have helped if you had asked. (could have)",
      speakText: "I could have helped if you had asked.",
    },
    {
      id: "74-mc-2",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What _____ if you had been me?** ("Benim yerimde olsaydın ne yapardın?")',
      options: [
        "woulds you have done",
        "would your have done",
        "would you has done",
        "would you have done",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would you have done**: What would you have done if you had been me? (soru)",
      speakText: "What would you have done if you had been me?",
    },
    {
      id: "74-mc-3",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"What would you have done if you had been me?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Sorsaydın yardım edebilirdim.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Benim yerimde olsaydın ne yapardın?",
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Benim yerimde olsaydın ne yapardın?**",
      speakText: "What would you have done if you had been me?",
    },
    {
      id: "74-mc-4",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"She would have caught the train if she had left earlier." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        "Benim yerimde olsaydın ne yapardın?",
        "Daha erken çıksaydı trene yetişirdi.",
        "Sorsaydın yardım edebilirdim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Daha erken çıksaydı trene yetişirdi.**",
      speakText: "She would have caught the train if she had left earlier.",
    },
    {
      id: "74-mc-5",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"I could have helped if you had asked." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken çıksaydı trene yetişirdi.",
        "Sorsaydın yardım edebilirdim.",
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sorsaydın yardım edebilirdim.**",
      speakText: "I could have helped if you had asked.",
    },
    {
      id: "74-mc-6",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ us, we wouldn\'t have come.** ("Davet etmeselerdi gelmezdik.")',
      options: [
        "If they hadn't invited",
        "If they hadn't inviting",
        "If they hadn't invite",
        "If them hadn't invited",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **If they hadn't invited**: If they hadn't invited us, we wouldn't have come. (olumsuz)",
      speakText: "If they hadn't invited us, we wouldn't have come.",
    },
    {
      id: "74-mc-7",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If he had driven carefully, he _____.** ("Dikkatli sürmüş olsaydı kaza yapmazdı.")',
      options: [
        "don't would have crashed",
        "wouldn't to have crashed",
        "wouldn't has crashed",
        "wouldn't have crashed",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **wouldn't have crashed**: If he had driven carefully, he wouldn't have crashed. (neden-sonuç)",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
    },
    {
      id: "74-mc-8",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I had known, I _____ you.** ("Bilseydim sana söylerdim.")',
      options: [
        "would have telling",
        "would have told",
        "would have tell",
        "would have telled",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would have told**: If I had known, I would have told you. (bilgi yoktu)",
      speakText: "If I had known, I would have told you.",
    },
    {
      id: "74-mc-9",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If they hadn\'t invited us, we _____.** ("Davet etmeselerdi gelmezdik.")',
      options: [
        "wouldn't to have come",
        "don't would have come",
        "wouldn't has come",
        "wouldn't have come",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **wouldn't have come**: If they hadn't invited us, we wouldn't have come. (olumsuz)",
      speakText: "If they hadn't invited us, we wouldn't have come.",
    },
    {
      id: "74-mc-10",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ the train if she had left earlier.** ("Daha erken çıksaydı trene yetişirdi.")',
      options: [
        "would have caught",
        "would have catch",
        "would have catching",
        "would have catched",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would have caught**: She would have caught the train if she had left earlier. (ters düzen)",
      speakText: "She would have caught the train if she had left earlier.",
    },
    {
      id: "74-mc-11",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken çıksaydı trene yetişirdi.",
        "Benim yerimde olsaydın ne yapardın?",
        "Bilseydim sana söylerdim.",
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bilseydim sana söylerdim.**",
      speakText: "If I had known, I would have told you.",
    },
    {
      id: "74-mc-12",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        "\"If they hadn't invited us, we wouldn't have come.\" ifadesinin Türkçesi hangisidir?",
      options: [
        "Sorsaydın yardım edebilirdim.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Benim yerimde olsaydın ne yapardın?",
        "Davet etmeselerdi gelmezdik.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Davet etmeselerdi gelmezdik.**",
      speakText: "If they hadn't invited us, we wouldn't have come.",
    },
    {
      id: "74-mc-13",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Benim yerimde olsaydın ne yapardın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What would your have done if you had been me?",
        "What would you have done if your had been me?",
        "What would you have done if you had been me?",
        "What woulds you have done if you had been me?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **What would you have done if you had been me?** (soru)",
    },
    {
      id: "74-mc-14",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She would have caught the train _____ earlier.** ("Daha erken çıksaydı trene yetişirdi.")',
      options: [
        "if she had left",
        "if she had leave",
        "if she had leaved",
        "if she had leaving",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **if she had left**: She would have caught the train if she had left earlier. (ters düzen)",
      speakText: "She would have caught the train if she had left earlier.",
    },
    {
      id: "74-mc-15",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        "Davet etmeselerdi gelmezdik.",
        "Benim yerimde olsaydın ne yapardın?",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Dikkatli sürmüş olsaydı kaza yapmazdı.**",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
    },
    {
      id: "74-mc-16",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, I would have told you.** ("Bilseydim sana söylerdim.")',
      options: [
        "If I had know",
        "If I had known",
        "If I had knowing",
        "If I had knew",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **If I had known**: If I had known, I would have told you. (bilgi yoktu)",
      speakText: "If I had known, I would have told you.",
    },
    {
      id: "74-mc-17",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ carefully, he wouldn\'t have crashed.** ("Dikkatli sürmüş olsaydı kaza yapmazdı.")',
      options: [
        "If he had drive",
        "If he had driving",
        "If he had driven",
        "If he had drove",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **If he had driven**: If he had driven carefully, he wouldn't have crashed. (neden-sonuç)",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "74-fb-1",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (help) if you had asked.** ("Sorsaydın yardım edebilirdim.")',
      answer: "could have helped",
      acceptedAnswers: ["could have helped"],
      explanation:
        "Doğru cevap **could have helped**: I could have helped if you had asked. (could have)",
      speakText: "I could have helped if you had asked.",
    },
    {
      id: "74-fb-2",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If he had driven carefully, he _____.** ("Dikkatli sürmüş olsaydı kaza yapmazdı.")',
      answer: "wouldn't have crashed",
      acceptedAnswers: ["wouldn't have crashed", "would not have crashed"],
      explanation:
        "Doğru cevap **wouldn't have crashed**: If he had driven carefully, he wouldn't have crashed. (neden-sonuç)",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
    },
    {
      id: "74-fb-3",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I had known, I _____ (tell) you.** ("Bilseydim sana söylerdim.")',
      answer: "would have told",
      acceptedAnswers: ["would have told"],
      explanation:
        "Doğru cevap **would have told**: If I had known, I would have told you. (bilgi yoktu)",
      speakText: "If I had known, I would have told you.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "74-tf-1",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invite us, we wouldn\'t have come." cümlesi ("Davet etmeselerdi gelmezdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If they hadn't invite** yerine **If they hadn't invited** gelmeli: If they hadn't invited us, we wouldn't have come.",
    },
    {
      id: "74-tf-2",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have help if you had asked." cümlesi ("Sorsaydın yardım edebilirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **could have help** yerine **could have helped** gelmeli: I could have helped if you had asked.",
    },
    {
      id: "74-tf-3",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invited us, we wouldn\'t have come." cümlesi ("Davet etmeselerdi gelmezdik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If they hadn't invited us, we wouldn't have come.** (olumsuz)",
      speakText: "If they hadn't invited us, we wouldn't have come.",
    },
    {
      id: "74-tf-4",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if your had been me?" cümlesi ("Benim yerimde olsaydın ne yapardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **if your had been** yerine **if you had been** gelmeli: What would you have done if you had been me?",
    },
    {
      id: "74-tf-5",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have catch the train if she had left earlier." cümlesi ("Daha erken çıksaydı trene yetişirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would have catch** yerine **would have caught** gelmeli: She would have caught the train if she had left earlier.",
    },
    {
      id: "74-tf-6",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he don\'t would have crashed." cümlesi ("Dikkatli sürmüş olsaydı kaza yapmazdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **don't would have crashed** yerine **wouldn't have crashed** gelmeli: If he had driven carefully, he wouldn't have crashed.",
    },
    {
      id: "74-tf-7",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." cümlesi ("Dikkatli sürmüş olsaydı kaza yapmazdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If he had driven carefully, he wouldn't have crashed.** (neden-sonuç)",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
    },
    {
      id: "74-tf-8",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have tell you." cümlesi ("Bilseydim sana söylerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would have tell** yerine **would have told** gelmeli: If I had known, I would have told you.",
    },
  ],
  exercisesMatching: [
    {
      id: "74-match-1",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
      ],
    },
    {
      id: "74-match-2",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
      ],
    },
    {
      id: "74-match-3",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
      ],
    },
    {
      id: "74-match-4",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
    {
      id: "74-match-5",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "74-match-6",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
      ],
    },
    {
      id: "74-match-7",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
    {
      id: "74-match-8",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
      ],
    },
    {
      id: "74-match-9",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
      ],
    },
    {
      id: "74-match-10",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
    {
      id: "74-match-11",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
      ],
    },
    {
      id: "74-match-12",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
    {
      id: "74-match-13",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
      ],
    },
    {
      id: "74-match-14",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "74-match-15",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "74-listen-1",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If they hadn't invited us, we wouldn't have come.",
      answer: "If they hadn't invited us, we wouldn't have come.",
      acceptedAnswers: [
        "If they hadn't invited us, we wouldn't have come.",
        "If they hadn't invited us we wouldn't have come.",
        "If they hadn't invited us, we wouldn't have come",
        "If they had not invited us, we wouldn't have come.",
        "If they had not invited us we wouldn't have come.",
        "If they had not invited us, we wouldn't have come",
        "If they hadn't invited us, we would not have come.",
        "If they hadn't invited us we would not have come.",
        "If they hadn't invited us, we would not have come",
        "If they had not invited us, we would not have come.",
        "If they had not invited us we would not have come.",
        "If they had not invited us, we would not have come",
      ],
      explanation:
        "Duyulan cümle: **If they hadn't invited us, we wouldn't have come.** (\"Davet etmeselerdi gelmezdik.\")",
    },
    {
      id: "74-listen-2",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She would have caught the train if she had left earlier.",
      answer: "She would have caught the train if she had left earlier.",
      acceptedAnswers: [
        "She would have caught the train if she had left earlier.",
        "She would have caught the train if she had left earlier",
      ],
      explanation:
        'Duyulan cümle: **She would have caught the train if she had left earlier.** ("Daha erken çıksaydı trene yetişirdi.")',
    },
    {
      id: "74-listen-3",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "If I had known I would have told you.",
        "If I had known, I would have told you",
        "If I had known, I'd have told you.",
        "If I had known I'd have told you.",
        "If I had known, I'd have told you",
      ],
      explanation:
        'Duyulan cümle: **If I had known, I would have told you.** ("Bilseydim sana söylerdim.")',
    },
    {
      id: "74-listen-4",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
      answer: "If he had driven carefully, he wouldn't have crashed.",
      acceptedAnswers: [
        "If he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed",
        "If he had driven carefully, he would not have crashed.",
        "If he had driven carefully he would not have crashed.",
        "If he had driven carefully, he would not have crashed",
      ],
      explanation:
        'Duyulan cümle: **If he had driven carefully, he wouldn\'t have crashed.** ("Dikkatli sürmüş olsaydı kaza yapmazdı.")',
    },
  ],
  test: [
    {
      id: "test-74-mc-1",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Sorsaydın yardım edebilirdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I could have helping if you had asked.",
        "I could have helped if you had asked.",
        "I could have helped if you had asking.",
        "I could have help if you had asked.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I could have helped if you had asked.** (could have)",
    },
    {
      id: "test-74-mc-2",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I could have helped _____.** ("Sorsaydın yardım edebilirdim.")',
      options: [
        "if you had asking",
        "if you had ask",
        "if your had asked",
        "if you had asked",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **if you had asked**: I could have helped if you had asked. (could have)",
      speakText: "I could have helped if you had asked.",
    },
    {
      id: "test-74-mc-3",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Bilseydim sana söylerdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I had know, I would have told you.",
        "If I had known, I would have tell you.",
        "If I had known, I would have told you.",
        "If I had knew, I would have told you.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If I had known, I would have told you.** (bilgi yoktu)",
    },
    {
      id: "test-74-mc-4",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken çıksaydı trene yetişirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She would have catching the train if she had left earlier.",
        "She would have caught the train if she had leave earlier.",
        "She would have caught the train if she had leaving earlier.",
        "She would have caught the train if she had left earlier.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She would have caught the train if she had left earlier.** (ters düzen)",
    },
    {
      id: "test-74-mc-5",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **What would you have done _____ me?** ("Benim yerimde olsaydın ne yapardın?")',
      options: [
        "if you had been",
        "if yours had been",
        "if your had been",
        "if you has been",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **if you had been**: What would you have done if you had been me? (soru)",
      speakText: "What would you have done if you had been me?",
    },
    {
      id: "test-74-mc-6",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatli sürmüş olsaydı kaza yapmazdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If he had drive carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't has crashed.",
        "If he had drove carefully, he wouldn't have crashed.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **If he had driven carefully, he wouldn't have crashed.** (neden-sonuç)",
    },
    {
      id: "test-74-mc-7",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Davet etmeselerdi gelmezdik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If they hadn't invited us, we wouldn't have come.",
        "If they hadn't invited us, we don't would have come.",
        "If they hadn't invited us, we wouldn't has come.",
        "If they hadn't invite us, we wouldn't have come.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If they hadn't invited us, we wouldn't have come.** (olumsuz)",
    },
    {
      id: "test-74-fb-1",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If they hadn\'t invited us, we _____ (come).** ("Davet etmeselerdi gelmezdik.")',
      answer: "wouldn't have come",
      acceptedAnswers: ["wouldn't have come", "would not have come"],
      explanation:
        "Doğru cevap **wouldn't have come**: If they hadn't invited us, we wouldn't have come. (olumsuz)",
      speakText: "If they hadn't invited us, we wouldn't have come.",
    },
    {
      id: "test-74-fb-2",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (catch) the train if she had left earlier.** ("Daha erken çıksaydı trene yetişirdi.")',
      answer: "would have caught",
      acceptedAnswers: ["would have caught"],
      explanation:
        "Doğru cevap **would have caught**: She would have caught the train if she had left earlier. (ters düzen)",
      speakText: "She would have caught the train if she had left earlier.",
    },
    {
      id: "test-74-tf-1",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have helped if you had asked." cümlesi ("Sorsaydın yardım edebilirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I could have helped if you had asked.** (could have)",
      speakText: "I could have helped if you had asked.",
    },
    {
      id: "test-74-tf-2",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if you had been me?" cümlesi ("Benim yerimde olsaydın ne yapardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What would you have done if you had been me?** (soru)",
      speakText: "What would you have done if you had been me?",
    },
    {
      id: "test-74-tf-3",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." cümlesi ("Bilseydim sana söylerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If I had known, I would have told you.** (bilgi yoktu)",
      speakText: "If I had known, I would have told you.",
    },
    {
      id: "test-74-tf-4",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have caught the train if she had left earlier." cümlesi ("Daha erken çıksaydı trene yetişirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She would have caught the train if she had left earlier.** (ters düzen)",
      speakText: "She would have caught the train if she had left earlier.",
    },
    {
      id: "test-74-listen-1",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I could have helped if you had asked.",
      answer: "I could have helped if you had asked.",
      acceptedAnswers: [
        "I could have helped if you had asked.",
        "I could have helped if you had asked",
      ],
      explanation:
        'Duyulan cümle: **I could have helped if you had asked.** ("Sorsaydın yardım edebilirdim.")',
    },
    {
      id: "test-74-listen-2",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What would you have done if you had been me?",
      answer: "What would you have done if you had been me?",
      acceptedAnswers: [
        "What would you have done if you had been me?",
        "What would you have done if you had been me",
        "What would you've done if you had been me?",
        "What would you've done if you had been me",
      ],
      explanation:
        'Duyulan cümle: **What would you have done if you had been me?** ("Benim yerimde olsaydın ne yapardın?")',
    },
  ],
};
