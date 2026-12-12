import type { TopicContent } from "@/data/grammar/types";

export const topicContent122: TopicContent = {
  topicId: "122",
  level: "B2",
  title: "Perfect Participle Cümlecikleri",
  titleEng: "Perfect Participle Clauses",
  titleEx: "Having Done, Having Been, Perfect Participle",
  intro:
    "Bu bölümde **Perfect Participle Cümlecikleri** bölümünde **\\Having Done\\**, **\\Having Been\\**, **\\Perfect Participle\\** kullanarak yan cümlecikleri kısaltmayı ve zaman–özne ilişkisini netleştirmeyi öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "122-1",
        title: "Perfect Participle Cümlecikleri",
        titleEn: "Perfect Participle Clauses",
        paragraphs: [
          "**Perfect Participle Cümlecikleri** (Perfect Participle Clauses) B2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\Having Done\\**, **\\Having Been\\**, **\\Perfect Participle\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\Perfect Participle\\** ile eşzamanlı eylem netleşir.",
          "Perfect participle (**\\Having Done\\**, **\\Having Been\\**) önce tamamlanan eylemi ana cümleden önce gösterir; sırada önce–sonra ilişkisini Türkçe «-dıktan sonra» ile karşılaştır.",
          "Önce iki örneği sesli oku; ardından aynı **\\Having Done\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Having finished\\ the report, she sent it to her boss.",
            tr: "Raporu bitirdikten sonra patronuna gönderdi.",
            note: "önce biten eylem",
          },
          {
            en: "\\Having lived\\ abroad, he speaks fluent English.",
            tr: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
            note: "geçmiş deneyim",
          },
          {
            en: "\\Having been warned\\ twice, he finally apologised.",
            tr: "İki kez uyarıldıktan sonra sonunda özür diledi.",
            note: "pasif perfect participle",
          },
          {
            en: "\\Having signed\\ the contract, they celebrated.",
            tr: "Sözleşmeyi imzaladıktan sonra kutladılar.",
            note: "perfect participle clause",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "122-mc-1",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
        "Having signed the contract, they celebrated.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-mc-2",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having lived abroad, he speaks fluent English.",
        "Having been warned twice, he finally apologised.",
        "Having signed the contract, they celebrated.",
        "Having finished the report, she sent it to her boss.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-mc-3",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"İki kez uyarıldıktan sonra sonunda özür diledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "Having lived abroad, he speaks fluent English.",
        "Having signed the contract, they celebrated.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-mc-4",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmeyi imzaladıktan sonra kutladılar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
        "Having signed the contract, they celebrated.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Having signed the contract, they celebrated..",
    },
    {
      id: "122-mc-5",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having finished the report, she sent it to her boss." ne demektir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-mc-6",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having lived abroad, he speaks fluent English." ne demektir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur..",
    },
    {
      id: "122-mc-7",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having been warned twice, he finally apologised." ne demektir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-mc-8",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having signed the contract, they celebrated." ne demektir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Sözleşmeyi imzaladıktan sonra kutladılar..",
    },
    {
      id: "122-mc-9",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." için doğru İngilizce hangisi?',
      options: [
        "Having lived abroad, he speaks fluent English.",
        "Having been warned twice, he finally apologised.",
        "Having signed the contract, they celebrated.",
        "Having finished the report, she sent it to her boss.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-mc-10",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." için doğru İngilizce hangisi?',
      options: [
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
        "Having signed the contract, they celebrated.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-mc-11",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"İki kez uyarıldıktan sonra sonunda özür diledi." için doğru İngilizce hangisi?',
      options: [
        "Having signed the contract, they celebrated.",
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-mc-12",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmeyi imzaladıktan sonra kutladılar." için doğru İngilizce hangisi?',
      options: [
        "Having been warned twice, he finally apologised.",
        "Having signed the contract, they celebrated.",
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Having signed the contract, they celebrated..",
    },
    {
      id: "122-mc-13",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having finished the report, she sent it to her boss." için Türkçesi hangisidir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-mc-14",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having lived abroad, he speaks fluent English." için Türkçesi hangisidir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur..",
    },
    {
      id: "122-mc-15",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having been warned twice, he finally apologised." için Türkçesi hangisidir?',
      options: [
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-mc-16",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having signed the contract, they celebrated." için Türkçesi hangisidir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sözleşmeyi imzaladıktan sonra kutladılar..",
    },
    {
      id: "122-mc-17",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "Having signed the contract, they celebrated.",
        "Having been warned twice, he finally apologised.",
        "Having lived abroad, he speaks fluent English.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-mc-18",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having signed the contract, they celebrated.",
        "Having finished the report, she sent it to her boss.",
        "Having lived abroad, he speaks fluent English.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-mc-19",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"İki kez uyarıldıktan sonra sonunda özür diledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having been warned twice, he finally apologised.",
        "Having signed the contract, they celebrated.",
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-mc-20",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmeyi imzaladıktan sonra kutladılar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
        "Having signed the contract, they celebrated.",
        "Having lived abroad, he speaks fluent English.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Having signed the contract, they celebrated..",
    },
    {
      id: "122-mc-21",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having finished the report, she sent it to her boss." ne demektir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-mc-22",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having lived abroad, he speaks fluent English." ne demektir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur..",
    },
    {
      id: "122-mc-23",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having been warned twice, he finally apologised." ne demektir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-mc-24",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having signed the contract, they celebrated." ne demektir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Sözleşmeyi imzaladıktan sonra kutladılar..",
    },
    {
      id: "122-mc-25",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." için doğru İngilizce hangisi?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "Having lived abroad, he speaks fluent English.",
        "Having signed the contract, they celebrated.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having finished the report, she sent it to her boss..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "122-fb-1",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ finished the report, she sent it to her boss.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-fb-2",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having _____ abroad, he speaks fluent English.",
      answer: "lived",
      acceptedAnswers: ["lived", "LIVED"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-fb-3",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having been _____ twice, he finally apologised.",
      answer: "warned",
      acceptedAnswers: ["warned"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-fb-4",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having signed the contract, they _____.",
      answer: "celebrated",
      acceptedAnswers: ["celebrated"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "122-fb-5",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having finished the report, she sent it to her _____.",
      answer: "boss",
      acceptedAnswers: ["boss"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-fb-6",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having lived abroad, he speaks fluent _____.",
      answer: "English",
      acceptedAnswers: ["English", "ENGLISH"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-fb-7",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ been warned twice, he finally apologised.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-fb-8",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having signed the contract, they _____.",
      answer: "celebrated",
      acceptedAnswers: ["celebrated"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "122-fb-9",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having finished the report, she _____ it to her boss.",
      answer: "sent",
      acceptedAnswers: ["sent"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-fb-10",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having lived abroad, he _____ fluent English.",
      answer: "speaks",
      acceptedAnswers: ["speaks"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-fb-11",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having been warned twice, he _____ apologised.",
      answer: "finally",
      acceptedAnswers: ["finally", "FINALLY"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-fb-12",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having signed the contract, they _____.",
      answer: "celebrated",
      acceptedAnswers: ["celebrated"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "122-fb-13",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having finished the _____, she sent it to her boss.",
      answer: "report",
      acceptedAnswers: ["report"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-fb-14",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having _____ abroad, he speaks fluent English.",
      answer: "lived",
      acceptedAnswers: ["lived", "LIVED"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-fb-15",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having been _____ twice, he finally apologised.",
      answer: "warned",
      acceptedAnswers: ["warned"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-fb-16",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having signed the contract, they _____.",
      answer: "celebrated",
      acceptedAnswers: ["celebrated"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "122-fb-17",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having _____ the report, she sent it to her boss.",
      answer: "finished",
      acceptedAnswers: ["finished", "FINISHED"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-fb-18",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having lived abroad, he speaks fluent _____.",
      answer: "English",
      acceptedAnswers: ["English", "ENGLISH"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-fb-19",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ been warned twice, he finally apologised.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-fb-20",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having signed the contract, they _____.",
      answer: "celebrated",
      acceptedAnswers: ["celebrated"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "122-fb-21",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ finished the report, she sent it to her boss.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-fb-22",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having lived abroad, he _____ fluent English.",
      answer: "speaks",
      acceptedAnswers: ["speaks"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-fb-23",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having been warned twice, he _____ apologised.",
      answer: "finally",
      acceptedAnswers: ["finally", "FINALLY"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-fb-24",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having signed the contract, they _____.",
      answer: "celebrated",
      acceptedAnswers: ["celebrated"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "122-fb-25",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having finished the report, she sent it to her _____.",
      answer: "boss",
      acceptedAnswers: ["boss"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "122-tf-1",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-tf-2",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
    },
    {
      id: "122-tf-3",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "İki kez uyarıldıktan sonra sonunda özür diledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-tf-4",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sözleşmeyi imzaladıktan sonra kutladılar.".',
    },
    {
      id: "122-tf-5",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-tf-6",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
    },
    {
      id: "122-tf-7",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "İki kez uyarıldıktan sonra sonunda özür diledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-tf-8",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sözleşmeyi imzaladıktan sonra kutladılar.".',
    },
    {
      id: "122-tf-9",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-tf-10",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
    },
    {
      id: "122-tf-11",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "İki kez uyarıldıktan sonra sonunda özür diledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-tf-12",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sözleşmeyi imzaladıktan sonra kutladılar.".',
    },
    {
      id: "122-tf-13",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-tf-14",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
    },
    {
      id: "122-tf-15",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "İki kez uyarıldıktan sonra sonunda özür diledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-tf-16",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sözleşmeyi imzaladıktan sonra kutladılar.".',
    },
    {
      id: "122-tf-17",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-tf-18",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
    },
    {
      id: "122-tf-19",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "İki kez uyarıldıktan sonra sonunda özür diledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-tf-20",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sözleşmeyi imzaladıktan sonra kutladılar.".',
    },
    {
      id: "122-tf-21",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "122-tf-22",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
    },
    {
      id: "122-tf-23",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "İki kez uyarıldıktan sonra sonunda özür diledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İki kez uyarıldıktan sonra sonunda özür diledi..",
    },
    {
      id: "122-tf-24",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sözleşmeyi imzaladıktan sonra kutladılar.".',
    },
    {
      id: "122-tf-25",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Raporu bitirdikten sonra patronuna gönderdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Raporu bitirdikten sonra patronuna gönderdi..",
    },
  ],
  exercisesMatching: [
    {
      id: "122-match-1",
      subtopicId: "122-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
      ],
    },
    {
      id: "122-match-2",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
      ],
    },
    {
      id: "122-match-3",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
      ],
    },
    {
      id: "122-match-4",
      subtopicId: "122-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
      ],
    },
    {
      id: "122-match-5",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
      ],
    },
    {
      id: "122-match-6",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
      ],
    },
    {
      id: "122-match-7",
      subtopicId: "122-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
      ],
    },
    {
      id: "122-match-8",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
      ],
    },
    {
      id: "122-match-9",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
      ],
    },
    {
      id: "122-match-10",
      subtopicId: "122-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
      ],
    },
    {
      id: "122-match-11",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
      ],
    },
    {
      id: "122-match-12",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
      ],
    },
    {
      id: "122-match-13",
      subtopicId: "122-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
      ],
    },
    {
      id: "122-match-14",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having been warned",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
      ],
    },
    {
      id: "122-match-15",
      subtopicId: "122-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having signed",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having lived",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "122-cw-1",
      subtopicId: "122-1",
      type: "crossword",
      rows: 15,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Raporu bitirdikten sonra patronuna gönderdi." karşılığındaki kelime',
          answer: "HAVING",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Raporu bitirdikten sonra patronuna gönderdi." karşılığındaki kelime',
          answer: "FINISHED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Raporu bitirdikten sonra patronuna gönderdi." karşılığındaki kelime',
          answer: "REPORT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Raporu bitirdikten sonra patronuna gönderdi." karşılığındaki kelime',
          answer: "SENT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Raporu bitirdikten sonra patronuna gönderdi." karşılığındaki kelime',
          answer: "BOSS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Raporu bitirdikten sonra patronuna gönderdi." karşılığındaki kelime',
          answer: "HAVINGFINISHED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." karşılığındaki kelime',
          answer: "LIVED",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." karşılığındaki kelime',
          answer: "ABROAD",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." karşılığındaki kelime',
          answer: "SPEAKS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." karşılığındaki kelime',
          answer: "FLUENT",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." karşılığındaki kelime',
          answer: "ENGLISH",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." karşılığındaki kelime',
          answer: "HAVINGLIVED",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"İki kez uyarıldıktan sonra sonunda özür diledi." karşılığındaki kelime',
          answer: "BEEN",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"İki kez uyarıldıktan sonra sonunda özür diledi." karşılığındaki kelime',
          answer: "WARNED",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"İki kez uyarıldıktan sonra sonunda özür diledi." karşılığındaki kelime',
          answer: "TWICE",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "122-listen-1",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        "Duyulan ifade: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-listen-2",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having lived abroad, he speaks fluent English.",
      answer: "Having lived abroad, he speaks fluent English.",
      acceptedAnswers: [
        "Having lived abroad, he speaks fluent English.",
        "Having lived abroad, he speaks fluent English",
      ],
      explanation:
        "Duyulan ifade: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-listen-3",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having been warned",
      answer: "Having been warned",
      acceptedAnswers: ["Having been warned"],
      explanation: "Duyulan ifade: Having been warned.",
    },
    {
      id: "122-listen-4",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        "Duyulan ifade: Having signed the contract, they celebrated..",
    },
    {
      id: "122-listen-5",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        "Duyulan ifade: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-listen-6",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having lived",
      answer: "Having lived",
      acceptedAnswers: ["Having lived"],
      explanation: "Duyulan ifade: Having lived.",
    },
    {
      id: "122-listen-7",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having been warned twice, he finally apologised.",
      answer: "Having been warned twice, he finally apologised.",
      acceptedAnswers: [
        "Having been warned twice, he finally apologised.",
        "Having been warned twice, he finally apologised",
      ],
      explanation:
        "Duyulan ifade: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-listen-8",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        "Duyulan ifade: Having signed the contract, they celebrated..",
    },
    {
      id: "122-listen-9",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having finished",
      answer: "Having finished",
      acceptedAnswers: ["Having finished"],
      explanation: "Duyulan ifade: Having finished.",
    },
    {
      id: "122-listen-10",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having lived abroad, he speaks fluent English.",
      answer: "Having lived abroad, he speaks fluent English.",
      acceptedAnswers: [
        "Having lived abroad, he speaks fluent English.",
        "Having lived abroad, he speaks fluent English",
      ],
      explanation:
        "Duyulan ifade: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-listen-11",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having been warned twice, he finally apologised.",
      answer: "Having been warned twice, he finally apologised.",
      acceptedAnswers: [
        "Having been warned twice, he finally apologised.",
        "Having been warned twice, he finally apologised",
      ],
      explanation:
        "Duyulan ifade: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-listen-12",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having signed",
      answer: "Having signed",
      acceptedAnswers: ["Having signed"],
      explanation: "Duyulan ifade: Having signed.",
    },
    {
      id: "122-listen-13",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        "Duyulan ifade: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-listen-14",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having lived abroad, he speaks fluent English.",
      answer: "Having lived abroad, he speaks fluent English.",
      acceptedAnswers: [
        "Having lived abroad, he speaks fluent English.",
        "Having lived abroad, he speaks fluent English",
      ],
      explanation:
        "Duyulan ifade: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-listen-15",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having been warned",
      answer: "Having been warned",
      acceptedAnswers: ["Having been warned"],
      explanation: "Duyulan ifade: Having been warned.",
    },
    {
      id: "122-listen-16",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        "Duyulan ifade: Having signed the contract, they celebrated..",
    },
    {
      id: "122-listen-17",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        "Duyulan ifade: Having finished the report, she sent it to her boss..",
    },
    {
      id: "122-listen-18",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having lived",
      answer: "Having lived",
      acceptedAnswers: ["Having lived"],
      explanation: "Duyulan ifade: Having lived.",
    },
    {
      id: "122-listen-19",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having been warned twice, he finally apologised.",
      answer: "Having been warned twice, he finally apologised.",
      acceptedAnswers: [
        "Having been warned twice, he finally apologised.",
        "Having been warned twice, he finally apologised",
      ],
      explanation:
        "Duyulan ifade: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-listen-20",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        "Duyulan ifade: Having signed the contract, they celebrated..",
    },
    {
      id: "122-listen-21",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having finished",
      answer: "Having finished",
      acceptedAnswers: ["Having finished"],
      explanation: "Duyulan ifade: Having finished.",
    },
    {
      id: "122-listen-22",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having lived abroad, he speaks fluent English.",
      answer: "Having lived abroad, he speaks fluent English.",
      acceptedAnswers: [
        "Having lived abroad, he speaks fluent English.",
        "Having lived abroad, he speaks fluent English",
      ],
      explanation:
        "Duyulan ifade: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "122-listen-23",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having been warned twice, he finally apologised.",
      answer: "Having been warned twice, he finally apologised.",
      acceptedAnswers: [
        "Having been warned twice, he finally apologised.",
        "Having been warned twice, he finally apologised",
      ],
      explanation:
        "Duyulan ifade: Having been warned twice, he finally apologised..",
    },
    {
      id: "122-listen-24",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having signed",
      answer: "Having signed",
      acceptedAnswers: ["Having signed"],
      explanation: "Duyulan ifade: Having signed.",
    },
    {
      id: "122-listen-25",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        "Duyulan ifade: Having finished the report, she sent it to her boss..",
    },
  ],
  quiz: [
    {
      id: "quiz-122-mc-1",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmeyi imzaladıktan sonra kutladılar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having signed the contract, they celebrated.",
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having signed the contract, they celebrated..",
    },
    {
      id: "quiz-122-mc-2",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "Having lived abroad, he speaks fluent English.",
        "Having signed the contract, they celebrated.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Having finished the report, she sent it to her boss..",
    },
    {
      id: "quiz-122-mc-3",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
        "Having lived abroad, he speaks fluent English.",
        "Having signed the contract, they celebrated.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "quiz-122-mc-4",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"İki kez uyarıldıktan sonra sonunda özür diledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Having signed the contract, they celebrated.",
        "Having lived abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Having been warned twice, he finally apologised..",
    },
    {
      id: "quiz-122-mc-5",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having signed the contract, they celebrated." ne demektir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sözleşmeyi imzaladıktan sonra kutladılar..",
    },
    {
      id: "quiz-122-mc-6",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having finished the report, she sent it to her boss." ne demektir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Raporu bitirdikten sonra patronuna gönderdi..",
    },
    {
      id: "quiz-122-mc-7",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt: '"Having lived abroad, he speaks fluent English." ne demektir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur..",
    },
    {
      id: "quiz-122-fb-1",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ signed the contract, they celebrated.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "quiz-122-fb-2",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having _____ the report, she sent it to her boss.",
      answer: "finished",
      acceptedAnswers: ["finished", "FINISHED"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "quiz-122-fb-3",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having lived _____, he speaks fluent English.",
      answer: "abroad",
      acceptedAnswers: ["abroad"],
      explanation: "Tam cümle: Having lived abroad, he speaks fluent English..",
    },
    {
      id: "quiz-122-fb-4",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Having been warned _____, he finally apologised.",
      answer: "twice",
      acceptedAnswers: ["twice", "TWICE"],
      explanation:
        "Tam cümle: Having been warned twice, he finally apologised..",
    },
    {
      id: "quiz-122-fb-5",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ signed the contract, they celebrated.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation: "Tam cümle: Having signed the contract, they celebrated..",
    },
    {
      id: "quiz-122-fb-6",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ finished the report, she sent it to her boss.",
      answer: "Having",
      acceptedAnswers: ["Having", "HAVING"],
      explanation:
        "Tam cümle: Having finished the report, she sent it to her boss..",
    },
    {
      id: "quiz-122-tf-1",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Sözleşmeyi imzaladıktan sonra kutladılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmeyi imzaladıktan sonra kutladılar..",
    },
    {
      id: "quiz-122-tf-2",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Sözleşmeyi imzaladıktan sonra kutladılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Raporu bitirdikten sonra patronuna gönderdi.".',
    },
    {
      id: "quiz-122-tf-3",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur..",
    },
    {
      id: "quiz-122-tf-4",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi "Sözleşmeyi imzaladıktan sonra kutladılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İki kez uyarıldıktan sonra sonunda özür diledi.".',
    },
    {
      id: "quiz-122-tf-5",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi "Sözleşmeyi imzaladıktan sonra kutladılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmeyi imzaladıktan sonra kutladılar..",
    },
    {
      id: "quiz-122-tf-6",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi "Sözleşmeyi imzaladıktan sonra kutladılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Raporu bitirdikten sonra patronuna gönderdi.".',
    },
    {
      id: "quiz-122-listen-1",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        "Duyulan ifade: Having signed the contract, they celebrated..",
    },
    {
      id: "quiz-122-listen-2",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        "Duyulan ifade: Having finished the report, she sent it to her boss..",
    },
    {
      id: "quiz-122-listen-3",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having lived",
      answer: "Having lived",
      acceptedAnswers: ["Having lived"],
      explanation: "Duyulan ifade: Having lived.",
    },
    {
      id: "quiz-122-listen-4",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Having been warned twice, he finally apologised.",
      answer: "Having been warned twice, he finally apologised.",
      acceptedAnswers: [
        "Having been warned twice, he finally apologised.",
        "Having been warned twice, he finally apologised",
      ],
      explanation:
        "Duyulan ifade: Having been warned twice, he finally apologised..",
    },
    {
      id: "quiz-122-listen-5",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        "Duyulan ifade: Having signed the contract, they celebrated..",
    },
    {
      id: "quiz-122-listen-6",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Having finished",
      answer: "Having finished",
      acceptedAnswers: ["Having finished"],
      explanation: "Duyulan ifade: Having finished.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Perfect Participle Cümlecikleri bölümünü pekiştiren quiz. Başarılar.",
};
