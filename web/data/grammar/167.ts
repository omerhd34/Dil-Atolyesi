import type { TopicContent } from "@/data/grammar/types";

export const topicContent167: TopicContent = {
  topicId: "167",
  level: "C1",
  title: "İleri Ellipsis ve Substitution",
  titleEng: "Advanced Ellipsis and Substitution",
  titleEx: "Ellipsis, Substitution, Pro-Forms",
  intro:
    "Bu bölümde **İleri Ellipsis ve Substitution** bölümünde **\\Ellipsis\\**, **\\Substitution\\**, **\\Pro-Forms\\** kullanarak bağlamda anlaşılan kısımları atlayarak doğal akış oluşturmayı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "167-1",
        title: "İleri Ellipsis ve Substitution",
        titleEn: "Advanced Ellipsis and Substitution",
        paragraphs: [
          "**İleri Ellipsis ve Substitution** (Advanced Ellipsis and Substitution) bağlamda anlaşılan sözcükleri bilinçli atar; ****\\Ellipsis\\**, **\\Substitution\\**, **\\Pro-Forms\\**** tekrarı azaltır.",
          "**\\Omission\\** cevaplarda tam fiil öbeğini değil yalnızca yardımcıyı bırakır: **\\— Are you ready? — I am.\\** **\\So Do I\\** önceki cümleye katılımı kısaltır.",
          "**\\Auxiliary Ellipsis\\** koordinasyonda tekrar eden yardımcıyı düşürür: **\\She can swim and he can too.\\** Anlam kaybı olmamalıdır.",
          "Kısa diyalog yaz: üç cümlede **\\Ellipsis\\** kullan; atlanan parçayı Türkçe çeviride parantezle göster.",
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
            en: "\\Ellipsis\\ — — Will you join us? — I will.",
            tr: "— Bize katılır mısın? — Katılırım.",
            note: "verbal ellipsis",
          },
          {
            en: "\\Ellipsis\\ — Some prefer tea; others, coffee.",
            tr: "Kimileri çay; diğerleri kahve sever.",
            note: "nominal ellipsis",
          },
          {
            en: "He didn't pass, but she \\did\\.",
            tr: "O geçemedi ama o (geçti).",
            note: "did = passed yerine",
          },
          {
            en: "\\Pro-Forms\\ — She bought a new laptop, and he did too.",
            tr: "Yeni bir dizüstü aldı, o da aldı.",
            note: "did = pro-form",
          },
          {
            en: "\\Pro-Forms\\ — If you need one, take one from the shelf.",
            tr: "İhtiyacın varsa raftan bir tane al.",
            note: "Pro-Forms",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "167-mc-1",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"— Bize katılır mısın? — Katılırım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He didn't pass, but she did.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — — Will you join us? — I will.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-mc-2",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Kimileri çay; diğerleri kahve sever." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — She bought a new laptop, and he did too.",
        "He didn't pass, but she did.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-mc-3",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"O geçemedi ama o (geçti)." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — — Will you join us? — I will.",
        "He didn't pass, but she did.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: He didn't pass, but she did..",
    },
    {
      id: "167-mc-4",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir dizüstü aldı, o da aldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "He didn't pass, but she did.",
        "Ellipsis — — Will you join us? — I will.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-mc-5",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacın varsa raftan bir tane al." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He didn't pass, but she did.",
        "Ellipsis — — Will you join us? — I will.",
        "Pro-Forms — If you need one, take one from the shelf.",
        "Ellipsis — Some prefer tea; others, coffee.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-mc-6",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"Ellipsis — — Will you join us? — I will." ne demektir?',
      options: [
        "Yeni bir dizüstü aldı, o da aldı.",
        "— Bize katılır mısın? — Katılırım.",
        "O geçemedi ama o (geçti).",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: — Bize katılır mısın? — Katılırım..",
    },
    {
      id: "167-mc-7",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"Ellipsis — Some prefer tea; others, coffee." ne demektir?',
      options: [
        "Yeni bir dizüstü aldı, o da aldı.",
        "O geçemedi ama o (geçti).",
        "— Bize katılır mısın? — Katılırım.",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Kimileri çay; diğerleri kahve sever..",
    },
    {
      id: "167-mc-8",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"He didn\'t pass, but she did." ne demektir?',
      options: [
        "— Bize katılır mısın? — Katılırım.",
        "Kimileri çay; diğerleri kahve sever.",
        "O geçemedi ama o (geçti).",
        "Yeni bir dizüstü aldı, o da aldı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: O geçemedi ama o (geçti)..",
    },
    {
      id: "167-mc-9",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ne demektir?',
      options: [
        "O geçemedi ama o (geçti).",
        "Kimileri çay; diğerleri kahve sever.",
        "— Bize katılır mısın? — Katılırım.",
        "Yeni bir dizüstü aldı, o da aldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yeni bir dizüstü aldı, o da aldı..",
    },
    {
      id: "167-mc-10",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ne demektir?',
      options: [
        "— Bize katılır mısın? — Katılırım.",
        "Kimileri çay; diğerleri kahve sever.",
        "İhtiyacın varsa raftan bir tane al.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: İhtiyacın varsa raftan bir tane al..",
    },
    {
      id: "167-mc-11",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"— Bize katılır mısın? — Katılırım." için doğru İngilizce hangisi?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "He didn't pass, but she did.",
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Ellipsis — Some prefer tea; others, coffee.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-mc-12",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Kimileri çay; diğerleri kahve sever." için doğru İngilizce hangisi?',
      options: [
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — — Will you join us? — I will.",
        "He didn't pass, but she did.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-mc-13",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"O geçemedi ama o (geçti)." için doğru İngilizce hangisi?',
      options: [
        "He didn't pass, but she did.",
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: He didn't pass, but she did..",
    },
    {
      id: "167-mc-14",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir dizüstü aldı, o da aldı." için doğru İngilizce hangisi?',
      options: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — — Will you join us? — I will.",
        "He didn't pass, but she did.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-mc-15",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacın varsa raftan bir tane al." için doğru İngilizce hangisi?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "He didn't pass, but she did.",
        "Pro-Forms — If you need one, take one from the shelf.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-mc-16",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Ellipsis — — Will you join us? — I will." için Türkçesi hangisidir?',
      options: [
        "— Bize katılır mısın? — Katılırım.",
        "O geçemedi ama o (geçti).",
        "Yeni bir dizüstü aldı, o da aldı.",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: — Bize katılır mısın? — Katılırım..",
    },
    {
      id: "167-mc-17",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." için Türkçesi hangisidir?',
      options: [
        "— Bize katılır mısın? — Katılırım.",
        "Kimileri çay; diğerleri kahve sever.",
        "Yeni bir dizüstü aldı, o da aldı.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Kimileri çay; diğerleri kahve sever..",
    },
    {
      id: "167-mc-18",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"He didn\'t pass, but she did." için Türkçesi hangisidir?',
      options: [
        "O geçemedi ama o (geçti).",
        "— Bize katılır mısın? — Katılırım.",
        "Kimileri çay; diğerleri kahve sever.",
        "Yeni bir dizüstü aldı, o da aldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: O geçemedi ama o (geçti)..",
    },
    {
      id: "167-mc-19",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." için Türkçesi hangisidir?',
      options: [
        "Yeni bir dizüstü aldı, o da aldı.",
        "— Bize katılır mısın? — Katılırım.",
        "Kimileri çay; diğerleri kahve sever.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Yeni bir dizüstü aldı, o da aldı..",
    },
    {
      id: "167-mc-20",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." için Türkçesi hangisidir?',
      options: [
        "— Bize katılır mısın? — Katılırım.",
        "İhtiyacın varsa raftan bir tane al.",
        "Kimileri çay; diğerleri kahve sever.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: İhtiyacın varsa raftan bir tane al..",
    },
    {
      id: "167-mc-21",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"— Bize katılır mısın? — Katılırım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He didn't pass, but she did.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Ellipsis — — Will you join us? — I will.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-mc-22",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Kimileri çay; diğerleri kahve sever." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "He didn't pass, but she did.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-mc-23",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"O geçemedi ama o (geçti)." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He didn't pass, but she did.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Ellipsis — — Will you join us? — I will.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: He didn't pass, but she did..",
    },
    {
      id: "167-mc-24",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir dizüstü aldı, o da aldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "He didn't pass, but she did.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-mc-25",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacın varsa raftan bir tane al." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "He didn't pass, but she did.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Pro-Forms — If you need one, take one from the shelf..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "167-fb-1",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Auxiliary _____",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Auxiliary Ellipsis.",
    },
    {
      id: "167-fb-2",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — — Will you join us? — I will.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-fb-3",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He didn't pass, but she _____.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation: "Tam cümle: He didn't pass, but she did..",
    },
    {
      id: "167-fb-4",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-fb-5",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought a new laptop, and he did too.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-fb-6",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Some prefer tea; others, coffee.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-fb-7",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Auxiliary _____",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Auxiliary Ellipsis.",
    },
    {
      id: "167-fb-8",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pro-Forms — She bought a new laptop, and he _____ too.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-fb-9",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought a new laptop, and he did too.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-fb-10",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-fb-11",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — — Will you join us? — I will.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-fb-12",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Some prefer tea; others, coffee.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-fb-13",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He didn't pass, but she _____.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation: "Tam cümle: He didn't pass, but she did..",
    },
    {
      id: "167-fb-14",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-fb-15",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought a new laptop, and he did too.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-fb-16",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Auxiliary _____",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Auxiliary Ellipsis.",
    },
    {
      id: "167-fb-17",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — — Will you join us? — I will.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-fb-18",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pro-Forms — She bought a new laptop, and he _____ too.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-fb-19",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought a new laptop, and he did too.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-fb-20",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-fb-21",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Some prefer tea; others, coffee.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-fb-22",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Auxiliary _____",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Auxiliary Ellipsis.",
    },
    {
      id: "167-fb-23",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He didn't pass, but she _____.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation: "Tam cümle: He didn't pass, but she did..",
    },
    {
      id: "167-fb-24",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-fb-25",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought a new laptop, and he did too.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "167-tf-1",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — — Will you join us? — I will." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: — Bize katılır mısın? — Katılırım..",
    },
    {
      id: "167-tf-2",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kimileri çay; diğerleri kahve sever.".',
    },
    {
      id: "167-tf-3",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." ifadesinin Türkçesi "O geçemedi ama o (geçti).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: O geçemedi ama o (geçti)..",
    },
    {
      id: "167-tf-4",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeni bir dizüstü aldı, o da aldı.".',
    },
    {
      id: "167-tf-5",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ifadesinin Türkçesi "İhtiyacın varsa raftan bir tane al.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacın varsa raftan bir tane al..",
    },
    {
      id: "167-tf-6",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — — Will you join us? — I will." ifadesinin Türkçesi "Kimileri çay; diğerleri kahve sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "— Bize katılır mısın? — Katılırım.".',
    },
    {
      id: "167-tf-7",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." ifadesinin Türkçesi "Kimileri çay; diğerleri kahve sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kimileri çay; diğerleri kahve sever..",
    },
    {
      id: "167-tf-8",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "O geçemedi ama o (geçti).".',
    },
    {
      id: "167-tf-9",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "Yeni bir dizüstü aldı, o da aldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yeni bir dizüstü aldı, o da aldı..",
    },
    {
      id: "167-tf-10",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacın varsa raftan bir tane al.".',
    },
    {
      id: "167-tf-11",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — — Will you join us? — I will." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: — Bize katılır mısın? — Katılırım..",
    },
    {
      id: "167-tf-12",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kimileri çay; diğerleri kahve sever.".',
    },
    {
      id: "167-tf-13",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." ifadesinin Türkçesi "O geçemedi ama o (geçti).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: O geçemedi ama o (geçti)..",
    },
    {
      id: "167-tf-14",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeni bir dizüstü aldı, o da aldı.".',
    },
    {
      id: "167-tf-15",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ifadesinin Türkçesi "İhtiyacın varsa raftan bir tane al.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacın varsa raftan bir tane al..",
    },
    {
      id: "167-tf-16",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — — Will you join us? — I will." ifadesinin Türkçesi "Kimileri çay; diğerleri kahve sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "— Bize katılır mısın? — Katılırım.".',
    },
    {
      id: "167-tf-17",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." ifadesinin Türkçesi "Kimileri çay; diğerleri kahve sever.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kimileri çay; diğerleri kahve sever..",
    },
    {
      id: "167-tf-18",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "O geçemedi ama o (geçti).".',
    },
    {
      id: "167-tf-19",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "Yeni bir dizüstü aldı, o da aldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yeni bir dizüstü aldı, o da aldı..",
    },
    {
      id: "167-tf-20",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacın varsa raftan bir tane al.".',
    },
    {
      id: "167-tf-21",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — — Will you join us? — I will." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: — Bize katılır mısın? — Katılırım..",
    },
    {
      id: "167-tf-22",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kimileri çay; diğerleri kahve sever.".',
    },
    {
      id: "167-tf-23",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." ifadesinin Türkçesi "O geçemedi ama o (geçti).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: O geçemedi ama o (geçti)..",
    },
    {
      id: "167-tf-24",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeni bir dizüstü aldı, o da aldı.".',
    },
    {
      id: "167-tf-25",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ifadesinin Türkçesi "İhtiyacın varsa raftan bir tane al.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacın varsa raftan bir tane al..",
    },
  ],
  exercisesMatching: [
    {
      id: "167-match-1",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis — — Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
      ],
    },
    {
      id: "167-match-2",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis — Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "did",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms — She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
      ],
    },
    {
      id: "167-match-3",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms — If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis",
          right: "— Bize katılır mısın? — Katılırım.",
        },
      ],
    },
    {
      id: "167-match-4",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Pro-Forms — She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis — — Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
      ],
    },
    {
      id: "167-match-5",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Pro-Forms — If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis — Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "did",
          right: "O geçemedi ama o (geçti).",
        },
      ],
    },
    {
      id: "167-match-6",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ellipsis — — Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
      ],
    },
    {
      id: "167-match-7",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis — Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "did",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms — She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
      ],
    },
    {
      id: "167-match-8",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms — If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis",
          right: "— Bize katılır mısın? — Katılırım.",
        },
      ],
    },
    {
      id: "167-match-9",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Pro-Forms — She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis — — Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
      ],
    },
    {
      id: "167-match-10",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Pro-Forms — If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis — Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "did",
          right: "O geçemedi ama o (geçti).",
        },
      ],
    },
    {
      id: "167-match-11",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis — — Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
      ],
    },
    {
      id: "167-match-12",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ellipsis — Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "did",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms — She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
      ],
    },
    {
      id: "167-match-13",
      subtopicId: "167-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "Pro-Forms",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms — If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis",
          right: "— Bize katılır mısın? — Katılırım.",
        },
      ],
    },
    {
      id: "167-match-14",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Pro-Forms — She bought a new laptop, and he did too.",
          right: "Yeni bir dizüstü aldı, o da aldı.",
        },
        {
          left: "Pro-Forms",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis — — Will you join us? — I will.",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
      ],
    },
    {
      id: "167-match-15",
      subtopicId: "167-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Pro-Forms — If you need one, take one from the shelf.",
          right: "İhtiyacın varsa raftan bir tane al.",
        },
        {
          left: "Ellipsis",
          right: "— Bize katılır mısın? — Katılırım.",
        },
        {
          left: "Ellipsis — Some prefer tea; others, coffee.",
          right: "Kimileri çay; diğerleri kahve sever.",
        },
        {
          left: "did",
          right: "O geçemedi ama o (geçti).",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "167-cw-1",
      subtopicId: "167-1",
      type: "crossword",
      rows: 15,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"— Bize katılır mısın? — Katılırım." karşılığındaki kelime',
          answer: "ELLIPSIS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"— Bize katılır mısın? — Katılırım." karşılığındaki kelime',
          answer: "JOIN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"— Bize katılır mısın? — Katılırım." karşılığındaki kelime',
          answer: "US",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Kimileri çay; diğerleri kahve sever." karşılığındaki kelime',
          answer: "SOME",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Kimileri çay; diğerleri kahve sever." karşılığındaki kelime',
          answer: "PREFER",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Kimileri çay; diğerleri kahve sever." karşılığındaki kelime',
          answer: "TEA",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Kimileri çay; diğerleri kahve sever." karşılığındaki kelime',
          answer: "OTHERS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Kimileri çay; diğerleri kahve sever." karşılığındaki kelime',
          answer: "COFFEE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"O geçemedi ama o (geçti)." karşılığındaki kelime',
          answer: "DIDNT",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"O geçemedi ama o (geçti)." karşılığındaki kelime',
          answer: "PASS",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"O geçemedi ama o (geçti)." karşılığındaki kelime',
          answer: "DID",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Yeni bir dizüstü aldı, o da aldı." karşılığındaki kelime',
          answer: "PROFORMS",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Yeni bir dizüstü aldı, o da aldı." karşılığındaki kelime',
          answer: "BOUGHT",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Yeni bir dizüstü aldı, o da aldı." karşılığındaki kelime',
          answer: "NEW",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Yeni bir dizüstü aldı, o da aldı." karşılığındaki kelime',
          answer: "LAPTOP",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "167-listen-1",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis — — Will you join us? — I will.",
      answer: "Ellipsis — — Will you join us? — I will.",
      acceptedAnswers: [
        "Ellipsis — — Will you join us? — I will.",
        "ellipsis — — will you join us? — i will.",
        "Ellipsis — — Will you join us? — I will",
      ],
      explanation: "Duyulan ifade: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-listen-2",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Ellipsis — Some prefer tea; others, coffee.",
      answer: "Ellipsis — Some prefer tea; others, coffee.",
      acceptedAnswers: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — Some prefer tea; others, coffee",
      ],
      explanation:
        "Duyulan ifade: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-listen-3",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "did",
      answer: "did",
      acceptedAnswers: ["did"],
      explanation: "Duyulan ifade: did.",
    },
    {
      id: "167-listen-4",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pro-Forms — She bought a new laptop, and he did too.",
      answer: "Pro-Forms — She bought a new laptop, and he did too.",
      acceptedAnswers: [
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Pro-Forms — She bought a new laptop, and he did too",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-listen-5",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Pro-Forms — If you need one, take one from the shelf.",
      answer: "Pro-Forms — If you need one, take one from the shelf.",
      acceptedAnswers: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "pro-forms — if you need one, take one from the shelf.",
        "Pro-Forms — If you need one, take one from the shelf",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-listen-6",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Ellipsis",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis"],
      explanation: "Duyulan ifade: Ellipsis.",
    },
    {
      id: "167-listen-7",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis — Some prefer tea; others, coffee.",
      answer: "Ellipsis — Some prefer tea; others, coffee.",
      acceptedAnswers: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — Some prefer tea; others, coffee",
      ],
      explanation:
        "Duyulan ifade: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-listen-8",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "He didn't pass, but she did.",
      answer: "He didn't pass, but she did.",
      acceptedAnswers: [
        "He didn't pass, but she did.",
        "He didn't pass, but she did",
      ],
      explanation: "Duyulan ifade: He didn't pass, but she did..",
    },
    {
      id: "167-listen-9",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pro-Forms",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation: "Duyulan ifade: Pro-Forms.",
    },
    {
      id: "167-listen-10",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pro-Forms — If you need one, take one from the shelf.",
      answer: "Pro-Forms — If you need one, take one from the shelf.",
      acceptedAnswers: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "pro-forms — if you need one, take one from the shelf.",
        "Pro-Forms — If you need one, take one from the shelf",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-listen-11",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Ellipsis — — Will you join us? — I will.",
      answer: "Ellipsis — — Will you join us? — I will.",
      acceptedAnswers: [
        "Ellipsis — — Will you join us? — I will.",
        "ellipsis — — will you join us? — i will.",
        "Ellipsis — — Will you join us? — I will",
      ],
      explanation: "Duyulan ifade: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-listen-12",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Ellipsis",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis"],
      explanation: "Duyulan ifade: Ellipsis.",
    },
    {
      id: "167-listen-13",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "He didn't pass, but she did.",
      answer: "He didn't pass, but she did.",
      acceptedAnswers: [
        "He didn't pass, but she did.",
        "He didn't pass, but she did",
      ],
      explanation: "Duyulan ifade: He didn't pass, but she did..",
    },
    {
      id: "167-listen-14",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Pro-Forms — She bought a new laptop, and he did too.",
      answer: "Pro-Forms — She bought a new laptop, and he did too.",
      acceptedAnswers: [
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Pro-Forms — She bought a new laptop, and he did too",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-listen-15",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pro-Forms",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation: "Duyulan ifade: Pro-Forms.",
    },
    {
      id: "167-listen-16",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis — — Will you join us? — I will.",
      answer: "Ellipsis — — Will you join us? — I will.",
      acceptedAnswers: [
        "Ellipsis — — Will you join us? — I will.",
        "ellipsis — — will you join us? — i will.",
        "Ellipsis — — Will you join us? — I will",
      ],
      explanation: "Duyulan ifade: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "167-listen-17",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Ellipsis — Some prefer tea; others, coffee.",
      answer: "Ellipsis — Some prefer tea; others, coffee.",
      acceptedAnswers: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — Some prefer tea; others, coffee",
      ],
      explanation:
        "Duyulan ifade: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-listen-18",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "did",
      answer: "did",
      acceptedAnswers: ["did"],
      explanation: "Duyulan ifade: did.",
    },
    {
      id: "167-listen-19",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pro-Forms — She bought a new laptop, and he did too.",
      answer: "Pro-Forms — She bought a new laptop, and he did too.",
      acceptedAnswers: [
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Pro-Forms — She bought a new laptop, and he did too",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "167-listen-20",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Pro-Forms — If you need one, take one from the shelf.",
      answer: "Pro-Forms — If you need one, take one from the shelf.",
      acceptedAnswers: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "pro-forms — if you need one, take one from the shelf.",
        "Pro-Forms — If you need one, take one from the shelf",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "167-listen-21",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Ellipsis",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis"],
      explanation: "Duyulan ifade: Ellipsis.",
    },
    {
      id: "167-listen-22",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis — Some prefer tea; others, coffee.",
      answer: "Ellipsis — Some prefer tea; others, coffee.",
      acceptedAnswers: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — Some prefer tea; others, coffee",
      ],
      explanation:
        "Duyulan ifade: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "167-listen-23",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "He didn't pass, but she did.",
      answer: "He didn't pass, but she did.",
      acceptedAnswers: [
        "He didn't pass, but she did.",
        "He didn't pass, but she did",
      ],
      explanation: "Duyulan ifade: He didn't pass, but she did..",
    },
    {
      id: "167-listen-24",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pro-Forms",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation: "Duyulan ifade: Pro-Forms.",
    },
    {
      id: "167-listen-25",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pro-Forms — If you need one, take one from the shelf.",
      answer: "Pro-Forms — If you need one, take one from the shelf.",
      acceptedAnswers: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "pro-forms — if you need one, take one from the shelf.",
        "Pro-Forms — If you need one, take one from the shelf",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — If you need one, take one from the shelf..",
    },
  ],
  quiz: [
    {
      id: "quiz-167-mc-1",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir dizüstü aldı, o da aldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — If you need one, take one from the shelf.",
        "Ellipsis — — Will you join us? — I will.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "quiz-167-mc-2",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacın varsa raftan bir tane al." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Pro-Forms — If you need one, take one from the shelf.",
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Ellipsis — Some prefer tea; others, coffee.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "quiz-167-mc-3",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"— Bize katılır mısın? — Katılırım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Pro-Forms — If you need one, take one from the shelf.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Ellipsis — — Will you join us? — I will..",
    },
    {
      id: "quiz-167-mc-4",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Kimileri çay; diğerleri kahve sever." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ellipsis — — Will you join us? — I will.",
        "Pro-Forms — If you need one, take one from the shelf.",
        "Ellipsis — Some prefer tea; others, coffee.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "quiz-167-mc-5",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt: '"O geçemedi ama o (geçti)." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "Ellipsis — — Will you join us? — I will.",
        "He didn't pass, but she did.",
        "Pro-Forms — She bought a new laptop, and he did too.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: He didn't pass, but she did..",
    },
    {
      id: "quiz-167-mc-6",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ne demektir?',
      options: [
        "İhtiyacın varsa raftan bir tane al.",
        "Kimileri çay; diğerleri kahve sever.",
        "— Bize katılır mısın? — Katılırım.",
        "Yeni bir dizüstü aldı, o da aldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yeni bir dizüstü aldı, o da aldı..",
    },
    {
      id: "quiz-167-mc-7",
      subtopicId: "167-1",
      type: "multiple_choice",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ne demektir?',
      options: [
        "İhtiyacın varsa raftan bir tane al.",
        "— Bize katılır mısın? — Katılırım.",
        "Yeni bir dizüstü aldı, o da aldı.",
        "Kimileri çay; diğerleri kahve sever.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: İhtiyacın varsa raftan bir tane al..",
    },
    {
      id: "quiz-167-fb-1",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought a new laptop, and he did too.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "quiz-167-fb-2",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "quiz-167-fb-3",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Some prefer tea; others, coffee.",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "quiz-167-fb-4",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Auxiliary _____",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis", "ELLIPSIS"],
      explanation: "Tam cümle: Auxiliary Ellipsis.",
    },
    {
      id: "quiz-167-fb-5",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: He didn't pass, but she _____.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation: "Tam cümle: He didn't pass, but she did..",
    },
    {
      id: "quiz-167-fb-6",
      subtopicId: "167-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — If you need one, take one from the shelf.",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation:
        "Tam cümle: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "quiz-167-tf-1",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "Yeni bir dizüstü aldı, o da aldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yeni bir dizüstü aldı, o da aldı..",
    },
    {
      id: "quiz-167-tf-2",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — If you need one, take one from the shelf." ifadesinin Türkçesi "Yeni bir dizüstü aldı, o da aldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacın varsa raftan bir tane al.".',
    },
    {
      id: "quiz-167-tf-3",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — — Will you join us? — I will." ifadesinin Türkçesi "— Bize katılır mısın? — Katılırım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: — Bize katılır mısın? — Katılırım..",
    },
    {
      id: "quiz-167-tf-4",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Ellipsis — Some prefer tea; others, coffee." ifadesinin Türkçesi "Yeni bir dizüstü aldı, o da aldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kimileri çay; diğerleri kahve sever.".',
    },
    {
      id: "quiz-167-tf-5",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." ifadesinin Türkçesi "O geçemedi ama o (geçti).".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: O geçemedi ama o (geçti)..",
    },
    {
      id: "quiz-167-tf-6",
      subtopicId: "167-1",
      type: "true_false",
      prompt:
        '"Pro-Forms — She bought a new laptop, and he did too." ifadesinin Türkçesi "İhtiyacın varsa raftan bir tane al.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeni bir dizüstü aldı, o da aldı.".',
    },
    {
      id: "quiz-167-listen-1",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pro-Forms — She bought a new laptop, and he did too.",
      answer: "Pro-Forms — She bought a new laptop, and he did too.",
      acceptedAnswers: [
        "Pro-Forms — She bought a new laptop, and he did too.",
        "Pro-Forms — She bought a new laptop, and he did too",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — She bought a new laptop, and he did too..",
    },
    {
      id: "quiz-167-listen-2",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Pro-Forms — If you need one, take one from the shelf.",
      answer: "Pro-Forms — If you need one, take one from the shelf.",
      acceptedAnswers: [
        "Pro-Forms — If you need one, take one from the shelf.",
        "pro-forms — if you need one, take one from the shelf.",
        "Pro-Forms — If you need one, take one from the shelf",
      ],
      explanation:
        "Duyulan ifade: Pro-Forms — If you need one, take one from the shelf..",
    },
    {
      id: "quiz-167-listen-3",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Ellipsis",
      answer: "Ellipsis",
      acceptedAnswers: ["Ellipsis"],
      explanation: "Duyulan ifade: Ellipsis.",
    },
    {
      id: "quiz-167-listen-4",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ellipsis — Some prefer tea; others, coffee.",
      answer: "Ellipsis — Some prefer tea; others, coffee.",
      acceptedAnswers: [
        "Ellipsis — Some prefer tea; others, coffee.",
        "Ellipsis — Some prefer tea; others, coffee",
      ],
      explanation:
        "Duyulan ifade: Ellipsis — Some prefer tea; others, coffee..",
    },
    {
      id: "quiz-167-listen-5",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "He didn't pass, but she did.",
      answer: "He didn't pass, but she did.",
      acceptedAnswers: [
        "He didn't pass, but she did.",
        "He didn't pass, but she did",
      ],
      explanation: "Duyulan ifade: He didn't pass, but she did..",
    },
    {
      id: "quiz-167-listen-6",
      subtopicId: "167-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pro-Forms",
      answer: "Pro-Forms",
      acceptedAnswers: ["Pro-Forms"],
      explanation: "Duyulan ifade: Pro-Forms.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "İleri Ellipsis ve Substitution bölümünü pekiştiren quiz. Başarılar.",
};
