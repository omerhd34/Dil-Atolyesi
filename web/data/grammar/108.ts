import type { TopicContent } from "@/data/grammar/types";

export const topicContent108: TopicContent = {
  topicId: "108",
  level: "B2",
  title: "Devrik Koşul Cümleleri",
  titleEng: "Inverted Conditionals",
  titleEx: "Had I Known, Were I You, Should You Need",
  intro:
    "Resmî ve edebî İngilizcede **\\if\\** tamamen kaldırılabilir; onun yerine yardımcı fiil öznenin önüne geçer. **\\If I had known\\** yerine **\\Had I known\\**, **\\If I were you\\** yerine **\\Were I you\\**, **\\If you should need\\** yerine **\\Should you need\\** denir. Anlam değişmez, yalnızca üslup yükselir. İş yazışmalarındaki **\\Should you have any questions…\\** kalıbı bunun en tanıdık örneğidir.",
  testIntro:
    "Bu test, **Devrik Koşul Cümleleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "108-1",
        title: "Devrik Koşul Cümleleri",
        titleEn: "Inverted Conditionals",
        paragraphs: [
          "Devrik düzen resmi ve edebi: **\\Had I known, I would have come.\\** (= **\\If I had known…\\**)",
          "**\\Were\\** başta: **\\Were I rich, I would travel.\\** **\\Should\\** «eğer … olursa» (nadir): **\\Should you need help, call me.\\**",
          "**\\If\\** atlanır; yardımcı fiil öznenin önünde.",
          "Bir **\\If I had\\** cümlesini devrik biçime çevir.",
        ],
        examplesTitle: "Devrik koşul",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Had I known\\, I \\would have told\\ you.",
            tr: "Bilseydim sana söylerdim.",
            note: "Had + özne",
          },
          {
            en: "\\Were I\\ in your position, I \\would refuse\\.",
            tr: "Senin yerinde olsam reddederdim.",
            note: "Were I",
          },
          {
            en: "\\Should you need\\ anything, \\call\\ us.",
            tr: "Bir şeye ihtiyacınız olursa arayın.",
            note: "Should you",
          },
          {
            en: "\\Had they arrived\\ earlier, they \\would have seen\\ her.",
            tr: "Daha erken gelselerdi onu görürlerdi.",
            note: "Had they",
          },
          {
            en: "\\Were\\ it \\not for\\ your help, I \\would fail\\.",
            tr: "Yardımın olmasa başarısız olurdum.",
            note: "were it not for",
          },
          {
            en: "\\Had\\ we \\left\\ sooner, we \\wouldn't be\\ stuck.",
            tr: "Daha erken çıksaydık sıkışmış olmazdık.",
            note: "karma + devrik",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "108-mc-1",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Had I known, I would have told you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken çıksaydık sıkışmış olmazdık.",
        "Bilseydim sana söylerdim.",
        "Bir şeye ihtiyacınız olursa arayın.",
        "Senin yerinde olsam reddederdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bilseydim sana söylerdim.**",
      speakText: "Had I known, I would have told you.",
    },
    {
      id: "108-mc-2",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Were it not for your help, I _____.** ("Yardımın olmasa başarısız olurdum.")',
      options: ["would failing", "would to fail", "would fail", "would fails"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would fail**: Were it not for your help, I would fail. (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-mc-3",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Had they arrived earlier, they would have seen her." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken gelselerdi onu görürlerdi.",
        "Bir şeye ihtiyacınız olursa arayın.",
        "Bilseydim sana söylerdim.",
        "Senin yerinde olsam reddederdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Daha erken gelselerdi onu görürlerdi.**",
      speakText: "Had they arrived earlier, they would have seen her.",
    },
    {
      id: "108-mc-4",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, I would have told you.** ("Bilseydim sana söylerdim.")',
      options: ["Had Me known", "Had I known", "Has I known", "Have I known"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Had I known**: Had I known, I would have told you. (Had + özne)",
      speakText: "Had I known, I would have told you.",
    },
    {
      id: "108-mc-5",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Were I in your position, I would refuse." ifadesinin Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Yardımın olmasa başarısız olurdum.",
        "Daha erken çıksaydık sıkışmış olmazdık.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Senin yerinde olsam reddederdim.**",
      speakText: "Were I in your position, I would refuse.",
    },
    {
      id: "108-mc-6",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Bilseydim sana söylerdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Had I known, I would have told you.",
        "Had I known, I would have tell you.",
        "Has I known, I would have told you.",
        "Had Me known, I would have told you.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Had I known, I would have told you.** (Had + özne)",
    },
    {
      id: "108-mc-7",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ anything, call us.** ("Bir şeye ihtiyacınız olursa arayın.")',
      options: [
        "Should you needing",
        "Should you to need",
        "Should you needs",
        "Should you need",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **Should you need**: Should you need anything, call us. (Should you)",
      speakText: "Should you need anything, call us.",
    },
    {
      id: "108-mc-8",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Were it not for your help, I would fail." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir şeye ihtiyacınız olursa arayın.",
        "Yardımın olmasa başarısız olurdum.",
        "Senin yerinde olsam reddederdim.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yardımın olmasa başarısız olurdum.**",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-mc-9",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken gelselerdi onu görürlerdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Had they arrive earlier, they would have seen her.",
        "Had they arriving earlier, they would have seen her.",
        "Had they arrived earlier, they would have seen her.",
        "Had they arrived earlier, they would have see her.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Had they arrived earlier, they would have seen her.** (Had they)",
    },
    {
      id: "108-mc-10",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Had I known, I _____ you.** ("Bilseydim sana söylerdim.")',
      options: [
        "would have told",
        "would have telling",
        "would have tell",
        "would have telled",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **would have told**: Had I known, I would have told you. (Had + özne)",
      speakText: "Had I known, I would have told you.",
    },
    {
      id: "108-mc-11",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken çıksaydık sıkışmış olmazdık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Had we leaved sooner, we wouldn't be stuck.",
        "Had we left sooner, we wouldn't to be stuck.",
        "Had we left sooner, we don't would be stuck.",
        "Had we left sooner, we wouldn't be stuck.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Had we left sooner, we wouldn't be stuck.** (karma + devrik)",
    },
    {
      id: "108-mc-12",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Were it _____ your help, I would fail.** ("Yardımın olmasa başarısız olurdum.")',
      options: ["not for", "not since"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **not for**: Were it not for your help, I would fail. (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-mc-13",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Had we left sooner, we wouldn\'t be stuck." ifadesinin Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Daha erken çıksaydık sıkışmış olmazdık.",
        "Yardımın olmasa başarısız olurdum.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Daha erken çıksaydık sıkışmış olmazdık.**",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "108-mc-14",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Had we left sooner, we _____ stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
      options: [
        "wouldn't to be",
        "wouldn't be",
        "doesn't would be",
        "don't would be",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **wouldn't be**: Had we left sooner, we wouldn't be stuck. (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "108-mc-15",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ it not for your help, I would fail.** ("Yardımın olmasa başarısız olurdum.")',
      options: ["Been", "Be", "Were", "Was"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Were**: Were it not for your help, I would fail. (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-mc-16",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Yardımın olmasa başarısız olurdum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Were it not for your help, I would fail.",
        "Be it not for your help, I would fail.",
        "Was it not for your help, I would fail.",
        "Were it not for your help, I would to fail.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Were it not for your help, I would fail.** (were it not for)",
    },
    {
      id: "108-mc-17",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ in your position, I would refuse.** ("Senin yerinde olsam reddederdim.")',
      options: ["Were Me", "Were I", "Were Mine", "Were My"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Were I**: Were I in your position, I would refuse. (Were I)",
      speakText: "Were I in your position, I would refuse.",
    },
    {
      id: "108-mc-18",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Should you need anything, call us." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha erken gelselerdi onu görürlerdi.",
        "Senin yerinde olsam reddederdim.",
        "Yardımın olmasa başarısız olurdum.",
        "Bir şeye ihtiyacınız olursa arayın.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bir şeye ihtiyacınız olursa arayın.**",
      speakText: "Should you need anything, call us.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "108-fb-1",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Had we _____ (leave) sooner, we wouldn\'t be stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
      answer: "left",
      acceptedAnswers: ["left"],
      explanation:
        "Doğru cevap **left**: Had we left sooner, we wouldn't be stuck. (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "108-fb-2",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Were it not for your help, I _____ (fail).** ("Yardımın olmasa başarısız olurdum.")',
      answer: "would fail",
      acceptedAnswers: ["would fail"],
      explanation:
        "Doğru cevap **would fail**: Were it not for your help, I would fail. (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-fb-3",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (arrive) earlier, they would have seen her.** ("Daha erken gelselerdi onu görürlerdi.")',
      answer: "Had they arrived",
      acceptedAnswers: ["Had they arrived"],
      explanation:
        "Doğru cevap **Had they arrived**: Had they arrived earlier, they would have seen her. (Had they)",
      speakText: "Had they arrived earlier, they would have seen her.",
    },
    {
      id: "108-fb-4",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (know), I would have told you.** ("Bilseydim sana söylerdim.")',
      answer: "Had I known",
      acceptedAnswers: ["Had I known"],
      explanation:
        "Doğru cevap **Had I known**: Had I known, I would have told you. (Had + özne)",
      speakText: "Had I known, I would have told you.",
    },
    {
      id: "108-fb-5",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Had we left sooner, we _____ stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
      answer: "wouldn't be",
      acceptedAnswers: ["wouldn't be", "would not be"],
      explanation:
        "Doğru cevap **wouldn't be**: Had we left sooner, we wouldn't be stuck. (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "108-fb-6",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Should you need anything, _____ us.** ("Bir şeye ihtiyacınız olursa arayın.")',
      answer: "call",
      acceptedAnswers: ["call"],
      explanation:
        "Doğru cevap **call**: Should you need anything, call us. (Should you)",
      speakText: "Should you need anything, call us.",
    },
    {
      id: "108-fb-7",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (be) it not for your help, I would fail.** ("Yardımın olmasa başarısız olurdum.")',
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation:
        "Doğru cevap **Were**: Were it not for your help, I would fail. (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-fb-8",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (need) anything, call us.** ("Bir şeye ihtiyacınız olursa arayın.")',
      answer: "Should you need",
      acceptedAnswers: ["Should you need"],
      explanation:
        "Doğru cevap **Should you need**: Should you need anything, call us. (Should you)",
      speakText: "Should you need anything, call us.",
    },
    {
      id: "108-fb-9",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Were it _____ your help, I would fail.** ("Yardımın olmasa başarısız olurdum.")',
      answer: "not for",
      acceptedAnswers: ["not for"],
      explanation:
        "Doğru cevap **not for**: Were it not for your help, I would fail. (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "108-fb-10",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Were I in your position, I _____ (refuse).** ("Senin yerinde olsam reddederdim.")',
      answer: "would refuse",
      acceptedAnswers: ["would refuse"],
      explanation:
        "Doğru cevap **would refuse**: Were I in your position, I would refuse. (Were I)",
      speakText: "Were I in your position, I would refuse.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "108-tf-1",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Should you need anything, call us." cümlesi ("Bir şeye ihtiyacınız olursa arayın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Should you need anything, call us.** (Should you)",
      speakText: "Should you need anything, call us.",
    },
    {
      id: "108-tf-2",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Should you needs anything, call us." cümlesi ("Bir şeye ihtiyacınız olursa arayın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Should you needs** yerine **Should you need** gelmeli: Should you need anything, call us.",
    },
    {
      id: "108-tf-3",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Were I in your position, I would refuse." cümlesi ("Senin yerinde olsam reddederdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Were I in your position, I would refuse.** (Were I)",
      speakText: "Were I in your position, I would refuse.",
    },
    {
      id: "108-tf-4",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Were it not for your help, I would to fail." cümlesi ("Yardımın olmasa başarısız olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would to fail** yerine **would fail** gelmeli: Were it not for your help, I would fail.",
    },
    {
      id: "108-tf-5",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Were I in your position, I would to refuse." cümlesi ("Senin yerinde olsam reddederdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would to refuse** yerine **would refuse** gelmeli: Were I in your position, I would refuse.",
    },
    {
      id: "108-tf-6",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Had I known, I would have told you." cümlesi ("Bilseydim sana söylerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Had I known, I would have told you.** (Had + özne)",
      speakText: "Had I known, I would have told you.",
    },
    {
      id: "108-tf-7",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Had they arrived earlier, they would have saw her." cümlesi ("Daha erken gelselerdi onu görürlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would have saw** yerine **would have seen** gelmeli: Had they arrived earlier, they would have seen her.",
    },
    {
      id: "108-tf-8",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Had they arrived earlier, they would have seen her." cümlesi ("Daha erken gelselerdi onu görürlerdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Had they arrived earlier, they would have seen her.** (Had they)",
      speakText: "Had they arrived earlier, they would have seen her.",
    },
  ],
  exercisesMatching: [
    {
      id: "108-match-1",
      subtopicId: "108-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
      ],
    },
    {
      id: "108-match-2",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "108-match-3",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
      ],
    },
    {
      id: "108-match-4",
      subtopicId: "108-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "108-match-5",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
      ],
    },
    {
      id: "108-match-6",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
      ],
    },
    {
      id: "108-match-7",
      subtopicId: "108-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "108-match-8",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
      ],
    },
    {
      id: "108-match-9",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
      ],
    },
    {
      id: "108-match-10",
      subtopicId: "108-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "108-match-11",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
      ],
    },
    {
      id: "108-match-12",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "108-match-13",
      subtopicId: "108-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "108-match-14",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Had they arrived earlier, they would have seen her.",
          right: "Daha erken gelselerdi onu görürlerdi.",
        },
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Had we left sooner, we wouldn't be stuck.",
          right: "Daha erken çıksaydık sıkışmış olmazdık.",
        },
      ],
    },
    {
      id: "108-match-15",
      subtopicId: "108-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were I in your position, I would refuse.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "Should you need anything, call us.",
          right: "Bir şeye ihtiyacınız olursa arayın.",
        },
        {
          left: "Had I known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "Were it not for your help, I would fail.",
          right: "Yardımın olmasa başarısız olurdum.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "108-cw-1",
      subtopicId: "108-1",
      type: "crossword",
      rows: 4,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Should you need anything, _____ us. ("Bir şeye ihtiyacınız olursa arayın.")',
          answer: "CALL",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ (be) it not for your help, I would fail. ("Yardımın olmasa başarısız olurdum.")',
          answer: "WERE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ we left sooner, we wouldn\'t be stuck. ("Daha erken çıksaydık sıkışmış olmazdık.")',
          answer: "HAD",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Had we _____ (leave) sooner, we wouldn\'t be stuck. ("Daha erken çıksaydık sıkışmış olmazdık.")',
          answer: "LEFT",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "108-listen-1",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Had we left sooner, we wouldn't be stuck.",
      answer: "Had we left sooner, we wouldn't be stuck.",
      acceptedAnswers: [
        "Had we left sooner, we wouldn't be stuck.",
        "Had we left sooner we wouldn't be stuck.",
        "Had we left sooner, we wouldn't be stuck",
        "Had we left sooner, we would not be stuck.",
        "Had we left sooner we would not be stuck.",
        "Had we left sooner, we would not be stuck",
      ],
      explanation:
        'Duyulan cümle: **Had we left sooner, we wouldn\'t be stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
    },
    {
      id: "108-listen-2",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Had they arrived earlier, they would have seen her.",
      answer: "Had they arrived earlier, they would have seen her.",
      acceptedAnswers: [
        "Had they arrived earlier, they would have seen her.",
        "Had they arrived earlier they would have seen her.",
        "Had they arrived earlier, they would have seen her",
      ],
      explanation:
        'Duyulan cümle: **Had they arrived earlier, they would have seen her.** ("Daha erken gelselerdi onu görürlerdi.")',
    },
    {
      id: "108-listen-3",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Had I known, I would have told you.",
      answer: "Had I known, I would have told you.",
      acceptedAnswers: [
        "Had I known, I would have told you.",
        "Had I known I would have told you.",
        "Had I known, I would have told you",
        "Had I known, I'd have told you.",
        "Had I known I'd have told you.",
        "Had I known, I'd have told you",
      ],
      explanation:
        'Duyulan cümle: **Had I known, I would have told you.** ("Bilseydim sana söylerdim.")',
    },
    {
      id: "108-listen-4",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Were I in your position, I would refuse.",
      answer: "Were I in your position, I would refuse.",
      acceptedAnswers: [
        "Were I in your position, I would refuse.",
        "Were I in your position I would refuse.",
        "Were I in your position, I would refuse",
        "Were I in your position, I'd refuse.",
        "Were I in your position I'd refuse.",
        "Were I in your position, I'd refuse",
      ],
      explanation:
        'Duyulan cümle: **Were I in your position, I would refuse.** ("Senin yerinde olsam reddederdim.")',
    },
  ],
  test: [
    {
      id: "test-108-mc-1",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ earlier, they would have seen her.** ("Daha erken gelselerdi onu görürlerdi.")',
      options: [
        "Had they arrive",
        "Has they arrived",
        "Had they arrived",
        "Had they arriving",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Had they arrived**: Had they arrived earlier, they would have seen her. (Had they)",
      speakText: "Had they arrived earlier, they would have seen her.",
    },
    {
      id: "test-108-mc-2",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Bir şeye ihtiyacınız olursa arayın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Should you needs anything, call us.",
        "Had they arrived earlier, they would have seen her.",
        "Should you need anything, call us.",
        "Should you needing anything, call us.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Should you need anything, call us.** (Should you)",
    },
    {
      id: "test-108-mc-3",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Had we _____ sooner, we wouldn\'t be stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
      options: ["left", "leaving", "leave", "leaved"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **left**: Had we left sooner, we wouldn't be stuck. (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "test-108-mc-4",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Were I in your position, I _____.** ("Senin yerinde olsam reddederdim.")',
      options: [
        "would refuses",
        "would to refuse",
        "would refuse",
        "would refusing",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would refuse**: Were I in your position, I would refuse. (Were I)",
      speakText: "Were I in your position, I would refuse.",
    },
    {
      id: "test-108-mc-5",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we left sooner, we wouldn\'t be stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
      options: ["Have", "Had", "Having", "Has"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Had**: Had we left sooner, we wouldn't be stuck. (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "test-108-mc-6",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam reddederdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Were My in your position, I would refuse.",
        "Were I in your position, I would to refuse.",
        "Were I in your position, I would refuses.",
        "Were I in your position, I would refuse.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Were I in your position, I would refuse.** (Were I)",
    },
    {
      id: "test-108-mc-7",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Had they arrived earlier, they _____ her.** ("Daha erken gelselerdi onu görürlerdi.")',
      options: [
        "would have seeing",
        "would have seen",
        "would have see",
        "would have saw",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would have seen**: Had they arrived earlier, they would have seen her. (Had they)",
      speakText: "Had they arrived earlier, they would have seen her.",
    },
    {
      id: "test-108-fb-1",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Had they arrived earlier, they _____ (see) her.** ("Daha erken gelselerdi onu görürlerdi.")',
      answer: "would have seen",
      acceptedAnswers: ["would have seen"],
      explanation:
        "Doğru cevap **would have seen**: Had they arrived earlier, they would have seen her. (Had they)",
      speakText: "Had they arrived earlier, they would have seen her.",
    },
    {
      id: "test-108-fb-2",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Had I known, I _____ (tell) you.** ("Bilseydim sana söylerdim.")',
      answer: "would have told",
      acceptedAnswers: ["would have told"],
      explanation:
        "Doğru cevap **would have told**: Had I known, I would have told you. (Had + özne)",
      speakText: "Had I known, I would have told you.",
    },
    {
      id: "test-108-fb-3",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we left sooner, we wouldn\'t be stuck.** ("Daha erken çıksaydık sıkışmış olmazdık.")',
      answer: "Had",
      acceptedAnswers: ["Had"],
      explanation:
        "Doğru cevap **Had**: Had we left sooner, we wouldn't be stuck. (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "test-108-fb-4",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ in your position, I would refuse.** ("Senin yerinde olsam reddederdim.")',
      answer: "Were I",
      acceptedAnswers: ["Were I"],
      explanation:
        "Doğru cevap **Were I**: Were I in your position, I would refuse. (Were I)",
      speakText: "Were I in your position, I would refuse.",
    },
    {
      id: "test-108-tf-1",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Had I known, I would have tell you." cümlesi ("Bilseydim sana söylerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would have tell** yerine **would have told** gelmeli: Had I known, I would have told you.",
    },
    {
      id: "test-108-tf-2",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Had we left sooner, we wouldn\'t be stuck." cümlesi ("Daha erken çıksaydık sıkışmış olmazdık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Had we left sooner, we wouldn't be stuck.** (karma + devrik)",
      speakText: "Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "test-108-tf-3",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Were it not for your help, I would fail." cümlesi ("Yardımın olmasa başarısız olurdum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Were it not for your help, I would fail.** (were it not for)",
      speakText: "Were it not for your help, I would fail.",
    },
    {
      id: "test-108-tf-4",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Had we leaved sooner, we wouldn\'t be stuck." cümlesi ("Daha erken çıksaydık sıkışmış olmazdık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **leaved** yerine **left** gelmeli: Had we left sooner, we wouldn't be stuck.",
    },
    {
      id: "test-108-listen-1",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Were it not for your help, I would fail.",
      answer: "Were it not for your help, I would fail.",
      acceptedAnswers: [
        "Were it not for your help, I would fail.",
        "Were it not for your help I would fail.",
        "Were it not for your help, I would fail",
        "Were it not for your help, I'd fail.",
        "Were it not for your help I'd fail.",
        "Were it not for your help, I'd fail",
      ],
      explanation:
        'Duyulan cümle: **Were it not for your help, I would fail.** ("Yardımın olmasa başarısız olurdum.")',
    },
    {
      id: "test-108-listen-2",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Should you need anything, call us.",
      answer: "Should you need anything, call us.",
      acceptedAnswers: [
        "Should you need anything, call us.",
        "Should you need anything call us.",
        "Should you need anything, call us",
      ],
      explanation:
        'Duyulan cümle: **Should you need anything, call us.** ("Bir şeye ihtiyacınız olursa arayın.")',
    },
  ],
};
