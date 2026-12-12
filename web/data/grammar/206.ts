import type { TopicContent } from "@/data/grammar/types";

export const topicContent206: TopicContent = {
  topicId: "206",
  level: "C2",
  title: "Sözcüksel ve Sözdizimsel Hassasiyet",
  titleEng: "Lexical and Syntactic Precision",
  titleEx: "Precision, Word Choice, Syntax",
  intro:
    "Bu bölümde **Sözcüksel ve Sözdizimsel Hassasiyet** bölümünde **\\Precision\\**, **\\Word Choice\\**, **\\Syntax\\** kullanarak bağlama göre anlam ve üslup seçimini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "206-1",
        title: "Sözcüksel ve Sözdizimsel Hassasiyet",
        titleEn: "Lexical and Syntactic Precision",
        paragraphs: [
          "**Sözcüksel ve Sözdizimsel Hassasiyet** ****\\Precision\\**, **\\Word Choice\\**, **\\Syntax\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Precision\\**, birinde **\\Syntax\\** farkını hissettir.",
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
            en: "\\Precision\\ beats vague synonyms in contracts.",
            tr: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
            note: "Precision",
          },
          {
            en: "Choose \\precision\\ when stakes are high.",
            tr: "Yüksek riskte hassasiyeti seç.",
            note: "Precision",
          },
          {
            en: "\\Word choice\\ reveals attitude as much as grammar.",
            tr: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
            note: "Word Choice",
          },
          {
            en: "Revise \\word choice\\ for a calmer tone.",
            tr: "Daha sakin ton için sözcük seçimini gözden geçir.",
            note: "Word Choice",
          },
          {
            en: "English \\syntax\\ favours subject before verb in statements.",
            tr: "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
            note: "Syntax",
          },
          {
            en: "\\Syntax\\ errors often come from literal translation.",
            tr: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
            note: "Syntax",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "206-mc-1",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Word choice reveals attitude as much as grammar.",
        "Choose precision when stakes are high.",
        "Revise word choice for a calmer tone.",
        "Precision beats vague synonyms in contracts.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-mc-2",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Yüksek riskte hassasiyeti seç." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Precision beats vague synonyms in contracts.",
        "Word choice reveals attitude as much as grammar.",
        "Choose precision when stakes are high.",
        "Revise word choice for a calmer tone.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Choose precision when stakes are high..",
    },
    {
      id: "206-mc-3",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Word choice reveals attitude as much as grammar.",
        "Choose precision when stakes are high.",
        "Revise word choice for a calmer tone.",
        "Precision beats vague synonyms in contracts.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Word choice reveals attitude as much as grammar..",
    },
    {
      id: "206-mc-4",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Daha sakin ton için sözcük seçimini gözden geçir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Choose precision when stakes are high.",
        "Revise word choice for a calmer tone.",
        "Word choice reveals attitude as much as grammar.",
        "Precision beats vague synonyms in contracts.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Revise word choice for a calmer tone..",
    },
    {
      id: "206-mc-5",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"İngilizce sözdizimi olumlularda özneden önce fiili tercih eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Choose precision when stakes are high.",
        "Precision beats vague synonyms in contracts.",
        "English syntax favours subject before verb in statements.",
        "Word choice reveals attitude as much as grammar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-mc-6",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Precision beats vague synonyms in contracts.",
        "Syntax errors often come from literal translation.",
        "Word choice reveals attitude as much as grammar.",
        "Choose precision when stakes are high.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Syntax errors often come from literal translation..",
    },
    {
      id: "206-mc-7",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt: '"Precision beats vague synonyms in contracts." ne demektir?',
      options: [
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
    {
      id: "206-mc-8",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt: '"Choose precision when stakes are high." ne demektir?',
      options: [
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yüksek riskte hassasiyeti seç..",
    },
    {
      id: "206-mc-9",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt: '"Word choice reveals attitude as much as grammar." ne demektir?',
      options: [
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Sözcük seçimi dilbilgisi kadar tutumu gösterir..",
    },
    {
      id: "206-mc-10",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt: '"Revise word choice for a calmer tone." ne demektir?',
      options: [
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Daha sakin ton için sözcük seçimini gözden geçir..",
    },
    {
      id: "206-mc-11",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"English syntax favours subject before verb in statements." ne demektir?',
      options: [
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: İngilizce sözdizimi olumlularda özneden önce fiili tercih eder..",
    },
    {
      id: "206-mc-12",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Syntax errors often come from literal translation." ne demektir?',
      options: [
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir..",
    },
    {
      id: "206-mc-13",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." için doğru İngilizce hangisi?',
      options: [
        "Choose precision when stakes are high.",
        "Word choice reveals attitude as much as grammar.",
        "Precision beats vague synonyms in contracts.",
        "Revise word choice for a calmer tone.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-mc-14",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt: '"Yüksek riskte hassasiyeti seç." için doğru İngilizce hangisi?',
      options: [
        "Revise word choice for a calmer tone.",
        "Word choice reveals attitude as much as grammar.",
        "Precision beats vague synonyms in contracts.",
        "Choose precision when stakes are high.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Choose precision when stakes are high..",
    },
    {
      id: "206-mc-15",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." için doğru İngilizce hangisi?',
      options: [
        "Choose precision when stakes are high.",
        "Revise word choice for a calmer tone.",
        "Precision beats vague synonyms in contracts.",
        "Word choice reveals attitude as much as grammar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Word choice reveals attitude as much as grammar..",
    },
    {
      id: "206-mc-16",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Daha sakin ton için sözcük seçimini gözden geçir." için doğru İngilizce hangisi?',
      options: [
        "Revise word choice for a calmer tone.",
        "Word choice reveals attitude as much as grammar.",
        "Choose precision when stakes are high.",
        "Precision beats vague synonyms in contracts.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Revise word choice for a calmer tone..",
    },
    {
      id: "206-mc-17",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"İngilizce sözdizimi olumlularda özneden önce fiili tercih eder." için doğru İngilizce hangisi?',
      options: [
        "Precision beats vague synonyms in contracts.",
        "Word choice reveals attitude as much as grammar.",
        "English syntax favours subject before verb in statements.",
        "Choose precision when stakes are high.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-mc-18",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir." için doğru İngilizce hangisi?',
      options: [
        "Choose precision when stakes are high.",
        "Precision beats vague synonyms in contracts.",
        "Syntax errors often come from literal translation.",
        "Word choice reveals attitude as much as grammar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Syntax errors often come from literal translation..",
    },
    {
      id: "206-mc-19",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Precision beats vague synonyms in contracts." için Türkçesi hangisidir?',
      options: [
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
    {
      id: "206-mc-20",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Choose precision when stakes are high." için Türkçesi hangisidir?',
      options: [
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yüksek riskte hassasiyeti seç..",
    },
    {
      id: "206-mc-21",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Word choice reveals attitude as much as grammar." için Türkçesi hangisidir?',
      options: [
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Sözcük seçimi dilbilgisi kadar tutumu gösterir..",
    },
    {
      id: "206-mc-22",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Revise word choice for a calmer tone." için Türkçesi hangisidir?',
      options: [
        "Yüksek riskte hassasiyeti seç.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Daha sakin ton için sözcük seçimini gözden geçir..",
    },
    {
      id: "206-mc-23",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"English syntax favours subject before verb in statements." için Türkçesi hangisidir?',
      options: [
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: İngilizce sözdizimi olumlularda özneden önce fiili tercih eder..",
    },
    {
      id: "206-mc-24",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Syntax errors often come from literal translation." için Türkçesi hangisidir?',
      options: [
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir..",
    },
    {
      id: "206-mc-25",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Choose precision when stakes are high.",
        "Precision beats vague synonyms in contracts.",
        "Word choice reveals attitude as much as grammar.",
        "Revise word choice for a calmer tone.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Precision beats vague synonyms in contracts..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "206-fb-1",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ beats vague synonyms in contracts.",
      answer: "Precision",
      acceptedAnswers: ["Precision", "PRECISION"],
      explanation: "Tam cümle: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-fb-2",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Choose _____ when stakes are high.",
      answer: "precision",
      acceptedAnswers: ["precision", "PRECISION"],
      explanation: "Tam cümle: Choose precision when stakes are high..",
    },
    {
      id: "206-fb-3",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Revise word _____ for a calmer tone.",
      answer: "choice",
      acceptedAnswers: ["choice", "CHOICE"],
      explanation: "Tam cümle: Revise word choice for a calmer tone..",
    },
    {
      id: "206-fb-4",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Word _____",
      answer: "Choice",
      acceptedAnswers: ["Choice", "CHOICE"],
      explanation: "Tam cümle: Word Choice.",
    },
    {
      id: "206-fb-5",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: English _____ favours subject before verb in statements.",
      answer: "syntax",
      acceptedAnswers: ["syntax"],
      explanation:
        "Tam cümle: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-fb-6",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ errors often come from literal translation.",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation:
        "Tam cümle: Syntax errors often come from literal translation..",
    },
    {
      id: "206-fb-7",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ beats vague synonyms in contracts.",
      answer: "Precision",
      acceptedAnswers: ["Precision", "PRECISION"],
      explanation: "Tam cümle: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-fb-8",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Choose _____ when stakes are high.",
      answer: "precision",
      acceptedAnswers: ["precision", "PRECISION"],
      explanation: "Tam cümle: Choose precision when stakes are high..",
    },
    {
      id: "206-fb-9",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Revise word choice for a _____ tone.",
      answer: "calmer",
      acceptedAnswers: ["calmer"],
      explanation: "Tam cümle: Revise word choice for a calmer tone..",
    },
    {
      id: "206-fb-10",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Word _____",
      answer: "Choice",
      acceptedAnswers: ["Choice", "CHOICE"],
      explanation: "Tam cümle: Word Choice.",
    },
    {
      id: "206-fb-11",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: English _____ favours subject before verb in statements.",
      answer: "syntax",
      acceptedAnswers: ["syntax"],
      explanation:
        "Tam cümle: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-fb-12",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ errors often come from literal translation.",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation:
        "Tam cümle: Syntax errors often come from literal translation..",
    },
    {
      id: "206-fb-13",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ beats vague synonyms in contracts.",
      answer: "Precision",
      acceptedAnswers: ["Precision", "PRECISION"],
      explanation: "Tam cümle: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-fb-14",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Choose _____ when stakes are high.",
      answer: "precision",
      acceptedAnswers: ["precision", "PRECISION"],
      explanation: "Tam cümle: Choose precision when stakes are high..",
    },
    {
      id: "206-fb-15",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Revise word choice for a calmer _____.",
      answer: "tone",
      acceptedAnswers: ["tone"],
      explanation: "Tam cümle: Revise word choice for a calmer tone..",
    },
    {
      id: "206-fb-16",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Word _____",
      answer: "Choice",
      acceptedAnswers: ["Choice", "CHOICE"],
      explanation: "Tam cümle: Word Choice.",
    },
    {
      id: "206-fb-17",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: English _____ favours subject before verb in statements.",
      answer: "syntax",
      acceptedAnswers: ["syntax"],
      explanation:
        "Tam cümle: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-fb-18",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ errors often come from literal translation.",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation:
        "Tam cümle: Syntax errors often come from literal translation..",
    },
    {
      id: "206-fb-19",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ beats vague synonyms in contracts.",
      answer: "Precision",
      acceptedAnswers: ["Precision", "PRECISION"],
      explanation: "Tam cümle: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-fb-20",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Choose _____ when stakes are high.",
      answer: "precision",
      acceptedAnswers: ["precision", "PRECISION"],
      explanation: "Tam cümle: Choose precision when stakes are high..",
    },
    {
      id: "206-fb-21",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ word choice for a calmer tone.",
      answer: "Revise",
      acceptedAnswers: ["Revise", "REVISE"],
      explanation: "Tam cümle: Revise word choice for a calmer tone..",
    },
    {
      id: "206-fb-22",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Word _____",
      answer: "Choice",
      acceptedAnswers: ["Choice", "CHOICE"],
      explanation: "Tam cümle: Word Choice.",
    },
    {
      id: "206-fb-23",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: English _____ favours subject before verb in statements.",
      answer: "syntax",
      acceptedAnswers: ["syntax"],
      explanation:
        "Tam cümle: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-fb-24",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ errors often come from literal translation.",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation:
        "Tam cümle: Syntax errors often come from literal translation..",
    },
    {
      id: "206-fb-25",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ beats vague synonyms in contracts.",
      answer: "Precision",
      acceptedAnswers: ["Precision", "PRECISION"],
      explanation: "Tam cümle: Precision beats vague synonyms in contracts..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "206-tf-1",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
    {
      id: "206-tf-2",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Choose precision when stakes are high." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüksek riskte hassasiyeti seç.".',
    },
    {
      id: "206-tf-3",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Word choice reveals attitude as much as grammar." ifadesinin Türkçesi "Sözcük seçimi dilbilgisi kadar tutumu gösterir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözcük seçimi dilbilgisi kadar tutumu gösterir..",
    },
    {
      id: "206-tf-4",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Revise word choice for a calmer tone." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Daha sakin ton için sözcük seçimini gözden geçir.".',
    },
    {
      id: "206-tf-5",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İngilizce sözdizimi olumlularda özneden önce fiili tercih eder..",
    },
    {
      id: "206-tf-6",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.".',
    },
    {
      id: "206-tf-7",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
    {
      id: "206-tf-8",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Choose precision when stakes are high." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüksek riskte hassasiyeti seç.".',
    },
    {
      id: "206-tf-9",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Word choice reveals attitude as much as grammar." ifadesinin Türkçesi "Sözcük seçimi dilbilgisi kadar tutumu gösterir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözcük seçimi dilbilgisi kadar tutumu gösterir..",
    },
    {
      id: "206-tf-10",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Revise word choice for a calmer tone." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Daha sakin ton için sözcük seçimini gözden geçir.".',
    },
    {
      id: "206-tf-11",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İngilizce sözdizimi olumlularda özneden önce fiili tercih eder..",
    },
    {
      id: "206-tf-12",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.".',
    },
    {
      id: "206-tf-13",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
    {
      id: "206-tf-14",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Choose precision when stakes are high." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüksek riskte hassasiyeti seç.".',
    },
    {
      id: "206-tf-15",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Word choice reveals attitude as much as grammar." ifadesinin Türkçesi "Sözcük seçimi dilbilgisi kadar tutumu gösterir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözcük seçimi dilbilgisi kadar tutumu gösterir..",
    },
    {
      id: "206-tf-16",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Revise word choice for a calmer tone." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Daha sakin ton için sözcük seçimini gözden geçir.".',
    },
    {
      id: "206-tf-17",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İngilizce sözdizimi olumlularda özneden önce fiili tercih eder..",
    },
    {
      id: "206-tf-18",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.".',
    },
    {
      id: "206-tf-19",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
    {
      id: "206-tf-20",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Choose precision when stakes are high." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yüksek riskte hassasiyeti seç.".',
    },
    {
      id: "206-tf-21",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Word choice reveals attitude as much as grammar." ifadesinin Türkçesi "Sözcük seçimi dilbilgisi kadar tutumu gösterir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözcük seçimi dilbilgisi kadar tutumu gösterir..",
    },
    {
      id: "206-tf-22",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Revise word choice for a calmer tone." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Daha sakin ton için sözcük seçimini gözden geçir.".',
    },
    {
      id: "206-tf-23",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İngilizce sözdizimi olumlularda özneden önce fiili tercih eder..",
    },
    {
      id: "206-tf-24",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.".',
    },
    {
      id: "206-tf-25",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür..",
    },
  ],
  exercisesMatching: [
    {
      id: "206-match-1",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "precision",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "word choice",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
      ],
    },
    {
      id: "206-match-2",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "syntax",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "206-match-3",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "word choice",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
    {
      id: "206-match-4",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "syntax",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
      ],
    },
    {
      id: "206-match-5",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "precision",
          right: "Yüksek riskte hassasiyeti seç.",
        },
      ],
    },
    {
      id: "206-match-6",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
      ],
    },
    {
      id: "206-match-7",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "precision",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "word choice",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
      ],
    },
    {
      id: "206-match-8",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "syntax",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "206-match-9",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "word choice",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
    {
      id: "206-match-10",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "syntax",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
      ],
    },
    {
      id: "206-match-11",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "precision",
          right: "Yüksek riskte hassasiyeti seç.",
        },
      ],
    },
    {
      id: "206-match-12",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
      ],
    },
    {
      id: "206-match-13",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "precision",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "word choice",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
      ],
    },
    {
      id: "206-match-14",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "syntax",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "206-match-15",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "word choice",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "206-cw-1",
      subtopicId: "206-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." karşılığındaki kelime',
          answer: "PRECISION",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." karşılığındaki kelime',
          answer: "BEATS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." karşılığındaki kelime',
          answer: "VAGUE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." karşılığındaki kelime',
          answer: "SYNONYMS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." karşılığındaki kelime',
          answer: "CONTRACTS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yüksek riskte hassasiyeti seç." karşılığındaki kelime',
          answer: "CHOOSE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yüksek riskte hassasiyeti seç." karşılığındaki kelime',
          answer: "STAKES",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Yüksek riskte hassasiyeti seç." karşılığındaki kelime',
          answer: "HIGH",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "WORD",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "CHOICE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "REVEALS",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "ATTITUDE",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "MUCH",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "GRAMMAR",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." karşılığındaki kelime',
          answer: "WORDCHOICE",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "206-listen-1",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        "Duyulan ifade: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-listen-2",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Choose precision when stakes are high.",
      answer: "Choose precision when stakes are high.",
      acceptedAnswers: [
        "Choose precision when stakes are high.",
        "Choose precision when stakes are high",
      ],
      explanation: "Duyulan ifade: Choose precision when stakes are high..",
    },
    {
      id: "206-listen-3",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Word choice",
      answer: "Word choice",
      acceptedAnswers: ["Word choice"],
      explanation: "Duyulan ifade: Word choice.",
    },
    {
      id: "206-listen-4",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Revise word choice for a calmer tone.",
      answer: "Revise word choice for a calmer tone.",
      acceptedAnswers: [
        "Revise word choice for a calmer tone.",
        "Revise word choice for a calmer tone",
      ],
      explanation: "Duyulan ifade: Revise word choice for a calmer tone..",
    },
    {
      id: "206-listen-5",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "English syntax favours subject before verb in statements.",
      answer: "English syntax favours subject before verb in statements.",
      acceptedAnswers: [
        "English syntax favours subject before verb in statements.",
        "English syntax favours subject before verb in statements",
      ],
      explanation:
        "Duyulan ifade: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-listen-6",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Syntax",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation: "Duyulan ifade: Syntax.",
    },
    {
      id: "206-listen-7",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        "Duyulan ifade: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-listen-8",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Choose precision when stakes are high.",
      answer: "Choose precision when stakes are high.",
      acceptedAnswers: [
        "Choose precision when stakes are high.",
        "Choose precision when stakes are high",
      ],
      explanation: "Duyulan ifade: Choose precision when stakes are high..",
    },
    {
      id: "206-listen-9",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Word choice",
      answer: "Word choice",
      acceptedAnswers: ["Word choice"],
      explanation: "Duyulan ifade: Word choice.",
    },
    {
      id: "206-listen-10",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Revise word choice for a calmer tone.",
      answer: "Revise word choice for a calmer tone.",
      acceptedAnswers: [
        "Revise word choice for a calmer tone.",
        "Revise word choice for a calmer tone",
      ],
      explanation: "Duyulan ifade: Revise word choice for a calmer tone..",
    },
    {
      id: "206-listen-11",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "English syntax favours subject before verb in statements.",
      answer: "English syntax favours subject before verb in statements.",
      acceptedAnswers: [
        "English syntax favours subject before verb in statements.",
        "English syntax favours subject before verb in statements",
      ],
      explanation:
        "Duyulan ifade: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-listen-12",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Syntax",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation: "Duyulan ifade: Syntax.",
    },
    {
      id: "206-listen-13",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        "Duyulan ifade: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-listen-14",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Choose precision when stakes are high.",
      answer: "Choose precision when stakes are high.",
      acceptedAnswers: [
        "Choose precision when stakes are high.",
        "Choose precision when stakes are high",
      ],
      explanation: "Duyulan ifade: Choose precision when stakes are high..",
    },
    {
      id: "206-listen-15",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Word choice",
      answer: "Word choice",
      acceptedAnswers: ["Word choice"],
      explanation: "Duyulan ifade: Word choice.",
    },
    {
      id: "206-listen-16",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Revise word choice for a calmer tone.",
      answer: "Revise word choice for a calmer tone.",
      acceptedAnswers: [
        "Revise word choice for a calmer tone.",
        "Revise word choice for a calmer tone",
      ],
      explanation: "Duyulan ifade: Revise word choice for a calmer tone..",
    },
    {
      id: "206-listen-17",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "English syntax favours subject before verb in statements.",
      answer: "English syntax favours subject before verb in statements.",
      acceptedAnswers: [
        "English syntax favours subject before verb in statements.",
        "English syntax favours subject before verb in statements",
      ],
      explanation:
        "Duyulan ifade: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-listen-18",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Syntax",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation: "Duyulan ifade: Syntax.",
    },
    {
      id: "206-listen-19",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        "Duyulan ifade: Precision beats vague synonyms in contracts..",
    },
    {
      id: "206-listen-20",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Choose precision when stakes are high.",
      answer: "Choose precision when stakes are high.",
      acceptedAnswers: [
        "Choose precision when stakes are high.",
        "Choose precision when stakes are high",
      ],
      explanation: "Duyulan ifade: Choose precision when stakes are high..",
    },
    {
      id: "206-listen-21",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Word choice",
      answer: "Word choice",
      acceptedAnswers: ["Word choice"],
      explanation: "Duyulan ifade: Word choice.",
    },
    {
      id: "206-listen-22",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Revise word choice for a calmer tone.",
      answer: "Revise word choice for a calmer tone.",
      acceptedAnswers: [
        "Revise word choice for a calmer tone.",
        "Revise word choice for a calmer tone",
      ],
      explanation: "Duyulan ifade: Revise word choice for a calmer tone..",
    },
    {
      id: "206-listen-23",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "English syntax favours subject before verb in statements.",
      answer: "English syntax favours subject before verb in statements.",
      acceptedAnswers: [
        "English syntax favours subject before verb in statements.",
        "English syntax favours subject before verb in statements",
      ],
      explanation:
        "Duyulan ifade: English syntax favours subject before verb in statements..",
    },
    {
      id: "206-listen-24",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Syntax",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation: "Duyulan ifade: Syntax.",
    },
    {
      id: "206-listen-25",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        "Duyulan ifade: Precision beats vague synonyms in contracts..",
    },
  ],
  quiz: [
    {
      id: "quiz-206-mc-1",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Daha sakin ton için sözcük seçimini gözden geçir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Precision beats vague synonyms in contracts.",
        "English syntax favours subject before verb in statements.",
        "Syntax errors often come from literal translation.",
        "Revise word choice for a calmer tone.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Revise word choice for a calmer tone..",
    },
    {
      id: "quiz-206-mc-2",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"İngilizce sözdizimi olumlularda özneden önce fiili tercih eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Syntax errors often come from literal translation.",
        "English syntax favours subject before verb in statements.",
        "Revise word choice for a calmer tone.",
        "Precision beats vague synonyms in contracts.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: English syntax favours subject before verb in statements..",
    },
    {
      id: "quiz-206-mc-3",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Syntax errors often come from literal translation.",
        "Precision beats vague synonyms in contracts.",
        "Revise word choice for a calmer tone.",
        "English syntax favours subject before verb in statements.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Syntax errors often come from literal translation..",
    },
    {
      id: "quiz-206-mc-4",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Revise word choice for a calmer tone.",
        "Syntax errors often come from literal translation.",
        "Precision beats vague synonyms in contracts.",
        "English syntax favours subject before verb in statements.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Precision beats vague synonyms in contracts..",
    },
    {
      id: "quiz-206-mc-5",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Yüksek riskte hassasiyeti seç." ifadesinin İngilizcesi hangisidir?',
      options: [
        "English syntax favours subject before verb in statements.",
        "Syntax errors often come from literal translation.",
        "Choose precision when stakes are high.",
        "Revise word choice for a calmer tone.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Choose precision when stakes are high..",
    },
    {
      id: "quiz-206-mc-6",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Sözcük seçimi dilbilgisi kadar tutumu gösterir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Revise word choice for a calmer tone.",
        "Syntax errors often come from literal translation.",
        "English syntax favours subject before verb in statements.",
        "Word choice reveals attitude as much as grammar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Word choice reveals attitude as much as grammar..",
    },
    {
      id: "quiz-206-mc-7",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt: '"Revise word choice for a calmer tone." ne demektir?',
      options: [
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Daha sakin ton için sözcük seçimini gözden geçir..",
    },
    {
      id: "quiz-206-fb-1",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Choice",
      answer: "Word",
      acceptedAnswers: ["Word"],
      explanation: "Tam cümle: Word Choice.",
    },
    {
      id: "quiz-206-fb-2",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ errors often come from literal translation.",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation:
        "Tam cümle: Syntax errors often come from literal translation..",
    },
    {
      id: "quiz-206-fb-3",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: English _____ favours subject before verb in statements.",
      answer: "syntax",
      acceptedAnswers: ["syntax"],
      explanation:
        "Tam cümle: English syntax favours subject before verb in statements..",
    },
    {
      id: "quiz-206-fb-4",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Choose _____ when stakes are high.",
      answer: "precision",
      acceptedAnswers: ["precision", "PRECISION"],
      explanation: "Tam cümle: Choose precision when stakes are high..",
    },
    {
      id: "quiz-206-fb-5",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ beats vague synonyms in contracts.",
      answer: "Precision",
      acceptedAnswers: ["Precision", "PRECISION"],
      explanation: "Tam cümle: Precision beats vague synonyms in contracts..",
    },
    {
      id: "quiz-206-fb-6",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ word choice for a calmer tone.",
      answer: "Revise",
      acceptedAnswers: ["Revise", "REVISE"],
      explanation: "Tam cümle: Revise word choice for a calmer tone..",
    },
    {
      id: "quiz-206-tf-1",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Revise word choice for a calmer tone." ifadesinin Türkçesi "Daha sakin ton için sözcük seçimini gözden geçir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Daha sakin ton için sözcük seçimini gözden geçir..",
    },
    {
      id: "quiz-206-tf-2",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi "Daha sakin ton için sözcük seçimini gözden geçir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.".',
    },
    {
      id: "quiz-206-tf-3",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir..",
    },
    {
      id: "quiz-206-tf-4",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi "Daha sakin ton için sözcük seçimini gözden geçir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.".',
    },
    {
      id: "quiz-206-tf-5",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Choose precision when stakes are high." ifadesinin Türkçesi "Yüksek riskte hassasiyeti seç.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yüksek riskte hassasiyeti seç..",
    },
    {
      id: "quiz-206-tf-6",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Word choice reveals attitude as much as grammar." ifadesinin Türkçesi "Daha sakin ton için sözcük seçimini gözden geçir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sözcük seçimi dilbilgisi kadar tutumu gösterir.".',
    },
    {
      id: "quiz-206-listen-1",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Revise word choice for a calmer tone.",
      answer: "Revise word choice for a calmer tone.",
      acceptedAnswers: [
        "Revise word choice for a calmer tone.",
        "Revise word choice for a calmer tone",
      ],
      explanation: "Duyulan ifade: Revise word choice for a calmer tone..",
    },
    {
      id: "quiz-206-listen-2",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "English syntax favours subject before verb in statements.",
      answer: "English syntax favours subject before verb in statements.",
      acceptedAnswers: [
        "English syntax favours subject before verb in statements.",
        "English syntax favours subject before verb in statements",
      ],
      explanation:
        "Duyulan ifade: English syntax favours subject before verb in statements..",
    },
    {
      id: "quiz-206-listen-3",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Syntax",
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation: "Duyulan ifade: Syntax.",
    },
    {
      id: "quiz-206-listen-4",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        "Duyulan ifade: Precision beats vague synonyms in contracts..",
    },
    {
      id: "quiz-206-listen-5",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Choose precision when stakes are high.",
      answer: "Choose precision when stakes are high.",
      acceptedAnswers: [
        "Choose precision when stakes are high.",
        "Choose precision when stakes are high",
      ],
      explanation: "Duyulan ifade: Choose precision when stakes are high..",
    },
    {
      id: "quiz-206-listen-6",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Word choice",
      answer: "Word choice",
      acceptedAnswers: ["Word choice"],
      explanation: "Duyulan ifade: Word choice.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Sözcüksel ve Sözdizimsel Hassasiyet bölümünü pekiştiren quiz. Başarılar.",
};
