import type { TopicContent } from "@/data/grammar/types";

export const topicContent43: TopicContent = {
  topicId: "43",
  level: "A2",
  title: "Üstünlük Sıfatları",
  titleEng: "Superlatives",
  titleEx: "The Biggest, The Most, -est, -iest, Superlatives",
  intro:
    "Üstünlük sıfatları bir grubun içindeki «en» olanı gösterir: **\\the biggest city\\**, **\\the most beautiful song\\**. Kısa sıfatlar **\\-est\\**, **-y** ile bitenler **\\-iest\\** alır; uzun sıfatların önüne **\\the most\\** gelir. Eşi olmayan bir şeyden söz edildiği için önünde genellikle **\\the\\** bulunur. **\\Good – the best\\** ve **\\bad – the worst\\** düzensizdir.",
  testIntro:
    "Bu test, **Üstünlük Sıfatları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "43-1",
        title: "Üstünlük Sıfatları",
        titleEn: "Superlatives",
        paragraphs: [
          "**\\The\\** süperlatiften önce gelir: **\\the tallest boy\\**. Kısa sıfatlarda **\\-est\\**: **\\small → the smallest\\**.",
          "Uzun sıfatlarda **\\the most + sıfat\\**: **\\the most beautiful city\\**. **\\Good → the best\\**, **\\bad → the worst\\**.",
          "**\\-y\\** ile bitenlerde **\\-iest\\**: **\\happy → the happiest\\**. Grup içinde **tek** üstünlük vurgulanır.",
          "Sınıfında veya şehrinde **the most / the -est** kullanan üç cümle yaz.",
        ],
        examplesTitle: "Superlatives",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She is \\the tallest\\ student.",
            tr: "Sınıfın en uzun öğrencisi.",
            note: "the -est",
          },
          {
            en: "It was \\the most boring\\ film.",
            tr: "En sıkıcı filmdi.",
            note: "the most …",
          },
          {
            en: "This is \\the best\\ coffee.",
            tr: "Bu en iyi kahve.",
            note: "the best",
          },
          {
            en: "Mount Everest is \\the highest\\ mountain.",
            tr: "Everest en yüksek dağ.",
            note: "the highest",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "43-mc-1",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        '"Sınıfın en uzun öğrencisi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She is the most tall student.",
        "She is the tallest student.",
        "This is the best coffee.",
        "She is the taller student.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She is the tallest student.** (the -est)",
    },
    {
      id: "43-mc-2",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt: '"She is the tallest student." ifadesinin Türkçesi hangisidir?',
      options: [
        "Everest en yüksek dağ.",
        "En sıkıcı filmdi.",
        "Bu en iyi kahve.",
        "Sınıfın en uzun öğrencisi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sınıfın en uzun öğrencisi.**",
      speakText: "She is the tallest student.",
    },
    {
      id: "43-mc-3",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She is _____ student.** ("Sınıfın en uzun öğrencisi.")',
      options: ["the tallest", "the more tall", "the taller", "the most tall"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **the tallest**: She is the tallest student. (the -est)",
      speakText: "She is the tallest student.",
    },
    {
      id: "43-mc-4",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        '"Mount Everest is the highest mountain." ifadesinin Türkçesi hangisidir?',
      options: [
        "En sıkıcı filmdi.",
        "Everest en yüksek dağ.",
        "Sınıfın en uzun öğrencisi.",
        "Bu en iyi kahve.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Everest en yüksek dağ.**",
      speakText: "Mount Everest is the highest mountain.",
    },
    {
      id: "43-mc-5",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt: '"En sıkıcı filmdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It was the most boring film.",
        "It was an most boring film.",
        "This is the best coffee.",
        "It was the more boring film.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **It was the most boring film.** (the most …)",
    },
    {
      id: "43-mc-6",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt: '"It was the most boring film." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sınıfın en uzun öğrencisi.",
        "Bu en iyi kahve.",
        "En sıkıcı filmdi.",
        "Everest en yüksek dağ.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **En sıkıcı filmdi.**",
      speakText: "It was the most boring film.",
    },
    {
      id: "43-mc-7",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This is _____ coffee.** ("Bu en iyi kahve.")',
      options: ["the goodest", "the better", "the best", "the most good"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **the best**: This is the best coffee. (the best)",
      speakText: "This is the best coffee.",
    },
    {
      id: "43-mc-8",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt: '"This is the best coffee." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu en iyi kahve.",
        "En sıkıcı filmdi.",
        "Everest en yüksek dağ.",
        "Sınıfın en uzun öğrencisi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu en iyi kahve.**",
      speakText: "This is the best coffee.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "43-fb-1",
      subtopicId: "43-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **It was _____ film.** ("En sıkıcı filmdi.")',
      answer: "the most boring",
      acceptedAnswers: ["the most boring"],
      explanation:
        "Doğru cevap **the most boring**: It was the most boring film. (the most …)",
      speakText: "It was the most boring film.",
    },
    {
      id: "43-fb-2",
      subtopicId: "43-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She is _____ student.** ("Sınıfın en uzun öğrencisi.")',
      answer: "the tallest",
      acceptedAnswers: ["the tallest"],
      explanation:
        "Doğru cevap **the tallest**: She is the tallest student. (the -est)",
      speakText: "She is the tallest student.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "43-tf-1",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"It was an most boring film." cümlesi ("En sıkıcı filmdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **an most boring** yerine **the most boring** gelmeli: It was the most boring film.",
    },
    {
      id: "43-tf-2",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"Mount Everest is the highest mountain." cümlesi ("Everest en yüksek dağ.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Mount Everest is the highest mountain.** (the highest)",
      speakText: "Mount Everest is the highest mountain.",
    },
    {
      id: "43-tf-3",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"This is the best coffee." cümlesi ("Bu en iyi kahve.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **This is the best coffee.** (the best)",
      speakText: "This is the best coffee.",
    },
    {
      id: "43-tf-4",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"She is the most tall student." cümlesi ("Sınıfın en uzun öğrencisi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **the most tall** yerine **the tallest** gelmeli: She is the tallest student.",
    },
    {
      id: "43-tf-5",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"This is the most good coffee." cümlesi ("Bu en iyi kahve.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **the most good** yerine **the best** gelmeli: This is the best coffee.",
    },
    {
      id: "43-tf-6",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"She is the tallest student." cümlesi ("Sınıfın en uzun öğrencisi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She is the tallest student.** (the -est)",
      speakText: "She is the tallest student.",
    },
  ],
  exercisesMatching: [
    {
      id: "43-match-1",
      subtopicId: "43-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Mount Everest is the highest mountain.",
          right: "Everest en yüksek dağ.",
        },
        {
          left: "This is the best coffee.",
          right: "Bu en iyi kahve.",
        },
        {
          left: "It was the most boring film.",
          right: "En sıkıcı filmdi.",
        },
        {
          left: "She is the tallest student.",
          right: "Sınıfın en uzun öğrencisi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "43-listen-1",
      subtopicId: "43-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Mount Everest is the highest mountain.",
      answer: "Mount Everest is the highest mountain.",
      acceptedAnswers: [
        "Mount Everest is the highest mountain.",
        "Mount Everest is the highest mountain",
      ],
      explanation:
        'Duyulan cümle: **Mount Everest is the highest mountain.** ("Everest en yüksek dağ.")',
    },
    {
      id: "43-listen-2",
      subtopicId: "43-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It was the most boring film.",
      answer: "It was the most boring film.",
      acceptedAnswers: [
        "It was the most boring film.",
        "It was the most boring film",
      ],
      explanation:
        'Duyulan cümle: **It was the most boring film.** ("En sıkıcı filmdi.")',
    },
  ],
  test: [
    {
      id: "test-43-mc-1",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        '"Everest en yüksek dağ." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Mount Everest is the higher mountain.",
        "Mount Everest is the most high mountain.",
        "Mount Everest is the highest mountain.",
        "This is the best coffee.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Mount Everest is the highest mountain.** (the highest)",
    },
    {
      id: "test-43-mc-2",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Mount Everest is _____ mountain.** ("Everest en yüksek dağ.")',
      options: ["the more high", "the most high", "the higher", "the highest"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **the highest**: Mount Everest is the highest mountain. (the highest)",
      speakText: "Mount Everest is the highest mountain.",
    },
    {
      id: "test-43-mc-3",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It was _____ film.** ("En sıkıcı filmdi.")',
      options: [
        "the more boring",
        "the much boring",
        "an most boring",
        "the most boring",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **the most boring**: It was the most boring film. (the most …)",
      speakText: "It was the most boring film.",
    },
    {
      id: "test-43-mc-4",
      subtopicId: "43-1",
      type: "multiple_choice",
      prompt: '"Bu en iyi kahve." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This is the most good coffee.",
        "This is the best coffee.",
        "She is the tallest student.",
        "This is the goodest coffee.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **This is the best coffee.** (the best)",
    },
    {
      id: "test-43-fb-1",
      subtopicId: "43-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **This is _____ coffee.** ("Bu en iyi kahve.")',
      answer: "the best",
      acceptedAnswers: ["the best"],
      explanation:
        "Doğru cevap **the best**: This is the best coffee. (the best)",
      speakText: "This is the best coffee.",
    },
    {
      id: "test-43-fb-2",
      subtopicId: "43-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Mount Everest is _____ mountain.** ("Everest en yüksek dağ.")',
      answer: "the highest",
      acceptedAnswers: ["the highest"],
      explanation:
        "Doğru cevap **the highest**: Mount Everest is the highest mountain. (the highest)",
      speakText: "Mount Everest is the highest mountain.",
    },
    {
      id: "test-43-tf-1",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"It was the most boring film." cümlesi ("En sıkıcı filmdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It was the most boring film.** (the most …)",
      speakText: "It was the most boring film.",
    },
    {
      id: "test-43-tf-2",
      subtopicId: "43-1",
      type: "true_false",
      prompt:
        '"Mount Everest is the most high mountain." cümlesi ("Everest en yüksek dağ.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **the most high** yerine **the highest** gelmeli: Mount Everest is the highest mountain.",
    },
    {
      id: "test-43-listen-1",
      subtopicId: "43-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "This is the best coffee.",
      answer: "This is the best coffee.",
      acceptedAnswers: ["This is the best coffee.", "This is the best coffee"],
      explanation:
        'Duyulan cümle: **This is the best coffee.** ("Bu en iyi kahve.")',
    },
    {
      id: "test-43-listen-2",
      subtopicId: "43-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She is the tallest student.",
      answer: "She is the tallest student.",
      acceptedAnswers: [
        "She is the tallest student.",
        "She is the tallest student",
        "She's the tallest student.",
        "She's the tallest student",
      ],
      explanation:
        'Duyulan cümle: **She is the tallest student.** ("Sınıfın en uzun öğrencisi.")',
    },
  ],
};
