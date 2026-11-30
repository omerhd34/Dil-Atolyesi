import type { TopicContent } from "@/data/grammar/types";

export const topicContent62: TopicContent = {
  topicId: "62",
  level: "B1",
  title: "Yakın Geçmiş Zaman",
  titleEng: "Present Perfect",
  titleEx: "Have / Has + Past Participle, Ever, Never, Just",
  intro:
    "Bu bölümde **\\have\\** / **\\has\\** + **üçüncü hâl** ile **yakın geçmiş zaman** (**\\Present Perfect\\**) kurmayı; deneyim ve **\\just\\**, **\\ever\\**, **\\never\\** gibi zarflarla kullanmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "62-1",
        title: "Yakın Geçmiş Zaman",
        titleEn: "Present Perfect",
        paragraphs: [
          "**\\Present Perfect\\** geçmişteki olayı bugünle ilişkilendirir: **\\I have finished my homework.\\** Ödev bitti ve sonuç şimdi geçerli. Zamanı belirtilmiş geçmiş için **\\Past Simple\\** tercih edilir.",
          "Olumlu: **özne + have/has + V3**. **\\I\\**, **\\we\\**, **\\they\\** → **\\have\\**; **\\he\\**, **\\she\\**, **\\it\\** → **\\has\\**. **\\She has lived here for five years.\\**",
          "**\\Ever\\** ve **\\never\\** deneyim sorar veya vurgular: **\\Have you ever been to London?\\** **\\Just\\** «az önce»: **\\He has just arrived.\\**",
          "Günlük rutininden üç cümle yaz; biri **\\ever\\**, biri **\\never\\**, biri **\\just\\** içersin.",
        ],
        examplesTitle: "Present Perfect örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\have finished\\ my lunch.",
            tr: "Öğle yemeğimi bitirdim.",
            note: "have + V3",
          },
          {
            en: "She \\has never tried\\ sushi.",
            tr: "Hiç suşi denemedi.",
            note: "never",
          },
          {
            en: "\\Have you ever\\ been to Turkey?",
            tr: "Hiç Türkiye'ye gittin mi?",
            note: "ever (soru)",
          },
          {
            en: "They \\have just\\ left.",
            tr: "Az önce ayrıldılar.",
            note: "just",
          },
          {
            en: "He \\has broken\\ his phone.",
            tr: "Telefonunu kırdı.",
            note: "sonuç şimdi",
          },
          {
            en: "We \\have known\\ each other since 2020.",
            tr: "2020'den beri birbirimizi tanıyoruz.",
            note: "since",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "62-ex-62-1-1",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Yakın Geçmiş Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Yakın Geçmiş Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Yakın Geçmiş Zaman" başlığı altındadır.',
    },
    {
      id: "62-ex-62-1-2",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Yakın Geçmiş Zaman" için doğru yaklaşım hangisidir?',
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
      id: "62-tf-62-1-1",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"Yakın Geçmiş Zaman" başlığı "Yakın Geçmiş Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Yakın Geçmiş Zaman" konusu altında işlenir.',
    },
    {
      id: "62-fb-62-1-1",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt: '"Yakın Geçmiş Zaman" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "62-match-1",
      subtopicId: "62-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Present Perfect",
          right: "Yakın Geçmiş Zaman",
        },
        {
          left: "B1 level",
          right: "B1 seviyesi",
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
      id: "62-cw-1",
      subtopicId: "62-1",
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
      id: "62-listen-01",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Have / Has + Past Participle",
      answer: "Have / Has + Past Participle",
      acceptedAnswers: [
        "Have / Has + Past Participle",
        "have / has + past participle",
      ],
    },
  ],
  quiz: [
    {
      id: "quiz-62-62-1-1",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Yakın Geçmiş Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Yakın Geçmiş Zaman",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Yakın Geçmiş Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-62-62-1-2",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Yakın Geçmiş Zaman" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-62-62-1-3",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Yakın Geçmiş Zaman" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-62-level",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Yakın Geçmiş Zaman" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Yakın Geçmiş Zaman konusunu pekiştiren quiz. Başarılar.",
};
