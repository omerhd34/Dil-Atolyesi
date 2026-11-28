import type { TopicContent } from "@/data/grammar/types";

export const topicContent170: TopicContent = {
  topicId: "170",
  level: "C1",
  title: "İleri İsimleştirme",
  titleEng: "Advanced Nominalisation",
  titleEx: "Nominalisation, Abstract Nouns, Density",
  intro:
    "Bu bölümde **İleri İsimleştirme** konusunda **\\Nominalisation\\**, **\\Abstract Nouns\\**, **\\Density\\** kullanarak fiilleri isimleştirerek akademik yoğunluk oluşturmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "170-1",
        title: "İleri İsimleştirme",
        titleEn: "Advanced Nominalisation",
        paragraphs: [
          "**İleri İsimleştirme** ****\\Nominalisation\\**, **\\Abstract Nouns\\**, **\\Density\\**** fiil köklerini isim yaparak cümleyi yoğunlaştırır.",
          "**\\-tion\\**, **\\-ment\\**, **\\-ness\\** yaygın eklerdir. **\\Verb To Noun\\** akademik özetlerde fiil sayısını düşürür.",
          "**\\Nominalisation\\** ve **\\Abstract Nouns\\** metni daha nesnel gösterir; özne–yüklem dengesini izle.",
          "Bir fiil cümlesini **\\Nominalisation\\** ile isim ağırlıklı cümleye dönüştür.",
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
            en: "\\Nominalisation\\ makes paragraphs denser but more formal.",
            tr: "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
            note: "Nominalisation",
          },
          {
            en: "Prefer \\nominalisation\\ in abstracts, not in dialogue.",
            tr: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
            note: "Nominalisation",
          },
          {
            en: "\\Abstract nouns\\ like freedom resist easy pictures.",
            tr: "Özgürlük gibi soyut isimler kolay resmedilmez.",
            note: "Abstract Nouns",
          },
          {
            en: "Too many \\abstract nouns\\ can hide the real agent.",
            tr: "Fazla soyut isim gerçek özneyi gizleyebilir.",
            note: "Abstract Nouns",
          },
          {
            en: "Lexical \\density\\ rises when verbs become nouns.",
            tr: "Fiiller isimleşince sözcük yoğunluğu artar.",
            note: "Density",
          },
          {
            en: "Edit for \\density\\: keep one idea per sentence.",
            tr: "Yoğunluk için düzenle: cümle başına tek fikir.",
            note: "Density",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "170-ex-170-1-1",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt: '"İleri İsimleştirme" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri İsimleştirme",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri İsimleştirme" başlığı altındadır.',
    },
    {
      id: "170-ex-170-1-2",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri İsimleştirme" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "170-tf-170-1-1",
      subtopicId: "170-1",
      type: "true_false",
      prompt:
        '"İleri İsimleştirme" başlığı "İleri İsimleştirme" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İleri İsimleştirme" konusu altında işlenir.',
    },
    {
      id: "170-fb-170-1-1",
      subtopicId: "170-1",
      type: "fill_blank",
      prompt: '"İleri İsimleştirme" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "170-match-1",
      subtopicId: "170-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Nominalisation",
          right: "İleri İsimleştirme",
        },
        {
          left: "C1 level",
          right: "C1 seviyesi",
        },
        {
          left: "Practice",
          right: "Alıştırma",
        },
        {
          left: "Example",
          right: "Örnek",
        },
        {
          left: "Lesson",
          right: "Konu anlatımı",
        },
        {
          left: "Quiz",
          right: "Quiz",
        },
      ],
    },
    {
      id: "170-cw-1",
      subtopicId: "170-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: "3 sayısı İngilizcede",
          answer: "THREE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "down",
          text: "10 sayısı İngilizcede",
          answer: "TEN",
          row: 0,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: "9 sayısı İngilizcede",
          answer: "NINE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "170-listen-01",
      subtopicId: "170-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Nominalisation",
      answer: "Nominalisation",
      acceptedAnswers: ["Nominalisation", "nominalisation"],
    },
  ],
  quiz: [
    {
      id: "quiz-170-170-1-1",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt: '"İleri İsimleştirme" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "İleri İsimleştirme",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İleri İsimleştirme" başlığı altındadır.',
    },
    {
      id: "quiz-170-170-1-2",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri İsimleştirme" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-170-170-1-3",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt: '"İleri İsimleştirme" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-170-level",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt: '"İleri İsimleştirme" konusu hangi seviyeye aittir?',
      options: ["C1", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri İsimleştirme konusunu pekiştiren quiz. Başarılar.",
};
