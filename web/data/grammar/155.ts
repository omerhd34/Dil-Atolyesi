import type { TopicContent } from "@/data/grammar/types";

export const topicContent155: TopicContent = {
  topicId: "155",
  level: "C1",
  title: "Karmaşık Aktarım Yapıları",
  titleEng: "Complex Reporting Structures",
  titleEx: "Reported Speech, Patterns, That-Clause",
  intro:
    "Karmaşık aktarımda tek bir söz değil; fikirler, tepkiler ve niyetler de cümleye yerleşir. **\\That\\** cümleciği, soru cümleciği ve mastar kalıpları aynı cümlede birleşebilir: **\\She explained that she had been ill and asked whether she could leave.\\** Zaman kaydırması otomatik değildir; aktarılan bilgi hâlâ geçerliyse şimdiki zaman korunabilir. Fiil seçimi de aktaranın tavrını ele verir: **\\claim\\** kuşku, **\\point out\\** kabul sezdirir.",
  testIntro:
    "Bu test, **Karmaşık Aktarım Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "155-1",
        title: "Karmaşık Aktarım Yapıları",
        titleEn: "Complex Reporting Structures",
        paragraphs: [
          "**Karmaşık Aktarım Yapıları** **\\Reported Speech\\**, **\\Patterns\\**, **\\That-Clause\\** başkasının sözünü aktarırken zaman ve deiksi kaydırır.",
          "**\\Reported Speech\\** giriş fiili geçmişteyse zaman bir adım geri gider. **\\That-Clause\\** içerik taşır.",
          "**\\Patterns\\** sabit aktarım kalıplarıdır (advise + to, suggest + -ing). Liste halinde öğrenmek hatayı azaltır.",
          "Doğrudan alıntıyı rapora çevir; **\\Reported Speech\\** ile bir **\\that\\** yan cümlesi kullan.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She said she was tired and wanted to leave.",
            tr: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
            note: "Reported Speech",
          },
          {
            en: "He asked whether we had finished the report.",
            tr: "Raporu bitirip bitirmediğimizi sordu.",
            note: "Reported Speech",
          },
          {
            en: "This verb pattern takes a gerund, not an infinitive.",
            tr: "Bu fiil kalıbı infinitive değil gerund alır.",
            note: "Patterns",
          },
          {
            en: "Memorise common \\patterns\\ to avoid careless mistakes.",
            tr: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
            note: "Patterns",
          },
          {
            en: "The fact that she resigned surprised everyone.",
            tr: "İstifa ettiği gerçeği herkesi şaşırttı.",
            note: "That-Clause",
          },
          {
            en: "I hope that you will reconsider.",
            tr: "Yeniden düşünmeni umuyorum.",
            note: "That-Clause",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "155-mc-1",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirip bitirmediğimizi sordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He asking whether we had finished the report.",
        "He ask whether we had finished the report.",
        "He asked whether we had finished the report.",
        "I hope that you will reconsider.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He asked whether we had finished the report.** (Reported Speech)",
    },
    {
      id: "155-mc-2",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"I hope that you will reconsider." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Yeniden düşünmeni umuyorum.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yeniden düşünmeni umuyorum.**",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "155-mc-3",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Bu fiil kalıbı infinitive değil gerund alır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The fact that she resigned surprised everyone.",
        "This verb pattern take a gerund, not an infinitive.",
        "This verb pattern taking a gerund, not an infinitive.",
        "This verb pattern takes a gerund, not an infinitive.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **This verb pattern takes a gerund, not an infinitive.** (Patterns)",
    },
    {
      id: "155-mc-4",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yeniden düşünmeni umuyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I hopes that you will reconsider.",
        "I hoping that you will reconsider.",
        "I hope that you will reconsider.",
        "This verb pattern takes a gerund, not an infinitive.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I hope that you will reconsider.** (That-Clause)",
    },
    {
      id: "155-mc-5",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yeniden düşünmeni umuyorum.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.**",
      speakText: "Memorise common patterns to avoid careless mistakes.",
    },
    {
      id: "155-mc-6",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Yeniden düşünmeni umuyorum.",
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bu fiil kalıbı infinitive değil gerund alır.**",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "155-mc-7",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"She said she was tired and wanted to leave." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Yorgun olduğunu ve ayrılmak istediğini söyledi.**",
      speakText: "She said she was tired and wanted to leave.",
    },
    {
      id: "155-mc-8",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"The fact that she resigned surprised everyone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İstifa ettiği gerçeği herkesi şaşırttı.**",
      speakText: "The fact that she resigned surprised everyone.",
    },
    {
      id: "155-mc-9",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"He asked whether we had finished the report." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Raporu bitirip bitirmediğimizi sordu.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Raporu bitirip bitirmediğimizi sordu.**",
      speakText: "He asked whether we had finished the report.",
    },
    {
      id: "155-mc-10",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ she was tired and wanted to leave.** ("Yorgun olduğunu ve ayrılmak istediğini söyledi.")',
      options: ["sayed", "say", "said", "saying"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **said**: She said she was tired and wanted to leave. (Reported Speech)",
      speakText: "She said she was tired and wanted to leave.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "155-fb-1",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Memorise common _____ to avoid careless mistakes.** ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.")',
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Doğru cevap **patterns**: Memorise common patterns to avoid careless mistakes. (Patterns)",
      speakText: "Memorise common patterns to avoid careless mistakes.",
    },
    {
      id: "155-fb-2",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ that you will reconsider.** ("Yeniden düşünmeni umuyorum.")',
      answer: "hope",
      acceptedAnswers: ["hope"],
      explanation:
        "Doğru cevap **hope**: I hope that you will reconsider. (That-Clause)",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "155-fb-3",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This verb pattern _____ (take) a gerund, not an infinitive.** ("Bu fiil kalıbı infinitive değil gerund alır.")',
      answer: "takes",
      acceptedAnswers: ["takes"],
      explanation:
        "Doğru cevap **takes**: This verb pattern takes a gerund, not an infinitive. (Patterns)",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "155-tf-1",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"She sayed she was tired and wanted to leave." cümlesi ("Yorgun olduğunu ve ayrılmak istediğini söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **sayed** yerine **said** gelmeli: She said she was tired and wanted to leave.",
    },
    {
      id: "155-tf-2",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"I hopes that you will reconsider." cümlesi ("Yeniden düşünmeni umuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hopes** yerine **hope** gelmeli: I hope that you will reconsider.",
    },
    {
      id: "155-tf-3",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"This verb pattern takes a gerund, not an infinitive." cümlesi ("Bu fiil kalıbı infinitive değil gerund alır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **This verb pattern takes a gerund, not an infinitive.** (Patterns)",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "155-tf-4",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"I hope that you will reconsider." cümlesi ("Yeniden düşünmeni umuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I hope that you will reconsider.** (That-Clause)",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "155-tf-5",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"She said she was tired and wanted to leave." cümlesi ("Yorgun olduğunu ve ayrılmak istediğini söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She said she was tired and wanted to leave.** (Reported Speech)",
      speakText: "She said she was tired and wanted to leave.",
    },
    {
      id: "155-tf-6",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"He asked whether we had finished the report." cümlesi ("Raporu bitirip bitirmediğimizi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He asked whether we had finished the report.** (Reported Speech)",
      speakText: "He asked whether we had finished the report.",
    },
    {
      id: "155-tf-7",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"This verb pattern take a gerund, not an infinitive." cümlesi ("Bu fiil kalıbı infinitive değil gerund alır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **take** yerine **takes** gelmeli: This verb pattern takes a gerund, not an infinitive.",
    },
  ],
  exercisesMatching: [
    {
      id: "155-match-1",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
    {
      id: "155-match-2",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "155-match-3",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
    {
      id: "155-match-4",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
      ],
    },
    {
      id: "155-match-5",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
    {
      id: "155-match-6",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
      ],
    },
    {
      id: "155-match-7",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
    {
      id: "155-match-8",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
    {
      id: "155-match-9",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
      ],
    },
    {
      id: "155-match-10",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
      ],
    },
    {
      id: "155-match-11",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "155-match-12",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
      ],
    },
    {
      id: "155-match-13",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
      ],
    },
    {
      id: "155-match-14",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
      ],
    },
    {
      id: "155-match-15",
      subtopicId: "155-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "He asked whether we had finished the report.",
          right: "Raporu bitirip bitirmediğimizi sordu.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
        {
          left: "She said she was tired and wanted to leave.",
          right: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "155-cw-1",
      subtopicId: "155-1",
      type: "crossword",
      rows: 5,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'He _____ (ask) whether we had finished the report. ("Raporu bitirip bitirmediğimizi sordu.")',
          answer: "ASKED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Memorise common _____ to avoid careless mistakes. ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.")',
          answer: "PATTERNS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ (say) she was tired and wanted to leave. ("Yorgun olduğunu ve ayrılmak istediğini söyledi.")',
          answer: "SAID",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'This verb pattern _____ (take) a gerund, not an infinitive. ("Bu fiil kalıbı infinitive değil gerund alır.")',
          answer: "TAKES",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I _____ that you will reconsider. ("Yeniden düşünmeni umuyorum.")',
          answer: "HOPE",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "155-listen-1",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I hope that you will reconsider.",
      answer: "I hope that you will reconsider.",
      acceptedAnswers: [
        "I hope that you will reconsider.",
        "I hope that you will reconsider",
        "I hope that you'll reconsider.",
        "I hope that you'll reconsider",
      ],
      explanation:
        'Duyulan cümle: **I hope that you will reconsider.** ("Yeniden düşünmeni umuyorum.")',
    },
    {
      id: "155-listen-2",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
      answer: "This verb pattern takes a gerund, not an infinitive.",
      acceptedAnswers: [
        "This verb pattern takes a gerund, not an infinitive.",
        "This verb pattern takes a gerund not an infinitive.",
        "This verb pattern takes a gerund, not an infinitive",
      ],
      explanation:
        'Duyulan cümle: **This verb pattern takes a gerund, not an infinitive.** ("Bu fiil kalıbı infinitive değil gerund alır.")',
    },
    {
      id: "155-listen-3",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The fact that she resigned surprised everyone.",
      answer: "The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "The fact that she resigned surprised everyone.",
        "The fact that she resigned surprised everyone",
      ],
      explanation:
        'Duyulan cümle: **The fact that she resigned surprised everyone.** ("İstifa ettiği gerçeği herkesi şaşırttı.")',
    },
    {
      id: "155-listen-4",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She said she was tired and wanted to leave.",
      answer: "She said she was tired and wanted to leave.",
      acceptedAnswers: [
        "She said she was tired and wanted to leave.",
        "She said she was tired and wanted to leave",
      ],
      explanation:
        'Duyulan cümle: **She said she was tired and wanted to leave.** ("Yorgun olduğunu ve ayrılmak istediğini söyledi.")',
    },
  ],
  test: [
    {
      id: "test-155-mc-1",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olduğunu ve ayrılmak istediğini söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She said she was tired and wanted to leave.",
        "She sayed she was tired and wanted to leave.",
        "I hope that you will reconsider.",
        "She saying she was tired and wanted to leave.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She said she was tired and wanted to leave.** (Reported Speech)",
    },
    {
      id: "test-155-mc-2",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ whether we had finished the report.** ("Raporu bitirip bitirmediğimizi sordu.")',
      options: ["ask", "asking", "asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **asked**: He asked whether we had finished the report. (Reported Speech)",
      speakText: "He asked whether we had finished the report.",
    },
    {
      id: "test-155-mc-3",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ that you will reconsider.** ("Yeniden düşünmeni umuyorum.")',
      options: ["hope", "hoping", "to hope", "hopes"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **hope**: I hope that you will reconsider. (That-Clause)",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "test-155-mc-4",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This verb pattern _____ a gerund, not an infinitive.** ("Bu fiil kalıbı infinitive değil gerund alır.")',
      options: ["takes", "is take", "take", "taking"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **takes**: This verb pattern takes a gerund, not an infinitive. (Patterns)",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "test-155-fb-1",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (say) she was tired and wanted to leave.** ("Yorgun olduğunu ve ayrılmak istediğini söyledi.")',
      answer: "said",
      acceptedAnswers: ["said"],
      explanation:
        "Doğru cevap **said**: She said she was tired and wanted to leave. (Reported Speech)",
      speakText: "She said she was tired and wanted to leave.",
    },
    {
      id: "test-155-fb-2",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (ask) whether we had finished the report.** ("Raporu bitirip bitirmediğimizi sordu.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation:
        "Doğru cevap **asked**: He asked whether we had finished the report. (Reported Speech)",
      speakText: "He asked whether we had finished the report.",
    },
    {
      id: "test-155-tf-1",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"The fact that she resigned surprised everyone." cümlesi ("İstifa ettiği gerçeği herkesi şaşırttı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The fact that she resigned surprised everyone.** (That-Clause)",
      speakText: "The fact that she resigned surprised everyone.",
    },
    {
      id: "test-155-tf-2",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." cümlesi ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Memorise common patterns to avoid careless mistakes.** (Patterns)",
      speakText: "Memorise common patterns to avoid careless mistakes.",
    },
    {
      id: "test-155-tf-3",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"He asking whether we had finished the report." cümlesi ("Raporu bitirip bitirmediğimizi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **asking** yerine **asked** gelmeli: He asked whether we had finished the report.",
    },
    {
      id: "test-155-listen-1",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        'Duyulan cümle: **Memorise common patterns to avoid careless mistakes.** ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.")',
    },
    {
      id: "test-155-listen-2",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He asked whether we had finished the report.",
      answer: "He asked whether we had finished the report.",
      acceptedAnswers: [
        "He asked whether we had finished the report.",
        "He asked whether we had finished the report",
      ],
      explanation:
        'Duyulan cümle: **He asked whether we had finished the report.** ("Raporu bitirip bitirmediğimizi sordu.")',
    },
  ],
};
