import type { TopicContent } from "@/data/grammar/types";

export const topicContent190: TopicContent = {
  topicId: "190",
  level: "C2",
  title: "İç İçe Geçmiş Cümlecikler",
  titleEng: "Complex Embedded Clauses",
  titleEx: "Embedded, Nested Clauses",
  intro:
    "İç içe cümleciklerde bir cümle başka bir cümlenin parçası olur, o da bir başkasının: **\\I think that the man who said he knew you was lying.\\** Çözmenin yolu, önce ana özne ile ana fiili bulmak, sonra katmanları birer birer açmaktır. Ortaya yerleştirilen cümlecikler okuru yorar, sona eklenenler daha kolay izlenir. Ustalık, derinliği okunabilirlikle dengelemektir.",
  testIntro:
    "Bu test, **İç İçe Geçmiş Cümlecikler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **7 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (1), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "190-1",
        title: "İç İçe Geçmiş Cümlecikler",
        titleEn: "Complex Embedded Clauses",
        paragraphs: [
          "**İç İçe Geçmiş Cümlecikler** **\\Embedded\\**, **\\Nested Clauses\\** cümle içine birden fazla yan bilgi katmanı ekler.",
          "**\\Embedded\\** / **\\Nested Clauses\\** okuma yükünü artırır. **\\Sentence Structure\\** ve **\\Complexity\\** denge ister.",
          "**\\Syntax\\** ve **\\Density\\** metnin hedef kitlesine göre ayarlanır.",
          "Basit cümleyi iki kez genişlet: her seferinde bir **\\Embedded\\** katman ekle.",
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
            en: "\\Embedded\\ clauses nest inside noun phrases.",
            tr: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
            note: "Embedded",
          },
          {
            en: "Too many \\embedded\\ layers confuse readers.",
            tr: "Fazla gömme okuyucuyu şaşırtır.",
            note: "Embedded",
          },
          {
            en: "\\Nested clauses\\ require careful comma use.",
            tr: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
            note: "Nested Clauses",
          },
          {
            en: "Unnest clauses when clarity drops.",
            tr: "Netlik düşünce cümlecikleri sadeleştir.",
            note: "Nested Clauses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "190-mc-1",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Unnest clauses when clarity drops." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Netlik düşünce cümlecikleri sadeleştir.**",
      speakText: "Unnest clauses when clarity drops.",
    },
    {
      id: "190-mc-2",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi hangisidir?',
      options: [
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **İç içe cümlecikler dikkatli virgül kullanımı ister.**",
      speakText: "Nested clauses require careful comma use.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "190-fb-1",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ require careful comma use.** ("İç içe cümlecikler dikkatli virgül kullanımı ister.")',
      answer: "Nested clauses",
      acceptedAnswers: ["Nested clauses"],
      explanation:
        "Doğru cevap **Nested clauses**: Nested clauses require careful comma use. (Nested Clauses)",
      speakText: "Nested clauses require careful comma use.",
    },
    {
      id: "190-fb-2",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ clauses nest inside noun phrases.** ("Gömülü cümlecikler isim öbeklerinin içine yerleşir.")',
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation:
        "Doğru cevap **Embedded**: Embedded clauses nest inside noun phrases. (Embedded)",
      speakText: "Embedded clauses nest inside noun phrases.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "190-tf-1",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." cümlesi ("Gömülü cümlecikler isim öbeklerinin içine yerleşir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Embedded clauses nest inside noun phrases.** (Embedded)",
      speakText: "Embedded clauses nest inside noun phrases.",
    },
    {
      id: "190-tf-2",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." cümlesi ("İç içe cümlecikler dikkatli virgül kullanımı ister.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Nested clauses require careful comma use.** (Nested Clauses)",
      speakText: "Nested clauses require careful comma use.",
    },
  ],
  exercisesMatching: [
    {
      id: "190-match-1",
      subtopicId: "190-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "190-listen-1",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Too many embedded layers confuse readers.",
      answer: "Too many embedded layers confuse readers.",
      acceptedAnswers: [
        "Too many embedded layers confuse readers.",
        "Too many embedded layers confuse readers",
      ],
      explanation:
        'Duyulan cümle: **Too many embedded layers confuse readers.** ("Fazla gömme okuyucuyu şaşırtır.")',
    },
    {
      id: "190-listen-2",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Unnest clauses when clarity drops.",
      answer: "Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Unnest clauses when clarity drops.",
        "Unnest clauses when clarity drops",
      ],
      explanation:
        'Duyulan cümle: **Unnest clauses when clarity drops.** ("Netlik düşünce cümlecikleri sadeleştir.")',
    },
  ],
  test: [
    {
      id: "test-190-mc-1",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Gömülü cümlecikler isim öbeklerinin içine yerleşir.**",
      speakText: "Embedded clauses nest inside noun phrases.",
    },
    {
      id: "test-190-mc-2",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi hangisidir?',
      options: [
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Fazla gömme okuyucuyu şaşırtır.**",
      speakText: "Too many embedded layers confuse readers.",
    },
    {
      id: "test-190-fb-1",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Too many _____ layers confuse readers.** ("Fazla gömme okuyucuyu şaşırtır.")',
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation:
        "Doğru cevap **embedded**: Too many embedded layers confuse readers. (Embedded)",
      speakText: "Too many embedded layers confuse readers.",
    },
    {
      id: "test-190-tf-1",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." cümlesi ("Fazla gömme okuyucuyu şaşırtır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Too many embedded layers confuse readers.** (Embedded)",
      speakText: "Too many embedded layers confuse readers.",
    },
    {
      id: "test-190-tf-2",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Unnest clauses when clarity drops." cümlesi ("Netlik düşünce cümlecikleri sadeleştir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Unnest clauses when clarity drops.** (Nested Clauses)",
      speakText: "Unnest clauses when clarity drops.",
    },
    {
      id: "test-190-listen-1",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation:
        'Duyulan cümle: **Embedded clauses nest inside noun phrases.** ("Gömülü cümlecikler isim öbeklerinin içine yerleşir.")',
    },
    {
      id: "test-190-listen-2",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Nested clauses require careful comma use.",
      answer: "Nested clauses require careful comma use.",
      acceptedAnswers: [
        "Nested clauses require careful comma use.",
        "Nested clauses require careful comma use",
      ],
      explanation:
        'Duyulan cümle: **Nested clauses require careful comma use.** ("İç içe cümlecikler dikkatli virgül kullanımı ister.")',
    },
  ],
};
