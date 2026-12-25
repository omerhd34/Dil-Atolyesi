import type { TopicContent } from "@/data/grammar/types";

export const topicContent53: TopicContent = {
  topicId: "53",
  level: "A2",
  title: "Sıfırıncı Koşul",
  titleEng: "Zero Conditional",
  titleEx: "If + Present, Present, Zero Conditional, General Truths",
  intro:
    "Sıfırıncı koşul, şart gerçekleştiğinde sonucun her zaman aynı olduğu durumları anlatır: bilimsel gerçekler, kurallar ve alışkanlıklar. İki tarafta da geniş zaman kullanılır: **\\If you heat ice, it melts.\\** Burada **\\if\\** yerine **\\when\\** de gelebilir, anlam neredeyse değişmez. **\\If\\** cümlesi başta olduğunda araya virgül konur, sona geldiğinde konmaz.",
  testIntro:
    "Bu test, **Sıfırıncı Koşul** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **6 soru** var: **Çoktan Seçmeli** (1), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (1). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "53-1",
        title: "Sıfırıncı Koşul",
        titleEn: "Zero Conditional",
        paragraphs: [
          "Yapı: **\\If + present simple\\**, **\\present simple\\**. **\\If you heat water to 100°C, it boils.\\**",
          "Gelecek veya **\\will\\** kullanılmaz; her iki yan da genel şimdiki zaman.",
          "**\\When\\** bazen **\\if\\** ile değiştirilebilir: **\\When I wake up, I drink coffee.\\**",
          "Günlük rutininden üç **if/when + present** cümlesi yaz.",
        ],
        examplesTitle: "Zero conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If\\ you mix red and blue, you get purple.",
            tr: "Kırmızı ve maviyi karıştırırsan mor olur.",
            note: "if + present",
          },
          {
            en: "Water freezes \\if\\ it is cold enough.",
            tr: "Yeterince soğuksa su donar.",
            note: "genel doğru",
          },
          {
            en: "\\If\\ I \\feel\\ tired, I \\go\\ to bed early.",
            tr: "Yorgun hissediyorsam erken yatarım.",
            note: "rutin",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "53-mc-1",
      subtopicId: "53-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun hissediyorsam erken yatarım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If I feeling tired, I go to bed early.",
        "If I feel tired, I goes to bed early.",
        "If I feel tired, I go to bed early.",
        "If I feels tired, I go to bed early.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **If I feel tired, I go to bed early.** (rutin)",
    },
    {
      id: "53-mc-2",
      subtopicId: "53-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I feel tired, I _____ to bed early.** ("Yorgun hissediyorsam erken yatarım.")',
      options: ["to go", "going", "go", "goes"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **go**: If I feel tired, I go to bed early. (rutin)",
      speakText: "If I feel tired, I go to bed early.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "53-fb-1",
      subtopicId: "53-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I feel tired, I go to bed early.** ("Yorgun hissediyorsam erken yatarım.")',
      answer: "If",
      acceptedAnswers: ["If"],
      explanation:
        "Doğru cevap **If**: If I feel tired, I go to bed early. (rutin)",
      speakText: "If I feel tired, I go to bed early.",
    },
    {
      id: "53-fb-2",
      subtopicId: "53-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Water freezes _____ it is cold enough.** ("Yeterince soğuksa su donar.")',
      answer: "if",
      acceptedAnswers: ["if"],
      explanation:
        "Doğru cevap **if**: Water freezes if it is cold enough. (genel doğru)",
      speakText: "Water freezes if it is cold enough.",
    },
    {
      id: "53-fb-3",
      subtopicId: "53-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you mix red and blue, you get purple.** ("Kırmızı ve maviyi karıştırırsan mor olur.")',
      answer: "If",
      acceptedAnswers: ["If"],
      explanation:
        "Doğru cevap **If**: If you mix red and blue, you get purple. (if + present)",
      speakText: "If you mix red and blue, you get purple.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "53-tf-1",
      subtopicId: "53-1",
      type: "true_false",
      prompt:
        '"Water freezes if it is cold enough." cümlesi ("Yeterince soğuksa su donar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Water freezes if it is cold enough.** (genel doğru)",
      speakText: "Water freezes if it is cold enough.",
    },
    {
      id: "53-tf-2",
      subtopicId: "53-1",
      type: "true_false",
      prompt:
        '"If I feels tired, I go to bed early." cümlesi ("Yorgun hissediyorsam erken yatarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **feels** yerine **feel** gelmeli: If I feel tired, I go to bed early.",
    },
  ],
  exercisesMatching: [
    {
      id: "53-match-1",
      subtopicId: "53-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Water freezes if it is cold enough.",
          right: "Yeterince soğuksa su donar.",
        },
        {
          left: "If I feel tired, I go to bed early.",
          right: "Yorgun hissediyorsam erken yatarım.",
        },
        {
          left: "If you mix red and blue, you get purple.",
          right: "Kırmızı ve maviyi karıştırırsan mor olur.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "53-cw-1",
      subtopicId: "53-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'If I _____ tired, I go to bed early. ("Yorgun hissediyorsam erken yatarım.")',
          answer: "FEEL",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ you mix red and blue, you get purple. ("Kırmızı ve maviyi karıştırırsan mor olur.")',
          answer: "IF",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'If I feel tired, I _____ to bed early. ("Yorgun hissediyorsam erken yatarım.")',
          answer: "GO",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "53-listen-1",
      subtopicId: "53-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If you mix red and blue, you get purple.",
      answer: "If you mix red and blue, you get purple.",
      acceptedAnswers: [
        "If you mix red and blue, you get purple.",
        "If you mix red and blue you get purple.",
        "If you mix red and blue, you get purple",
      ],
      explanation:
        'Duyulan cümle: **If you mix red and blue, you get purple.** ("Kırmızı ve maviyi karıştırırsan mor olur.")',
    },
    {
      id: "53-listen-2",
      subtopicId: "53-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If I feel tired, I go to bed early.",
      answer: "If I feel tired, I go to bed early.",
      acceptedAnswers: [
        "If I feel tired, I go to bed early.",
        "If I feel tired I go to bed early.",
        "If I feel tired, I go to bed early",
      ],
      explanation:
        'Duyulan cümle: **If I feel tired, I go to bed early.** ("Yorgun hissediyorsam erken yatarım.")',
    },
  ],
  test: [
    {
      id: "test-53-mc-1",
      subtopicId: "53-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **If I _____ tired, I go to bed early.** ("Yorgun hissediyorsam erken yatarım.")',
      options: ["feeling", "to feel", "feel", "feels"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **feel**: If I feel tired, I go to bed early. (rutin)",
      speakText: "If I feel tired, I go to bed early.",
    },
    {
      id: "test-53-fb-1",
      subtopicId: "53-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I feel tired, I _____ to bed early.** ("Yorgun hissediyorsam erken yatarım.")',
      answer: "go",
      acceptedAnswers: ["go"],
      explanation:
        "Doğru cevap **go**: If I feel tired, I go to bed early. (rutin)",
      speakText: "If I feel tired, I go to bed early.",
    },
    {
      id: "test-53-fb-2",
      subtopicId: "53-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **If I _____ tired, I go to bed early.** ("Yorgun hissediyorsam erken yatarım.")',
      answer: "feel",
      acceptedAnswers: ["feel"],
      explanation:
        "Doğru cevap **feel**: If I feel tired, I go to bed early. (rutin)",
      speakText: "If I feel tired, I go to bed early.",
    },
    {
      id: "test-53-tf-1",
      subtopicId: "53-1",
      type: "true_false",
      prompt:
        '"If you mix red and blue, you get purple." cümlesi ("Kırmızı ve maviyi karıştırırsan mor olur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If you mix red and blue, you get purple.** (if + present)",
      speakText: "If you mix red and blue, you get purple.",
    },
    {
      id: "test-53-tf-2",
      subtopicId: "53-1",
      type: "true_false",
      prompt:
        '"If I feel tired, I go to bed early." cümlesi ("Yorgun hissediyorsam erken yatarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **If I feel tired, I go to bed early.** (rutin)",
      speakText: "If I feel tired, I go to bed early.",
    },
    {
      id: "test-53-listen-1",
      subtopicId: "53-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Water freezes if it is cold enough.",
      answer: "Water freezes if it is cold enough.",
      acceptedAnswers: [
        "Water freezes if it is cold enough.",
        "Water freezes if it is cold enough",
        "Water freezes if it's cold enough.",
        "Water freezes if it's cold enough",
      ],
      explanation:
        'Duyulan cümle: **Water freezes if it is cold enough.** ("Yeterince soğuksa su donar.")',
    },
  ],
};
