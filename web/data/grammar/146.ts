import type { TopicContent } from "@/data/grammar/types";

export const topicContent146: TopicContent = {
  topicId: "146",
  level: "C1",
  title: "İleri Modal Perfect Yapıları",
  titleEng: "Advanced Modal Perfect Structures",
  titleEx: "Could Have Been, Might Have Been",
  intro:
    "Modal perfect yapıya **\\been\\** eklendiğinde iki yeni kapı açılır. Edilgen anlam için **\\been\\** + **V3** gelir: **\\It could have been stolen.\\** (Çalınmış olabilir.) Süren eylem için **\\been\\** + **\\-ing\\** kullanılır: **\\She might have been sleeping.\\** (Uyuyor olabilirdi.) Böylece geçmişe dair bir tahmin, işi kimin yaptığını ya da işin sürüp sürmediğini de hissettirir.",
  testIntro:
    "Bu test, **İleri Modal Perfect Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "146-1",
        title: "İleri Modal Perfect Yapıları",
        titleEn: "Advanced Modal Perfect Structures",
        paragraphs: [
          "**İleri Modal Perfect Yapıları** **\\Could Have Been\\**, **\\Might Have Been\\** geçmişe dönük olasılık ve çıkarım kurar.",
          "**\\Could Have Been\\** / **\\Might Have Been\\** düşük kesinlikli geçmiş olasılık verir.",
          "**\\Must Have\\** güçlü çıkarım, **\\Can't Have\\** imkânsızlık bildirir. **\\Deduction\\** bağlam kanıtıyla güçlenir.",
          "Olay anlat: izlerden **\\Could Have Been\\** ile kesin, **\\Might Have Been\\** ile elenen yorum yap.",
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
            en: "The mistake \\could have been\\ avoided with better planning.",
            tr: "Hata daha iyi planlamayla önlenebilirdi.",
            note: "Could Have Been",
          },
          {
            en: "It \\could have been\\ worse, honestly.",
            tr: "Dürüst olmak gerekirse daha kötü olabilirdi.",
            note: "Could Have Been",
          },
          {
            en: "He \\might have been\\ joking, but nobody laughed.",
            tr: "Şaka yapıyor olabilir ama kimse gülmedi.",
            note: "Might Have Been",
          },
          {
            en: "The signal \\might have been\\ lost in the tunnel.",
            tr: "Sinyal tünelde kaybolmuş olabilir.",
            note: "Might Have Been",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "146-mc-1",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ joking, but nobody laughed.** ("Şaka yapıyor olabilir ama kimse gülmedi.")',
      options: [
        "might has been",
        "might have been",
        "might to have been",
        "mights have been",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **might have been**: He might have been joking, but nobody laughed. (Might Have Been)",
      speakText: "He might have been joking, but nobody laughed.",
    },
    {
      id: "146-mc-2",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ worse, honestly.** ("Dürüst olmak gerekirse daha kötü olabilirdi.")',
      options: [
        "could to have been",
        "could have been",
        "could has been",
        "coulds have been",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **could have been**: It could have been worse, honestly. (Could Have Been)",
      speakText: "It could have been worse, honestly.",
    },
    {
      id: "146-mc-3",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"It could have been worse, honestly." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dürüst olmak gerekirse daha kötü olabilirdi.",
        "Şaka yapıyor olabilir ama kimse gülmedi.",
        "Hata daha iyi planlamayla önlenebilirdi.",
        "Sinyal tünelde kaybolmuş olabilir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Dürüst olmak gerekirse daha kötü olabilirdi.**",
      speakText: "It could have been worse, honestly.",
    },
    {
      id: "146-mc-4",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The mistake _____ avoided with better planning.** ("Hata daha iyi planlamayla önlenebilirdi.")',
      options: [
        "coulds have been",
        "could has been",
        "could have been",
        "could to have been",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **could have been**: The mistake could have been avoided with better planning. (Could Have Been)",
      speakText: "The mistake could have been avoided with better planning.",
    },
    {
      id: "146-mc-5",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"The mistake could have been avoided with better planning." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dürüst olmak gerekirse daha kötü olabilirdi.",
        "Hata daha iyi planlamayla önlenebilirdi.",
        "Şaka yapıyor olabilir ama kimse gülmedi.",
        "Sinyal tünelde kaybolmuş olabilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Hata daha iyi planlamayla önlenebilirdi.**",
      speakText: "The mistake could have been avoided with better planning.",
    },
    {
      id: "146-mc-6",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"He might have been joking, but nobody laughed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dürüst olmak gerekirse daha kötü olabilirdi.",
        "Şaka yapıyor olabilir ama kimse gülmedi.",
        "Sinyal tünelde kaybolmuş olabilir.",
        "Hata daha iyi planlamayla önlenebilirdi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Şaka yapıyor olabilir ama kimse gülmedi.**",
      speakText: "He might have been joking, but nobody laughed.",
    },
    {
      id: "146-mc-7",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"The signal might have been lost in the tunnel." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hata daha iyi planlamayla önlenebilirdi.",
        "Dürüst olmak gerekirse daha kötü olabilirdi.",
        "Sinyal tünelde kaybolmuş olabilir.",
        "Şaka yapıyor olabilir ama kimse gülmedi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sinyal tünelde kaybolmuş olabilir.**",
      speakText: "The signal might have been lost in the tunnel.",
    },
    {
      id: "146-mc-8",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"Hata daha iyi planlamayla önlenebilirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The mistake coulds have been avoided with better planning.",
        "The mistake could has been avoided with better planning.",
        "The mistake could have been avoided with better planning.",
        "It could have been worse, honestly.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The mistake could have been avoided with better planning.** (Could Have Been)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "146-fb-1",
      subtopicId: "146-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ joking, but nobody laughed.** ("Şaka yapıyor olabilir ama kimse gülmedi.")',
      answer: "might have been",
      acceptedAnswers: ["might have been"],
      explanation:
        "Doğru cevap **might have been**: He might have been joking, but nobody laughed. (Might Have Been)",
      speakText: "He might have been joking, but nobody laughed.",
    },
    {
      id: "146-fb-2",
      subtopicId: "146-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ worse, honestly.** ("Dürüst olmak gerekirse daha kötü olabilirdi.")',
      answer: "could have been",
      acceptedAnswers: ["could have been"],
      explanation:
        "Doğru cevap **could have been**: It could have been worse, honestly. (Could Have Been)",
      speakText: "It could have been worse, honestly.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "146-tf-1",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"He mights have been joking, but nobody laughed." cümlesi ("Şaka yapıyor olabilir ama kimse gülmedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **mights have been** yerine **might have been** gelmeli: He might have been joking, but nobody laughed.",
    },
    {
      id: "146-tf-2",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"The mistake could have been avoided with better planning." cümlesi ("Hata daha iyi planlamayla önlenebilirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The mistake could have been avoided with better planning.** (Could Have Been)",
      speakText: "The mistake could have been avoided with better planning.",
    },
    {
      id: "146-tf-3",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"The signal might have been lost in the tunnel." cümlesi ("Sinyal tünelde kaybolmuş olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The signal might have been lost in the tunnel.** (Might Have Been)",
      speakText: "The signal might have been lost in the tunnel.",
    },
    {
      id: "146-tf-4",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"He might have been joking, but nobody laughed." cümlesi ("Şaka yapıyor olabilir ama kimse gülmedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He might have been joking, but nobody laughed.** (Might Have Been)",
      speakText: "He might have been joking, but nobody laughed.",
    },
    {
      id: "146-tf-5",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"The mistake coulds have been avoided with better planning." cümlesi ("Hata daha iyi planlamayla önlenebilirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **coulds have been** yerine **could have been** gelmeli: The mistake could have been avoided with better planning.",
    },
    {
      id: "146-tf-6",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"The signal mights have been lost in the tunnel." cümlesi ("Sinyal tünelde kaybolmuş olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **mights have been** yerine **might have been** gelmeli: The signal might have been lost in the tunnel.",
    },
  ],
  exercisesMatching: [
    {
      id: "146-match-1",
      subtopicId: "146-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The mistake could have been avoided with better planning.",
          right: "Hata daha iyi planlamayla önlenebilirdi.",
        },
        {
          left: "The signal might have been lost in the tunnel.",
          right: "Sinyal tünelde kaybolmuş olabilir.",
        },
        {
          left: "It could have been worse, honestly.",
          right: "Dürüst olmak gerekirse daha kötü olabilirdi.",
        },
        {
          left: "He might have been joking, but nobody laughed.",
          right: "Şaka yapıyor olabilir ama kimse gülmedi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "146-listen-1",
      subtopicId: "146-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He might have been joking, but nobody laughed.",
      answer: "He might have been joking, but nobody laughed.",
      acceptedAnswers: [
        "He might have been joking, but nobody laughed.",
        "He might have been joking but nobody laughed.",
        "He might have been joking, but nobody laughed",
      ],
      explanation:
        'Duyulan cümle: **He might have been joking, but nobody laughed.** ("Şaka yapıyor olabilir ama kimse gülmedi.")',
    },
    {
      id: "146-listen-2",
      subtopicId: "146-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The mistake could have been avoided with better planning.",
      answer: "The mistake could have been avoided with better planning.",
      acceptedAnswers: [
        "The mistake could have been avoided with better planning.",
        "The mistake could have been avoided with better planning",
      ],
      explanation:
        'Duyulan cümle: **The mistake could have been avoided with better planning.** ("Hata daha iyi planlamayla önlenebilirdi.")',
    },
  ],
  test: [
    {
      id: "test-146-mc-1",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"Dürüst olmak gerekirse daha kötü olabilirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The signal might have been lost in the tunnel.",
        "It coulds have been worse, honestly.",
        "It could has been worse, honestly.",
        "It could have been worse, honestly.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **It could have been worse, honestly.** (Could Have Been)",
    },
    {
      id: "test-146-mc-2",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The signal _____ lost in the tunnel.** ("Sinyal tünelde kaybolmuş olabilir.")',
      options: [
        "mights have been",
        "might have been",
        "might to have been",
        "might has been",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **might have been**: The signal might have been lost in the tunnel. (Might Have Been)",
      speakText: "The signal might have been lost in the tunnel.",
    },
    {
      id: "test-146-mc-3",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"Şaka yapıyor olabilir ama kimse gülmedi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He might have been joking, but nobody laughed.",
        "It could have been worse, honestly.",
        "He mights have been joking, but nobody laughed.",
        "He might has been joking, but nobody laughed.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He might have been joking, but nobody laughed.** (Might Have Been)",
    },
    {
      id: "test-146-mc-4",
      subtopicId: "146-1",
      type: "multiple_choice",
      prompt:
        '"Sinyal tünelde kaybolmuş olabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The signal might have been lost in the tunnel.",
        "The signal mights have been lost in the tunnel.",
        "It could have been worse, honestly.",
        "The signal might has been lost in the tunnel.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **The signal might have been lost in the tunnel.** (Might Have Been)",
    },
    {
      id: "test-146-fb-1",
      subtopicId: "146-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The mistake _____ avoided with better planning.** ("Hata daha iyi planlamayla önlenebilirdi.")',
      answer: "could have been",
      acceptedAnswers: ["could have been"],
      explanation:
        "Doğru cevap **could have been**: The mistake could have been avoided with better planning. (Could Have Been)",
      speakText: "The mistake could have been avoided with better planning.",
    },
    {
      id: "test-146-fb-2",
      subtopicId: "146-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The signal _____ lost in the tunnel.** ("Sinyal tünelde kaybolmuş olabilir.")',
      answer: "might have been",
      acceptedAnswers: ["might have been"],
      explanation:
        "Doğru cevap **might have been**: The signal might have been lost in the tunnel. (Might Have Been)",
      speakText: "The signal might have been lost in the tunnel.",
    },
    {
      id: "test-146-tf-1",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"It coulds have been worse, honestly." cümlesi ("Dürüst olmak gerekirse daha kötü olabilirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **coulds have been** yerine **could have been** gelmeli: It could have been worse, honestly.",
    },
    {
      id: "test-146-tf-2",
      subtopicId: "146-1",
      type: "true_false",
      prompt:
        '"It could have been worse, honestly." cümlesi ("Dürüst olmak gerekirse daha kötü olabilirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It could have been worse, honestly.** (Could Have Been)",
      speakText: "It could have been worse, honestly.",
    },
    {
      id: "test-146-listen-1",
      subtopicId: "146-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The signal might have been lost in the tunnel.",
      answer: "The signal might have been lost in the tunnel.",
      acceptedAnswers: [
        "The signal might have been lost in the tunnel.",
        "The signal might have been lost in the tunnel",
      ],
      explanation:
        'Duyulan cümle: **The signal might have been lost in the tunnel.** ("Sinyal tünelde kaybolmuş olabilir.")',
    },
    {
      id: "test-146-listen-2",
      subtopicId: "146-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It could have been worse, honestly.",
      answer: "It could have been worse, honestly.",
      acceptedAnswers: [
        "It could have been worse, honestly.",
        "It could have been worse honestly.",
        "It could have been worse, honestly",
      ],
      explanation:
        'Duyulan cümle: **It could have been worse, honestly.** ("Dürüst olmak gerekirse daha kötü olabilirdi.")',
    },
  ],
};
