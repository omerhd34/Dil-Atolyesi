import type { TopicContent } from "@/data/grammar/types";

export const topicContent87: TopicContent = {
  topicId: "87",
  level: "B1",
  title: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
  titleEng: "Non-Defining Relative Clauses",
  titleEx: "Commas, Who, Which, Non-Defining",
  intro:
    "Bu bölümde **virgüllü**, ismi değiştirmeyen **tanımlayıcı olmayan ilgi cümleciklerini** öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "87-1",
        title: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
        titleEn: "Non-Defining Relative Clauses",
        paragraphs: [
          "Ek bilgi verir; ismi zaten bellidir, virgül zorunludur: **\\My brother, who lives in İzmir, is visiting.\\**",
          "Tanımlayıcı olmayanda **\\that\\** kullanılmaz; **\\who\\** / **\\which\\** tercih edilir.",
          "Tüm cümle ilgi cümleciği olabilir: **\\He passed the exam, which surprised everyone.\\**",
          "Aile üyesi veya şehir hakkında virgüllü ek bilgi içeren bir cümle yaz.",
        ],
        examplesTitle: "Tanımlayıcı olmayan ilgi",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "My sister, \\who is a nurse\\, works nights.",
            tr: "Hemşire olan kız kardeşim gece çalışıyor.",
            note: "virgül + who",
          },
          {
            en: "London, \\which\\ I love, is expensive.",
            tr: "Sevdiğim Londra pahalı.",
            note: "which",
          },
          {
            en: "He failed the test, \\which\\ was a shock.",
            tr: "Sınavı kaldı; bu şoktu.",
            note: "tüm cümle",
          },
          {
            en: "Our teacher, \\who\\ is very patient, helped us.",
            tr: "Çok sabırlı öğretmenimiz bize yardım etti.",
            note: "ek bilgi",
          },
          {
            en: "The Eiffel Tower, \\which\\ is in Paris, is famous.",
            tr: "Paris'teki Eyfel Kulesi ünlüdür.",
            note: "tekil isim",
          },
          {
            en: "She bought a new phone, \\which\\ \\cost\\ a lot.",
            tr: "Pahalıya mal olan yeni bir telefon aldı.",
            note: "which + fiil",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "87-mc-1",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Hemşire olan kız kardeşim gece çalışıyor." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "London, which I love, is expensive.",
        "My sister, who is a nurse, works nights.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-mc-2",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Sevdiğim Londra pahalı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "He failed the test, which was a shock.",
        "London, which I love, is expensive.",
        "My sister, who is a nurse, works nights.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: London, which I love, is expensive..",
    },
    {
      id: "87-mc-3",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Sınavı kaldı; bu şoktu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "My sister, who is a nurse, works nights.",
        "London, which I love, is expensive.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: He failed the test, which was a shock..",
    },
    {
      id: "87-mc-4",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Çok sabırlı öğretmenimiz bize yardım etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "London, which I love, is expensive.",
        "He failed the test, which was a shock.",
        "My sister, who is a nurse, works nights.",
        "Our teacher, who is very patient, helped us.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-mc-5",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Paris\'teki Eyfel Kulesi ünlüdür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "London, which I love, is expensive.",
        "My sister, who is a nurse, works nights.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-mc-6",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıya mal olan yeni bir telefon aldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "My sister, who is a nurse, works nights.",
        "He failed the test, which was a shock.",
        "She bought a new phone, which cost a lot.",
        "London, which I love, is expensive.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: She bought a new phone, which cost a lot..",
    },
    {
      id: "87-mc-7",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"My sister, who is a nurse, works nights." ne demektir?',
      options: [
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
        "Sevdiğim Londra pahalı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Hemşire olan kız kardeşim gece çalışıyor..",
    },
    {
      id: "87-mc-8",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"London, which I love, is expensive." ne demektir?',
      options: [
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
        "Sevdiğim Londra pahalı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sevdiğim Londra pahalı..",
    },
    {
      id: "87-mc-9",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"He failed the test, which was a shock." ne demektir?',
      options: [
        "Sevdiğim Londra pahalı.",
        "Sınavı kaldı; bu şoktu.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Çok sabırlı öğretmenimiz bize yardım etti.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Sınavı kaldı; bu şoktu..",
    },
    {
      id: "87-mc-10",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Our teacher, who is very patient, helped us." ne demektir?',
      options: [
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Sevdiğim Londra pahalı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Çok sabırlı öğretmenimiz bize yardım etti..",
    },
    {
      id: "87-mc-11",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"The Eiffel Tower, which is in Paris, is famous." ne demektir?',
      options: [
        "Paris'teki Eyfel Kulesi ünlüdür.",
        "Sınavı kaldı; bu şoktu.",
        "Sevdiğim Londra pahalı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Paris'teki Eyfel Kulesi ünlüdür..",
    },
    {
      id: "87-mc-12",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"She bought a new phone, which cost a lot." ne demektir?',
      options: [
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
        "Pahalıya mal olan yeni bir telefon aldı.",
        "Sevdiğim Londra pahalı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Pahalıya mal olan yeni bir telefon aldı..",
    },
    {
      id: "87-mc-13",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Hemşire olan kız kardeşim gece çalışıyor." için doğru İngilizce hangisi?',
      options: [
        "My sister, who is a nurse, works nights.",
        "He failed the test, which was a shock.",
        "London, which I love, is expensive.",
        "Our teacher, who is very patient, helped us.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-mc-14",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Sevdiğim Londra pahalı." için doğru İngilizce hangisi?',
      options: [
        "He failed the test, which was a shock.",
        "Our teacher, who is very patient, helped us.",
        "My sister, who is a nurse, works nights.",
        "London, which I love, is expensive.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: London, which I love, is expensive..",
    },
    {
      id: "87-mc-15",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Sınavı kaldı; bu şoktu." için doğru İngilizce hangisi?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "London, which I love, is expensive.",
        "My sister, who is a nurse, works nights.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: He failed the test, which was a shock..",
    },
    {
      id: "87-mc-16",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Çok sabırlı öğretmenimiz bize yardım etti." için doğru İngilizce hangisi?',
      options: [
        "He failed the test, which was a shock.",
        "Our teacher, who is very patient, helped us.",
        "London, which I love, is expensive.",
        "My sister, who is a nurse, works nights.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-mc-17",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Paris\'teki Eyfel Kulesi ünlüdür." için doğru İngilizce hangisi?',
      options: [
        "London, which I love, is expensive.",
        "My sister, who is a nurse, works nights.",
        "The Eiffel Tower, which is in Paris, is famous.",
        "He failed the test, which was a shock.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-mc-18",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıya mal olan yeni bir telefon aldı." için doğru İngilizce hangisi?',
      options: [
        "London, which I love, is expensive.",
        "He failed the test, which was a shock.",
        "My sister, who is a nurse, works nights.",
        "She bought a new phone, which cost a lot.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She bought a new phone, which cost a lot..",
    },
    {
      id: "87-mc-19",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"My sister, who is a nurse, works nights." için Türkçesi hangisidir?',
      options: [
        "Sınavı kaldı; bu şoktu.",
        "Sevdiğim Londra pahalı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Çok sabırlı öğretmenimiz bize yardım etti.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Hemşire olan kız kardeşim gece çalışıyor..",
    },
    {
      id: "87-mc-20",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"London, which I love, is expensive." için Türkçesi hangisidir?',
      options: [
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
        "Sevdiğim Londra pahalı.",
        "Çok sabırlı öğretmenimiz bize yardım etti.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sevdiğim Londra pahalı..",
    },
    {
      id: "87-mc-21",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"He failed the test, which was a shock." için Türkçesi hangisidir?',
      options: [
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Sevdiğim Londra pahalı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sınavı kaldı; bu şoktu..",
    },
    {
      id: "87-mc-22",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Our teacher, who is very patient, helped us." için Türkçesi hangisidir?',
      options: [
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sevdiğim Londra pahalı.",
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Sınavı kaldı; bu şoktu.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Çok sabırlı öğretmenimiz bize yardım etti..",
    },
    {
      id: "87-mc-23",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." için Türkçesi hangisidir?',
      options: [
        "Sınavı kaldı; bu şoktu.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Paris'teki Eyfel Kulesi ünlüdür.",
        "Sevdiğim Londra pahalı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Paris'teki Eyfel Kulesi ünlüdür..",
    },
    {
      id: "87-mc-24",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"She bought a new phone, which cost a lot." için Türkçesi hangisidir?',
      options: [
        "Pahalıya mal olan yeni bir telefon aldı.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Sınavı kaldı; bu şoktu.",
        "Sevdiğim Londra pahalı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Pahalıya mal olan yeni bir telefon aldı..",
    },
    {
      id: "87-mc-25",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Hemşire olan kız kardeşim gece çalışıyor." ifadesinin İngilizcesi hangisidir?',
      options: [
        "He failed the test, which was a shock.",
        "My sister, who is a nurse, works nights.",
        "Our teacher, who is very patient, helped us.",
        "London, which I love, is expensive.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: My sister, who is a nurse, works nights..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "87-fb-1",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My _____, who is a nurse, works nights.",
      answer: "sister",
      acceptedAnswers: ["sister", "SISTER"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-fb-2",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: London, which I _____, is expensive.",
      answer: "love",
      acceptedAnswers: ["love"],
      explanation: "Tam cümle: London, which I love, is expensive..",
    },
    {
      id: "87-fb-3",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He failed the test, which was a _____.",
      answer: "shock",
      acceptedAnswers: ["shock"],
      explanation: "Tam cümle: He failed the test, which was a shock..",
    },
    {
      id: "87-fb-4",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Our teacher, who is very patient, _____ us.",
      answer: "helped",
      acceptedAnswers: ["helped"],
      explanation: "Tam cümle: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-fb-5",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She bought a new phone, which cost a _____.",
      answer: "lot",
      acceptedAnswers: ["lot"],
      explanation: "Tam cümle: She bought a new phone, which cost a lot..",
    },
    {
      id: "87-fb-6",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He passed the _____, which surprised everyone.",
      answer: "exam",
      acceptedAnswers: ["exam"],
      explanation: "Tam cümle: He passed the exam, which surprised everyone..",
    },
    {
      id: "87-fb-7",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My sister, who is a nurse, _____ nights.",
      answer: "works",
      acceptedAnswers: ["works"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-fb-8",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He failed the _____, which was a shock.",
      answer: "test",
      acceptedAnswers: ["test"],
      explanation: "Tam cümle: He failed the test, which was a shock..",
    },
    {
      id: "87-fb-9",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The _____ Tower, which is in Paris, is famous.",
      answer: "Eiffel",
      acceptedAnswers: ["Eiffel", "EIFFEL"],
      explanation:
        "Tam cümle: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-fb-10",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Our teacher, who is very patient, helped _____.",
      answer: "us",
      acceptedAnswers: ["us"],
      explanation: "Tam cümle: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-fb-11",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He passed the exam, which _____ everyone.",
      answer: "surprised",
      acceptedAnswers: ["surprised", "SURPRISED"],
      explanation: "Tam cümle: He passed the exam, which surprised everyone..",
    },
    {
      id: "87-fb-12",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: London, which I love, is _____.",
      answer: "expensive",
      acceptedAnswers: ["expensive", "EXPENSIVE"],
      explanation: "Tam cümle: London, which I love, is expensive..",
    },
    {
      id: "87-fb-13",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My _____, who is a nurse, works nights.",
      answer: "sister",
      acceptedAnswers: ["sister", "SISTER"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-fb-14",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The Eiffel _____, which is in Paris, is famous.",
      answer: "Tower",
      acceptedAnswers: ["Tower"],
      explanation:
        "Tam cümle: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-fb-15",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She bought a new phone, which cost a _____.",
      answer: "lot",
      acceptedAnswers: ["lot"],
      explanation: "Tam cümle: She bought a new phone, which cost a lot..",
    },
    {
      id: "87-fb-16",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Our _____, who is very patient, helped us.",
      answer: "teacher",
      acceptedAnswers: ["teacher"],
      explanation: "Tam cümle: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-fb-17",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: London, which I _____, is expensive.",
      answer: "love",
      acceptedAnswers: ["love"],
      explanation: "Tam cümle: London, which I love, is expensive..",
    },
    {
      id: "87-fb-18",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He failed the test, which was a _____.",
      answer: "shock",
      acceptedAnswers: ["shock"],
      explanation: "Tam cümle: He failed the test, which was a shock..",
    },
    {
      id: "87-fb-19",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My sister, who is a nurse, _____ nights.",
      answer: "works",
      acceptedAnswers: ["works"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-fb-20",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She bought a new phone, which cost a _____.",
      answer: "lot",
      acceptedAnswers: ["lot"],
      explanation: "Tam cümle: She bought a new phone, which cost a lot..",
    },
    {
      id: "87-fb-21",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He _____ the exam, which surprised everyone.",
      answer: "passed",
      acceptedAnswers: ["passed"],
      explanation: "Tam cümle: He passed the exam, which surprised everyone..",
    },
    {
      id: "87-fb-22",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Our teacher, who is _____ patient, helped us.",
      answer: "very",
      acceptedAnswers: ["very"],
      explanation: "Tam cümle: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-fb-23",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He failed the _____, which was a shock.",
      answer: "test",
      acceptedAnswers: ["test"],
      explanation: "Tam cümle: He failed the test, which was a shock..",
    },
    {
      id: "87-fb-24",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The Eiffel Tower, which is in Paris, is _____.",
      answer: "famous",
      acceptedAnswers: ["famous"],
      explanation:
        "Tam cümle: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-fb-25",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My _____, who is a nurse, works nights.",
      answer: "sister",
      acceptedAnswers: ["sister", "SISTER"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "87-tf-1",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hemşire olan kız kardeşim gece çalışıyor..",
    },
    {
      id: "87-tf-2",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, which I love, is expensive." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sevdiğim Londra pahalı.".',
    },
    {
      id: "87-tf-3",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, which was a shock." ifadesinin Türkçesi "Sınavı kaldı; bu şoktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sınavı kaldı; bu şoktu..",
    },
    {
      id: "87-tf-4",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, who is very patient, helped us." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Çok sabırlı öğretmenimiz bize yardım etti.".',
    },
    {
      id: "87-tf-5",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." ifadesinin Türkçesi "Paris\'teki Eyfel Kulesi ünlüdür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Paris'teki Eyfel Kulesi ünlüdür..",
    },
    {
      id: "87-tf-6",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, which cost a lot." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Pahalıya mal olan yeni bir telefon aldı.".',
    },
    {
      id: "87-tf-7",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hemşire olan kız kardeşim gece çalışıyor..",
    },
    {
      id: "87-tf-8",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, which I love, is expensive." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sevdiğim Londra pahalı.".',
    },
    {
      id: "87-tf-9",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, which was a shock." ifadesinin Türkçesi "Sınavı kaldı; bu şoktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sınavı kaldı; bu şoktu..",
    },
    {
      id: "87-tf-10",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, who is very patient, helped us." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Çok sabırlı öğretmenimiz bize yardım etti.".',
    },
    {
      id: "87-tf-11",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." ifadesinin Türkçesi "Paris\'teki Eyfel Kulesi ünlüdür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Paris'teki Eyfel Kulesi ünlüdür..",
    },
    {
      id: "87-tf-12",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, which cost a lot." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Pahalıya mal olan yeni bir telefon aldı.".',
    },
    {
      id: "87-tf-13",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hemşire olan kız kardeşim gece çalışıyor..",
    },
    {
      id: "87-tf-14",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, which I love, is expensive." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sevdiğim Londra pahalı.".',
    },
    {
      id: "87-tf-15",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, which was a shock." ifadesinin Türkçesi "Sınavı kaldı; bu şoktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sınavı kaldı; bu şoktu..",
    },
    {
      id: "87-tf-16",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, who is very patient, helped us." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Çok sabırlı öğretmenimiz bize yardım etti.".',
    },
    {
      id: "87-tf-17",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." ifadesinin Türkçesi "Paris\'teki Eyfel Kulesi ünlüdür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Paris'teki Eyfel Kulesi ünlüdür..",
    },
    {
      id: "87-tf-18",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, which cost a lot." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Pahalıya mal olan yeni bir telefon aldı.".',
    },
    {
      id: "87-tf-19",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hemşire olan kız kardeşim gece çalışıyor..",
    },
    {
      id: "87-tf-20",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, which I love, is expensive." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sevdiğim Londra pahalı.".',
    },
    {
      id: "87-tf-21",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, which was a shock." ifadesinin Türkçesi "Sınavı kaldı; bu şoktu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sınavı kaldı; bu şoktu..",
    },
    {
      id: "87-tf-22",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, who is very patient, helped us." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Çok sabırlı öğretmenimiz bize yardım etti.".',
    },
    {
      id: "87-tf-23",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." ifadesinin Türkçesi "Paris\'teki Eyfel Kulesi ünlüdür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Paris'teki Eyfel Kulesi ünlüdür..",
    },
    {
      id: "87-tf-24",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, which cost a lot." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Pahalıya mal olan yeni bir telefon aldı.".',
    },
    {
      id: "87-tf-25",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi "Hemşire olan kız kardeşim gece çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hemşire olan kız kardeşim gece çalışıyor..",
    },
  ],
  exercisesMatching: [
    {
      id: "87-match-1",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "which",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-2",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "which",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-3",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "which",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
      ],
    },
    {
      id: "87-match-4",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "which",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-5",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "which",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-6",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "which",
          right: "Sınavı kaldı; bu şoktu.",
        },
      ],
    },
    {
      id: "87-match-7",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "which",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-8",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "which",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-9",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "which",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
      ],
    },
    {
      id: "87-match-10",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "which",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-11",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "which",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-12",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She bought a new phone, which cost a lot.",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "which",
          right: "Sınavı kaldı; bu şoktu.",
        },
      ],
    },
    {
      id: "87-match-13",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My sister, who is a nurse, works nights.",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
        {
          left: "which",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
      ],
    },
    {
      id: "87-match-14",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "London, which I love, is expensive.",
          right: "Sevdiğim Londra pahalı.",
        },
        {
          left: "which",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "Our teacher, who is very patient, helped us.",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "who is a nurse",
          right: "Hemşire olan kız kardeşim gece çalışıyor.",
        },
      ],
    },
    {
      id: "87-match-15",
      subtopicId: "87-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He failed the test, which was a shock.",
          right: "Sınavı kaldı; bu şoktu.",
        },
        {
          left: "who",
          right: "Çok sabırlı öğretmenimiz bize yardım etti.",
        },
        {
          left: "The Eiffel Tower, which is in Paris, is famous.",
          right: "Paris'teki Eyfel Kulesi ünlüdür.",
        },
        {
          left: "which",
          right: "Pahalıya mal olan yeni bir telefon aldı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "87-cw-1",
      subtopicId: "87-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Hemşire olan kız kardeşim gece çalışıyor." karşılığındaki kelime',
          answer: "SISTER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Hemşire olan kız kardeşim gece çalışıyor." karşılığındaki kelime',
          answer: "NURSE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Hemşire olan kız kardeşim gece çalışıyor." karşılığındaki kelime',
          answer: "WORKS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Hemşire olan kız kardeşim gece çalışıyor." karşılığındaki kelime',
          answer: "NIGHTS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Hemşire olan kız kardeşim gece çalışıyor." karşılığındaki kelime',
          answer: "WHOISANURSE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Sevdiğim Londra pahalı." karşılığındaki kelime',
          answer: "LONDON",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Sevdiğim Londra pahalı." karşılığındaki kelime',
          answer: "LOVE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Sevdiğim Londra pahalı." karşılığındaki kelime',
          answer: "EXPENSIVE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Sınavı kaldı; bu şoktu." karşılığındaki kelime',
          answer: "FAILED",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Sınavı kaldı; bu şoktu." karşılığındaki kelime',
          answer: "TEST",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Sınavı kaldı; bu şoktu." karşılığındaki kelime',
          answer: "SHOCK",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Çok sabırlı öğretmenimiz bize yardım etti." karşılığındaki kelime',
          answer: "TEACHER",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Çok sabırlı öğretmenimiz bize yardım etti." karşılığındaki kelime',
          answer: "VERY",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Çok sabırlı öğretmenimiz bize yardım etti." karşılığındaki kelime',
          answer: "PATIENT",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Çok sabırlı öğretmenimiz bize yardım etti." karşılığındaki kelime',
          answer: "HELPED",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "87-listen-1",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation: "Duyulan ifade: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-listen-2",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "London, which I love, is expensive.",
      answer: "London, which I love, is expensive.",
      acceptedAnswers: [
        "London, which I love, is expensive.",
        "london, which i love, is expensive.",
        "London, which I love, is expensive",
      ],
      explanation: "Duyulan ifade: London, which I love, is expensive..",
    },
    {
      id: "87-listen-3",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-4",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Our teacher, who is very patient, helped us.",
      answer: "Our teacher, who is very patient, helped us.",
      acceptedAnswers: [
        "Our teacher, who is very patient, helped us.",
        "Our teacher, who is very patient, helped us",
      ],
      explanation:
        "Duyulan ifade: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-listen-5",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
      answer: "The Eiffel Tower, which is in Paris, is famous.",
      acceptedAnswers: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower, which is in Paris, is famous",
      ],
      explanation:
        "Duyulan ifade: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-listen-6",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-7",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation: "Duyulan ifade: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-listen-8",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "London, which I love, is expensive.",
      answer: "London, which I love, is expensive.",
      acceptedAnswers: [
        "London, which I love, is expensive.",
        "london, which i love, is expensive.",
        "London, which I love, is expensive",
      ],
      explanation: "Duyulan ifade: London, which I love, is expensive..",
    },
    {
      id: "87-listen-9",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-10",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Our teacher, who is very patient, helped us.",
      answer: "Our teacher, who is very patient, helped us.",
      acceptedAnswers: [
        "Our teacher, who is very patient, helped us.",
        "Our teacher, who is very patient, helped us",
      ],
      explanation:
        "Duyulan ifade: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-listen-11",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
      answer: "The Eiffel Tower, which is in Paris, is famous.",
      acceptedAnswers: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower, which is in Paris, is famous",
      ],
      explanation:
        "Duyulan ifade: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-listen-12",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-13",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation: "Duyulan ifade: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-listen-14",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "London, which I love, is expensive.",
      answer: "London, which I love, is expensive.",
      acceptedAnswers: [
        "London, which I love, is expensive.",
        "london, which i love, is expensive.",
        "London, which I love, is expensive",
      ],
      explanation: "Duyulan ifade: London, which I love, is expensive..",
    },
    {
      id: "87-listen-15",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-16",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Our teacher, who is very patient, helped us.",
      answer: "Our teacher, who is very patient, helped us.",
      acceptedAnswers: [
        "Our teacher, who is very patient, helped us.",
        "Our teacher, who is very patient, helped us",
      ],
      explanation:
        "Duyulan ifade: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-listen-17",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
      answer: "The Eiffel Tower, which is in Paris, is famous.",
      acceptedAnswers: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower, which is in Paris, is famous",
      ],
      explanation:
        "Duyulan ifade: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-listen-18",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-19",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation: "Duyulan ifade: My sister, who is a nurse, works nights..",
    },
    {
      id: "87-listen-20",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "London, which I love, is expensive.",
      answer: "London, which I love, is expensive.",
      acceptedAnswers: [
        "London, which I love, is expensive.",
        "london, which i love, is expensive.",
        "London, which I love, is expensive",
      ],
      explanation: "Duyulan ifade: London, which I love, is expensive..",
    },
    {
      id: "87-listen-21",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-22",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Our teacher, who is very patient, helped us.",
      answer: "Our teacher, who is very patient, helped us.",
      acceptedAnswers: [
        "Our teacher, who is very patient, helped us.",
        "Our teacher, who is very patient, helped us",
      ],
      explanation:
        "Duyulan ifade: Our teacher, who is very patient, helped us..",
    },
    {
      id: "87-listen-23",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
      answer: "The Eiffel Tower, which is in Paris, is famous.",
      acceptedAnswers: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower, which is in Paris, is famous",
      ],
      explanation:
        "Duyulan ifade: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "87-listen-24",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "87-listen-25",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation: "Duyulan ifade: My sister, who is a nurse, works nights..",
    },
  ],
  quiz: [
    {
      id: "quiz-87-mc-1",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Çok sabırlı öğretmenimiz bize yardım etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "She bought a new phone, which cost a lot.",
        "The Eiffel Tower, which is in Paris, is famous.",
        "My sister, who is a nurse, works nights.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Our teacher, who is very patient, helped us..",
    },
    {
      id: "quiz-87-mc-2",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Paris\'teki Eyfel Kulesi ünlüdür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "She bought a new phone, which cost a lot.",
        "The Eiffel Tower, which is in Paris, is famous.",
        "My sister, who is a nurse, works nights.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "quiz-87-mc-3",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıya mal olan yeni bir telefon aldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "My sister, who is a nurse, works nights.",
        "Our teacher, who is very patient, helped us.",
        "She bought a new phone, which cost a lot.",
        "The Eiffel Tower, which is in Paris, is famous.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: She bought a new phone, which cost a lot..",
    },
    {
      id: "quiz-87-mc-4",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Hemşire olan kız kardeşim gece çalışıyor." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She bought a new phone, which cost a lot.",
        "My sister, who is a nurse, works nights.",
        "The Eiffel Tower, which is in Paris, is famous.",
        "Our teacher, who is very patient, helped us.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: My sister, who is a nurse, works nights..",
    },
    {
      id: "quiz-87-mc-5",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Sevdiğim Londra pahalı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "Our teacher, who is very patient, helped us.",
        "London, which I love, is expensive.",
        "She bought a new phone, which cost a lot.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: London, which I love, is expensive..",
    },
    {
      id: "quiz-87-mc-6",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Sınavı kaldı; bu şoktu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Our teacher, who is very patient, helped us.",
        "She bought a new phone, which cost a lot.",
        "He failed the test, which was a shock.",
        "The Eiffel Tower, which is in Paris, is famous.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: He failed the test, which was a shock..",
    },
    {
      id: "quiz-87-mc-7",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt: '"Our teacher, who is very patient, helped us." ne demektir?',
      options: [
        "Çok sabırlı öğretmenimiz bize yardım etti.",
        "Hemşire olan kız kardeşim gece çalışıyor.",
        "Pahalıya mal olan yeni bir telefon aldı.",
        "Paris'teki Eyfel Kulesi ünlüdür.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Çok sabırlı öğretmenimiz bize yardım etti..",
    },
    {
      id: "quiz-87-fb-1",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My _____, who is a nurse, works nights.",
      answer: "sister",
      acceptedAnswers: ["sister", "SISTER"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
    {
      id: "quiz-87-fb-2",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: London, which I _____, is expensive.",
      answer: "love",
      acceptedAnswers: ["love"],
      explanation: "Tam cümle: London, which I love, is expensive..",
    },
    {
      id: "quiz-87-fb-3",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He failed the test, which was a _____.",
      answer: "shock",
      acceptedAnswers: ["shock"],
      explanation: "Tam cümle: He failed the test, which was a shock..",
    },
    {
      id: "quiz-87-fb-4",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: My sister, who is a nurse, works _____.",
      answer: "nights",
      acceptedAnswers: ["nights", "NIGHTS"],
      explanation: "Tam cümle: My sister, who is a nurse, works nights..",
    },
    {
      id: "quiz-87-fb-5",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She bought a new phone, which cost a _____.",
      answer: "lot",
      acceptedAnswers: ["lot"],
      explanation: "Tam cümle: She bought a new phone, which cost a lot..",
    },
    {
      id: "quiz-87-fb-6",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: He passed the _____, which surprised everyone.",
      answer: "exam",
      acceptedAnswers: ["exam"],
      explanation: "Tam cümle: He passed the exam, which surprised everyone..",
    },
    {
      id: "quiz-87-tf-1",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Our teacher, who is very patient, helped us." ifadesinin Türkçesi "Çok sabırlı öğretmenimiz bize yardım etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Çok sabırlı öğretmenimiz bize yardım etti..",
    },
    {
      id: "quiz-87-tf-2",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"The Eiffel Tower, which is in Paris, is famous." ifadesinin Türkçesi "Çok sabırlı öğretmenimiz bize yardım etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Paris\'teki Eyfel Kulesi ünlüdür.".',
    },
    {
      id: "quiz-87-tf-3",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"She bought a new phone, which cost a lot." ifadesinin Türkçesi "Pahalıya mal olan yeni bir telefon aldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Pahalıya mal olan yeni bir telefon aldı..",
    },
    {
      id: "quiz-87-tf-4",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"My sister, who is a nurse, works nights." ifadesinin Türkçesi "Çok sabırlı öğretmenimiz bize yardım etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hemşire olan kız kardeşim gece çalışıyor.".',
    },
    {
      id: "quiz-87-tf-5",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"London, which I love, is expensive." ifadesinin Türkçesi "Sevdiğim Londra pahalı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sevdiğim Londra pahalı..",
    },
    {
      id: "quiz-87-tf-6",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"He failed the test, which was a shock." ifadesinin Türkçesi "Çok sabırlı öğretmenimiz bize yardım etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sınavı kaldı; bu şoktu.".',
    },
    {
      id: "quiz-87-listen-1",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Our teacher, who is very patient, helped us.",
      answer: "Our teacher, who is very patient, helped us.",
      acceptedAnswers: [
        "Our teacher, who is very patient, helped us.",
        "Our teacher, who is very patient, helped us",
      ],
      explanation:
        "Duyulan ifade: Our teacher, who is very patient, helped us..",
    },
    {
      id: "quiz-87-listen-2",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "The Eiffel Tower, which is in Paris, is famous.",
      answer: "The Eiffel Tower, which is in Paris, is famous.",
      acceptedAnswers: [
        "The Eiffel Tower, which is in Paris, is famous.",
        "The Eiffel Tower, which is in Paris, is famous",
      ],
      explanation:
        "Duyulan ifade: The Eiffel Tower, which is in Paris, is famous..",
    },
    {
      id: "quiz-87-listen-3",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
    {
      id: "quiz-87-listen-4",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "My sister, who is a nurse, works nights.",
      answer: "My sister, who is a nurse, works nights.",
      acceptedAnswers: [
        "My sister, who is a nurse, works nights.",
        "My sister, who is a nurse, works nights",
      ],
      explanation: "Duyulan ifade: My sister, who is a nurse, works nights..",
    },
    {
      id: "quiz-87-listen-5",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "London, which I love, is expensive.",
      answer: "London, which I love, is expensive.",
      acceptedAnswers: [
        "London, which I love, is expensive.",
        "london, which i love, is expensive.",
        "London, which I love, is expensive",
      ],
      explanation: "Duyulan ifade: London, which I love, is expensive..",
    },
    {
      id: "quiz-87-listen-6",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "which",
      answer: "which",
      acceptedAnswers: ["which"],
      explanation: "Duyulan ifade: which.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Tanımlayıcı Olmayan İlgi Cümlecikleri bölümünü pekiştiren quiz. Başarılar.",
};
