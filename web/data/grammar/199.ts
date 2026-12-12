import type { TopicContent } from "@/data/grammar/types";

export const topicContent199: TopicContent = {
  topicId: "199",
  level: "C2",
  title: "Anlam Belirsizliği ve Giderilmesi",
  titleEng: "Ambiguity and Disambiguation",
  titleEx: "Ambiguity, Disambiguation, Scope",
  intro:
    "Bu bölümde **Anlam Belirsizliği ve Giderilmesi** bölümünde **\\Ambiguity\\**, **\\Disambiguation\\**, **\\Scope\\** kullanarak bağlama göre anlam ve üslup seçimini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "199-1",
        title: "Anlam Belirsizliği ve Giderilmesi",
        titleEn: "Ambiguity and Disambiguation",
        paragraphs: [
          "**Anlam Belirsizliği ve Giderilmesi** ****\\Ambiguity\\**, **\\Disambiguation\\**, **\\Scope\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Ambiguity\\**, birinde **\\Scope\\** farkını hissettir.",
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
            en: "\\Ambiguity\\ in headlines causes funny mistakes.",
            tr: "Başlıklardaki belirsizlik komik hatalara yol açar.",
            note: "Ambiguity",
          },
          {
            en: "Remove \\ambiguity\\ with one clear referent.",
            tr: "Belirsizliği tek net referansla gider.",
            note: "Ambiguity",
          },
          {
            en: "\\Disambiguation\\ often needs extra context.",
            tr: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
            note: "Disambiguation",
          },
          {
            en: "A comma can aid \\disambiguation\\.",
            tr: "Virgül anlamı netleştirmeye yardım eder.",
            note: "Disambiguation",
          },
          {
            en: "\\Scope\\ of negation changes the whole meaning.",
            tr: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
            note: "Scope",
          },
          {
            en: "Only sometimes has narrow \\scope\\.",
            tr: "Only bazen dar kapsama sahiptir.",
            note: "Scope",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "199-mc-1",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Başlıklardaki belirsizlik komik hatalara yol açar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Disambiguation often needs extra context.",
        "A comma can aid disambiguation.",
        "Ambiguity in headlines causes funny mistakes.",
        "Remove ambiguity with one clear referent.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-mc-2",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Belirsizliği tek net referansla gider." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Disambiguation often needs extra context.",
        "Ambiguity in headlines causes funny mistakes.",
        "A comma can aid disambiguation.",
        "Remove ambiguity with one clear referent.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-mc-3",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlamı netleştirmek çoğu zaman ek bağlam ister." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Disambiguation often needs extra context.",
        "Ambiguity in headlines causes funny mistakes.",
        "Remove ambiguity with one clear referent.",
        "A comma can aid disambiguation.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Disambiguation often needs extra context..",
    },
    {
      id: "199-mc-4",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Virgül anlamı netleştirmeye yardım eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Disambiguation often needs extra context.",
        "A comma can aid disambiguation.",
        "Ambiguity in headlines causes funny mistakes.",
        "Remove ambiguity with one clear referent.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: A comma can aid disambiguation..",
    },
    {
      id: "199-mc-5",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Olumsuzluğun kapsamı tüm anlamı değiştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Remove ambiguity with one clear referent.",
        "Ambiguity in headlines causes funny mistakes.",
        "Disambiguation often needs extra context.",
        "Scope of negation changes the whole meaning.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-mc-6",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Only bazen dar kapsama sahiptir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ambiguity in headlines causes funny mistakes.",
        "Disambiguation often needs extra context.",
        "Remove ambiguity with one clear referent.",
        "Only sometimes has narrow scope.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Only sometimes has narrow scope..",
    },
    {
      id: "199-mc-7",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"Ambiguity in headlines causes funny mistakes." ne demektir?',
      options: [
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Virgül anlamı netleştirmeye yardım eder.",
        "Belirsizliği tek net referansla gider.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
    {
      id: "199-mc-8",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"Remove ambiguity with one clear referent." ne demektir?',
      options: [
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Belirsizliği tek net referansla gider.",
        "Virgül anlamı netleştirmeye yardım eder.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Belirsizliği tek net referansla gider..",
    },
    {
      id: "199-mc-9",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"Disambiguation often needs extra context." ne demektir?',
      options: [
        "Belirsizliği tek net referansla gider.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Virgül anlamı netleştirmeye yardım eder.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Anlamı netleştirmek çoğu zaman ek bağlam ister..",
    },
    {
      id: "199-mc-10",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"A comma can aid disambiguation." ne demektir?',
      options: [
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Virgül anlamı netleştirmeye yardım eder.",
        "Belirsizliği tek net referansla gider.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Virgül anlamı netleştirmeye yardım eder..",
    },
    {
      id: "199-mc-11",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"Scope of negation changes the whole meaning." ne demektir?',
      options: [
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Belirsizliği tek net referansla gider.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Olumsuzluğun kapsamı tüm anlamı değiştirir..",
    },
    {
      id: "199-mc-12",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"Only sometimes has narrow scope." ne demektir?',
      options: [
        "Belirsizliği tek net referansla gider.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Only bazen dar kapsama sahiptir.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Only bazen dar kapsama sahiptir..",
    },
    {
      id: "199-mc-13",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Başlıklardaki belirsizlik komik hatalara yol açar." için doğru İngilizce hangisi?',
      options: [
        "A comma can aid disambiguation.",
        "Ambiguity in headlines causes funny mistakes.",
        "Remove ambiguity with one clear referent.",
        "Disambiguation often needs extra context.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-mc-14",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Belirsizliği tek net referansla gider." için doğru İngilizce hangisi?',
      options: [
        "Remove ambiguity with one clear referent.",
        "Disambiguation often needs extra context.",
        "Ambiguity in headlines causes funny mistakes.",
        "A comma can aid disambiguation.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-mc-15",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlamı netleştirmek çoğu zaman ek bağlam ister." için doğru İngilizce hangisi?',
      options: [
        "Ambiguity in headlines causes funny mistakes.",
        "A comma can aid disambiguation.",
        "Remove ambiguity with one clear referent.",
        "Disambiguation often needs extra context.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Disambiguation often needs extra context..",
    },
    {
      id: "199-mc-16",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Virgül anlamı netleştirmeye yardım eder." için doğru İngilizce hangisi?',
      options: [
        "A comma can aid disambiguation.",
        "Disambiguation often needs extra context.",
        "Remove ambiguity with one clear referent.",
        "Ambiguity in headlines causes funny mistakes.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: A comma can aid disambiguation..",
    },
    {
      id: "199-mc-17",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Olumsuzluğun kapsamı tüm anlamı değiştirir." için doğru İngilizce hangisi?',
      options: [
        "Ambiguity in headlines causes funny mistakes.",
        "Disambiguation often needs extra context.",
        "Scope of negation changes the whole meaning.",
        "Remove ambiguity with one clear referent.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-mc-18",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Only bazen dar kapsama sahiptir." için doğru İngilizce hangisi?',
      options: [
        "Only sometimes has narrow scope.",
        "Disambiguation often needs extra context.",
        "Ambiguity in headlines causes funny mistakes.",
        "Remove ambiguity with one clear referent.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Only sometimes has narrow scope..",
    },
    {
      id: "199-mc-19",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." için Türkçesi hangisidir?',
      options: [
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Belirsizliği tek net referansla gider.",
        "Virgül anlamı netleştirmeye yardım eder.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
    {
      id: "199-mc-20",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Remove ambiguity with one clear referent." için Türkçesi hangisidir?',
      options: [
        "Virgül anlamı netleştirmeye yardım eder.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Belirsizliği tek net referansla gider.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Belirsizliği tek net referansla gider..",
    },
    {
      id: "199-mc-21",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Disambiguation often needs extra context." için Türkçesi hangisidir?',
      options: [
        "Virgül anlamı netleştirmeye yardım eder.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Belirsizliği tek net referansla gider.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Anlamı netleştirmek çoğu zaman ek bağlam ister..",
    },
    {
      id: "199-mc-22",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"A comma can aid disambiguation." için Türkçesi hangisidir?',
      options: [
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Belirsizliği tek net referansla gider.",
        "Virgül anlamı netleştirmeye yardım eder.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Virgül anlamı netleştirmeye yardım eder..",
    },
    {
      id: "199-mc-23",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Scope of negation changes the whole meaning." için Türkçesi hangisidir?',
      options: [
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Belirsizliği tek net referansla gider.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Olumsuzluğun kapsamı tüm anlamı değiştirir..",
    },
    {
      id: "199-mc-24",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"Only sometimes has narrow scope." için Türkçesi hangisidir?',
      options: [
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Only bazen dar kapsama sahiptir.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Belirsizliği tek net referansla gider.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Only bazen dar kapsama sahiptir..",
    },
    {
      id: "199-mc-25",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Başlıklardaki belirsizlik komik hatalara yol açar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Disambiguation often needs extra context.",
        "A comma can aid disambiguation.",
        "Ambiguity in headlines causes funny mistakes.",
        "Remove ambiguity with one clear referent.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Ambiguity in headlines causes funny mistakes..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "199-fb-1",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in headlines causes funny mistakes.",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-fb-2",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Remove _____ with one clear referent.",
      answer: "ambiguity",
      acceptedAnswers: ["ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-fb-3",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ often needs extra context.",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: Disambiguation often needs extra context..",
    },
    {
      id: "199-fb-4",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: A comma can aid _____.",
      answer: "disambiguation",
      acceptedAnswers: ["disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: A comma can aid disambiguation..",
    },
    {
      id: "199-fb-5",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ of negation changes the whole meaning.",
      answer: "Scope",
      acceptedAnswers: ["Scope"],
      explanation: "Tam cümle: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-fb-6",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Only sometimes has narrow _____.",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Tam cümle: Only sometimes has narrow scope..",
    },
    {
      id: "199-fb-7",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in headlines causes funny mistakes.",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-fb-8",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Remove _____ with one clear referent.",
      answer: "ambiguity",
      acceptedAnswers: ["ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-fb-9",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ often needs extra context.",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: Disambiguation often needs extra context..",
    },
    {
      id: "199-fb-10",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: A comma can aid _____.",
      answer: "disambiguation",
      acceptedAnswers: ["disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: A comma can aid disambiguation..",
    },
    {
      id: "199-fb-11",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ of negation changes the whole meaning.",
      answer: "Scope",
      acceptedAnswers: ["Scope"],
      explanation: "Tam cümle: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-fb-12",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Only sometimes has narrow _____.",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Tam cümle: Only sometimes has narrow scope..",
    },
    {
      id: "199-fb-13",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in headlines causes funny mistakes.",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-fb-14",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Remove _____ with one clear referent.",
      answer: "ambiguity",
      acceptedAnswers: ["ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-fb-15",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ often needs extra context.",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: Disambiguation often needs extra context..",
    },
    {
      id: "199-fb-16",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: A comma can aid _____.",
      answer: "disambiguation",
      acceptedAnswers: ["disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: A comma can aid disambiguation..",
    },
    {
      id: "199-fb-17",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ of negation changes the whole meaning.",
      answer: "Scope",
      acceptedAnswers: ["Scope"],
      explanation: "Tam cümle: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-fb-18",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Only sometimes has narrow _____.",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Tam cümle: Only sometimes has narrow scope..",
    },
    {
      id: "199-fb-19",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in headlines causes funny mistakes.",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-fb-20",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Remove _____ with one clear referent.",
      answer: "ambiguity",
      acceptedAnswers: ["ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-fb-21",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ often needs extra context.",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: Disambiguation often needs extra context..",
    },
    {
      id: "199-fb-22",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: A comma can aid _____.",
      answer: "disambiguation",
      acceptedAnswers: ["disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: A comma can aid disambiguation..",
    },
    {
      id: "199-fb-23",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ of negation changes the whole meaning.",
      answer: "Scope",
      acceptedAnswers: ["Scope"],
      explanation: "Tam cümle: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-fb-24",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Only sometimes has narrow _____.",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Tam cümle: Only sometimes has narrow scope..",
    },
    {
      id: "199-fb-25",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in headlines causes funny mistakes.",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Ambiguity in headlines causes funny mistakes..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "199-tf-1",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
    {
      id: "199-tf-2",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Remove ambiguity with one clear referent." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belirsizliği tek net referansla gider.".',
    },
    {
      id: "199-tf-3",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Disambiguation often needs extra context." ifadesinin Türkçesi "Anlamı netleştirmek çoğu zaman ek bağlam ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Anlamı netleştirmek çoğu zaman ek bağlam ister..",
    },
    {
      id: "199-tf-4",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"A comma can aid disambiguation." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Virgül anlamı netleştirmeye yardım eder.".',
    },
    {
      id: "199-tf-5",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Scope of negation changes the whole meaning." ifadesinin Türkçesi "Olumsuzluğun kapsamı tüm anlamı değiştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Olumsuzluğun kapsamı tüm anlamı değiştirir..",
    },
    {
      id: "199-tf-6",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Only sometimes has narrow scope." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Only bazen dar kapsama sahiptir.".',
    },
    {
      id: "199-tf-7",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
    {
      id: "199-tf-8",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Remove ambiguity with one clear referent." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belirsizliği tek net referansla gider.".',
    },
    {
      id: "199-tf-9",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Disambiguation often needs extra context." ifadesinin Türkçesi "Anlamı netleştirmek çoğu zaman ek bağlam ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Anlamı netleştirmek çoğu zaman ek bağlam ister..",
    },
    {
      id: "199-tf-10",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"A comma can aid disambiguation." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Virgül anlamı netleştirmeye yardım eder.".',
    },
    {
      id: "199-tf-11",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Scope of negation changes the whole meaning." ifadesinin Türkçesi "Olumsuzluğun kapsamı tüm anlamı değiştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Olumsuzluğun kapsamı tüm anlamı değiştirir..",
    },
    {
      id: "199-tf-12",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Only sometimes has narrow scope." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Only bazen dar kapsama sahiptir.".',
    },
    {
      id: "199-tf-13",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
    {
      id: "199-tf-14",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Remove ambiguity with one clear referent." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belirsizliği tek net referansla gider.".',
    },
    {
      id: "199-tf-15",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Disambiguation often needs extra context." ifadesinin Türkçesi "Anlamı netleştirmek çoğu zaman ek bağlam ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Anlamı netleştirmek çoğu zaman ek bağlam ister..",
    },
    {
      id: "199-tf-16",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"A comma can aid disambiguation." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Virgül anlamı netleştirmeye yardım eder.".',
    },
    {
      id: "199-tf-17",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Scope of negation changes the whole meaning." ifadesinin Türkçesi "Olumsuzluğun kapsamı tüm anlamı değiştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Olumsuzluğun kapsamı tüm anlamı değiştirir..",
    },
    {
      id: "199-tf-18",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Only sometimes has narrow scope." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Only bazen dar kapsama sahiptir.".',
    },
    {
      id: "199-tf-19",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
    {
      id: "199-tf-20",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Remove ambiguity with one clear referent." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belirsizliği tek net referansla gider.".',
    },
    {
      id: "199-tf-21",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Disambiguation often needs extra context." ifadesinin Türkçesi "Anlamı netleştirmek çoğu zaman ek bağlam ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Anlamı netleştirmek çoğu zaman ek bağlam ister..",
    },
    {
      id: "199-tf-22",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"A comma can aid disambiguation." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Virgül anlamı netleştirmeye yardım eder.".',
    },
    {
      id: "199-tf-23",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Scope of negation changes the whole meaning." ifadesinin Türkçesi "Olumsuzluğun kapsamı tüm anlamı değiştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Olumsuzluğun kapsamı tüm anlamı değiştirir..",
    },
    {
      id: "199-tf-24",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Only sometimes has narrow scope." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Only bazen dar kapsama sahiptir.".',
    },
    {
      id: "199-tf-25",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi "Başlıklardaki belirsizlik komik hatalara yol açar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Başlıklardaki belirsizlik komik hatalara yol açar..",
    },
  ],
  exercisesMatching: [
    {
      id: "199-match-1",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "ambiguity",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "disambiguation",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
    {
      id: "199-match-2",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
      ],
    },
    {
      id: "199-match-3",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "disambiguation",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "scope",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
    {
      id: "199-match-4",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
      ],
    },
    {
      id: "199-match-5",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "scope",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "ambiguity",
          right: "Belirsizliği tek net referansla gider.",
        },
      ],
    },
    {
      id: "199-match-6",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
      ],
    },
    {
      id: "199-match-7",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "ambiguity",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "disambiguation",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
    {
      id: "199-match-8",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
      ],
    },
    {
      id: "199-match-9",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "disambiguation",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "scope",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
    {
      id: "199-match-10",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
      ],
    },
    {
      id: "199-match-11",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "scope",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "ambiguity",
          right: "Belirsizliği tek net referansla gider.",
        },
      ],
    },
    {
      id: "199-match-12",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
      ],
    },
    {
      id: "199-match-13",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "ambiguity",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "disambiguation",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
    {
      id: "199-match-14",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Disambiguation",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
      ],
    },
    {
      id: "199-match-15",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "disambiguation",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "scope",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "199-cw-1",
      subtopicId: "199-1",
      type: "crossword",
      rows: 15,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Başlıklardaki belirsizlik komik hatalara yol açar." karşılığındaki kelime',
          answer: "AMBIGUITY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Başlıklardaki belirsizlik komik hatalara yol açar." karşılığındaki kelime',
          answer: "HEADLINES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Başlıklardaki belirsizlik komik hatalara yol açar." karşılığındaki kelime',
          answer: "CAUSES",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Başlıklardaki belirsizlik komik hatalara yol açar." karşılığındaki kelime',
          answer: "FUNNY",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Başlıklardaki belirsizlik komik hatalara yol açar." karşılığındaki kelime',
          answer: "MISTAKES",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Belirsizliği tek net referansla gider." karşılığındaki kelime',
          answer: "REMOVE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Belirsizliği tek net referansla gider." karşılığındaki kelime',
          answer: "ONE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Belirsizliği tek net referansla gider." karşılığındaki kelime',
          answer: "CLEAR",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Belirsizliği tek net referansla gider." karşılığındaki kelime',
          answer: "REFERENT",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Anlamı netleştirmek çoğu zaman ek bağlam ister." karşılığındaki kelime',
          answer: "DISAMBIGUATION",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Anlamı netleştirmek çoğu zaman ek bağlam ister." karşılığındaki kelime',
          answer: "OFTEN",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Anlamı netleştirmek çoğu zaman ek bağlam ister." karşılığındaki kelime',
          answer: "NEEDS",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Anlamı netleştirmek çoğu zaman ek bağlam ister." karşılığındaki kelime',
          answer: "EXTRA",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Anlamı netleştirmek çoğu zaman ek bağlam ister." karşılığındaki kelime',
          answer: "CONTEXT",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Virgül anlamı netleştirmeye yardım eder." karşılığındaki kelime',
          answer: "COMMA",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "199-listen-1",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        "Duyulan ifade: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-listen-2",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Remove ambiguity with one clear referent.",
      answer: "Remove ambiguity with one clear referent.",
      acceptedAnswers: [
        "Remove ambiguity with one clear referent.",
        "Remove ambiguity with one clear referent",
      ],
      explanation: "Duyulan ifade: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-listen-3",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Disambiguation",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation"],
      explanation: "Duyulan ifade: Disambiguation.",
    },
    {
      id: "199-listen-4",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "A comma can aid disambiguation.",
      answer: "A comma can aid disambiguation.",
      acceptedAnswers: [
        "A comma can aid disambiguation.",
        "A comma can aid disambiguation",
      ],
      explanation: "Duyulan ifade: A comma can aid disambiguation..",
    },
    {
      id: "199-listen-5",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Scope of negation changes the whole meaning.",
      answer: "Scope of negation changes the whole meaning.",
      acceptedAnswers: [
        "Scope of negation changes the whole meaning.",
        "Scope of negation changes the whole meaning",
      ],
      explanation:
        "Duyulan ifade: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-listen-6",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "scope",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Duyulan ifade: scope.",
    },
    {
      id: "199-listen-7",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        "Duyulan ifade: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-listen-8",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Remove ambiguity with one clear referent.",
      answer: "Remove ambiguity with one clear referent.",
      acceptedAnswers: [
        "Remove ambiguity with one clear referent.",
        "Remove ambiguity with one clear referent",
      ],
      explanation: "Duyulan ifade: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-listen-9",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Disambiguation",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation"],
      explanation: "Duyulan ifade: Disambiguation.",
    },
    {
      id: "199-listen-10",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "A comma can aid disambiguation.",
      answer: "A comma can aid disambiguation.",
      acceptedAnswers: [
        "A comma can aid disambiguation.",
        "A comma can aid disambiguation",
      ],
      explanation: "Duyulan ifade: A comma can aid disambiguation..",
    },
    {
      id: "199-listen-11",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Scope of negation changes the whole meaning.",
      answer: "Scope of negation changes the whole meaning.",
      acceptedAnswers: [
        "Scope of negation changes the whole meaning.",
        "Scope of negation changes the whole meaning",
      ],
      explanation:
        "Duyulan ifade: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-listen-12",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "scope",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Duyulan ifade: scope.",
    },
    {
      id: "199-listen-13",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        "Duyulan ifade: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-listen-14",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Remove ambiguity with one clear referent.",
      answer: "Remove ambiguity with one clear referent.",
      acceptedAnswers: [
        "Remove ambiguity with one clear referent.",
        "Remove ambiguity with one clear referent",
      ],
      explanation: "Duyulan ifade: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-listen-15",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Disambiguation",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation"],
      explanation: "Duyulan ifade: Disambiguation.",
    },
    {
      id: "199-listen-16",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "A comma can aid disambiguation.",
      answer: "A comma can aid disambiguation.",
      acceptedAnswers: [
        "A comma can aid disambiguation.",
        "A comma can aid disambiguation",
      ],
      explanation: "Duyulan ifade: A comma can aid disambiguation..",
    },
    {
      id: "199-listen-17",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Scope of negation changes the whole meaning.",
      answer: "Scope of negation changes the whole meaning.",
      acceptedAnswers: [
        "Scope of negation changes the whole meaning.",
        "Scope of negation changes the whole meaning",
      ],
      explanation:
        "Duyulan ifade: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-listen-18",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "scope",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Duyulan ifade: scope.",
    },
    {
      id: "199-listen-19",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        "Duyulan ifade: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "199-listen-20",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Remove ambiguity with one clear referent.",
      answer: "Remove ambiguity with one clear referent.",
      acceptedAnswers: [
        "Remove ambiguity with one clear referent.",
        "Remove ambiguity with one clear referent",
      ],
      explanation: "Duyulan ifade: Remove ambiguity with one clear referent..",
    },
    {
      id: "199-listen-21",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Disambiguation",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation"],
      explanation: "Duyulan ifade: Disambiguation.",
    },
    {
      id: "199-listen-22",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "A comma can aid disambiguation.",
      answer: "A comma can aid disambiguation.",
      acceptedAnswers: [
        "A comma can aid disambiguation.",
        "A comma can aid disambiguation",
      ],
      explanation: "Duyulan ifade: A comma can aid disambiguation..",
    },
    {
      id: "199-listen-23",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Scope of negation changes the whole meaning.",
      answer: "Scope of negation changes the whole meaning.",
      acceptedAnswers: [
        "Scope of negation changes the whole meaning.",
        "Scope of negation changes the whole meaning",
      ],
      explanation:
        "Duyulan ifade: Scope of negation changes the whole meaning..",
    },
    {
      id: "199-listen-24",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "scope",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Duyulan ifade: scope.",
    },
    {
      id: "199-listen-25",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        "Duyulan ifade: Ambiguity in headlines causes funny mistakes..",
    },
  ],
  quiz: [
    {
      id: "quiz-199-mc-1",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Virgül anlamı netleştirmeye yardım eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "A comma can aid disambiguation.",
        "Ambiguity in headlines causes funny mistakes.",
        "Only sometimes has narrow scope.",
        "Scope of negation changes the whole meaning.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: A comma can aid disambiguation..",
    },
    {
      id: "quiz-199-mc-2",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Olumsuzluğun kapsamı tüm anlamı değiştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Only sometimes has narrow scope.",
        "Ambiguity in headlines causes funny mistakes.",
        "A comma can aid disambiguation.",
        "Scope of negation changes the whole meaning.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Scope of negation changes the whole meaning..",
    },
    {
      id: "quiz-199-mc-3",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Only bazen dar kapsama sahiptir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Ambiguity in headlines causes funny mistakes.",
        "A comma can aid disambiguation.",
        "Only sometimes has narrow scope.",
        "Scope of negation changes the whole meaning.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Only sometimes has narrow scope..",
    },
    {
      id: "quiz-199-mc-4",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Başlıklardaki belirsizlik komik hatalara yol açar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Only sometimes has narrow scope.",
        "Scope of negation changes the whole meaning.",
        "Ambiguity in headlines causes funny mistakes.",
        "A comma can aid disambiguation.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "quiz-199-mc-5",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Belirsizliği tek net referansla gider." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Remove ambiguity with one clear referent.",
        "Only sometimes has narrow scope.",
        "Scope of negation changes the whole meaning.",
        "A comma can aid disambiguation.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Remove ambiguity with one clear referent..",
    },
    {
      id: "quiz-199-mc-6",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlamı netleştirmek çoğu zaman ek bağlam ister." ifadesinin İngilizcesi hangisidir?',
      options: [
        "A comma can aid disambiguation.",
        "Only sometimes has narrow scope.",
        "Scope of negation changes the whole meaning.",
        "Disambiguation often needs extra context.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Disambiguation often needs extra context..",
    },
    {
      id: "quiz-199-mc-7",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt: '"A comma can aid disambiguation." ne demektir?',
      options: [
        "Virgül anlamı netleştirmeye yardım eder.",
        "Only bazen dar kapsama sahiptir.",
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Virgül anlamı netleştirmeye yardım eder..",
    },
    {
      id: "quiz-199-fb-1",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ often needs extra context.",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: Disambiguation often needs extra context..",
    },
    {
      id: "quiz-199-fb-2",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Only sometimes has narrow _____.",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Tam cümle: Only sometimes has narrow scope..",
    },
    {
      id: "quiz-199-fb-3",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ of negation changes the whole meaning.",
      answer: "Scope",
      acceptedAnswers: ["Scope"],
      explanation: "Tam cümle: Scope of negation changes the whole meaning..",
    },
    {
      id: "quiz-199-fb-4",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Remove _____ with one clear referent.",
      answer: "ambiguity",
      acceptedAnswers: ["ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Remove ambiguity with one clear referent..",
    },
    {
      id: "quiz-199-fb-5",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in headlines causes funny mistakes.",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "AMBIGUITY"],
      explanation: "Tam cümle: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "quiz-199-fb-6",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: A comma can aid _____.",
      answer: "disambiguation",
      acceptedAnswers: ["disambiguation", "DISAMBIGUATION"],
      explanation: "Tam cümle: A comma can aid disambiguation..",
    },
    {
      id: "quiz-199-tf-1",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"A comma can aid disambiguation." ifadesinin Türkçesi "Virgül anlamı netleştirmeye yardım eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Virgül anlamı netleştirmeye yardım eder..",
    },
    {
      id: "quiz-199-tf-2",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Scope of negation changes the whole meaning." ifadesinin Türkçesi "Virgül anlamı netleştirmeye yardım eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Olumsuzluğun kapsamı tüm anlamı değiştirir.".',
    },
    {
      id: "quiz-199-tf-3",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Only sometimes has narrow scope." ifadesinin Türkçesi "Only bazen dar kapsama sahiptir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Only bazen dar kapsama sahiptir..",
    },
    {
      id: "quiz-199-tf-4",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi "Virgül anlamı netleştirmeye yardım eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Başlıklardaki belirsizlik komik hatalara yol açar.".',
    },
    {
      id: "quiz-199-tf-5",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Remove ambiguity with one clear referent." ifadesinin Türkçesi "Belirsizliği tek net referansla gider.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Belirsizliği tek net referansla gider..",
    },
    {
      id: "quiz-199-tf-6",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Disambiguation often needs extra context." ifadesinin Türkçesi "Virgül anlamı netleştirmeye yardım eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Anlamı netleştirmek çoğu zaman ek bağlam ister.".',
    },
    {
      id: "quiz-199-listen-1",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "A comma can aid disambiguation.",
      answer: "A comma can aid disambiguation.",
      acceptedAnswers: [
        "A comma can aid disambiguation.",
        "A comma can aid disambiguation",
      ],
      explanation: "Duyulan ifade: A comma can aid disambiguation..",
    },
    {
      id: "quiz-199-listen-2",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Scope of negation changes the whole meaning.",
      answer: "Scope of negation changes the whole meaning.",
      acceptedAnswers: [
        "Scope of negation changes the whole meaning.",
        "Scope of negation changes the whole meaning",
      ],
      explanation:
        "Duyulan ifade: Scope of negation changes the whole meaning..",
    },
    {
      id: "quiz-199-listen-3",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "scope",
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation: "Duyulan ifade: scope.",
    },
    {
      id: "quiz-199-listen-4",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        "Duyulan ifade: Ambiguity in headlines causes funny mistakes..",
    },
    {
      id: "quiz-199-listen-5",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Remove ambiguity with one clear referent.",
      answer: "Remove ambiguity with one clear referent.",
      acceptedAnswers: [
        "Remove ambiguity with one clear referent.",
        "Remove ambiguity with one clear referent",
      ],
      explanation: "Duyulan ifade: Remove ambiguity with one clear referent..",
    },
    {
      id: "quiz-199-listen-6",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Disambiguation",
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation"],
      explanation: "Duyulan ifade: Disambiguation.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Anlam Belirsizliği ve Giderilmesi bölümünü pekiştiren quiz. Başarılar.",
};
