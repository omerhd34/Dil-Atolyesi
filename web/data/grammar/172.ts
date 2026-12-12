import type { TopicContent } from "@/data/grammar/types";

export const topicContent172: TopicContent = {
  topicId: "172",
  level: "C1",
  title: "İleri Zarf Cümlecikleri",
  titleEng: "Advanced Adverbial Clauses",
  titleEx: "Concession, Purpose, Result Clauses",
  intro:
    "Bu bölümde **İleri Zarf Cümlecikleri** bölümünde **\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** kullanarak zarf cümlecikleriyle neden–sonuç ve zamanı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "172-1",
        title: "İleri Zarf Cümlecikleri",
        titleEn: "Advanced Adverbial Clauses",
        paragraphs: [
          "**İleri Zarf Cümlecikleri** ****\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\**** zaman, neden, sonuç ve taviz ilişkisini yan cümlede gösterir.",
          "**\\While Walking\\** / **\\If Asked\\** kısaltılmış zarf cümlecikleridir. **\\Reduced Adverbials\\** bağlaç düşürür.",
          "**\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** farklı bağlaçlarla gelir; anlam kayması için biçime dikkat et.",
          "Ana cümleye iki zarf cümleciği ekle: biri **\\Concession\\**, biri **\\Purpose\\**.",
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
            en: "\\Concession\\ — Although tired, she finished the shift.",
            tr: "Yorgun olmasına rağmen vardiyasını bitirdi.",
            note: "Concession",
          },
          {
            en: "\\Concession\\ — While I respect him, I disagree.",
            tr: "Ona saygım var ama katılmıyorum.",
            note: "Concession",
          },
          {
            en: "\\Purpose\\ — She left early in order to catch the train.",
            tr: "Treni yakalamak için erken ayrıldı.",
            note: "Purpose",
          },
          {
            en: "\\Purpose\\ — We met so that everyone could ask questions.",
            tr: "Herkesin soru sorabilmesi için toplandık.",
            note: "Purpose",
          },
          {
            en: "\\Result Clauses\\ — It was so cold that the pipes froze.",
            tr: "Boruların donduğu kadar soğuktu.",
            note: "Result Clauses",
          },
          {
            en: "\\Result Clauses\\ — He spoke loudly enough that everyone heard.",
            tr: "Herkesin duyduğu kadar yüksek konuştu.",
            note: "Result Clauses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "172-mc-1",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — She left early in order to catch the train.",
        "Concession — While I respect him, I disagree.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-mc-2",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Ona saygım var ama katılmıyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Purpose — She left early in order to catch the train.",
        "Concession — While I respect him, I disagree.",
        "Purpose — We met so that everyone could ask questions.",
        "Concession — Although tired, she finished the shift.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-mc-3",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Treni yakalamak için erken ayrıldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
        "Purpose — She left early in order to catch the train.",
        "Purpose — We met so that everyone could ask questions.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Purpose — She left early in order to catch the train..",
    },
    {
      id: "172-mc-4",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin soru sorabilmesi için toplandık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — She left early in order to catch the train.",
        "Concession — While I respect him, I disagree.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-mc-5",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Boruların donduğu kadar soğuktu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Result Clauses — It was so cold that the pipes froze.",
        "Concession — While I respect him, I disagree.",
        "Purpose — She left early in order to catch the train.",
        "Concession — Although tired, she finished the shift.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-mc-6",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin duyduğu kadar yüksek konuştu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Concession — While I respect him, I disagree.",
        "Purpose — She left early in order to catch the train.",
        "Result Clauses — He spoke loudly enough that everyone heard.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "172-mc-7",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Concession — Although tired, she finished the shift." ne demektir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "172-mc-8",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt: '"Concession — While I respect him, I disagree." ne demektir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Ona saygım var ama katılmıyorum..",
    },
    {
      id: "172-mc-9",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Purpose — She left early in order to catch the train." ne demektir?',
      options: [
        "Herkesin soru sorabilmesi için toplandık.",
        "Ona saygım var ama katılmıyorum.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Treni yakalamak için erken ayrıldı..",
    },
    {
      id: "172-mc-10",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ne demektir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Herkesin soru sorabilmesi için toplandık..",
    },
    {
      id: "172-mc-11",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." ne demektir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Treni yakalamak için erken ayrıldı.",
        "Boruların donduğu kadar soğuktu.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Boruların donduğu kadar soğuktu..",
    },
    {
      id: "172-mc-12",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." ne demektir?',
      options: [
        "Ona saygım var ama katılmıyorum.",
        "Treni yakalamak için erken ayrıldı.",
        "Herkesin duyduğu kadar yüksek konuştu.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Herkesin duyduğu kadar yüksek konuştu..",
    },
    {
      id: "172-mc-13",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." için doğru İngilizce hangisi?',
      options: [
        "Purpose — She left early in order to catch the train.",
        "Concession — Although tired, she finished the shift.",
        "Purpose — We met so that everyone could ask questions.",
        "Concession — While I respect him, I disagree.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-mc-14",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Ona saygım var ama katılmıyorum." için doğru İngilizce hangisi?',
      options: [
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — She left early in order to catch the train.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-mc-15",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Treni yakalamak için erken ayrıldı." için doğru İngilizce hangisi?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Purpose — She left early in order to catch the train.",
        "Concession — While I respect him, I disagree.",
        "Purpose — We met so that everyone could ask questions.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Purpose — She left early in order to catch the train..",
    },
    {
      id: "172-mc-16",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin soru sorabilmesi için toplandık." için doğru İngilizce hangisi?',
      options: [
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
        "Purpose — She left early in order to catch the train.",
        "Purpose — We met so that everyone could ask questions.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-mc-17",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Boruların donduğu kadar soğuktu." için doğru İngilizce hangisi?',
      options: [
        "Concession — While I respect him, I disagree.",
        "Result Clauses — It was so cold that the pipes froze.",
        "Purpose — She left early in order to catch the train.",
        "Concession — Although tired, she finished the shift.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-mc-18",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin duyduğu kadar yüksek konuştu." için doğru İngilizce hangisi?',
      options: [
        "Purpose — She left early in order to catch the train.",
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Concession — Although tired, she finished the shift.",
        "Concession — While I respect him, I disagree.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "172-mc-19",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Concession — Although tired, she finished the shift." için Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "172-mc-20",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Concession — While I respect him, I disagree." için Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Treni yakalamak için erken ayrıldı.",
        "Ona saygım var ama katılmıyorum.",
        "Herkesin soru sorabilmesi için toplandık.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Ona saygım var ama katılmıyorum..",
    },
    {
      id: "172-mc-21",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Purpose — She left early in order to catch the train." için Türkçesi hangisidir?',
      options: [
        "Treni yakalamak için erken ayrıldı.",
        "Ona saygım var ama katılmıyorum.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Treni yakalamak için erken ayrıldı..",
    },
    {
      id: "172-mc-22",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Purpose — We met so that everyone could ask questions." için Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Treni yakalamak için erken ayrıldı.",
        "Herkesin soru sorabilmesi için toplandık.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Herkesin soru sorabilmesi için toplandık..",
    },
    {
      id: "172-mc-23",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." için Türkçesi hangisidir?',
      options: [
        "Boruların donduğu kadar soğuktu.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Treni yakalamak için erken ayrıldı.",
        "Ona saygım var ama katılmıyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Boruların donduğu kadar soğuktu..",
    },
    {
      id: "172-mc-24",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." için Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Herkesin duyduğu kadar yüksek konuştu.",
        "Treni yakalamak için erken ayrıldı.",
        "Ona saygım var ama katılmıyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Herkesin duyduğu kadar yüksek konuştu..",
    },
    {
      id: "172-mc-25",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — She left early in order to catch the train.",
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "172-fb-1",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-fb-2",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-fb-3",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She left early in order to catch the train.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — She left early in order to catch the train..",
    },
    {
      id: "172-fb-4",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — We met so that everyone could ask questions.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-fb-5",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — It was so cold that the _____ froze.",
      answer: "pipes",
      acceptedAnswers: ["pipes", "PIPES"],
      explanation:
        "Tam cümle: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-fb-6",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — He spoke loudly enough that _____ heard.",
      answer: "everyone",
      acceptedAnswers: ["everyone"],
      explanation:
        "Tam cümle: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "172-fb-7",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-fb-8",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-fb-9",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She left early in order to catch the train.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — She left early in order to catch the train..",
    },
    {
      id: "172-fb-10",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — We met so that everyone could ask questions.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-fb-11",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — It was so cold that the _____ froze.",
      answer: "pipes",
      acceptedAnswers: ["pipes", "PIPES"],
      explanation:
        "Tam cümle: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-fb-12",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — He spoke loudly _____ that everyone heard.",
      answer: "enough",
      acceptedAnswers: ["enough"],
      explanation:
        "Tam cümle: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "172-fb-13",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-fb-14",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-fb-15",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She left early in order to catch the train.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — She left early in order to catch the train..",
    },
    {
      id: "172-fb-16",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — We met so that everyone could ask questions.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-fb-17",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — It was so cold that the _____ froze.",
      answer: "pipes",
      acceptedAnswers: ["pipes", "PIPES"],
      explanation:
        "Tam cümle: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-fb-18",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — He spoke _____ enough that everyone heard.",
      answer: "loudly",
      acceptedAnswers: ["loudly"],
      explanation:
        "Tam cümle: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "172-fb-19",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-fb-20",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-fb-21",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She left early in order to catch the train.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — She left early in order to catch the train..",
    },
    {
      id: "172-fb-22",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — We met so that everyone could ask questions.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-fb-23",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — It was so cold that the _____ froze.",
      answer: "pipes",
      acceptedAnswers: ["pipes", "PIPES"],
      explanation:
        "Tam cümle: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-fb-24",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — He _____ loudly enough that everyone heard.",
      answer: "spoke",
      acceptedAnswers: ["spoke"],
      explanation:
        "Tam cümle: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "172-fb-25",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "172-tf-1",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "172-tf-2",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "172-tf-3",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — She left early in order to catch the train." ifadesinin Türkçesi "Treni yakalamak için erken ayrıldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni yakalamak için erken ayrıldı..",
    },
    {
      id: "172-tf-4",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin soru sorabilmesi için toplandık.".',
    },
    {
      id: "172-tf-5",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." ifadesinin Türkçesi "Boruların donduğu kadar soğuktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Boruların donduğu kadar soğuktu..",
    },
    {
      id: "172-tf-6",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin duyduğu kadar yüksek konuştu.".',
    },
    {
      id: "172-tf-7",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "172-tf-8",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "172-tf-9",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — She left early in order to catch the train." ifadesinin Türkçesi "Treni yakalamak için erken ayrıldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni yakalamak için erken ayrıldı..",
    },
    {
      id: "172-tf-10",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin soru sorabilmesi için toplandık.".',
    },
    {
      id: "172-tf-11",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." ifadesinin Türkçesi "Boruların donduğu kadar soğuktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Boruların donduğu kadar soğuktu..",
    },
    {
      id: "172-tf-12",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin duyduğu kadar yüksek konuştu.".',
    },
    {
      id: "172-tf-13",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "172-tf-14",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "172-tf-15",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — She left early in order to catch the train." ifadesinin Türkçesi "Treni yakalamak için erken ayrıldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni yakalamak için erken ayrıldı..",
    },
    {
      id: "172-tf-16",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin soru sorabilmesi için toplandık.".',
    },
    {
      id: "172-tf-17",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." ifadesinin Türkçesi "Boruların donduğu kadar soğuktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Boruların donduğu kadar soğuktu..",
    },
    {
      id: "172-tf-18",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin duyduğu kadar yüksek konuştu.".',
    },
    {
      id: "172-tf-19",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "172-tf-20",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "172-tf-21",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — She left early in order to catch the train." ifadesinin Türkçesi "Treni yakalamak için erken ayrıldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni yakalamak için erken ayrıldı..",
    },
    {
      id: "172-tf-22",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin soru sorabilmesi için toplandık.".',
    },
    {
      id: "172-tf-23",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." ifadesinin Türkçesi "Boruların donduğu kadar soğuktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Boruların donduğu kadar soğuktu..",
    },
    {
      id: "172-tf-24",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Herkesin duyduğu kadar yüksek konuştu.".',
    },
    {
      id: "172-tf-25",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
  ],
  exercisesMatching: [
    {
      id: "172-match-1",
      subtopicId: "172-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Concession — Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose — She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
      ],
    },
    {
      id: "172-match-2",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose — We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses",
          right: "Boruların donduğu kadar soğuktu.",
        },
      ],
    },
    {
      id: "172-match-3",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Purpose — She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses — It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
      ],
    },
    {
      id: "172-match-4",
      subtopicId: "172-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Purpose — We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses — He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "172-match-5",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Result Clauses — It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Concession — Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession",
          right: "Ona saygım var ama katılmıyorum.",
        },
      ],
    },
    {
      id: "172-match-6",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Result Clauses — He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose",
          right: "Treni yakalamak için erken ayrıldı.",
        },
      ],
    },
    {
      id: "172-match-7",
      subtopicId: "172-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Concession — Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose — She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
      ],
    },
    {
      id: "172-match-8",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose — We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses",
          right: "Boruların donduğu kadar soğuktu.",
        },
      ],
    },
    {
      id: "172-match-9",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Purpose — She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses — It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
      ],
    },
    {
      id: "172-match-10",
      subtopicId: "172-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Purpose — We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses — He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "172-match-11",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Result Clauses — It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Concession — Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession",
          right: "Ona saygım var ama katılmıyorum.",
        },
      ],
    },
    {
      id: "172-match-12",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Result Clauses — He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose",
          right: "Treni yakalamak için erken ayrıldı.",
        },
      ],
    },
    {
      id: "172-match-13",
      subtopicId: "172-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Concession — Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Concession",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose — She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
      ],
    },
    {
      id: "172-match-14",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Purpose",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose — We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses",
          right: "Boruların donduğu kadar soğuktu.",
        },
      ],
    },
    {
      id: "172-match-15",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Purpose — She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Purpose",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Result Clauses — It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Result Clauses",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "172-cw-1",
      subtopicId: "172-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Yorgun olmasına rağmen vardiyasını bitirdi." karşılığındaki kelime',
          answer: "CONCESSION",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Yorgun olmasına rağmen vardiyasını bitirdi." karşılığındaki kelime',
          answer: "ALTHOUGH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Yorgun olmasına rağmen vardiyasını bitirdi." karşılığındaki kelime',
          answer: "TIRED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Yorgun olmasına rağmen vardiyasını bitirdi." karşılığındaki kelime',
          answer: "FINISHED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Yorgun olmasına rağmen vardiyasını bitirdi." karşılığındaki kelime',
          answer: "SHIFT",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Ona saygım var ama katılmıyorum." karşılığındaki kelime',
          answer: "WHILE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Ona saygım var ama katılmıyorum." karşılığındaki kelime',
          answer: "RESPECT",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Ona saygım var ama katılmıyorum." karşılığındaki kelime',
          answer: "HIM",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Ona saygım var ama katılmıyorum." karşılığındaki kelime',
          answer: "DISAGREE",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Treni yakalamak için erken ayrıldı." karşılığındaki kelime',
          answer: "PURPOSE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Treni yakalamak için erken ayrıldı." karşılığındaki kelime',
          answer: "LEFT",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Treni yakalamak için erken ayrıldı." karşılığındaki kelime',
          answer: "EARLY",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Treni yakalamak için erken ayrıldı." karşılığındaki kelime',
          answer: "ORDER",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Treni yakalamak için erken ayrıldı." karşılığındaki kelime',
          answer: "CATCH",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Treni yakalamak için erken ayrıldı." karşılığındaki kelime',
          answer: "TRAIN",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "172-listen-1",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Concession — Although tired, she finished the shift.",
      answer: "Concession — Although tired, she finished the shift.",
      acceptedAnswers: [
        "Concession — Although tired, she finished the shift.",
        "Concession — Although tired, she finished the shift",
      ],
      explanation:
        "Duyulan ifade: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-listen-2",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Concession — While I respect him, I disagree.",
      answer: "Concession — While I respect him, I disagree.",
      acceptedAnswers: [
        "Concession — While I respect him, I disagree.",
        "concession — while i respect him, i disagree.",
        "Concession — While I respect him, I disagree",
      ],
      explanation:
        "Duyulan ifade: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-listen-3",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Purpose",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation: "Duyulan ifade: Purpose.",
    },
    {
      id: "172-listen-4",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Purpose — We met so that everyone could ask questions.",
      answer: "Purpose — We met so that everyone could ask questions.",
      acceptedAnswers: [
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — We met so that everyone could ask questions",
      ],
      explanation:
        "Duyulan ifade: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-listen-5",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Result Clauses — It was so cold that the pipes froze.",
      answer: "Result Clauses — It was so cold that the pipes froze.",
      acceptedAnswers: [
        "Result Clauses — It was so cold that the pipes froze.",
        "result clauses — it was so cold that the pipes froze.",
        "Result Clauses — It was so cold that the pipes froze",
      ],
      explanation:
        "Duyulan ifade: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-listen-6",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Result Clauses",
      answer: "Result Clauses",
      acceptedAnswers: ["Result Clauses"],
      explanation: "Duyulan ifade: Result Clauses.",
    },
    {
      id: "172-listen-7",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Concession — Although tired, she finished the shift.",
      answer: "Concession — Although tired, she finished the shift.",
      acceptedAnswers: [
        "Concession — Although tired, she finished the shift.",
        "Concession — Although tired, she finished the shift",
      ],
      explanation:
        "Duyulan ifade: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-listen-8",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Concession — While I respect him, I disagree.",
      answer: "Concession — While I respect him, I disagree.",
      acceptedAnswers: [
        "Concession — While I respect him, I disagree.",
        "concession — while i respect him, i disagree.",
        "Concession — While I respect him, I disagree",
      ],
      explanation:
        "Duyulan ifade: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-listen-9",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Purpose",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation: "Duyulan ifade: Purpose.",
    },
    {
      id: "172-listen-10",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Purpose — We met so that everyone could ask questions.",
      answer: "Purpose — We met so that everyone could ask questions.",
      acceptedAnswers: [
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — We met so that everyone could ask questions",
      ],
      explanation:
        "Duyulan ifade: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-listen-11",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Result Clauses — It was so cold that the pipes froze.",
      answer: "Result Clauses — It was so cold that the pipes froze.",
      acceptedAnswers: [
        "Result Clauses — It was so cold that the pipes froze.",
        "result clauses — it was so cold that the pipes froze.",
        "Result Clauses — It was so cold that the pipes froze",
      ],
      explanation:
        "Duyulan ifade: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-listen-12",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Result Clauses",
      answer: "Result Clauses",
      acceptedAnswers: ["Result Clauses"],
      explanation: "Duyulan ifade: Result Clauses.",
    },
    {
      id: "172-listen-13",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Concession — Although tired, she finished the shift.",
      answer: "Concession — Although tired, she finished the shift.",
      acceptedAnswers: [
        "Concession — Although tired, she finished the shift.",
        "Concession — Although tired, she finished the shift",
      ],
      explanation:
        "Duyulan ifade: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-listen-14",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Concession — While I respect him, I disagree.",
      answer: "Concession — While I respect him, I disagree.",
      acceptedAnswers: [
        "Concession — While I respect him, I disagree.",
        "concession — while i respect him, i disagree.",
        "Concession — While I respect him, I disagree",
      ],
      explanation:
        "Duyulan ifade: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-listen-15",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Purpose",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation: "Duyulan ifade: Purpose.",
    },
    {
      id: "172-listen-16",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Purpose — We met so that everyone could ask questions.",
      answer: "Purpose — We met so that everyone could ask questions.",
      acceptedAnswers: [
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — We met so that everyone could ask questions",
      ],
      explanation:
        "Duyulan ifade: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-listen-17",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Result Clauses — It was so cold that the pipes froze.",
      answer: "Result Clauses — It was so cold that the pipes froze.",
      acceptedAnswers: [
        "Result Clauses — It was so cold that the pipes froze.",
        "result clauses — it was so cold that the pipes froze.",
        "Result Clauses — It was so cold that the pipes froze",
      ],
      explanation:
        "Duyulan ifade: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-listen-18",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Result Clauses",
      answer: "Result Clauses",
      acceptedAnswers: ["Result Clauses"],
      explanation: "Duyulan ifade: Result Clauses.",
    },
    {
      id: "172-listen-19",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Concession — Although tired, she finished the shift.",
      answer: "Concession — Although tired, she finished the shift.",
      acceptedAnswers: [
        "Concession — Although tired, she finished the shift.",
        "Concession — Although tired, she finished the shift",
      ],
      explanation:
        "Duyulan ifade: Concession — Although tired, she finished the shift..",
    },
    {
      id: "172-listen-20",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Concession — While I respect him, I disagree.",
      answer: "Concession — While I respect him, I disagree.",
      acceptedAnswers: [
        "Concession — While I respect him, I disagree.",
        "concession — while i respect him, i disagree.",
        "Concession — While I respect him, I disagree",
      ],
      explanation:
        "Duyulan ifade: Concession — While I respect him, I disagree..",
    },
    {
      id: "172-listen-21",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Purpose",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation: "Duyulan ifade: Purpose.",
    },
    {
      id: "172-listen-22",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Purpose — We met so that everyone could ask questions.",
      answer: "Purpose — We met so that everyone could ask questions.",
      acceptedAnswers: [
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — We met so that everyone could ask questions",
      ],
      explanation:
        "Duyulan ifade: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "172-listen-23",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Result Clauses — It was so cold that the pipes froze.",
      answer: "Result Clauses — It was so cold that the pipes froze.",
      acceptedAnswers: [
        "Result Clauses — It was so cold that the pipes froze.",
        "result clauses — it was so cold that the pipes froze.",
        "Result Clauses — It was so cold that the pipes froze",
      ],
      explanation:
        "Duyulan ifade: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "172-listen-24",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Result Clauses",
      answer: "Result Clauses",
      acceptedAnswers: ["Result Clauses"],
      explanation: "Duyulan ifade: Result Clauses.",
    },
    {
      id: "172-listen-25",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Concession — Although tired, she finished the shift.",
      answer: "Concession — Although tired, she finished the shift.",
      acceptedAnswers: [
        "Concession — Although tired, she finished the shift.",
        "Concession — Although tired, she finished the shift",
      ],
      explanation:
        "Duyulan ifade: Concession — Although tired, she finished the shift..",
    },
  ],
  quiz: [
    {
      id: "quiz-172-mc-1",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin soru sorabilmesi için toplandık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Purpose — We met so that everyone could ask questions.",
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Result Clauses — It was so cold that the pipes froze.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "quiz-172-mc-2",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Boruların donduğu kadar soğuktu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Purpose — We met so that everyone could ask questions.",
        "Result Clauses — It was so cold that the pipes froze.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "quiz-172-mc-3",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin duyduğu kadar yüksek konuştu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Result Clauses — It was so cold that the pipes froze.",
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Purpose — We met so that everyone could ask questions.",
        "Concession — Although tired, she finished the shift.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "quiz-172-mc-4",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Purpose — We met so that everyone could ask questions.",
        "Concession — Although tired, she finished the shift.",
        "Result Clauses — It was so cold that the pipes froze.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
    {
      id: "quiz-172-mc-5",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Ona saygım var ama katılmıyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Concession — While I respect him, I disagree.",
        "Result Clauses — It was so cold that the pipes froze.",
        "Purpose — We met so that everyone could ask questions.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Concession — While I respect him, I disagree..",
    },
    {
      id: "quiz-172-mc-6",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Treni yakalamak için erken ayrıldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Purpose — She left early in order to catch the train.",
        "Result Clauses — He spoke loudly enough that everyone heard.",
        "Result Clauses — It was so cold that the pipes froze.",
        "Purpose — We met so that everyone could ask questions.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Purpose — She left early in order to catch the train..",
    },
    {
      id: "quiz-172-mc-7",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ne demektir?',
      options: [
        "Herkesin duyduğu kadar yüksek konuştu.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Boruların donduğu kadar soğuktu.",
        "Herkesin soru sorabilmesi için toplandık.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Herkesin soru sorabilmesi için toplandık..",
    },
    {
      id: "quiz-172-fb-1",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She left early in order to catch the train.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — She left early in order to catch the train..",
    },
    {
      id: "quiz-172-fb-2",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result _____ — It was so cold that the pipes froze.",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation:
        "Tam cümle: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "quiz-172-fb-3",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Result Clauses — He _____ loudly enough that everyone heard.",
      answer: "spoke",
      acceptedAnswers: ["spoke"],
      explanation:
        "Tam cümle: Result Clauses — He spoke loudly enough that everyone heard..",
    },
    {
      id: "quiz-172-fb-4",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "quiz-172-fb-5",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "quiz-172-fb-6",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — We met so that everyone could ask questions.",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation:
        "Tam cümle: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "quiz-172-tf-1",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — We met so that everyone could ask questions." ifadesinin Türkçesi "Herkesin soru sorabilmesi için toplandık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Herkesin soru sorabilmesi için toplandık..",
    },
    {
      id: "quiz-172-tf-2",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — It was so cold that the pipes froze." ifadesinin Türkçesi "Herkesin soru sorabilmesi için toplandık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Boruların donduğu kadar soğuktu.".',
    },
    {
      id: "quiz-172-tf-3",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Result Clauses — He spoke loudly enough that everyone heard." ifadesinin Türkçesi "Herkesin duyduğu kadar yüksek konuştu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Herkesin duyduğu kadar yüksek konuştu..",
    },
    {
      id: "quiz-172-tf-4",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Herkesin soru sorabilmesi için toplandık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olmasına rağmen vardiyasını bitirdi.".',
    },
    {
      id: "quiz-172-tf-5",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Ona saygım var ama katılmıyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ona saygım var ama katılmıyorum..",
    },
    {
      id: "quiz-172-tf-6",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Purpose — She left early in order to catch the train." ifadesinin Türkçesi "Herkesin soru sorabilmesi için toplandık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Treni yakalamak için erken ayrıldı.".',
    },
    {
      id: "quiz-172-listen-1",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Purpose — We met so that everyone could ask questions.",
      answer: "Purpose — We met so that everyone could ask questions.",
      acceptedAnswers: [
        "Purpose — We met so that everyone could ask questions.",
        "Purpose — We met so that everyone could ask questions",
      ],
      explanation:
        "Duyulan ifade: Purpose — We met so that everyone could ask questions..",
    },
    {
      id: "quiz-172-listen-2",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Result Clauses — It was so cold that the pipes froze.",
      answer: "Result Clauses — It was so cold that the pipes froze.",
      acceptedAnswers: [
        "Result Clauses — It was so cold that the pipes froze.",
        "result clauses — it was so cold that the pipes froze.",
        "Result Clauses — It was so cold that the pipes froze",
      ],
      explanation:
        "Duyulan ifade: Result Clauses — It was so cold that the pipes froze..",
    },
    {
      id: "quiz-172-listen-3",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Result Clauses",
      answer: "Result Clauses",
      acceptedAnswers: ["Result Clauses"],
      explanation: "Duyulan ifade: Result Clauses.",
    },
    {
      id: "quiz-172-listen-4",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Concession — Although tired, she finished the shift.",
      answer: "Concession — Although tired, she finished the shift.",
      acceptedAnswers: [
        "Concession — Although tired, she finished the shift.",
        "Concession — Although tired, she finished the shift",
      ],
      explanation:
        "Duyulan ifade: Concession — Although tired, she finished the shift..",
    },
    {
      id: "quiz-172-listen-5",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Concession — While I respect him, I disagree.",
      answer: "Concession — While I respect him, I disagree.",
      acceptedAnswers: [
        "Concession — While I respect him, I disagree.",
        "concession — while i respect him, i disagree.",
        "Concession — While I respect him, I disagree",
      ],
      explanation:
        "Duyulan ifade: Concession — While I respect him, I disagree..",
    },
    {
      id: "quiz-172-listen-6",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Purpose",
      answer: "Purpose",
      acceptedAnswers: ["Purpose"],
      explanation: "Duyulan ifade: Purpose.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Zarf Cümlecikleri bölümünü pekiştiren quiz. Başarılar.",
};
