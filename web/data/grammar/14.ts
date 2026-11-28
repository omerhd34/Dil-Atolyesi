import type { TopicContent } from "@/data/grammar/types";

export const topicContent14: TopicContent = {
  topicId: "14",
  level: "A1",
  title: "Emir Cümleleri",
  titleEng: "Imperatives",
  titleEx: "Open The Door, Don't Run, Let's Go, Please",
  intro:
    "Bu bölümde **olumlu emir**, **\\Don't\\** ile olumsuz emir, **\\Let's\\** önerisi ve **\\Please\\** ile kibar istek kurmayı; özne kullanmadan yönerge ve ricayı nasıl ifade edeceğini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "14-1",
        title: "Emir Cümleleri",
        titleEn: "Imperatives",
        paragraphs: [
          "Emir cümlelerinde **özne yazılmaz**; dinleyiciye doğrudan **yap** veya **yapma** denir. Fiil **mastar (V1)** biçiminde başlar: **\\Open the door.\\** **\\Sit down.\\** Bu yapı talimat, uyarı veya kibar rica için kullanılır.",
          "Olumsuz emirde **\\Don't\\** (veya **\\Do not\\**) fiilden önce gelir: **\\Don't run.\\** **\\Don't be late.\\** **\\Be\\** ile kurulan emirlerde de aynı kural geçerlidir: **\\Don't be sad.\\**",
          "**\\Let's\\** (+ mastar) konuşanı da kapsayan öneri verir: **\\Let's go.\\** = Hadi gidelim. **\\Let's not argue.\\** ile olumsuz öneri kurulur. **\\Please\\** cümlenin başına veya sonuna eklenerek tonu yumuşatır: **\\Please help me.\\** / **\\Help me, please.\\**",
          "Emir tonu sert duyulabilir; günlük dilde **\\please\\**, **\\could you\\** (ileri seviye) veya gülümsemeyle yumuşatılır. Sınıf veya mutfak talimatlarını İngilizce emirlerle prova etmek bu kalıbı hızlı oturtur.",
        ],
        examplesTitle: "Emir kalıpları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Open\\ the door.",
            tr: "Kapıyı aç.",
            note: "Olumlu emir",
          },
          {
            en: "\\Don't\\ run!",
            tr: "Koşma!",
            note: "Olumsuz emir",
          },
          {
            en: "\\Let's\\ go home.",
            tr: "Hadi eve gidelim.",
            note: "Let's — öneri",
          },
          {
            en: "\\Please\\ be quiet.",
            tr: "Lütfen sessiz ol.",
            note: "Please",
          },
          {
            en: "\\Listen\\ carefully.",
            tr: "Dikkatle dinle.",
            note: "V1 başta",
          },
          {
            en: "\\Don't\\ forget your keys.",
            tr: "Anahtarlarını unutma.",
            note: "Don't + V1",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "14-ex-14-1-1",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Emir Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Emir Cümleleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Emir Cümleleri" başlığı altındadır.',
    },
    {
      id: "14-ex-14-1-2",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Emir Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "14-tf-14-1-1",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Emir Cümleleri" başlığı "Emir Cümleleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Emir Cümleleri" konusu altında işlenir.',
    },
    {
      id: "14-fb-14-1-1",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt: '"Emir Cümleleri" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "14-match-1",
      subtopicId: "14-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Imperatives",
          right: "Emir Cümleleri",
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
      id: "14-cw-1",
      subtopicId: "14-1",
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
      id: "14-listen-01",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Open The Door",
      answer: "Open The Door",
      acceptedAnswers: ["Open The Door", "open the door"],
    },
  ],
  quiz: [
    {
      id: "quiz-14-14-1-1",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Emir Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Emir Cümleleri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "Emir Cümleleri" başlığı altındadır.',
    },
    {
      id: "quiz-14-14-1-2",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Emir Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-14-14-1-3",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Emir Cümleleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-14-level",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Emir Cümleleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "A1"],
      correctIndex: 3,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Emir Cümleleri konusunu pekiştiren quiz. Başarılar.",
};
