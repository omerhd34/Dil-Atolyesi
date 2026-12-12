import type { TopicContent } from "@/data/grammar/types";

export const topicContent181: TopicContent = {
  topicId: "181",
  level: "C1",
  title: "İleri Noktalama",
  titleEng: "Advanced Punctuation",
  titleEx: "Semicolon, Colon, Dash, Parentheses",
  intro:
    "Bu bölümde **İleri Noktalama** bölümünde **\\Semicolon\\**, **\\Colon\\**, **\\Dash\\** ve **\\Parentheses\\** yapılarını kullanarak noktalama ile anlam ve ritmi öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "181-1",
        title: "İleri Noktalama",
        titleEn: "Advanced Punctuation",
        paragraphs: [
          "**İleri Noktalama** ****\\Semicolon\\**, **\\Colon\\**, **\\Dash\\**, **\\Parentheses\\**** anlamı netleştiren işaretlerle cümle ritmini kurar.",
          "**\\Semicolon\\** yakın cümleleri bağlar. **\\Colon\\** liste ve açıklama açar. **\\Dash\\** ara düşünce ekler.",
          "**\\Parentheses\\** yan bilgi verir. **\\Typography\\** ve **\\Style\\** yazı tipi ile birlikte okunabilirliği etkiler.",
          "Aynı paragrafı üç kez düzenle: biri **\\Semicolon\\**, biri **\\colon\\**, biri **\\dash\\** ile.",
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
            en: "\\Semicolon\\ — The results were mixed; however, we proceeded.",
            tr: "Sonuçlar karışıktı; yine de devam ettik.",
            note: "Semicolon",
          },
          {
            en: "\\Semicolon\\ — Bring apples; she will bring bread.",
            tr: "Sen elma getir; o ekmek getirecek.",
            note: "Semicolon",
          },
          {
            en: "\\Colon\\ — One goal remains: finish on time.",
            tr: "Tek hedef kaldı: zamanında bitirmek.",
            note: "Colon",
          },
          {
            en: "\\Colon\\ — She bought three items: milk, rice, and tea.",
            tr: "Üç şey aldı: süt, pirinç ve çay.",
            note: "Colon",
          },
          {
            en: "\\Dash\\ — The answer—if you can call it that—was vague.",
            tr: "Cevap—buna cevap denebilirse—belirsizdi.",
            note: "Dash",
          },
          {
            en: "\\Dash\\ — We need one thing—honesty.",
            tr: "Bir şeye ihtiyacımız var—dürüstlük.",
            note: "Dash",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "181-mc-1",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sonuçlar karışıktı; yine de devam ettik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — Bring apples; she will bring bread.",
        "Colon — One goal remains: finish on time.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-mc-2",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sen elma getir; o ekmek getirecek." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Colon — One goal remains: finish on time.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — The results were mixed; however, we proceeded.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-mc-3",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Tek hedef kaldı: zamanında bitirmek." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Semicolon — Bring apples; she will bring bread.",
        "Colon — One goal remains: finish on time.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Colon — One goal remains: finish on time..",
    },
    {
      id: "181-mc-4",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Üç şey aldı: süt, pirinç ve çay." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — Bring apples; she will bring bread.",
        "Colon — One goal remains: finish on time.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-mc-5",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Cevap—buna cevap denebilirse—belirsizdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Semicolon — Bring apples; she will bring bread.",
        "Dash — The answer—if you can call it that—was vague.",
        "Colon — One goal remains: finish on time.",
        "Semicolon — The results were mixed; however, we proceeded.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-mc-6",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Bir şeye ihtiyacımız var—dürüstlük." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — One goal remains: finish on time.",
        "Dash — We need one thing—honesty.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Dash — We need one thing—honesty..",
    },
    {
      id: "181-mc-7",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ne demektir?',
      options: [
        "Sen elma getir; o ekmek getirecek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Üç şey aldı: süt, pirinç ve çay.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Sonuçlar karışıktı; yine de devam ettik..",
    },
    {
      id: "181-mc-8",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt: '"Semicolon — Bring apples; she will bring bread." ne demektir?',
      options: [
        "Sen elma getir; o ekmek getirecek.",
        "Üç şey aldı: süt, pirinç ve çay.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Tek hedef kaldı: zamanında bitirmek.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Sen elma getir; o ekmek getirecek..",
    },
    {
      id: "181-mc-9",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt: '"Colon — One goal remains: finish on time." ne demektir?',
      options: [
        "Üç şey aldı: süt, pirinç ve çay.",
        "Sen elma getir; o ekmek getirecek.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Tek hedef kaldı: zamanında bitirmek..",
    },
    {
      id: "181-mc-10",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ne demektir?',
      options: [
        "Sen elma getir; o ekmek getirecek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Üç şey aldı: süt, pirinç ve çay.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Üç şey aldı: süt, pirinç ve çay..",
    },
    {
      id: "181-mc-11",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." ne demektir?',
      options: [
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Cevap—buna cevap denebilirse—belirsizdi.",
        "Sen elma getir; o ekmek getirecek.",
        "Tek hedef kaldı: zamanında bitirmek.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Cevap—buna cevap denebilirse—belirsizdi..",
    },
    {
      id: "181-mc-12",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt: '"Dash — We need one thing—honesty." ne demektir?',
      options: [
        "Sen elma getir; o ekmek getirecek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Bir şeye ihtiyacımız var—dürüstlük.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Bir şeye ihtiyacımız var—dürüstlük..",
    },
    {
      id: "181-mc-13",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sonuçlar karışıktı; yine de devam ettik." için doğru İngilizce hangisi?',
      options: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — One goal remains: finish on time.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — Bring apples; she will bring bread.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-mc-14",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sen elma getir; o ekmek getirecek." için doğru İngilizce hangisi?',
      options: [
        "Semicolon — Bring apples; she will bring bread.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — One goal remains: finish on time.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-mc-15",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Tek hedef kaldı: zamanında bitirmek." için doğru İngilizce hangisi?',
      options: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — One goal remains: finish on time.",
        "Semicolon — Bring apples; she will bring bread.",
        "Colon — She bought three items: milk, rice, and tea.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Colon — One goal remains: finish on time..",
    },
    {
      id: "181-mc-16",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Üç şey aldı: süt, pirinç ve çay." için doğru İngilizce hangisi?',
      options: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — One goal remains: finish on time.",
        "Semicolon — Bring apples; she will bring bread.",
        "Colon — She bought three items: milk, rice, and tea.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-mc-17",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Cevap—buna cevap denebilirse—belirsizdi." için doğru İngilizce hangisi?',
      options: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — One goal remains: finish on time.",
        "Dash — The answer—if you can call it that—was vague.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-mc-18",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Bir şeye ihtiyacımız var—dürüstlük." için doğru İngilizce hangisi?',
      options: [
        "Colon — One goal remains: finish on time.",
        "Semicolon — Bring apples; she will bring bread.",
        "Dash — We need one thing—honesty.",
        "Semicolon — The results were mixed; however, we proceeded.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Dash — We need one thing—honesty..",
    },
    {
      id: "181-mc-19",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." için Türkçesi hangisidir?',
      options: [
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Üç şey aldı: süt, pirinç ve çay.",
        "Sen elma getir; o ekmek getirecek.",
        "Tek hedef kaldı: zamanında bitirmek.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Sonuçlar karışıktı; yine de devam ettik..",
    },
    {
      id: "181-mc-20",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Semicolon — Bring apples; she will bring bread." için Türkçesi hangisidir?',
      options: [
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Sen elma getir; o ekmek getirecek.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Üç şey aldı: süt, pirinç ve çay.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Sen elma getir; o ekmek getirecek..",
    },
    {
      id: "181-mc-21",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Colon — One goal remains: finish on time." için Türkçesi hangisidir?',
      options: [
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Üç şey aldı: süt, pirinç ve çay.",
        "Sen elma getir; o ekmek getirecek.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Tek hedef kaldı: zamanında bitirmek..",
    },
    {
      id: "181-mc-22",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." için Türkçesi hangisidir?',
      options: [
        "Üç şey aldı: süt, pirinç ve çay.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Sen elma getir; o ekmek getirecek.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Üç şey aldı: süt, pirinç ve çay..",
    },
    {
      id: "181-mc-23",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." için Türkçesi hangisidir?',
      options: [
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Sen elma getir; o ekmek getirecek.",
        "Tek hedef kaldı: zamanında bitirmek.",
        "Cevap—buna cevap denebilirse—belirsizdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Cevap—buna cevap denebilirse—belirsizdi..",
    },
    {
      id: "181-mc-24",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt: '"Dash — We need one thing—honesty." için Türkçesi hangisidir?',
      options: [
        "Sen elma getir; o ekmek getirecek.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Bir şeye ihtiyacımız var—dürüstlük.",
        "Tek hedef kaldı: zamanında bitirmek.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Bir şeye ihtiyacımız var—dürüstlük..",
    },
    {
      id: "181-mc-25",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sonuçlar karışıktı; yine de devam ettik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — One goal remains: finish on time.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Semicolon — The results were mixed; however, we proceeded..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "181-fb-1",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The results were mixed; however, we proceeded.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-fb-2",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Bring apples; she will bring bread.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-fb-3",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — One goal remains: finish on time.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Tam cümle: Colon — One goal remains: finish on time..",
    },
    {
      id: "181-fb-4",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought three items: milk, rice, and tea.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation:
        "Tam cümle: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-fb-5",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The answer—if you can call it that—was vague.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation:
        "Tam cümle: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-fb-6",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — We need one thing—honesty.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Tam cümle: Dash — We need one thing—honesty..",
    },
    {
      id: "181-fb-7",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The results were mixed; however, we proceeded.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-fb-8",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Bring apples; she will bring bread.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-fb-9",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — One goal remains: finish on time.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Tam cümle: Colon — One goal remains: finish on time..",
    },
    {
      id: "181-fb-10",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought three items: milk, rice, and tea.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation:
        "Tam cümle: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-fb-11",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The answer—if you can call it that—was vague.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation:
        "Tam cümle: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-fb-12",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — We need one thing—honesty.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Tam cümle: Dash — We need one thing—honesty..",
    },
    {
      id: "181-fb-13",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The results were mixed; however, we proceeded.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-fb-14",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Bring apples; she will bring bread.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-fb-15",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — One goal remains: finish on time.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Tam cümle: Colon — One goal remains: finish on time..",
    },
    {
      id: "181-fb-16",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought three items: milk, rice, and tea.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation:
        "Tam cümle: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-fb-17",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The answer—if you can call it that—was vague.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation:
        "Tam cümle: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-fb-18",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — We need one thing—honesty.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Tam cümle: Dash — We need one thing—honesty..",
    },
    {
      id: "181-fb-19",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The results were mixed; however, we proceeded.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-fb-20",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Bring apples; she will bring bread.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-fb-21",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — One goal remains: finish on time.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Tam cümle: Colon — One goal remains: finish on time..",
    },
    {
      id: "181-fb-22",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought three items: milk, rice, and tea.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation:
        "Tam cümle: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-fb-23",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The answer—if you can call it that—was vague.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation:
        "Tam cümle: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-fb-24",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — We need one thing—honesty.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Tam cümle: Dash — We need one thing—honesty..",
    },
    {
      id: "181-fb-25",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The results were mixed; however, we proceeded.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — The results were mixed; however, we proceeded..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "181-tf-1",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sonuçlar karışıktı; yine de devam ettik..",
    },
    {
      id: "181-tf-2",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — Bring apples; she will bring bread." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sen elma getir; o ekmek getirecek.".',
    },
    {
      id: "181-tf-3",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — One goal remains: finish on time." ifadesinin Türkçesi "Tek hedef kaldı: zamanında bitirmek.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Tek hedef kaldı: zamanında bitirmek..",
    },
    {
      id: "181-tf-4",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üç şey aldı: süt, pirinç ve çay.".',
    },
    {
      id: "181-tf-5",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." ifadesinin Türkçesi "Cevap—buna cevap denebilirse—belirsizdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cevap—buna cevap denebilirse—belirsizdi..",
    },
    {
      id: "181-tf-6",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — We need one thing—honesty." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bir şeye ihtiyacımız var—dürüstlük.".',
    },
    {
      id: "181-tf-7",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sonuçlar karışıktı; yine de devam ettik..",
    },
    {
      id: "181-tf-8",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — Bring apples; she will bring bread." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sen elma getir; o ekmek getirecek.".',
    },
    {
      id: "181-tf-9",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — One goal remains: finish on time." ifadesinin Türkçesi "Tek hedef kaldı: zamanında bitirmek.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Tek hedef kaldı: zamanında bitirmek..",
    },
    {
      id: "181-tf-10",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üç şey aldı: süt, pirinç ve çay.".',
    },
    {
      id: "181-tf-11",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." ifadesinin Türkçesi "Cevap—buna cevap denebilirse—belirsizdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cevap—buna cevap denebilirse—belirsizdi..",
    },
    {
      id: "181-tf-12",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — We need one thing—honesty." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bir şeye ihtiyacımız var—dürüstlük.".',
    },
    {
      id: "181-tf-13",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sonuçlar karışıktı; yine de devam ettik..",
    },
    {
      id: "181-tf-14",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — Bring apples; she will bring bread." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sen elma getir; o ekmek getirecek.".',
    },
    {
      id: "181-tf-15",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — One goal remains: finish on time." ifadesinin Türkçesi "Tek hedef kaldı: zamanında bitirmek.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Tek hedef kaldı: zamanında bitirmek..",
    },
    {
      id: "181-tf-16",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üç şey aldı: süt, pirinç ve çay.".',
    },
    {
      id: "181-tf-17",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." ifadesinin Türkçesi "Cevap—buna cevap denebilirse—belirsizdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cevap—buna cevap denebilirse—belirsizdi..",
    },
    {
      id: "181-tf-18",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — We need one thing—honesty." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bir şeye ihtiyacımız var—dürüstlük.".',
    },
    {
      id: "181-tf-19",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sonuçlar karışıktı; yine de devam ettik..",
    },
    {
      id: "181-tf-20",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — Bring apples; she will bring bread." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sen elma getir; o ekmek getirecek.".',
    },
    {
      id: "181-tf-21",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — One goal remains: finish on time." ifadesinin Türkçesi "Tek hedef kaldı: zamanında bitirmek.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Tek hedef kaldı: zamanında bitirmek..",
    },
    {
      id: "181-tf-22",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üç şey aldı: süt, pirinç ve çay.".',
    },
    {
      id: "181-tf-23",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." ifadesinin Türkçesi "Cevap—buna cevap denebilirse—belirsizdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Cevap—buna cevap denebilirse—belirsizdi..",
    },
    {
      id: "181-tf-24",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — We need one thing—honesty." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bir şeye ihtiyacımız var—dürüstlük.".',
    },
    {
      id: "181-tf-25",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ifadesinin Türkçesi "Sonuçlar karışıktı; yine de devam ettik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sonuçlar karışıktı; yine de devam ettik..",
    },
  ],
  exercisesMatching: [
    {
      id: "181-match-1",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Semicolon — The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon — One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
      ],
    },
    {
      id: "181-match-2",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Semicolon — Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon — She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-3",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Colon — One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash — The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
      ],
    },
    {
      id: "181-match-4",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Colon — She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash — We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Semicolon",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
      ],
    },
    {
      id: "181-match-5",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Dash — The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Semicolon — The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon",
          right: "Sen elma getir; o ekmek getirecek.",
        },
      ],
    },
    {
      id: "181-match-6",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Dash — We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Semicolon",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon — Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
      ],
    },
    {
      id: "181-match-7",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Semicolon — The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon — One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
      ],
    },
    {
      id: "181-match-8",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Semicolon — Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon — She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-9",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Colon — One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash — The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
      ],
    },
    {
      id: "181-match-10",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Colon — She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash — We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Semicolon",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
      ],
    },
    {
      id: "181-match-11",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Dash — The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Semicolon — The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon",
          right: "Sen elma getir; o ekmek getirecek.",
        },
      ],
    },
    {
      id: "181-match-12",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Dash — We need one thing—honesty.",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
        {
          left: "Semicolon",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon — Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
      ],
    },
    {
      id: "181-match-13",
      subtopicId: "181-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Semicolon — The results were mixed; however, we proceeded.",
          right: "Sonuçlar karışıktı; yine de devam ettik.",
        },
        {
          left: "Semicolon",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon — One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
      ],
    },
    {
      id: "181-match-14",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Semicolon — Bring apples; she will bring bread.",
          right: "Sen elma getir; o ekmek getirecek.",
        },
        {
          left: "Colon",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon — She bought three items: milk, rice, and tea.",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
      ],
    },
    {
      id: "181-match-15",
      subtopicId: "181-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Colon — One goal remains: finish on time.",
          right: "Tek hedef kaldı: zamanında bitirmek.",
        },
        {
          left: "Colon",
          right: "Üç şey aldı: süt, pirinç ve çay.",
        },
        {
          left: "Dash — The answer—if you can call it that—was vague.",
          right: "Cevap—buna cevap denebilirse—belirsizdi.",
        },
        {
          left: "Dash",
          right: "Bir şeye ihtiyacımız var—dürüstlük.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "181-cw-1",
      subtopicId: "181-1",
      type: "crossword",
      rows: 15,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Sonuçlar karışıktı; yine de devam ettik." karşılığındaki kelime',
          answer: "SEMICOLON",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Sonuçlar karışıktı; yine de devam ettik." karşılığındaki kelime',
          answer: "RESULTS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Sonuçlar karışıktı; yine de devam ettik." karşılığındaki kelime',
          answer: "MIXED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Sonuçlar karışıktı; yine de devam ettik." karşılığındaki kelime',
          answer: "HOWEVER",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Sonuçlar karışıktı; yine de devam ettik." karşılığındaki kelime',
          answer: "PROCEEDED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Sen elma getir; o ekmek getirecek." karşılığındaki kelime',
          answer: "BRING",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Sen elma getir; o ekmek getirecek." karşılığındaki kelime',
          answer: "APPLES",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Sen elma getir; o ekmek getirecek." karşılığındaki kelime',
          answer: "BREAD",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Tek hedef kaldı: zamanında bitirmek." karşılığındaki kelime',
          answer: "COLON",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Tek hedef kaldı: zamanında bitirmek." karşılığındaki kelime',
          answer: "ONE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Tek hedef kaldı: zamanında bitirmek." karşılığındaki kelime',
          answer: "GOAL",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Tek hedef kaldı: zamanında bitirmek." karşılığındaki kelime',
          answer: "REMAINS",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Tek hedef kaldı: zamanında bitirmek." karşılığındaki kelime',
          answer: "FINISH",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Tek hedef kaldı: zamanında bitirmek." karşılığındaki kelime',
          answer: "TIME",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Üç şey aldı: süt, pirinç ve çay." karşılığındaki kelime',
          answer: "BOUGHT",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "181-listen-1",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Semicolon — The results were mixed; however, we proceeded.",
      answer: "Semicolon — The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — The results were mixed; however, we proceeded",
      ],
      explanation:
        "Duyulan ifade: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-listen-2",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Semicolon — Bring apples; she will bring bread.",
      answer: "Semicolon — Bring apples; she will bring bread.",
      acceptedAnswers: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — Bring apples; she will bring bread",
      ],
      explanation:
        "Duyulan ifade: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-listen-3",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Colon",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Duyulan ifade: Colon.",
    },
    {
      id: "181-listen-4",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Colon — She bought three items: milk, rice, and tea.",
      answer: "Colon — She bought three items: milk, rice, and tea.",
      acceptedAnswers: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — She bought three items: milk, rice, and tea",
      ],
      explanation:
        "Duyulan ifade: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-listen-5",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Dash — The answer—if you can call it that—was vague.",
      answer: "Dash — The answer—if you can call it that—was vague.",
      acceptedAnswers: [
        "Dash — The answer—if you can call it that—was vague.",
        "Dash — The answer—if you can call it that—was vague",
      ],
      explanation:
        "Duyulan ifade: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-listen-6",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Dash",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Duyulan ifade: Dash.",
    },
    {
      id: "181-listen-7",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Semicolon — The results were mixed; however, we proceeded.",
      answer: "Semicolon — The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — The results were mixed; however, we proceeded",
      ],
      explanation:
        "Duyulan ifade: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-listen-8",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Semicolon — Bring apples; she will bring bread.",
      answer: "Semicolon — Bring apples; she will bring bread.",
      acceptedAnswers: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — Bring apples; she will bring bread",
      ],
      explanation:
        "Duyulan ifade: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-listen-9",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Colon",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Duyulan ifade: Colon.",
    },
    {
      id: "181-listen-10",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Colon — She bought three items: milk, rice, and tea.",
      answer: "Colon — She bought three items: milk, rice, and tea.",
      acceptedAnswers: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — She bought three items: milk, rice, and tea",
      ],
      explanation:
        "Duyulan ifade: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-listen-11",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Dash — The answer—if you can call it that—was vague.",
      answer: "Dash — The answer—if you can call it that—was vague.",
      acceptedAnswers: [
        "Dash — The answer—if you can call it that—was vague.",
        "Dash — The answer—if you can call it that—was vague",
      ],
      explanation:
        "Duyulan ifade: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-listen-12",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Dash",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Duyulan ifade: Dash.",
    },
    {
      id: "181-listen-13",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Semicolon — The results were mixed; however, we proceeded.",
      answer: "Semicolon — The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — The results were mixed; however, we proceeded",
      ],
      explanation:
        "Duyulan ifade: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-listen-14",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Semicolon — Bring apples; she will bring bread.",
      answer: "Semicolon — Bring apples; she will bring bread.",
      acceptedAnswers: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — Bring apples; she will bring bread",
      ],
      explanation:
        "Duyulan ifade: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-listen-15",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Colon",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Duyulan ifade: Colon.",
    },
    {
      id: "181-listen-16",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Colon — She bought three items: milk, rice, and tea.",
      answer: "Colon — She bought three items: milk, rice, and tea.",
      acceptedAnswers: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — She bought three items: milk, rice, and tea",
      ],
      explanation:
        "Duyulan ifade: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-listen-17",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Dash — The answer—if you can call it that—was vague.",
      answer: "Dash — The answer—if you can call it that—was vague.",
      acceptedAnswers: [
        "Dash — The answer—if you can call it that—was vague.",
        "Dash — The answer—if you can call it that—was vague",
      ],
      explanation:
        "Duyulan ifade: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-listen-18",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Dash",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Duyulan ifade: Dash.",
    },
    {
      id: "181-listen-19",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Semicolon — The results were mixed; however, we proceeded.",
      answer: "Semicolon — The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — The results were mixed; however, we proceeded",
      ],
      explanation:
        "Duyulan ifade: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "181-listen-20",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Semicolon — Bring apples; she will bring bread.",
      answer: "Semicolon — Bring apples; she will bring bread.",
      acceptedAnswers: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — Bring apples; she will bring bread",
      ],
      explanation:
        "Duyulan ifade: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "181-listen-21",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Colon",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Duyulan ifade: Colon.",
    },
    {
      id: "181-listen-22",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Colon — She bought three items: milk, rice, and tea.",
      answer: "Colon — She bought three items: milk, rice, and tea.",
      acceptedAnswers: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — She bought three items: milk, rice, and tea",
      ],
      explanation:
        "Duyulan ifade: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "181-listen-23",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Dash — The answer—if you can call it that—was vague.",
      answer: "Dash — The answer—if you can call it that—was vague.",
      acceptedAnswers: [
        "Dash — The answer—if you can call it that—was vague.",
        "Dash — The answer—if you can call it that—was vague",
      ],
      explanation:
        "Duyulan ifade: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "181-listen-24",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Dash",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Duyulan ifade: Dash.",
    },
    {
      id: "181-listen-25",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Semicolon — The results were mixed; however, we proceeded.",
      answer: "Semicolon — The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — The results were mixed; however, we proceeded",
      ],
      explanation:
        "Duyulan ifade: Semicolon — The results were mixed; however, we proceeded..",
    },
  ],
  quiz: [
    {
      id: "quiz-181-mc-1",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Üç şey aldı: süt, pirinç ve çay." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Dash — We need one thing—honesty.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Dash — The answer—if you can call it that—was vague.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "quiz-181-mc-2",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Cevap—buna cevap denebilirse—belirsizdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Dash — We need one thing—honesty.",
        "Semicolon — The results were mixed; however, we proceeded.",
        "Dash — The answer—if you can call it that—was vague.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "quiz-181-mc-3",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Bir şeye ihtiyacımız var—dürüstlük." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Dash — We need one thing—honesty.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Dash — The answer—if you can call it that—was vague.",
        "Semicolon — The results were mixed; however, we proceeded.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Dash — We need one thing—honesty..",
    },
    {
      id: "quiz-181-mc-4",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sonuçlar karışıktı; yine de devam ettik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Dash — We need one thing—honesty.",
        "Colon — She bought three items: milk, rice, and tea.",
        "Dash — The answer—if you can call it that—was vague.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "quiz-181-mc-5",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Sen elma getir; o ekmek getirecek." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Dash — The answer—if you can call it that—was vague.",
        "Semicolon — Bring apples; she will bring bread.",
        "Dash — We need one thing—honesty.",
        "Colon — She bought three items: milk, rice, and tea.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "quiz-181-mc-6",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Tek hedef kaldı: zamanında bitirmek." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Dash — The answer—if you can call it that—was vague.",
        "Dash — We need one thing—honesty.",
        "Colon — One goal remains: finish on time.",
        "Colon — She bought three items: milk, rice, and tea.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Colon — One goal remains: finish on time..",
    },
    {
      id: "quiz-181-mc-7",
      subtopicId: "181-1",
      type: "multiple_choice",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ne demektir?',
      options: [
        "Cevap—buna cevap denebilirse—belirsizdi.",
        "Sonuçlar karışıktı; yine de devam ettik.",
        "Bir şeye ihtiyacımız var—dürüstlük.",
        "Üç şey aldı: süt, pirinç ve çay.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Üç şey aldı: süt, pirinç ve çay..",
    },
    {
      id: "quiz-181-fb-1",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — One goal remains: finish on time.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Tam cümle: Colon — One goal remains: finish on time..",
    },
    {
      id: "quiz-181-fb-2",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — We need one thing—honesty.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Tam cümle: Dash — We need one thing—honesty..",
    },
    {
      id: "quiz-181-fb-3",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The answer—if you can call it that—was vague.",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation:
        "Tam cümle: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "quiz-181-fb-4",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Bring apples; she will bring bread.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "quiz-181-fb-5",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The results were mixed; however, we proceeded.",
      answer: "Semicolon",
      acceptedAnswers: ["Semicolon", "SEMICOLON"],
      explanation:
        "Tam cümle: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "quiz-181-fb-6",
      subtopicId: "181-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — She bought three items: milk, rice, and tea.",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation:
        "Tam cümle: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "quiz-181-tf-1",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — She bought three items: milk, rice, and tea." ifadesinin Türkçesi "Üç şey aldı: süt, pirinç ve çay.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Üç şey aldı: süt, pirinç ve çay..",
    },
    {
      id: "quiz-181-tf-2",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — The answer—if you can call it that—was vague." ifadesinin Türkçesi "Üç şey aldı: süt, pirinç ve çay.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cevap—buna cevap denebilirse—belirsizdi.".',
    },
    {
      id: "quiz-181-tf-3",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Dash — We need one thing—honesty." ifadesinin Türkçesi "Bir şeye ihtiyacımız var—dürüstlük.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bir şeye ihtiyacımız var—dürüstlük..",
    },
    {
      id: "quiz-181-tf-4",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — The results were mixed; however, we proceeded." ifadesinin Türkçesi "Üç şey aldı: süt, pirinç ve çay.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sonuçlar karışıktı; yine de devam ettik.".',
    },
    {
      id: "quiz-181-tf-5",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Semicolon — Bring apples; she will bring bread." ifadesinin Türkçesi "Sen elma getir; o ekmek getirecek.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sen elma getir; o ekmek getirecek..",
    },
    {
      id: "quiz-181-tf-6",
      subtopicId: "181-1",
      type: "true_false",
      prompt:
        '"Colon — One goal remains: finish on time." ifadesinin Türkçesi "Üç şey aldı: süt, pirinç ve çay.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Tek hedef kaldı: zamanında bitirmek.".',
    },
    {
      id: "quiz-181-listen-1",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Colon — She bought three items: milk, rice, and tea.",
      answer: "Colon — She bought three items: milk, rice, and tea.",
      acceptedAnswers: [
        "Colon — She bought three items: milk, rice, and tea.",
        "Colon — She bought three items: milk, rice, and tea",
      ],
      explanation:
        "Duyulan ifade: Colon — She bought three items: milk, rice, and tea..",
    },
    {
      id: "quiz-181-listen-2",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Dash — The answer—if you can call it that—was vague.",
      answer: "Dash — The answer—if you can call it that—was vague.",
      acceptedAnswers: [
        "Dash — The answer—if you can call it that—was vague.",
        "Dash — The answer—if you can call it that—was vague",
      ],
      explanation:
        "Duyulan ifade: Dash — The answer—if you can call it that—was vague..",
    },
    {
      id: "quiz-181-listen-3",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Dash",
      answer: "Dash",
      acceptedAnswers: ["Dash"],
      explanation: "Duyulan ifade: Dash.",
    },
    {
      id: "quiz-181-listen-4",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Semicolon — The results were mixed; however, we proceeded.",
      answer: "Semicolon — The results were mixed; however, we proceeded.",
      acceptedAnswers: [
        "Semicolon — The results were mixed; however, we proceeded.",
        "Semicolon — The results were mixed; however, we proceeded",
      ],
      explanation:
        "Duyulan ifade: Semicolon — The results were mixed; however, we proceeded..",
    },
    {
      id: "quiz-181-listen-5",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Semicolon — Bring apples; she will bring bread.",
      answer: "Semicolon — Bring apples; she will bring bread.",
      acceptedAnswers: [
        "Semicolon — Bring apples; she will bring bread.",
        "Semicolon — Bring apples; she will bring bread",
      ],
      explanation:
        "Duyulan ifade: Semicolon — Bring apples; she will bring bread..",
    },
    {
      id: "quiz-181-listen-6",
      subtopicId: "181-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Colon",
      answer: "Colon",
      acceptedAnswers: ["Colon"],
      explanation: "Duyulan ifade: Colon.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Noktalama bölümünü pekiştiren quiz. Başarılar.",
};
