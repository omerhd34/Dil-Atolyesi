import type { TopicContent } from "@/data/grammar/types";

export const topicContent10: TopicContent = {
  topicId: "10",
  level: "A1",
  title: "Sayılabilen & Sayılamayan İsimler",
  titleEng: "Countable & Uncountable Nouns",
  titleEx: "A, An, Some, Much, Many, A Lot Of, Lots Of",
  intro:
    "Bu bölümde **sayılabilen ve sayılamayan isimlerin** farklarını, **\\A\\**, **\\An\\** tanımlıklarının ve **\\Some\\**, **\\Any\\**, **\\Much\\**, **\\Many\\**, **\\A Lot Of\\**, **\\Lots Of\\** miktar belirteçlerinin hangi isimlerle nasıl kullanıldığını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "10-1",
        title: "Sayılabilen & Sayılamayan İsimler",
        titleEn: "Countable & Uncountable Nouns",
        paragraphs: [
          "İsimler **sayılabilir** veya **sayılamaz** olabilir. **Sayılabilen** isimler tekil ve çoğul sayılır: **\\one apple\\**, **\\two apples\\**, **\\an egg\\**, **\\five eggs\\**. **Sayılamayan** isimler kütlenin veya soyutun tamamı gibi düşünülür; **\\water\\**, **\\rice\\**, **\\money\\**, **\\information\\** çoğu zaman sayı ile doğrudan gelmez (**\\two waters\\** değil, **\\two bottles of water\\** gibi ölçü birimi gerekir).",
          "Sayılabilen tekil isimlerden önce **\\a\\** veya **\\an\\** «bir» anlamına gelir; ünsüz sesle başlayanda **\\a\\**, ünlü sesle başlayanda **\\an\\**: **\\a book\\**, **\\an orange\\**. Sayılamayan isimlerde bu tanımlıklar kullanılmaz; yerine miktar veya belirsizlik başka kelimelerle kurulur (**\\some water\\**, **\\a lot of milk\\** — miktar belirteçleri ayrı derste).",
          "**\\Much\\** sayılamayan isimlerle **çok** ifade eder: **\\much sugar\\**, **\\much time\\**. **\\Many\\** sayılabilen çoğullarla gelir: **\\many books\\**, **\\many students\\**. Olumsuz ve soruda **\\much\\** / **\\many\\** sık görülür; olumlu günlük konuşmada çoğu zaman **\\a lot of\\** daha doğaldır.",
          "Bir isim hakkında konuşurken önce **sayılabilir mi?** diye sor. Sayılabilirse çoğul, **\\a/an\\** ve **\\many\\** seçenekleri açılır; sayılamazsa **\\much\\** ve ölçü birimlerini düşün. Karttaki örnekleri kendi mutfağından veya sınıfından uyarlayarak tekrarla.",
        ],
        examplesTitle: "Tür ve miktar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe / açıklama",
        },
        examples: [
          {
            en: "\\An\\ egg",
            tr: "Bir yumurta (sayılabilen tekil)",
            note: "Countable",
          },
          {
            en: "\\Three\\ eggs",
            tr: "Üç yumurta",
            note: "Countable plural",
          },
          {
            en: "\\Some\\ rice",
            tr: "Biraz pirinç (sayılamayan)",
            note: "Uncountable",
          },
          {
            en: "\\Much\\ water",
            tr: "Çok su",
            note: "Much + uncountable",
          },
          {
            en: "\\Many\\ chairs",
            tr: "Çok sandalye",
            note: "Many + countable plural",
          },
          {
            en: "How \\many\\ books?",
            tr: "Kaç kitap?",
            note: "many + soru",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "10-ex-10-1-1",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        '"Sayılabilen/Sayılamayan İsimler" alt konusu hangi ana konuya aittir?',
      options: [
        "Sayılabilen/Sayılamayan İsimler",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Sayılabilen/Sayılamayan İsimler" başlığı altındadır.',
    },
    {
      id: "10-ex-10-1-2",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Sayılabilen/Sayılamayan İsimler" için doğru yaklaşım hangisidir?',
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
      id: "10-tf-10-1-1",
      subtopicId: "10-1",
      type: "true_false",
      prompt:
        '"Sayılabilen/Sayılamayan İsimler" başlığı "Sayılabilen/Sayılamayan İsimler" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Sayılabilen/Sayılamayan İsimler" konusu altında işlenir.',
    },
    {
      id: "10-fb-10-1-1",
      subtopicId: "10-1",
      type: "fill_blank",
      prompt:
        '"Sayılabilen/Sayılamayan İsimler" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "10-match-1",
      subtopicId: "10-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Countable & Uncountable Nouns",
          right: "Sayılabilen/Sayılamayan İsimler",
        },
        {
          left: "A1 level",
          right: "A1 seviyesi",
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
      id: "10-cw-1",
      subtopicId: "10-1",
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
      id: "10-listen-01",
      subtopicId: "10-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Countable Nouns",
      answer: "Countable Nouns",
      acceptedAnswers: ["Countable Nouns", "countable nouns"],
    },
  ],
  quiz: [
    {
      id: "quiz-10-10-1-1",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        '"Sayılabilen/Sayılamayan İsimler" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sayılabilen/Sayılamayan İsimler",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Sayılabilen/Sayılamayan İsimler" başlığı altındadır.',
    },
    {
      id: "quiz-10-10-1-2",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Sayılabilen/Sayılamayan İsimler" için doğru yaklaşım hangisidir?',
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
      id: "quiz-10-10-1-3",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Sayılabilen/Sayılamayan İsimler" çalışırken hangisi doğrudur?',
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
      id: "quiz-10-level",
      subtopicId: "10-1",
      type: "multiple_choice",
      prompt: '"Sayılabilen/Sayılamayan İsimler" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "A1"],
      correctIndex: 3,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Sayılabilen/Sayılamayan İsimler konusunu pekiştiren quiz. Başarılar.",
};
