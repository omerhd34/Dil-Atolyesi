import type { TopicContent } from "@/data/grammar/types";

export const topicContent74: TopicContent = {
  topicId: "74",
  level: "B1",
  title: "Üçüncü Koşul",
  titleEng: "Third Conditional",
  titleEx: "If + Past Perfect, Would Have + V3",
  intro:
    "Bu bölümde **\\if\\** + **\\Past Perfect\\**, **\\would have\\** + üçüncü hâl ile kurulan **üçüncü koşul** (geçmişte gerçekleşmemiş) yapısını öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "74-1",
        title: "Üçüncü Koşul",
        titleEn: "Third Conditional",
        paragraphs: [
          "**\\Third conditional\\** geçmiş pişmanlık ve imkânsız geri dönüş: **\\If I had studied, I would have passed.\\** **\\If\\** → **\\had + V3\\**; sonuç → **\\would have + V3\\**.",
          "Türkçede «-seydi … -miş olurdu» çevirisi bu yapıya karşılık gelir. İki olay da artık değiştirilemez.",
          "**\\Could have\\** ve **\\might have\\** sonuç kısmında alternatif modal olabilir.",
          "Geçmişteki bir hatayı düşün; **\\Third conditional\\** ile iki cümle kur.",
        ],
        examplesTitle: "Third conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I had known\\, I \\would have told\\ you.",
            tr: "Bilseydim sana söylerdim.",
            note: "bilgi yoktu",
          },
          {
            en: "She \\would have caught\\ the train \\if she had left\\ earlier.",
            tr: "Daha erken çıksaydı trene yetişirdi.",
            note: "ters düzen",
          },
          {
            en: "\\If they hadn't invited\\ us, we \\wouldn't have come\\.",
            tr: "Davet etmeselerdi gelmezdik.",
            note: "olumsuz",
          },
          {
            en: "I \\could have helped\\ \\if you had asked\\.",
            tr: "Sorsaydın yardım edebilirdim.",
            note: "could have",
          },
          {
            en: "\\If he had driven\\ carefully, he \\wouldn't have crashed\\.",
            tr: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
            note: "neden-sonuç",
          },
          {
            en: "What \\would you have done\\ \\if you had been\\ me?",
            tr: "Benim yerimde olsaydın ne yapardın?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "74-mc-1",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Bilseydim sana söylerdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If they hadn't invited us, we wouldn't have come.",
        "I could have helped if you had asked.",
        "She would have caught the train if she had left earlier.",
        "If I had known, I would have told you.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: If I had known, I would have told you..",
    },
    {
      id: "74-mc-2",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken çıksaydı trene yetişirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If they hadn't invited us, we wouldn't have come.",
        "If I had known, I would have told you.",
        "She would have caught the train if she had left earlier.",
        "I could have helped if you had asked.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-mc-3",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Davet etmeselerdi gelmezdik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I had known, I would have told you.",
        "If they hadn't invited us, we wouldn't have come.",
        "I could have helped if you had asked.",
        "She would have caught the train if she had left earlier.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "74-mc-4",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Sorsaydın yardım edebilirdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
        "If they hadn't invited us, we wouldn't have come.",
        "She would have caught the train if she had left earlier.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: I could have helped if you had asked..",
    },
    {
      id: "74-mc-5",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatli sürmüş olsaydı kaza yapmazdı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If he had driven carefully, he wouldn't have crashed.",
        "She would have caught the train if she had left earlier.",
        "If they hadn't invited us, we wouldn't have come.",
        "If I had known, I would have told you.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-mc-6",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Benim yerimde olsaydın ne yapardın?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "She would have caught the train if she had left earlier.",
        "If they hadn't invited us, we wouldn't have come.",
        "If I had known, I would have told you.",
        "What would you have done if you had been me?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: What would you have done if you had been me?.",
    },
    {
      id: "74-mc-7",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"If I had known, I would have told you." ne demektir?',
      options: [
        "Davet etmeselerdi gelmezdik.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Bilseydim sana söylerdim.",
        "Sorsaydın yardım edebilirdim.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Bilseydim sana söylerdim..",
    },
    {
      id: "74-mc-8",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"She would have caught the train if she had left earlier." ne demektir?',
      options: [
        "Bilseydim sana söylerdim.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Sorsaydın yardım edebilirdim.",
        "Davet etmeselerdi gelmezdik.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Daha erken çıksaydı trene yetişirdi..",
    },
    {
      id: "74-mc-9",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        "\"If they hadn't invited us, we wouldn't have come.\" ne demektir?",
      options: [
        "Bilseydim sana söylerdim.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Davet etmeselerdi gelmezdik.",
        "Sorsaydın yardım edebilirdim.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Davet etmeselerdi gelmezdik..",
    },
    {
      id: "74-mc-10",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"I could have helped if you had asked." ne demektir?',
      options: [
        "Sorsaydın yardım edebilirdim.",
        "Bilseydim sana söylerdim.",
        "Davet etmeselerdi gelmezdik.",
        "Daha erken çıksaydı trene yetişirdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Sorsaydın yardım edebilirdim..",
    },
    {
      id: "74-mc-11",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ne demektir?',
      options: [
        "Davet etmeselerdi gelmezdik.",
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Dikkatli sürmüş olsaydı kaza yapmazdı..",
    },
    {
      id: "74-mc-12",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"What would you have done if you had been me?" ne demektir?',
      options: [
        "Davet etmeselerdi gelmezdik.",
        "Bilseydim sana söylerdim.",
        "Benim yerimde olsaydın ne yapardın?",
        "Daha erken çıksaydı trene yetişirdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Benim yerimde olsaydın ne yapardın?.",
    },
    {
      id: "74-mc-13",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Bilseydim sana söylerdim." için doğru İngilizce hangisi?',
      options: [
        "If they hadn't invited us, we wouldn't have come.",
        "I could have helped if you had asked.",
        "She would have caught the train if she had left earlier.",
        "If I had known, I would have told you.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: If I had known, I would have told you..",
    },
    {
      id: "74-mc-14",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken çıksaydı trene yetişirdi." için doğru İngilizce hangisi?',
      options: [
        "She would have caught the train if she had left earlier.",
        "If they hadn't invited us, we wouldn't have come.",
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-mc-15",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Davet etmeselerdi gelmezdik." için doğru İngilizce hangisi?',
      options: [
        "She would have caught the train if she had left earlier.",
        "If they hadn't invited us, we wouldn't have come.",
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "74-mc-16",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Sorsaydın yardım edebilirdim." için doğru İngilizce hangisi?',
      options: [
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
        "If they hadn't invited us, we wouldn't have come.",
        "She would have caught the train if she had left earlier.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: I could have helped if you had asked..",
    },
    {
      id: "74-mc-17",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatli sürmüş olsaydı kaza yapmazdı." için doğru İngilizce hangisi?',
      options: [
        "If I had known, I would have told you.",
        "She would have caught the train if she had left earlier.",
        "If he had driven carefully, he wouldn't have crashed.",
        "If they hadn't invited us, we wouldn't have come.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-mc-18",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Benim yerimde olsaydın ne yapardın?" için doğru İngilizce hangisi?',
      options: [
        "If they hadn't invited us, we wouldn't have come.",
        "She would have caught the train if she had left earlier.",
        "If I had known, I would have told you.",
        "What would you have done if you had been me?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: What would you have done if you had been me?.",
    },
    {
      id: "74-mc-19",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"If I had known, I would have told you." için Türkçesi hangisidir?',
      options: [
        "Sorsaydın yardım edebilirdim.",
        "Davet etmeselerdi gelmezdik.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Bilseydim sana söylerdim..",
    },
    {
      id: "74-mc-20",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"She would have caught the train if she had left earlier." için Türkçesi hangisidir?',
      options: [
        "Sorsaydın yardım edebilirdim.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Davet etmeselerdi gelmezdik.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Daha erken çıksaydı trene yetişirdi..",
    },
    {
      id: "74-mc-21",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        "\"If they hadn't invited us, we wouldn't have come.\" için Türkçesi hangisidir?",
      options: [
        "Sorsaydın yardım edebilirdim.",
        "Davet etmeselerdi gelmezdik.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Davet etmeselerdi gelmezdik..",
    },
    {
      id: "74-mc-22",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"I could have helped if you had asked." için Türkçesi hangisidir?',
      options: [
        "Davet etmeselerdi gelmezdik.",
        "Bilseydim sana söylerdim.",
        "Daha erken çıksaydı trene yetişirdi.",
        "Sorsaydın yardım edebilirdim.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sorsaydın yardım edebilirdim..",
    },
    {
      id: "74-mc-23",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." için Türkçesi hangisidir?',
      options: [
        "Daha erken çıksaydı trene yetişirdi.",
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        "Bilseydim sana söylerdim.",
        "Davet etmeselerdi gelmezdik.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Dikkatli sürmüş olsaydı kaza yapmazdı..",
    },
    {
      id: "74-mc-24",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"What would you have done if you had been me?" için Türkçesi hangisidir?',
      options: [
        "Daha erken çıksaydı trene yetişirdi.",
        "Bilseydim sana söylerdim.",
        "Benim yerimde olsaydın ne yapardın?",
        "Davet etmeselerdi gelmezdik.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Benim yerimde olsaydın ne yapardın?.",
    },
    {
      id: "74-mc-25",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Bilseydim sana söylerdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She would have caught the train if she had left earlier.",
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
        "If they hadn't invited us, we wouldn't have come.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: If I had known, I would have told you..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "74-fb-1",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had known, I would have told you.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had known, I would have told you..",
    },
    {
      id: "74-fb-2",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She would have _____ the train if she had left earlier.",
      answer: "caught",
      acceptedAnswers: ["caught"],
      explanation:
        "Tam cümle: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-fb-3",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they hadn't _____ us, we wouldn't have come.",
      answer: "invited",
      acceptedAnswers: ["invited", "INVITED"],
      explanation:
        "Tam cümle: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "74-fb-4",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I could have helped if you had _____.",
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation: "Tam cümle: I could have helped if you had asked..",
    },
    {
      id: "74-fb-5",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had driven carefully, he wouldn't have _____.",
      answer: "crashed",
      acceptedAnswers: ["crashed"],
      explanation:
        "Tam cümle: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-fb-6",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What would you have _____ if you had been me?",
      answer: "done",
      acceptedAnswers: ["done"],
      explanation: "Tam cümle: What would you have done if you had been me?.",
    },
    {
      id: "74-fb-7",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I had known, I _____ have told you.",
      answer: "would",
      acceptedAnswers: ["would"],
      explanation: "Tam cümle: If I had known, I would have told you..",
    },
    {
      id: "74-fb-8",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She would have _____ the train if she had left earlier.",
      answer: "caught",
      acceptedAnswers: ["caught"],
      explanation:
        "Tam cümle: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-fb-9",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they hadn't _____ us, we wouldn't have come.",
      answer: "invited",
      acceptedAnswers: ["invited", "INVITED"],
      explanation:
        "Tam cümle: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "74-fb-10",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I could have _____ if you had asked.",
      answer: "helped",
      acceptedAnswers: ["helped"],
      explanation: "Tam cümle: I could have helped if you had asked..",
    },
    {
      id: "74-fb-11",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ he had driven carefully, he wouldn't have crashed.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation:
        "Tam cümle: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-fb-12",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What would you have done if you had _____ me?",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: What would you have done if you had been me?.",
    },
    {
      id: "74-fb-13",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had known, I would have told you.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had known, I would have told you..",
    },
    {
      id: "74-fb-14",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She would have _____ the train if she had left earlier.",
      answer: "caught",
      acceptedAnswers: ["caught"],
      explanation:
        "Tam cümle: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-fb-15",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they hadn't _____ us, we wouldn't have come.",
      answer: "invited",
      acceptedAnswers: ["invited", "INVITED"],
      explanation:
        "Tam cümle: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "74-fb-16",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I could have helped if you had _____.",
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation: "Tam cümle: I could have helped if you had asked..",
    },
    {
      id: "74-fb-17",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had _____ carefully, he wouldn't have crashed.",
      answer: "driven",
      acceptedAnswers: ["driven", "DRIVEN"],
      explanation:
        "Tam cümle: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-fb-18",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What would you have _____ if you had been me?",
      answer: "done",
      acceptedAnswers: ["done"],
      explanation: "Tam cümle: What would you have done if you had been me?.",
    },
    {
      id: "74-fb-19",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I had known, I _____ have told you.",
      answer: "would",
      acceptedAnswers: ["would"],
      explanation: "Tam cümle: If I had known, I would have told you..",
    },
    {
      id: "74-fb-20",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She would have _____ the train if she had left earlier.",
      answer: "caught",
      acceptedAnswers: ["caught"],
      explanation:
        "Tam cümle: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-fb-21",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they hadn't _____ us, we wouldn't have come.",
      answer: "invited",
      acceptedAnswers: ["invited", "INVITED"],
      explanation:
        "Tam cümle: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "74-fb-22",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I could have _____ if you had asked.",
      answer: "helped",
      acceptedAnswers: ["helped"],
      explanation: "Tam cümle: I could have helped if you had asked..",
    },
    {
      id: "74-fb-23",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had driven _____, he wouldn't have crashed.",
      answer: "carefully",
      acceptedAnswers: ["carefully"],
      explanation:
        "Tam cümle: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-fb-24",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What would you have done if you had _____ me?",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation: "Tam cümle: What would you have done if you had been me?.",
    },
    {
      id: "74-fb-25",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had known, I would have told you.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had known, I would have told you..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "74-tf-1",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bilseydim sana söylerdim..",
    },
    {
      id: "74-tf-2",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have caught the train if she had left earlier." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha erken çıksaydı trene yetişirdi.".',
    },
    {
      id: "74-tf-3",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invited us, we wouldn\'t have come." ifadesinin Türkçesi "Davet etmeselerdi gelmezdik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Davet etmeselerdi gelmezdik..",
    },
    {
      id: "74-tf-4",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have helped if you had asked." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorsaydın yardım edebilirdim.".',
    },
    {
      id: "74-tf-5",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ifadesinin Türkçesi "Dikkatli sürmüş olsaydı kaza yapmazdı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Dikkatli sürmüş olsaydı kaza yapmazdı..",
    },
    {
      id: "74-tf-6",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if you had been me?" ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Benim yerimde olsaydın ne yapardın?".',
    },
    {
      id: "74-tf-7",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bilseydim sana söylerdim..",
    },
    {
      id: "74-tf-8",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have caught the train if she had left earlier." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha erken çıksaydı trene yetişirdi.".',
    },
    {
      id: "74-tf-9",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invited us, we wouldn\'t have come." ifadesinin Türkçesi "Davet etmeselerdi gelmezdik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Davet etmeselerdi gelmezdik..",
    },
    {
      id: "74-tf-10",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have helped if you had asked." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorsaydın yardım edebilirdim.".',
    },
    {
      id: "74-tf-11",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ifadesinin Türkçesi "Dikkatli sürmüş olsaydı kaza yapmazdı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Dikkatli sürmüş olsaydı kaza yapmazdı..",
    },
    {
      id: "74-tf-12",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if you had been me?" ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Benim yerimde olsaydın ne yapardın?".',
    },
    {
      id: "74-tf-13",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bilseydim sana söylerdim..",
    },
    {
      id: "74-tf-14",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have caught the train if she had left earlier." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha erken çıksaydı trene yetişirdi.".',
    },
    {
      id: "74-tf-15",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invited us, we wouldn\'t have come." ifadesinin Türkçesi "Davet etmeselerdi gelmezdik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Davet etmeselerdi gelmezdik..",
    },
    {
      id: "74-tf-16",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have helped if you had asked." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorsaydın yardım edebilirdim.".',
    },
    {
      id: "74-tf-17",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ifadesinin Türkçesi "Dikkatli sürmüş olsaydı kaza yapmazdı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Dikkatli sürmüş olsaydı kaza yapmazdı..",
    },
    {
      id: "74-tf-18",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if you had been me?" ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Benim yerimde olsaydın ne yapardın?".',
    },
    {
      id: "74-tf-19",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bilseydim sana söylerdim..",
    },
    {
      id: "74-tf-20",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have caught the train if she had left earlier." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha erken çıksaydı trene yetişirdi.".',
    },
    {
      id: "74-tf-21",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invited us, we wouldn\'t have come." ifadesinin Türkçesi "Davet etmeselerdi gelmezdik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Davet etmeselerdi gelmezdik..",
    },
    {
      id: "74-tf-22",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have helped if you had asked." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorsaydın yardım edebilirdim.".',
    },
    {
      id: "74-tf-23",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ifadesinin Türkçesi "Dikkatli sürmüş olsaydı kaza yapmazdı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Dikkatli sürmüş olsaydı kaza yapmazdı..",
    },
    {
      id: "74-tf-24",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if you had been me?" ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Benim yerimde olsaydın ne yapardın?".',
    },
    {
      id: "74-tf-25",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi "Bilseydim sana söylerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bilseydim sana söylerdim..",
    },
  ],
  exercisesMatching: [
    {
      id: "74-match-1",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "would have caught",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "could have helped",
          right: "Sorsaydın yardım edebilirdim.",
        },
      ],
    },
    {
      id: "74-match-2",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
      ],
    },
    {
      id: "74-match-3",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "could have helped",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "would you have done",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
      ],
    },
    {
      id: "74-match-4",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If I had known",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "74-match-5",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "would you have done",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "would have caught",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
    {
      id: "74-match-6",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If I had known",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited",
          right: "Davet etmeselerdi gelmezdik.",
        },
      ],
    },
    {
      id: "74-match-7",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "would have caught",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "could have helped",
          right: "Sorsaydın yardım edebilirdim.",
        },
      ],
    },
    {
      id: "74-match-8",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
      ],
    },
    {
      id: "74-match-9",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "could have helped",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "would you have done",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
      ],
    },
    {
      id: "74-match-10",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If I had known",
          right: "Bilseydim sana söylerdim.",
        },
      ],
    },
    {
      id: "74-match-11",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "would you have done",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "would have caught",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
      ],
    },
    {
      id: "74-match-12",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What would you have done if you had been me?",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
        {
          left: "If I had known",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited",
          right: "Davet etmeselerdi gelmezdik.",
        },
      ],
    },
    {
      id: "74-match-13",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had known, I would have told you.",
          right: "Bilseydim sana söylerdim.",
        },
        {
          left: "would have caught",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "could have helped",
          right: "Sorsaydın yardım edebilirdim.",
        },
      ],
    },
    {
      id: "74-match-14",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She would have caught the train if she had left earlier.",
          right: "Daha erken çıksaydı trene yetişirdi.",
        },
        {
          left: "If they hadn't invited",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "I could have helped if you had asked.",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
      ],
    },
    {
      id: "74-match-15",
      subtopicId: "74-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they hadn't invited us, we wouldn't have come.",
          right: "Davet etmeselerdi gelmezdik.",
        },
        {
          left: "could have helped",
          right: "Sorsaydın yardım edebilirdim.",
        },
        {
          left: "If he had driven carefully, he wouldn't have crashed.",
          right: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        },
        {
          left: "would you have done",
          right: "Benim yerimde olsaydın ne yapardın?",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "74-cw-1",
      subtopicId: "74-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Bilseydim sana söylerdim." karşılığındaki kelime',
          answer: "IF",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Bilseydim sana söylerdim." karşılığındaki kelime',
          answer: "KNOWN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Bilseydim sana söylerdim." karşılığındaki kelime',
          answer: "WOULD",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Bilseydim sana söylerdim." karşılığındaki kelime',
          answer: "TOLD",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Bilseydim sana söylerdim." karşılığındaki kelime',
          answer: "IFIHADKNOWN",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Daha erken çıksaydı trene yetişirdi." karşılığındaki kelime',
          answer: "CAUGHT",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Daha erken çıksaydı trene yetişirdi." karşılığındaki kelime',
          answer: "TRAIN",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Daha erken çıksaydı trene yetişirdi." karşılığındaki kelime',
          answer: "LEFT",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Daha erken çıksaydı trene yetişirdi." karşılığındaki kelime',
          answer: "EARLIER",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Davet etmeselerdi gelmezdik." karşılığındaki kelime',
          answer: "HADNT",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Davet etmeselerdi gelmezdik." karşılığındaki kelime',
          answer: "INVITED",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Davet etmeselerdi gelmezdik." karşılığındaki kelime',
          answer: "US",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Davet etmeselerdi gelmezdik." karşılığındaki kelime',
          answer: "WOULDNT",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Davet etmeselerdi gelmezdik." karşılığındaki kelime',
          answer: "COME",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Sorsaydın yardım edebilirdim." karşılığındaki kelime',
          answer: "COULD",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "74-listen-1",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "if i had known, i would have told you.",
        "If I had known, I would have told you",
      ],
      explanation: "Duyulan ifade: If I had known, I would have told you..",
    },
    {
      id: "74-listen-2",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She would have caught the train if she had left earlier.",
      answer: "She would have caught the train if she had left earlier.",
      acceptedAnswers: [
        "She would have caught the train if she had left earlier.",
        "She would have caught the train if she had left earlier",
      ],
      explanation:
        "Duyulan ifade: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-listen-3",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they hadn't invited",
      answer: "If they hadn't invited",
      acceptedAnswers: ["If they hadn't invited", "if they hadn't invited"],
      explanation: "Duyulan ifade: If they hadn't invited.",
    },
    {
      id: "74-listen-4",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I could have helped if you had asked.",
      answer: "I could have helped if you had asked.",
      acceptedAnswers: [
        "I could have helped if you had asked.",
        "i could have helped if you had asked.",
        "I could have helped if you had asked",
      ],
      explanation: "Duyulan ifade: I could have helped if you had asked..",
    },
    {
      id: "74-listen-5",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
      answer: "If he had driven carefully, he wouldn't have crashed.",
      acceptedAnswers: [
        "If he had driven carefully, he wouldn't have crashed.",
        "if he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed",
      ],
      explanation:
        "Duyulan ifade: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-listen-6",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "would you have done",
      answer: "would you have done",
      acceptedAnswers: ["would you have done"],
      explanation: "Duyulan ifade: would you have done.",
    },
    {
      id: "74-listen-7",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "if i had known, i would have told you.",
        "If I had known, I would have told you",
      ],
      explanation: "Duyulan ifade: If I had known, I would have told you..",
    },
    {
      id: "74-listen-8",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She would have caught the train if she had left earlier.",
      answer: "She would have caught the train if she had left earlier.",
      acceptedAnswers: [
        "She would have caught the train if she had left earlier.",
        "She would have caught the train if she had left earlier",
      ],
      explanation:
        "Duyulan ifade: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-listen-9",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they hadn't invited",
      answer: "If they hadn't invited",
      acceptedAnswers: ["If they hadn't invited", "if they hadn't invited"],
      explanation: "Duyulan ifade: If they hadn't invited.",
    },
    {
      id: "74-listen-10",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I could have helped if you had asked.",
      answer: "I could have helped if you had asked.",
      acceptedAnswers: [
        "I could have helped if you had asked.",
        "i could have helped if you had asked.",
        "I could have helped if you had asked",
      ],
      explanation: "Duyulan ifade: I could have helped if you had asked..",
    },
    {
      id: "74-listen-11",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
      answer: "If he had driven carefully, he wouldn't have crashed.",
      acceptedAnswers: [
        "If he had driven carefully, he wouldn't have crashed.",
        "if he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed",
      ],
      explanation:
        "Duyulan ifade: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-listen-12",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "would you have done",
      answer: "would you have done",
      acceptedAnswers: ["would you have done"],
      explanation: "Duyulan ifade: would you have done.",
    },
    {
      id: "74-listen-13",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "if i had known, i would have told you.",
        "If I had known, I would have told you",
      ],
      explanation: "Duyulan ifade: If I had known, I would have told you..",
    },
    {
      id: "74-listen-14",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She would have caught the train if she had left earlier.",
      answer: "She would have caught the train if she had left earlier.",
      acceptedAnswers: [
        "She would have caught the train if she had left earlier.",
        "She would have caught the train if she had left earlier",
      ],
      explanation:
        "Duyulan ifade: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-listen-15",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they hadn't invited",
      answer: "If they hadn't invited",
      acceptedAnswers: ["If they hadn't invited", "if they hadn't invited"],
      explanation: "Duyulan ifade: If they hadn't invited.",
    },
    {
      id: "74-listen-16",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I could have helped if you had asked.",
      answer: "I could have helped if you had asked.",
      acceptedAnswers: [
        "I could have helped if you had asked.",
        "i could have helped if you had asked.",
        "I could have helped if you had asked",
      ],
      explanation: "Duyulan ifade: I could have helped if you had asked..",
    },
    {
      id: "74-listen-17",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
      answer: "If he had driven carefully, he wouldn't have crashed.",
      acceptedAnswers: [
        "If he had driven carefully, he wouldn't have crashed.",
        "if he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed",
      ],
      explanation:
        "Duyulan ifade: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-listen-18",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "would you have done",
      answer: "would you have done",
      acceptedAnswers: ["would you have done"],
      explanation: "Duyulan ifade: would you have done.",
    },
    {
      id: "74-listen-19",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "if i had known, i would have told you.",
        "If I had known, I would have told you",
      ],
      explanation: "Duyulan ifade: If I had known, I would have told you..",
    },
    {
      id: "74-listen-20",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She would have caught the train if she had left earlier.",
      answer: "She would have caught the train if she had left earlier.",
      acceptedAnswers: [
        "She would have caught the train if she had left earlier.",
        "She would have caught the train if she had left earlier",
      ],
      explanation:
        "Duyulan ifade: She would have caught the train if she had left earlier..",
    },
    {
      id: "74-listen-21",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they hadn't invited",
      answer: "If they hadn't invited",
      acceptedAnswers: ["If they hadn't invited", "if they hadn't invited"],
      explanation: "Duyulan ifade: If they hadn't invited.",
    },
    {
      id: "74-listen-22",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I could have helped if you had asked.",
      answer: "I could have helped if you had asked.",
      acceptedAnswers: [
        "I could have helped if you had asked.",
        "i could have helped if you had asked.",
        "I could have helped if you had asked",
      ],
      explanation: "Duyulan ifade: I could have helped if you had asked..",
    },
    {
      id: "74-listen-23",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
      answer: "If he had driven carefully, he wouldn't have crashed.",
      acceptedAnswers: [
        "If he had driven carefully, he wouldn't have crashed.",
        "if he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed",
      ],
      explanation:
        "Duyulan ifade: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "74-listen-24",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "would you have done",
      answer: "would you have done",
      acceptedAnswers: ["would you have done"],
      explanation: "Duyulan ifade: would you have done.",
    },
    {
      id: "74-listen-25",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "if i had known, i would have told you.",
        "If I had known, I would have told you",
      ],
      explanation: "Duyulan ifade: If I had known, I would have told you..",
    },
  ],
  quiz: [
    {
      id: "quiz-74-mc-1",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Sorsaydın yardım edebilirdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What would you have done if you had been me?",
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
        "If he had driven carefully, he wouldn't have crashed.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: I could have helped if you had asked..",
    },
    {
      id: "quiz-74-mc-2",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Dikkatli sürmüş olsaydı kaza yapmazdı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What would you have done if you had been me?",
        "I could have helped if you had asked.",
        "If I had known, I would have told you.",
        "If he had driven carefully, he wouldn't have crashed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "quiz-74-mc-3",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Benim yerimde olsaydın ne yapardın?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "I could have helped if you had asked.",
        "What would you have done if you had been me?",
        "If he had driven carefully, he wouldn't have crashed.",
        "If I had known, I would have told you.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: What would you have done if you had been me?.",
    },
    {
      id: "quiz-74-mc-4",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Bilseydim sana söylerdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I had known, I would have told you.",
        "I could have helped if you had asked.",
        "What would you have done if you had been me?",
        "If he had driven carefully, he wouldn't have crashed.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: If I had known, I would have told you..",
    },
    {
      id: "quiz-74-mc-5",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Daha erken çıksaydı trene yetişirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I could have helped if you had asked.",
        "If he had driven carefully, he wouldn't have crashed.",
        "What would you have done if you had been me?",
        "She would have caught the train if she had left earlier.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She would have caught the train if she had left earlier..",
    },
    {
      id: "quiz-74-mc-6",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt:
        '"Davet etmeselerdi gelmezdik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If he had driven carefully, he wouldn't have crashed.",
        "I could have helped if you had asked.",
        "If they hadn't invited us, we wouldn't have come.",
        "What would you have done if you had been me?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "quiz-74-mc-7",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"I could have helped if you had asked." ne demektir?',
      options: [
        "Dikkatli sürmüş olsaydı kaza yapmazdı.",
        "Sorsaydın yardım edebilirdim.",
        "Benim yerimde olsaydın ne yapardın?",
        "Bilseydim sana söylerdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Sorsaydın yardım edebilirdim..",
    },
    {
      id: "quiz-74-fb-1",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: I _____ have helped if you had asked.",
      answer: "could",
      acceptedAnswers: ["could"],
      explanation: "Tam cümle: I could have helped if you had asked..",
    },
    {
      id: "quiz-74-fb-2",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had _____ carefully, he wouldn't have crashed.",
      answer: "driven",
      acceptedAnswers: ["driven", "DRIVEN"],
      explanation:
        "Tam cümle: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "quiz-74-fb-3",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What would you have done _____ you had been me?",
      answer: "if",
      acceptedAnswers: ["if", "IF"],
      explanation: "Tam cümle: What would you have done if you had been me?.",
    },
    {
      id: "quiz-74-fb-4",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I had known, I would have _____ you.",
      answer: "told",
      acceptedAnswers: ["told"],
      explanation: "Tam cümle: If I had known, I would have told you..",
    },
    {
      id: "quiz-74-fb-5",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She would have caught the train if she had _____ earlier.",
      answer: "left",
      acceptedAnswers: ["left"],
      explanation:
        "Tam cümle: She would have caught the train if she had left earlier..",
    },
    {
      id: "quiz-74-fb-6",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they hadn't invited us, we wouldn't have _____.",
      answer: "come",
      acceptedAnswers: ["come"],
      explanation:
        "Tam cümle: If they hadn't invited us, we wouldn't have come..",
    },
    {
      id: "quiz-74-tf-1",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"I could have helped if you had asked." ifadesinin Türkçesi "Sorsaydın yardım edebilirdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorsaydın yardım edebilirdim..",
    },
    {
      id: "quiz-74-tf-2",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If he had driven carefully, he wouldn\'t have crashed." ifadesinin Türkçesi "Sorsaydın yardım edebilirdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Dikkatli sürmüş olsaydı kaza yapmazdı.".',
    },
    {
      id: "quiz-74-tf-3",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"What would you have done if you had been me?" ifadesinin Türkçesi "Benim yerimde olsaydın ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Benim yerimde olsaydın ne yapardın?.",
    },
    {
      id: "quiz-74-tf-4",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If I had known, I would have told you." ifadesinin Türkçesi "Sorsaydın yardım edebilirdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bilseydim sana söylerdim.".',
    },
    {
      id: "quiz-74-tf-5",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"She would have caught the train if she had left earlier." ifadesinin Türkçesi "Daha erken çıksaydı trene yetişirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Daha erken çıksaydı trene yetişirdi..",
    },
    {
      id: "quiz-74-tf-6",
      subtopicId: "74-1",
      type: "true_false",
      prompt:
        '"If they hadn\'t invited us, we wouldn\'t have come." ifadesinin Türkçesi "Sorsaydın yardım edebilirdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Davet etmeselerdi gelmezdik.".',
    },
    {
      id: "quiz-74-listen-1",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I could have helped if you had asked.",
      answer: "I could have helped if you had asked.",
      acceptedAnswers: [
        "I could have helped if you had asked.",
        "i could have helped if you had asked.",
        "I could have helped if you had asked",
      ],
      explanation: "Duyulan ifade: I could have helped if you had asked..",
    },
    {
      id: "quiz-74-listen-2",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had driven carefully, he wouldn't have crashed.",
      answer: "If he had driven carefully, he wouldn't have crashed.",
      acceptedAnswers: [
        "If he had driven carefully, he wouldn't have crashed.",
        "if he had driven carefully, he wouldn't have crashed.",
        "If he had driven carefully, he wouldn't have crashed",
      ],
      explanation:
        "Duyulan ifade: If he had driven carefully, he wouldn't have crashed..",
    },
    {
      id: "quiz-74-listen-3",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "would you have done",
      answer: "would you have done",
      acceptedAnswers: ["would you have done"],
      explanation: "Duyulan ifade: would you have done.",
    },
    {
      id: "quiz-74-listen-4",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had known, I would have told you.",
      answer: "If I had known, I would have told you.",
      acceptedAnswers: [
        "If I had known, I would have told you.",
        "if i had known, i would have told you.",
        "If I had known, I would have told you",
      ],
      explanation: "Duyulan ifade: If I had known, I would have told you..",
    },
    {
      id: "quiz-74-listen-5",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She would have caught the train if she had left earlier.",
      answer: "She would have caught the train if she had left earlier.",
      acceptedAnswers: [
        "She would have caught the train if she had left earlier.",
        "She would have caught the train if she had left earlier",
      ],
      explanation:
        "Duyulan ifade: She would have caught the train if she had left earlier..",
    },
    {
      id: "quiz-74-listen-6",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they hadn't invited",
      answer: "If they hadn't invited",
      acceptedAnswers: ["If they hadn't invited", "if they hadn't invited"],
      explanation: "Duyulan ifade: If they hadn't invited.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Üçüncü Koşul bölümünü pekiştiren quiz. Başarılar.",
};
