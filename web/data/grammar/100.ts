import type { TopicContent } from "@/data/grammar/types";

export const topicContent100: TopicContent = {
  topicId: "100",
  level: "B1",
  title: "Soru Kelimesi + Infinitive",
  titleEng: "Question Word + Infinitive",
  titleEx: "What To Do, How To Use, Where To Go",
  intro:
    "Soru kelimesinden sonra **\\to\\** + fiil getirmek, uzun bir cümleciği kısaltır: **\\I don't know what I should do\\** yerine **\\I don't know what to do.\\** denir. Türkçedeki «ne yapacağımı, nasıl kullanacağımı, nereye gideceğimi» anlamlarını verir. **\\Know, learn, decide, show, explain\\** gibi fiillerden sonra sık gelir: **\\She showed me how to use it.\\** **\\Why\\** bu kalıpta genellikle kullanılmaz.",
  testIntro:
    "Bu test, **Soru Kelimesi + Infinitive** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "100-1",
        title: "Soru Kelimesi + Infinitive",
        titleEn: "Question Word + Infinitive",
        paragraphs: [
          "Yapı: **\\wh-word + to + V1\\**. **\\I don't know what to do.\\** **\\She showed me how to use it.\\**",
          "Karşılığı bazen **\\‑ing\\** veya **\\that\\** cümlesi: **\\where to go\\** ≈ **\\where I should go\\**.",
          "Soru kelimesi cümlenin içinde kalır; yardımcı fiil gelmez.",
          "Dört farklı **\\wh-\\** + **\\to\\** cümlesi yaz.",
        ],
        examplesTitle: "Wh- + infinitive",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I don't know \\what to say\\.",
            tr: "Ne söyleyeceğimi bilmiyorum.",
            note: "what to",
          },
          {
            en: "Can you tell me \\how to get\\ there?",
            tr: "Oraya nasıl gideceğimi söyler misin?",
            note: "how to",
          },
          {
            en: "We need \\to decide where to eat\\.",
            tr: "Nerede yiyeceğimize karar vermeliyiz.",
            note: "where to",
          },
          {
            en: "She explained \\when to arrive\\.",
            tr: "Ne zaman varılacağını açıkladı.",
            note: "when to",
          },
          {
            en: "I'm not sure \\who to ask\\.",
            tr: "Kime soracağımdan emin değilim.",
            note: "who to",
          },
          {
            en: "He learned \\which button to press\\.",
            tr: "Hangi düğmeye basılacağını öğrendi.",
            note: "which to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "100-mc-1",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"Ne zaman varılacağını açıkladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She explained when to arriving.",
        "She explained when to arrive.",
        "She explained when to arrives.",
        "He learned which button to press.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She explained when to arrive.** (when to)",
    },
    {
      id: "100-mc-2",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt: '"I\'m not sure who to ask." ifadesinin Türkçesi hangisidir?',
      options: [
        "Oraya nasıl gideceğimi söyler misin?",
        "Ne zaman varılacağını açıkladı.",
        "Kime soracağımdan emin değilim.",
        "Nerede yiyeceğimize karar vermeliyiz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kime soracağımdan emin değilim.**",
      speakText: "I'm not sure who to ask.",
    },
    {
      id: "100-mc-3",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He learned _____.** ("Hangi düğmeye basılacağını öğrendi.")',
      options: [
        "which button to press",
        "who button to press",
        "what button to press",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **which button to press**: He learned which button to press. (which to)",
      speakText: "He learned which button to press.",
    },
    {
      id: "100-mc-4",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"He learned which button to press." ifadesinin Türkçesi hangisidir?',
      options: [
        "Oraya nasıl gideceğimi söyler misin?",
        "Kime soracağımdan emin değilim.",
        "Hangi düğmeye basılacağını öğrendi.",
        "Nerede yiyeceğimize karar vermeliyiz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hangi düğmeye basılacağını öğrendi.**",
      speakText: "He learned which button to press.",
    },
    {
      id: "100-mc-5",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"Kime soracağımdan emin değilim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I don't know what to say.",
        "I'm not sure who to asks.",
        "I'm not sure who to asking.",
        "I'm not sure who to ask.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I'm not sure who to ask.** (who to)",
    },
    {
      id: "100-mc-6",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt: '"She explained when to arrive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nerede yiyeceğimize karar vermeliyiz.",
        "Ne söyleyeceğimi bilmiyorum.",
        "Ne zaman varılacağını açıkladı.",
        "Kime soracağımdan emin değilim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Ne zaman varılacağını açıkladı.**",
      speakText: "She explained when to arrive.",
    },
    {
      id: "100-mc-7",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"Oraya nasıl gideceğimi söyler misin?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He learned which button to press.",
        "Can you tell me how to get there?",
        "Can you tell me how to gets there?",
        "Can you tell me how to getting there?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Can you tell me how to get there?** (how to)",
    },
    {
      id: "100-mc-8",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt: '"I don\'t know what to say." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nerede yiyeceğimize karar vermeliyiz.",
        "Hangi düğmeye basılacağını öğrendi.",
        "Ne söyleyeceğimi bilmiyorum.",
        "Ne zaman varılacağını açıkladı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Ne söyleyeceğimi bilmiyorum.**",
      speakText: "I don't know what to say.",
    },
    {
      id: "100-mc-9",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"We need to decide where to eat." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kime soracağımdan emin değilim.",
        "Oraya nasıl gideceğimi söyler misin?",
        "Hangi düğmeye basılacağını öğrendi.",
        "Nerede yiyeceğimize karar vermeliyiz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Nerede yiyeceğimize karar vermeliyiz.**",
      speakText: "We need to decide where to eat.",
    },
    {
      id: "100-mc-10",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I don\'t know _____.** ("Ne söyleyeceğimi bilmiyorum.")',
      options: [
        "what to said",
        "what to say",
        "what to says",
        "what to saying",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **what to say**: I don't know what to say. (what to)",
      speakText: "I don't know what to say.",
    },
    {
      id: "100-mc-11",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"Can you tell me how to get there?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Kime soracağımdan emin değilim.",
        "Oraya nasıl gideceğimi söyler misin?",
        "Nerede yiyeceğimize karar vermeliyiz.",
        "Hangi düğmeye basılacağını öğrendi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Oraya nasıl gideceğimi söyler misin?**",
      speakText: "Can you tell me how to get there?",
    },
  ],
  exercisesFillBlank: [
    {
      id: "100-fb-1",
      subtopicId: "100-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I don\'t know _____ (say).** ("Ne söyleyeceğimi bilmiyorum.")',
      answer: "what to say",
      acceptedAnswers: ["what to say"],
      explanation:
        "Doğru cevap **what to say**: I don't know what to say. (what to)",
      speakText: "I don't know what to say.",
    },
    {
      id: "100-fb-2",
      subtopicId: "100-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'m not sure _____ (ask).** ("Kime soracağımdan emin değilim.")',
      answer: "who to ask",
      acceptedAnswers: ["who to ask"],
      explanation:
        "Doğru cevap **who to ask**: I'm not sure who to ask. (who to)",
      speakText: "I'm not sure who to ask.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "100-tf-1",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"He learned which button to press." cümlesi ("Hangi düğmeye basılacağını öğrendi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He learned which button to press.** (which to)",
      speakText: "He learned which button to press.",
    },
    {
      id: "100-tf-2",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"I don\'t know what to say." cümlesi ("Ne söyleyeceğimi bilmiyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I don't know what to say.** (what to)",
      speakText: "I don't know what to say.",
    },
    {
      id: "100-tf-3",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"I\'m not sure who to ask." cümlesi ("Kime soracağımdan emin değilim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I'm not sure who to ask.** (who to)",
      speakText: "I'm not sure who to ask.",
    },
    {
      id: "100-tf-4",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"She explained when to arrive." cümlesi ("Ne zaman varılacağını açıkladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She explained when to arrive.** (when to)",
      speakText: "She explained when to arrive.",
    },
    {
      id: "100-tf-5",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"I\'m not sure who to asks." cümlesi ("Kime soracağımdan emin değilim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who to asks** yerine **who to ask** gelmeli: I'm not sure who to ask.",
    },
    {
      id: "100-tf-6",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"Can you tell me how to gets there?" cümlesi ("Oraya nasıl gideceğimi söyler misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **how to gets** yerine **how to get** gelmeli: Can you tell me how to get there?",
    },
    {
      id: "100-tf-7",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"We need to decide where to eat." cümlesi ("Nerede yiyeceğimize karar vermeliyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We need to decide where to eat.** (where to)",
      speakText: "We need to decide where to eat.",
    },
    {
      id: "100-tf-8",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"Can you tell me how to get there?" cümlesi ("Oraya nasıl gideceğimi söyler misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Can you tell me how to get there?** (how to)",
      speakText: "Can you tell me how to get there?",
    },
  ],
  exercisesMatching: [
    {
      id: "100-match-1",
      subtopicId: "100-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
      ],
    },
    {
      id: "100-match-2",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
      ],
    },
    {
      id: "100-match-3",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
      ],
    },
    {
      id: "100-match-4",
      subtopicId: "100-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
      ],
    },
    {
      id: "100-match-5",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
      ],
    },
    {
      id: "100-match-6",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
      ],
    },
    {
      id: "100-match-7",
      subtopicId: "100-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
      ],
    },
    {
      id: "100-match-8",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
      ],
    },
    {
      id: "100-match-9",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
      ],
    },
    {
      id: "100-match-10",
      subtopicId: "100-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
      ],
    },
    {
      id: "100-match-11",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
      ],
    },
    {
      id: "100-match-12",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
      ],
    },
    {
      id: "100-match-13",
      subtopicId: "100-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
      ],
    },
    {
      id: "100-match-14",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "Can you tell me how to get there?",
          right: "Oraya nasıl gideceğimi söyler misin?",
        },
        {
          left: "He learned which button to press.",
          right: "Hangi düğmeye basılacağını öğrendi.",
        },
      ],
    },
    {
      id: "100-match-15",
      subtopicId: "100-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I don't know what to say.",
          right: "Ne söyleyeceğimi bilmiyorum.",
        },
        {
          left: "She explained when to arrive.",
          right: "Ne zaman varılacağını açıkladı.",
        },
        {
          left: "We need to decide where to eat.",
          right: "Nerede yiyeceğimize karar vermeliyiz.",
        },
        {
          left: "I'm not sure who to ask.",
          right: "Kime soracağımdan emin değilim.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "100-listen-1",
      subtopicId: "100-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Can you tell me how to get there?",
      answer: "Can you tell me how to get there?",
      acceptedAnswers: [
        "Can you tell me how to get there?",
        "Can you tell me how to get there",
      ],
      explanation:
        'Duyulan cümle: **Can you tell me how to get there?** ("Oraya nasıl gideceğimi söyler misin?")',
    },
    {
      id: "100-listen-2",
      subtopicId: "100-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She explained when to arrive.",
      answer: "She explained when to arrive.",
      acceptedAnswers: [
        "She explained when to arrive.",
        "She explained when to arrive",
      ],
      explanation:
        'Duyulan cümle: **She explained when to arrive.** ("Ne zaman varılacağını açıkladı.")',
    },
    {
      id: "100-listen-3",
      subtopicId: "100-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I'm not sure who to ask.",
      answer: "I'm not sure who to ask.",
      acceptedAnswers: [
        "I'm not sure who to ask.",
        "I'm not sure who to ask",
        "I am not sure who to ask.",
        "I am not sure who to ask",
      ],
      explanation:
        'Duyulan cümle: **I\'m not sure who to ask.** ("Kime soracağımdan emin değilim.")',
    },
    {
      id: "100-listen-4",
      subtopicId: "100-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We need to decide where to eat.",
      answer: "We need to decide where to eat.",
      acceptedAnswers: [
        "We need to decide where to eat.",
        "We need to decide where to eat",
      ],
      explanation:
        'Duyulan cümle: **We need to decide where to eat.** ("Nerede yiyeceğimize karar vermeliyiz.")',
    },
  ],
  test: [
    {
      id: "test-100-mc-1",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"Hangi düğmeye basılacağını öğrendi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He learned which button to press.",
        "We need to decide where to eat.",
        "He learned who button to press.",
        "He learned what button to press.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He learned which button to press.** (which to)",
    },
    {
      id: "test-100-mc-2",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        '"Ne söyleyeceğimi bilmiyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We need to decide where to eat.",
        "I don't know what to saying.",
        "I don't know what to says.",
        "I don't know what to say.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I don't know what to say.** (what to)",
    },
    {
      id: "test-100-mc-3",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'m not sure _____.** ("Kime soracağımdan emin değilim.")',
      options: ["who to asks", "who to asking", "who to ask", "who to asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **who to ask**: I'm not sure who to ask. (who to)",
      speakText: "I'm not sure who to ask.",
    },
    {
      id: "test-100-mc-4",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She explained _____.** ("Ne zaman varılacağını açıkladı.")',
      options: [
        "when to arrives",
        "when to arrive",
        "when to arrived",
        "when to arriving",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **when to arrive**: She explained when to arrive. (when to)",
      speakText: "She explained when to arrive.",
    },
    {
      id: "test-100-mc-5",
      subtopicId: "100-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Can you tell me _____ there?** ("Oraya nasıl gideceğimi söyler misin?")',
      options: ["how to gets", "how to get", "how to got", "how to getting"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **how to get**: Can you tell me how to get there? (how to)",
      speakText: "Can you tell me how to get there?",
    },
    {
      id: "test-100-fb-1",
      subtopicId: "100-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She explained _____ (arrive).** ("Ne zaman varılacağını açıkladı.")',
      answer: "when to arrive",
      acceptedAnswers: ["when to arrive"],
      explanation:
        "Doğru cevap **when to arrive**: She explained when to arrive. (when to)",
      speakText: "She explained when to arrive.",
    },
    {
      id: "test-100-fb-2",
      subtopicId: "100-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Can you tell me _____ (get) there?** ("Oraya nasıl gideceğimi söyler misin?")',
      answer: "how to get",
      acceptedAnswers: ["how to get"],
      explanation:
        "Doğru cevap **how to get**: Can you tell me how to get there? (how to)",
      speakText: "Can you tell me how to get there?",
    },
    {
      id: "test-100-tf-1",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"He learned who button to press." cümlesi ("Hangi düğmeye basılacağını öğrendi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who button to press** yerine **which button to press** gelmeli: He learned which button to press.",
    },
    {
      id: "test-100-tf-2",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"I don\'t know what to says." cümlesi ("Ne söyleyeceğimi bilmiyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **what to says** yerine **what to say** gelmeli: I don't know what to say.",
    },
    {
      id: "test-100-tf-3",
      subtopicId: "100-1",
      type: "true_false",
      prompt:
        '"She explained when to arrives." cümlesi ("Ne zaman varılacağını açıkladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **when to arrives** yerine **when to arrive** gelmeli: She explained when to arrive.",
    },
    {
      id: "test-100-listen-1",
      subtopicId: "100-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I don't know what to say.",
      answer: "I don't know what to say.",
      acceptedAnswers: [
        "I don't know what to say.",
        "I don't know what to say",
        "I do not know what to say.",
        "I do not know what to say",
      ],
      explanation:
        'Duyulan cümle: **I don\'t know what to say.** ("Ne söyleyeceğimi bilmiyorum.")',
    },
    {
      id: "test-100-listen-2",
      subtopicId: "100-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He learned which button to press.",
      answer: "He learned which button to press.",
      acceptedAnswers: [
        "He learned which button to press.",
        "He learned which button to press",
      ],
      explanation:
        'Duyulan cümle: **He learned which button to press.** ("Hangi düğmeye basılacağını öğrendi.")',
    },
  ],
};
