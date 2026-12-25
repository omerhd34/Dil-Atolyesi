import type { TopicContent } from "@/data/grammar/types";

export const topicContent61: TopicContent = {
  topicId: "61",
  level: "A2",
  title: "Dolaylı Sorular",
  titleEng: "Indirect Questions",
  titleEx: "Could You Tell Me, What Time Is It, Indirect Questions",
  intro:
    "Dolaylı sorular, bir şeyi doğrudan sormak yerine kibar bir girişle sormayı sağlar: **\\Could you tell me where the station is?\\** **\\Do you know…?\\** ve **\\Could you tell me…?\\** kalıplarından sonra soru düzeni bozulur, düz cümle sırası gelir. Bu yüzden **\\where is the station\\** değil **\\where the station is\\** denir; **\\do / does / did\\** de kullanılmaz. Yabancılarla ve resmî ortamlarda çok daha nazik duyulur.",
  testIntro:
    "Bu test, **Dolaylı Sorular** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (4), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "61-1",
        title: "Dolaylı Sorular",
        titleEn: "Indirect Questions",
        paragraphs: [
          "Doğrudan soruda yardımcı fiil öznenin önündedir: **\\Where is the station?\\** Dolaylı soruda önce giriş ifadesi gelir, ardından **düz cümle düzeni** korunur: **\\Could you tell me where the station is?\\**",
          "**\\Could you tell me\\**, **\\Do you know\\**, **\\I wonder\\** gibi kalıplar konuşmayı yumuşatır. **\\Yes\\** / **\\No\\** sorularında **\\if\\** veya **\\whether\\** kullanılır: **\\Do you know if she is at home?\\**",
          "Wh- sorularında soru kelimesi cümle içinde kalır; **\\do\\** / **\\does\\** eklenmez: **\\Can you explain what this means?\\** Zaman ve kişi uyumuna dikkat et.",
          "Bir turist senaryosunda en az üç **dolaylı soru** kur; doğrudan karşılıklarını da yazarak farkı gör.",
        ],
        examplesTitle: "Dolaylı soru örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Could you tell me \\where the post office is\\?",
            tr: "Postanenin nerede olduğunu söyler misiniz?",
            note: "wh + düz düzen",
          },
          {
            en: "Do you know \\if the shop is open\\?",
            tr: "Dükkanın açık olup olmadığını biliyor musun?",
            note: "if / whether",
          },
          {
            en: "Can you tell me \\what time the train leaves\\?",
            tr: "Trenin saat kaçta kalktığını söyleyebilir misin?",
            note: "dolaylı wh",
          },
          {
            en: "I wonder \\why he didn't call\\.",
            tr: "Neden aramadığını merak ediyorum.",
            note: "I wonder",
          },
          {
            en: "Do you know \\how much this costs\\?",
            tr: "Bunun ne kadar tuttuğunu biliyor musun?",
            note: "how much",
          },
          {
            en: "Could you show me \\how to get there\\?",
            tr: "Oraya nasıl gideceğimi gösterebilir misiniz?",
            note: "how to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "61-mc-1",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt: '"I wonder why he didn\'t call." ifadesinin Türkçesi hangisidir?',
      options: [
        "Postanenin nerede olduğunu söyler misiniz?",
        "Trenin saat kaçta kalktığını söyleyebilir misin?",
        "Neden aramadığını merak ediyorum.",
        "Bunun ne kadar tuttuğunu biliyor musun?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Neden aramadığını merak ediyorum.**",
      speakText: "I wonder why he didn't call.",
    },
    {
      id: "61-mc-2",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Could you show me how to get there?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bunun ne kadar tuttuğunu biliyor musun?",
        "Neden aramadığını merak ediyorum.",
        "Postanenin nerede olduğunu söyler misiniz?",
        "Oraya nasıl gideceğimi gösterebilir misiniz?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Oraya nasıl gideceğimi gösterebilir misiniz?**",
      speakText: "Could you show me how to get there?",
    },
    {
      id: "61-mc-3",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Oraya nasıl gideceğimi gösterebilir misiniz?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Could you show me how to get there?",
        "Could you show me how to gets there?",
        "Do you know if the shop is open?",
        "Could you show me how to getting there?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Could you show me how to get there?** (how to)",
    },
    {
      id: "61-mc-4",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Could you tell me where the post office is?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Neden aramadığını merak ediyorum.",
        "Oraya nasıl gideceğimi gösterebilir misiniz?",
        "Postanenin nerede olduğunu söyler misiniz?",
        "Trenin saat kaçta kalktığını söyleyebilir misin?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Postanenin nerede olduğunu söyler misiniz?**",
      speakText: "Could you tell me where the post office is?",
    },
    {
      id: "61-mc-5",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Do you know _____?** ("Bunun ne kadar tuttuğunu biliyor musun?")',
      options: [
        "how much this cost",
        "how much this costs",
        "how much this costing",
        "how much this is cost",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **how much this costs**: Do you know how much this costs? (how much)",
      speakText: "Do you know how much this costs?",
    },
    {
      id: "61-mc-6",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Do you know if the shop is open?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Dükkanın açık olup olmadığını biliyor musun?",
        "Trenin saat kaçta kalktığını söyleyebilir misin?",
        "Postanenin nerede olduğunu söyler misiniz?",
        "Oraya nasıl gideceğimi gösterebilir misiniz?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Dükkanın açık olup olmadığını biliyor musun?**",
      speakText: "Do you know if the shop is open?",
    },
    {
      id: "61-mc-7",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Can you tell me what time the train leaves?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Dükkanın açık olup olmadığını biliyor musun?",
        "Oraya nasıl gideceğimi gösterebilir misiniz?",
        "Bunun ne kadar tuttuğunu biliyor musun?",
        "Trenin saat kaçta kalktığını söyleyebilir misin?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Trenin saat kaçta kalktığını söyleyebilir misin?**",
      speakText: "Can you tell me what time the train leaves?",
    },
    {
      id: "61-mc-8",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Do you know how much this costs?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Postanenin nerede olduğunu söyler misiniz?",
        "Bunun ne kadar tuttuğunu biliyor musun?",
        "Dükkanın açık olup olmadığını biliyor musun?",
        "Oraya nasıl gideceğimi gösterebilir misiniz?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bunun ne kadar tuttuğunu biliyor musun?**",
      speakText: "Do you know how much this costs?",
    },
  ],
  exercisesFillBlank: [],
  exercisesTrueFalse: [
    {
      id: "61-tf-1",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Do you know how much this costs?" cümlesi ("Bunun ne kadar tuttuğunu biliyor musun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Do you know how much this costs?** (how much)",
      speakText: "Do you know how much this costs?",
    },
    {
      id: "61-tf-2",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Could you show me how to get there?" cümlesi ("Oraya nasıl gideceğimi gösterebilir misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Could you show me how to get there?** (how to)",
      speakText: "Could you show me how to get there?",
    },
    {
      id: "61-tf-3",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Could you tell me where the post office is?" cümlesi ("Postanenin nerede olduğunu söyler misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Could you tell me where the post office is?** (wh + düz düzen)",
      speakText: "Could you tell me where the post office is?",
    },
    {
      id: "61-tf-4",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Do you know how much this cost?" cümlesi ("Bunun ne kadar tuttuğunu biliyor musun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **how much this cost** yerine **how much this costs** gelmeli: Do you know how much this costs?",
    },
    {
      id: "61-tf-5",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"I wonder why he didn\'t calls." cümlesi ("Neden aramadığını merak ediyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **why he didn't calls** yerine **why he didn't call** gelmeli: I wonder why he didn't call.",
    },
    {
      id: "61-tf-6",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Could you show me how to gets there?" cümlesi ("Oraya nasıl gideceğimi gösterebilir misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **how to gets there** yerine **how to get there** gelmeli: Could you show me how to get there?",
    },
  ],
  exercisesMatching: [
    {
      id: "61-match-1",
      subtopicId: "61-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
      ],
    },
    {
      id: "61-match-2",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
      ],
    },
    {
      id: "61-match-3",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
      ],
    },
    {
      id: "61-match-4",
      subtopicId: "61-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
      ],
    },
    {
      id: "61-match-5",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
      ],
    },
    {
      id: "61-match-6",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
      ],
    },
    {
      id: "61-match-7",
      subtopicId: "61-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
      ],
    },
    {
      id: "61-match-8",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
      ],
    },
    {
      id: "61-match-9",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
      ],
    },
    {
      id: "61-match-10",
      subtopicId: "61-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
      ],
    },
    {
      id: "61-match-11",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
      ],
    },
    {
      id: "61-match-12",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
      ],
    },
    {
      id: "61-match-13",
      subtopicId: "61-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
      ],
    },
    {
      id: "61-match-14",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "I wonder why he didn't call.",
          right: "Neden aramadığını merak ediyorum.",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
        {
          left: "Do you know if the shop is open?",
          right: "Dükkanın açık olup olmadığını biliyor musun?",
        },
      ],
    },
    {
      id: "61-match-15",
      subtopicId: "61-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Could you show me how to get there?",
          right: "Oraya nasıl gideceğimi gösterebilir misiniz?",
        },
        {
          left: "Can you tell me what time the train leaves?",
          right: "Trenin saat kaçta kalktığını söyleyebilir misin?",
        },
        {
          left: "Could you tell me where the post office is?",
          right: "Postanenin nerede olduğunu söyler misiniz?",
        },
        {
          left: "Do you know how much this costs?",
          right: "Bunun ne kadar tuttuğunu biliyor musun?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "61-listen-1",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Do you know how much this costs?",
      answer: "Do you know how much this costs?",
      acceptedAnswers: [
        "Do you know how much this costs?",
        "Do you know how much this costs",
      ],
      explanation:
        'Duyulan cümle: **Do you know how much this costs?** ("Bunun ne kadar tuttuğunu biliyor musun?")',
    },
    {
      id: "61-listen-2",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Could you show me how to get there?",
      answer: "Could you show me how to get there?",
      acceptedAnswers: [
        "Could you show me how to get there?",
        "Could you show me how to get there",
      ],
      explanation:
        'Duyulan cümle: **Could you show me how to get there?** ("Oraya nasıl gideceğimi gösterebilir misiniz?")',
    },
    {
      id: "61-listen-3",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I wonder why he didn't call.",
      answer: "I wonder why he didn't call.",
      acceptedAnswers: [
        "I wonder why he didn't call.",
        "I wonder why he didn't call",
        "I wonder why he did not call.",
        "I wonder why he did not call",
      ],
      explanation:
        'Duyulan cümle: **I wonder why he didn\'t call.** ("Neden aramadığını merak ediyorum.")',
    },
    {
      id: "61-listen-4",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Could you tell me where the post office is?",
      answer: "Could you tell me where the post office is?",
      acceptedAnswers: [
        "Could you tell me where the post office is?",
        "Could you tell me where the post office is",
      ],
      explanation:
        'Duyulan cümle: **Could you tell me where the post office is?** ("Postanenin nerede olduğunu söyler misiniz?")',
    },
  ],
  test: [
    {
      id: "test-61-mc-1",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Neden aramadığını merak ediyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wonder why he didn't calling.",
        "I wonder why he didn't calls.",
        "I wonder why he didn't call.",
        "Can you tell me what time the train leaves?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I wonder why he didn't call.** (I wonder)",
    },
    {
      id: "test-61-mc-2",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Could you show me _____?** ("Oraya nasıl gideceğimi gösterebilir misiniz?")',
      options: [
        "how to got there",
        "how to getting there",
        "how to gets there",
        "how to get there",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **how to get there**: Could you show me how to get there? (how to)",
      speakText: "Could you show me how to get there?",
    },
    {
      id: "test-61-mc-3",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        '"Bunun ne kadar tuttuğunu biliyor musun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Do you know how much this cost?",
        "Do you know how much this costs?",
        "I wonder why he didn't call.",
        "Do you know how much this costing?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Do you know how much this costs?** (how much)",
    },
    {
      id: "test-61-mc-4",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wonder _____.** ("Neden aramadığını merak ediyorum.")',
      options: [
        "why he didn't call",
        "why he didn't calls",
        "why he didn't calling",
        "why he didn't called",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **why he didn't call**: I wonder why he didn't call. (I wonder)",
      speakText: "I wonder why he didn't call.",
    },
    {
      id: "test-61-tf-1",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Do you know if the shop is open?" cümlesi ("Dükkanın açık olup olmadığını biliyor musun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Do you know if the shop is open?** (if / whether)",
      speakText: "Do you know if the shop is open?",
    },
    {
      id: "test-61-tf-2",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Can you tell me what time the train leaves?" cümlesi ("Trenin saat kaçta kalktığını söyleyebilir misin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Can you tell me what time the train leaves?** (dolaylı wh)",
      speakText: "Can you tell me what time the train leaves?",
    },
    {
      id: "test-61-tf-3",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"I wonder why he didn\'t call." cümlesi ("Neden aramadığını merak ediyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I wonder why he didn't call.** (I wonder)",
      speakText: "I wonder why he didn't call.",
    },
    {
      id: "test-61-listen-1",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Do you know if the shop is open?",
      answer: "Do you know if the shop is open?",
      acceptedAnswers: [
        "Do you know if the shop is open?",
        "Do you know if the shop is open",
      ],
      explanation:
        'Duyulan cümle: **Do you know if the shop is open?** ("Dükkanın açık olup olmadığını biliyor musun?")',
    },
    {
      id: "test-61-listen-2",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Can you tell me what time the train leaves?",
      answer: "Can you tell me what time the train leaves?",
      acceptedAnswers: [
        "Can you tell me what time the train leaves?",
        "Can you tell me what time the train leaves",
      ],
      explanation:
        'Duyulan cümle: **Can you tell me what time the train leaves?** ("Trenin saat kaçta kalktığını söyleyebilir misin?")',
    },
  ],
};
