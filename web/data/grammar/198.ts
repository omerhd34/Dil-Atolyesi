import type { TopicContent } from "@/data/grammar/types";

export const topicContent198: TopicContent = {
  topicId: "198",
  level: "C2",
  title: "İma ve Önvarsayım",
  titleEng: "Implicature and Presupposition",
  titleEx: "Implicature, Presupposition, Grice",
  intro:
    "Bu bölümde **İma ve Önvarsayım** bölümünde **\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** kullanarak bağlama göre anlam ve üslup seçimini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "198-1",
        title: "İma ve Önvarsayım",
        titleEn: "Implicature and Presupposition",
        paragraphs: [
          "**İma ve Önvarsayım** ****\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Implicature\\**, birinde **\\Grice\\** farkını hissettir.",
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
            en: "\\Implicature\\ — Saying 'Some students passed' implicates not all did.",
            tr: "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
            note: "Implicature",
          },
          {
            en: "Conversational \\implicature\\ fills gaps politely.",
            tr: "Söylem içi implicature boşlukları kibarca doldurur.",
            note: "Implicature",
          },
          {
            en: "\\Presupposition\\ — Again presupposes something happened before.",
            tr: "Again bir şeyin daha önce olduğunu varsayar.",
            note: "Presupposition",
          },
          {
            en: "Questions can smuggle \\presupposition\\ in.",
            tr: "Sorular varsayımı içeri sızdırabilir.",
            note: "Presupposition",
          },
          {
            en: "\\Grice\\'s maxims explain cooperative conversation.",
            tr: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
            note: "Grice",
          },
          {
            en: "Flouting a \\Grice\\ maxim can create humour.",
            tr: "Grice ilkesini ihlal etmek mizah yaratabilir.",
            note: "Grice",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "198-mc-1",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" ifadesinin İngilizcesi hangisidir?",
      options: [
        "Presupposition — Again presupposes something happened before.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
        "Conversational implicature fills gaps politely.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-mc-2",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Söylem içi implicature boşlukları kibarca doldurur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Presupposition — Again presupposes something happened before.",
        "Questions can smuggle presupposition in.",
        "Conversational implicature fills gaps politely.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-mc-3",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Again bir şeyin daha önce olduğunu varsayar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Presupposition — Again presupposes something happened before.",
        "Conversational implicature fills gaps politely.",
        "Questions can smuggle presupposition in.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "198-mc-4",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Sorular varsayımı içeri sızdırabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Questions can smuggle presupposition in.",
        "Presupposition — Again presupposes something happened before.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Conversational implicature fills gaps politely.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Questions can smuggle presupposition in..",
    },
    {
      id: "198-mc-5",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice ilkeleri işbirlikçi konuşmayı açıklar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Presupposition — Again presupposes something happened before.",
        "Conversational implicature fills gaps politely.",
        "Grice's maxims explain cooperative conversation.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-mc-6",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice ilkesini ihlal etmek mizah yaratabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Conversational implicature fills gaps politely.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Presupposition — Again presupposes something happened before.",
        "Flouting a Grice maxim can create humour.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Flouting a Grice maxim can create humour..",
    },
    {
      id: "198-mc-7",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" ne demektir?",
      options: [
        "Sorular varsayımı içeri sızdırabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Again bir şeyin daha önce olduğunu varsayar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
    {
      id: "198-mc-8",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"Conversational implicature fills gaps politely." ne demektir?',
      options: [
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Sorular varsayımı içeri sızdırabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Again bir şeyin daha önce olduğunu varsayar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Söylem içi implicature boşlukları kibarca doldurur..",
    },
    {
      id: "198-mc-9",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Presupposition — Again presupposes something happened before." ne demektir?',
      options: [
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Sorular varsayımı içeri sızdırabilir.",
        "Again bir şeyin daha önce olduğunu varsayar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Again bir şeyin daha önce olduğunu varsayar..",
    },
    {
      id: "198-mc-10",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"Questions can smuggle presupposition in." ne demektir?',
      options: [
        "Sorular varsayımı içeri sızdırabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Again bir şeyin daha önce olduğunu varsayar.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Sorular varsayımı içeri sızdırabilir..",
    },
    {
      id: "198-mc-11",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ne demektir?',
      options: [
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Grice ilkeleri işbirlikçi konuşmayı açıklar..",
    },
    {
      id: "198-mc-12",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"Flouting a Grice maxim can create humour." ne demektir?',
      options: [
        "Again bir şeyin daha önce olduğunu varsayar.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Grice ilkesini ihlal etmek mizah yaratabilir..",
    },
    {
      id: "198-mc-13",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" için doğru İngilizce hangisi?",
      options: [
        "Conversational implicature fills gaps politely.",
        "Presupposition — Again presupposes something happened before.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-mc-14",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Söylem içi implicature boşlukları kibarca doldurur." için doğru İngilizce hangisi?',
      options: [
        "Conversational implicature fills gaps politely.",
        "Presupposition — Again presupposes something happened before.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-mc-15",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Again bir şeyin daha önce olduğunu varsayar." için doğru İngilizce hangisi?',
      options: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
        "Conversational implicature fills gaps politely.",
        "Presupposition — Again presupposes something happened before.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "198-mc-16",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Sorular varsayımı içeri sızdırabilir." için doğru İngilizce hangisi?',
      options: [
        "Questions can smuggle presupposition in.",
        "Presupposition — Again presupposes something happened before.",
        "Conversational implicature fills gaps politely.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Questions can smuggle presupposition in..",
    },
    {
      id: "198-mc-17",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice ilkeleri işbirlikçi konuşmayı açıklar." için doğru İngilizce hangisi?',
      options: [
        "Presupposition — Again presupposes something happened before.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Grice's maxims explain cooperative conversation.",
        "Conversational implicature fills gaps politely.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-mc-18",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice ilkesini ihlal etmek mizah yaratabilir." için doğru İngilizce hangisi?',
      options: [
        "Conversational implicature fills gaps politely.",
        "Flouting a Grice maxim can create humour.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Presupposition — Again presupposes something happened before.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Flouting a Grice maxim can create humour..",
    },
    {
      id: "198-mc-19",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" için Türkçesi hangisidir?",
      options: [
        "Sorular varsayımı içeri sızdırabilir.",
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
    {
      id: "198-mc-20",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Conversational implicature fills gaps politely." için Türkçesi hangisidir?',
      options: [
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Sorular varsayımı içeri sızdırabilir.",
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Söylem içi implicature boşlukları kibarca doldurur..",
    },
    {
      id: "198-mc-21",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Presupposition — Again presupposes something happened before." için Türkçesi hangisidir?',
      options: [
        "Sorular varsayımı içeri sızdırabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Again bir şeyin daha önce olduğunu varsayar..",
    },
    {
      id: "198-mc-22",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Questions can smuggle presupposition in." için Türkçesi hangisidir?',
      options: [
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Sorular varsayımı içeri sızdırabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sorular varsayımı içeri sızdırabilir..",
    },
    {
      id: "198-mc-23",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." için Türkçesi hangisidir?',
      options: [
        "Again bir şeyin daha önce olduğunu varsayar.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Grice ilkeleri işbirlikçi konuşmayı açıklar..",
    },
    {
      id: "198-mc-24",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Flouting a Grice maxim can create humour." için Türkçesi hangisidir?',
      options: [
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Again bir şeyin daha önce olduğunu varsayar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Grice ilkesini ihlal etmek mizah yaratabilir..",
    },
    {
      id: "198-mc-25",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" ifadesinin İngilizcesi hangisidir?",
      options: [
        "Presupposition — Again presupposes something happened before.",
        "Questions can smuggle presupposition in.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Conversational implicature fills gaps politely.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Implicature — Saying 'Some students passed' implicates not all did..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "198-fb-1",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Saying 'Some students passed' implicates not all did.",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-fb-2",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Conversational _____ fills gaps politely.",
      answer: "implicature",
      acceptedAnswers: ["implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-fb-3",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Again presupposes something happened before.",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition", "PRESUPPOSITION"],
      explanation:
        "Tam cümle: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "198-fb-4",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Questions can smuggle _____ in.",
      answer: "presupposition",
      acceptedAnswers: ["presupposition", "PRESUPPOSITION"],
      explanation: "Tam cümle: Questions can smuggle presupposition in..",
    },
    {
      id: "198-fb-5",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Grice's maxims explain cooperative _____.",
      answer: "conversation",
      acceptedAnswers: ["conversation", "CONVERSATION"],
      explanation:
        "Tam cümle: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-fb-6",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Flouting a _____ maxim can create humour.",
      answer: "Grice",
      acceptedAnswers: ["Grice", "GRICE"],
      explanation: "Tam cümle: Flouting a Grice maxim can create humour..",
    },
    {
      id: "198-fb-7",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Saying 'Some students passed' implicates not all did.",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-fb-8",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Conversational _____ fills gaps politely.",
      answer: "implicature",
      acceptedAnswers: ["implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-fb-9",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Again presupposes something happened before.",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition", "PRESUPPOSITION"],
      explanation:
        "Tam cümle: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "198-fb-10",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Questions can smuggle _____ in.",
      answer: "presupposition",
      acceptedAnswers: ["presupposition", "PRESUPPOSITION"],
      explanation: "Tam cümle: Questions can smuggle presupposition in..",
    },
    {
      id: "198-fb-11",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ maxims explain cooperative conversation.",
      answer: "Grice's",
      acceptedAnswers: ["Grice's", "GRICE'S"],
      explanation:
        "Tam cümle: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-fb-12",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Flouting a _____ maxim can create humour.",
      answer: "Grice",
      acceptedAnswers: ["Grice", "GRICE"],
      explanation: "Tam cümle: Flouting a Grice maxim can create humour..",
    },
    {
      id: "198-fb-13",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Saying 'Some students passed' implicates not all did.",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-fb-14",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Conversational _____ fills gaps politely.",
      answer: "implicature",
      acceptedAnswers: ["implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-fb-15",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Again presupposes something happened before.",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition", "PRESUPPOSITION"],
      explanation:
        "Tam cümle: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "198-fb-16",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Questions can smuggle _____ in.",
      answer: "presupposition",
      acceptedAnswers: ["presupposition", "PRESUPPOSITION"],
      explanation: "Tam cümle: Questions can smuggle presupposition in..",
    },
    {
      id: "198-fb-17",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Grice's _____ explain cooperative conversation.",
      answer: "maxims",
      acceptedAnswers: ["maxims", "MAXIMS"],
      explanation:
        "Tam cümle: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-fb-18",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Flouting a _____ maxim can create humour.",
      answer: "Grice",
      acceptedAnswers: ["Grice", "GRICE"],
      explanation: "Tam cümle: Flouting a Grice maxim can create humour..",
    },
    {
      id: "198-fb-19",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Saying 'Some students passed' implicates not all did.",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-fb-20",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Conversational _____ fills gaps politely.",
      answer: "implicature",
      acceptedAnswers: ["implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-fb-21",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Again presupposes something happened before.",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition", "PRESUPPOSITION"],
      explanation:
        "Tam cümle: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "198-fb-22",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Questions can smuggle _____ in.",
      answer: "presupposition",
      acceptedAnswers: ["presupposition", "PRESUPPOSITION"],
      explanation: "Tam cümle: Questions can smuggle presupposition in..",
    },
    {
      id: "198-fb-23",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Grice's maxims _____ cooperative conversation.",
      answer: "explain",
      acceptedAnswers: ["explain", "EXPLAIN"],
      explanation:
        "Tam cümle: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-fb-24",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Flouting a _____ maxim can create humour.",
      answer: "Grice",
      acceptedAnswers: ["Grice", "GRICE"],
      explanation: "Tam cümle: Flouting a Grice maxim can create humour..",
    },
    {
      id: "198-fb-25",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Saying 'Some students passed' implicates not all did.",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Implicature — Saying 'Some students passed' implicates not all did..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "198-tf-1",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" ifadesinin Türkçesi \"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\".",
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
    {
      id: "198-tf-2",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Conversational implicature fills gaps politely." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Söylem içi implicature boşlukları kibarca doldurur.".',
    },
    {
      id: "198-tf-3",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Presupposition — Again presupposes something happened before." ifadesinin Türkçesi "Again bir şeyin daha önce olduğunu varsayar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Again bir şeyin daha önce olduğunu varsayar..",
    },
    {
      id: "198-tf-4",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Questions can smuggle presupposition in." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorular varsayımı içeri sızdırabilir.".',
    },
    {
      id: "198-tf-5",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ifadesinin Türkçesi "Grice ilkeleri işbirlikçi konuşmayı açıklar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Grice ilkeleri işbirlikçi konuşmayı açıklar..",
    },
    {
      id: "198-tf-6",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Flouting a Grice maxim can create humour." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Grice ilkesini ihlal etmek mizah yaratabilir.".',
    },
    {
      id: "198-tf-7",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" ifadesinin Türkçesi \"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\".",
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
    {
      id: "198-tf-8",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Conversational implicature fills gaps politely." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Söylem içi implicature boşlukları kibarca doldurur.".',
    },
    {
      id: "198-tf-9",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Presupposition — Again presupposes something happened before." ifadesinin Türkçesi "Again bir şeyin daha önce olduğunu varsayar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Again bir şeyin daha önce olduğunu varsayar..",
    },
    {
      id: "198-tf-10",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Questions can smuggle presupposition in." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorular varsayımı içeri sızdırabilir.".',
    },
    {
      id: "198-tf-11",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ifadesinin Türkçesi "Grice ilkeleri işbirlikçi konuşmayı açıklar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Grice ilkeleri işbirlikçi konuşmayı açıklar..",
    },
    {
      id: "198-tf-12",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Flouting a Grice maxim can create humour." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Grice ilkesini ihlal etmek mizah yaratabilir.".',
    },
    {
      id: "198-tf-13",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" ifadesinin Türkçesi \"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\".",
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
    {
      id: "198-tf-14",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Conversational implicature fills gaps politely." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Söylem içi implicature boşlukları kibarca doldurur.".',
    },
    {
      id: "198-tf-15",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Presupposition — Again presupposes something happened before." ifadesinin Türkçesi "Again bir şeyin daha önce olduğunu varsayar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Again bir şeyin daha önce olduğunu varsayar..",
    },
    {
      id: "198-tf-16",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Questions can smuggle presupposition in." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorular varsayımı içeri sızdırabilir.".',
    },
    {
      id: "198-tf-17",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ifadesinin Türkçesi "Grice ilkeleri işbirlikçi konuşmayı açıklar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Grice ilkeleri işbirlikçi konuşmayı açıklar..",
    },
    {
      id: "198-tf-18",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Flouting a Grice maxim can create humour." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Grice ilkesini ihlal etmek mizah yaratabilir.".',
    },
    {
      id: "198-tf-19",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" ifadesinin Türkçesi \"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\".",
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
    {
      id: "198-tf-20",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Conversational implicature fills gaps politely." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Söylem içi implicature boşlukları kibarca doldurur.".',
    },
    {
      id: "198-tf-21",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Presupposition — Again presupposes something happened before." ifadesinin Türkçesi "Again bir şeyin daha önce olduğunu varsayar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Again bir şeyin daha önce olduğunu varsayar..",
    },
    {
      id: "198-tf-22",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Questions can smuggle presupposition in." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorular varsayımı içeri sızdırabilir.".',
    },
    {
      id: "198-tf-23",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ifadesinin Türkçesi "Grice ilkeleri işbirlikçi konuşmayı açıklar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Grice ilkeleri işbirlikçi konuşmayı açıklar..",
    },
    {
      id: "198-tf-24",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Flouting a Grice maxim can create humour." ifadesinin Türkçesi "\'Bazı öğrenciler geçti\' demek hepsinin geçmediğini implicature yapar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Grice ilkesini ihlal etmek mizah yaratabilir.".',
    },
    {
      id: "198-tf-25",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Implicature — Saying 'Some students passed' implicates not all did.\" ifadesinin Türkçesi \"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\".",
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: 'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar..",
    },
  ],
  exercisesMatching: [
    {
      id: "198-match-1",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Implicature — Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "implicature",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition — Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "presupposition",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
      ],
    },
    {
      id: "198-match-2",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
      ],
    },
    {
      id: "198-match-3",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Presupposition — Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "presupposition",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Grice",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
      ],
    },
    {
      id: "198-match-4",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Implicature",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
      ],
    },
    {
      id: "198-match-5",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Grice",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Implicature — Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "implicature",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
      ],
    },
    {
      id: "198-match-6",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Implicature",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
      ],
    },
    {
      id: "198-match-7",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Implicature — Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "implicature",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition — Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "presupposition",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
      ],
    },
    {
      id: "198-match-8",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
      ],
    },
    {
      id: "198-match-9",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Presupposition — Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "presupposition",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Grice",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
      ],
    },
    {
      id: "198-match-10",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Implicature",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
      ],
    },
    {
      id: "198-match-11",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Grice",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Implicature — Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "implicature",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
      ],
    },
    {
      id: "198-match-12",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Implicature",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
      ],
    },
    {
      id: "198-match-13",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Implicature — Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "implicature",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition — Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "presupposition",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
      ],
    },
    {
      id: "198-match-14",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Presupposition",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
      ],
    },
    {
      id: "198-match-15",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Presupposition — Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "presupposition",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Grice",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "198-cw-1",
      subtopicId: "198-1",
      type: "crossword",
      rows: 15,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "IMPLICATURE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "SAYING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "SOME",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "STUDENTS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "PASSED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "IMPLICATES",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "ALL",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" karşılığındaki kelime",
          answer: "DID",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Söylem içi implicature boşlukları kibarca doldurur." karşılığındaki kelime',
          answer: "CONVERSATIONAL",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Söylem içi implicature boşlukları kibarca doldurur." karşılığındaki kelime',
          answer: "FILLS",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Söylem içi implicature boşlukları kibarca doldurur." karşılığındaki kelime',
          answer: "GAPS",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Söylem içi implicature boşlukları kibarca doldurur." karşılığındaki kelime',
          answer: "POLITELY",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Again bir şeyin daha önce olduğunu varsayar." karşılığındaki kelime',
          answer: "PRESUPPOSITION",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Again bir şeyin daha önce olduğunu varsayar." karşılığındaki kelime',
          answer: "AGAIN",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Again bir şeyin daha önce olduğunu varsayar." karşılığındaki kelime',
          answer: "PRESUPPOSES",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "198-listen-1",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      answer:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "implicature — saying 'some students passed' implicates not all did.",
        "Implicature — Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan ifade: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-listen-2",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Conversational implicature fills gaps politely.",
      answer: "Conversational implicature fills gaps politely.",
      acceptedAnswers: [
        "Conversational implicature fills gaps politely.",
        "Conversational implicature fills gaps politely",
      ],
      explanation:
        "Duyulan ifade: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-listen-3",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Presupposition",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition"],
      explanation: "Duyulan ifade: Presupposition.",
    },
    {
      id: "198-listen-4",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Questions can smuggle presupposition in.",
      answer: "Questions can smuggle presupposition in.",
      acceptedAnswers: [
        "Questions can smuggle presupposition in.",
        "Questions can smuggle presupposition in",
      ],
      explanation: "Duyulan ifade: Questions can smuggle presupposition in..",
    },
    {
      id: "198-listen-5",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Grice's maxims explain cooperative conversation.",
      answer: "Grice's maxims explain cooperative conversation.",
      acceptedAnswers: [
        "Grice's maxims explain cooperative conversation.",
        "Grice's maxims explain cooperative conversation",
      ],
      explanation:
        "Duyulan ifade: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-listen-6",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Grice",
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation: "Duyulan ifade: Grice.",
    },
    {
      id: "198-listen-7",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      answer:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "implicature — saying 'some students passed' implicates not all did.",
        "Implicature — Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan ifade: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-listen-8",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Conversational implicature fills gaps politely.",
      answer: "Conversational implicature fills gaps politely.",
      acceptedAnswers: [
        "Conversational implicature fills gaps politely.",
        "Conversational implicature fills gaps politely",
      ],
      explanation:
        "Duyulan ifade: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-listen-9",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Presupposition",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition"],
      explanation: "Duyulan ifade: Presupposition.",
    },
    {
      id: "198-listen-10",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Questions can smuggle presupposition in.",
      answer: "Questions can smuggle presupposition in.",
      acceptedAnswers: [
        "Questions can smuggle presupposition in.",
        "Questions can smuggle presupposition in",
      ],
      explanation: "Duyulan ifade: Questions can smuggle presupposition in..",
    },
    {
      id: "198-listen-11",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Grice's maxims explain cooperative conversation.",
      answer: "Grice's maxims explain cooperative conversation.",
      acceptedAnswers: [
        "Grice's maxims explain cooperative conversation.",
        "Grice's maxims explain cooperative conversation",
      ],
      explanation:
        "Duyulan ifade: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-listen-12",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Grice",
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation: "Duyulan ifade: Grice.",
    },
    {
      id: "198-listen-13",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      answer:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "implicature — saying 'some students passed' implicates not all did.",
        "Implicature — Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan ifade: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-listen-14",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Conversational implicature fills gaps politely.",
      answer: "Conversational implicature fills gaps politely.",
      acceptedAnswers: [
        "Conversational implicature fills gaps politely.",
        "Conversational implicature fills gaps politely",
      ],
      explanation:
        "Duyulan ifade: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-listen-15",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Presupposition",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition"],
      explanation: "Duyulan ifade: Presupposition.",
    },
    {
      id: "198-listen-16",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Questions can smuggle presupposition in.",
      answer: "Questions can smuggle presupposition in.",
      acceptedAnswers: [
        "Questions can smuggle presupposition in.",
        "Questions can smuggle presupposition in",
      ],
      explanation: "Duyulan ifade: Questions can smuggle presupposition in..",
    },
    {
      id: "198-listen-17",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Grice's maxims explain cooperative conversation.",
      answer: "Grice's maxims explain cooperative conversation.",
      acceptedAnswers: [
        "Grice's maxims explain cooperative conversation.",
        "Grice's maxims explain cooperative conversation",
      ],
      explanation:
        "Duyulan ifade: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-listen-18",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Grice",
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation: "Duyulan ifade: Grice.",
    },
    {
      id: "198-listen-19",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      answer:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "implicature — saying 'some students passed' implicates not all did.",
        "Implicature — Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan ifade: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "198-listen-20",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Conversational implicature fills gaps politely.",
      answer: "Conversational implicature fills gaps politely.",
      acceptedAnswers: [
        "Conversational implicature fills gaps politely.",
        "Conversational implicature fills gaps politely",
      ],
      explanation:
        "Duyulan ifade: Conversational implicature fills gaps politely..",
    },
    {
      id: "198-listen-21",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Presupposition",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition"],
      explanation: "Duyulan ifade: Presupposition.",
    },
    {
      id: "198-listen-22",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Questions can smuggle presupposition in.",
      answer: "Questions can smuggle presupposition in.",
      acceptedAnswers: [
        "Questions can smuggle presupposition in.",
        "Questions can smuggle presupposition in",
      ],
      explanation: "Duyulan ifade: Questions can smuggle presupposition in..",
    },
    {
      id: "198-listen-23",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Grice's maxims explain cooperative conversation.",
      answer: "Grice's maxims explain cooperative conversation.",
      acceptedAnswers: [
        "Grice's maxims explain cooperative conversation.",
        "Grice's maxims explain cooperative conversation",
      ],
      explanation:
        "Duyulan ifade: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "198-listen-24",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Grice",
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation: "Duyulan ifade: Grice.",
    },
    {
      id: "198-listen-25",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      answer:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "implicature — saying 'some students passed' implicates not all did.",
        "Implicature — Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan ifade: Implicature — Saying 'Some students passed' implicates not all did..",
    },
  ],
  quiz: [
    {
      id: "quiz-198-mc-1",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Sorular varsayımı içeri sızdırabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Flouting a Grice maxim can create humour.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
        "Grice's maxims explain cooperative conversation.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Questions can smuggle presupposition in..",
    },
    {
      id: "quiz-198-mc-2",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice ilkeleri işbirlikçi konuşmayı açıklar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Flouting a Grice maxim can create humour.",
        "Grice's maxims explain cooperative conversation.",
        "Questions can smuggle presupposition in.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "quiz-198-mc-3",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice ilkesini ihlal etmek mizah yaratabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
        "Grice's maxims explain cooperative conversation.",
        "Flouting a Grice maxim can create humour.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Flouting a Grice maxim can create humour..",
    },
    {
      id: "quiz-198-mc-4",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" ifadesinin İngilizcesi hangisidir?",
      options: [
        "Grice's maxims explain cooperative conversation.",
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "Questions can smuggle presupposition in.",
        "Flouting a Grice maxim can create humour.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "quiz-198-mc-5",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Söylem içi implicature boşlukları kibarca doldurur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Conversational implicature fills gaps politely.",
        "Flouting a Grice maxim can create humour.",
        "Questions can smuggle presupposition in.",
        "Grice's maxims explain cooperative conversation.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Conversational implicature fills gaps politely..",
    },
    {
      id: "quiz-198-mc-6",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Again bir şeyin daha önce olduğunu varsayar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Flouting a Grice maxim can create humour.",
        "Grice's maxims explain cooperative conversation.",
        "Presupposition — Again presupposes something happened before.",
        "Questions can smuggle presupposition in.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "quiz-198-mc-7",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"Questions can smuggle presupposition in." ne demektir?',
      options: [
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "Sorular varsayımı içeri sızdırabilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sorular varsayımı içeri sızdırabilir..",
    },
    {
      id: "quiz-198-fb-1",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Again presupposes something happened before.",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition", "PRESUPPOSITION"],
      explanation:
        "Tam cümle: Presupposition — Again presupposes something happened before..",
    },
    {
      id: "quiz-198-fb-2",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Flouting a _____ maxim can create humour.",
      answer: "Grice",
      acceptedAnswers: ["Grice", "GRICE"],
      explanation: "Tam cümle: Flouting a Grice maxim can create humour..",
    },
    {
      id: "quiz-198-fb-3",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Grice's maxims _____ cooperative conversation.",
      answer: "explain",
      acceptedAnswers: ["explain", "EXPLAIN"],
      explanation:
        "Tam cümle: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "quiz-198-fb-4",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Conversational _____ fills gaps politely.",
      answer: "implicature",
      acceptedAnswers: ["implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Conversational implicature fills gaps politely..",
    },
    {
      id: "quiz-198-fb-5",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Saying 'Some students passed' implicates not all did.",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature", "IMPLICATURE"],
      explanation:
        "Tam cümle: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "quiz-198-fb-6",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Questions can smuggle _____ in.",
      answer: "presupposition",
      acceptedAnswers: ["presupposition", "PRESUPPOSITION"],
      explanation: "Tam cümle: Questions can smuggle presupposition in..",
    },
    {
      id: "quiz-198-tf-1",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Questions can smuggle presupposition in." ifadesinin Türkçesi "Sorular varsayımı içeri sızdırabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorular varsayımı içeri sızdırabilir..",
    },
    {
      id: "quiz-198-tf-2",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ifadesinin Türkçesi "Sorular varsayımı içeri sızdırabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Grice ilkeleri işbirlikçi konuşmayı açıklar.".',
    },
    {
      id: "quiz-198-tf-3",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Flouting a Grice maxim can create humour." ifadesinin Türkçesi "Grice ilkesini ihlal etmek mizah yaratabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Grice ilkesini ihlal etmek mizah yaratabilir..",
    },
    {
      id: "quiz-198-tf-4",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Implicature — Saying \'Some students passed\' implicates not all did." ifadesinin Türkçesi "Sorular varsayımı içeri sızdırabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe \"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\".",
    },
    {
      id: "quiz-198-tf-5",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Conversational implicature fills gaps politely." ifadesinin Türkçesi "Söylem içi implicature boşlukları kibarca doldurur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylem içi implicature boşlukları kibarca doldurur..",
    },
    {
      id: "quiz-198-tf-6",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Presupposition — Again presupposes something happened before." ifadesinin Türkçesi "Sorular varsayımı içeri sızdırabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Again bir şeyin daha önce olduğunu varsayar.".',
    },
    {
      id: "quiz-198-listen-1",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Questions can smuggle presupposition in.",
      answer: "Questions can smuggle presupposition in.",
      acceptedAnswers: [
        "Questions can smuggle presupposition in.",
        "Questions can smuggle presupposition in",
      ],
      explanation: "Duyulan ifade: Questions can smuggle presupposition in..",
    },
    {
      id: "quiz-198-listen-2",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Grice's maxims explain cooperative conversation.",
      answer: "Grice's maxims explain cooperative conversation.",
      acceptedAnswers: [
        "Grice's maxims explain cooperative conversation.",
        "Grice's maxims explain cooperative conversation",
      ],
      explanation:
        "Duyulan ifade: Grice's maxims explain cooperative conversation..",
    },
    {
      id: "quiz-198-listen-3",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Grice",
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation: "Duyulan ifade: Grice.",
    },
    {
      id: "quiz-198-listen-4",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      answer:
        "Implicature — Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Implicature — Saying 'Some students passed' implicates not all did.",
        "implicature — saying 'some students passed' implicates not all did.",
        "Implicature — Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan ifade: Implicature — Saying 'Some students passed' implicates not all did..",
    },
    {
      id: "quiz-198-listen-5",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Conversational implicature fills gaps politely.",
      answer: "Conversational implicature fills gaps politely.",
      acceptedAnswers: [
        "Conversational implicature fills gaps politely.",
        "Conversational implicature fills gaps politely",
      ],
      explanation:
        "Duyulan ifade: Conversational implicature fills gaps politely..",
    },
    {
      id: "quiz-198-listen-6",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Presupposition",
      answer: "Presupposition",
      acceptedAnswers: ["Presupposition"],
      explanation: "Duyulan ifade: Presupposition.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İma ve Önvarsayım bölümünü pekiştiren quiz. Başarılar.",
};
