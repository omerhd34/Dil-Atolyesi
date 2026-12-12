import type { TopicContent } from "@/data/grammar/types";

export const topicContent203: TopicContent = {
  topicId: "203",
  level: "C2",
  title: "İroni, Alay ve Hiciv",
  titleEng: "Irony, Sarcasm and Satire",
  titleEx: "Irony, Sarcasm, Satire, Tone",
  intro:
    "Bu bölümde **İroni, Alay ve Hiciv** bölümünde **\\Irony\\**, **\\Sarcasm\\**, **\\Satire\\** ve **\\Tone\\** yapılarını kullanarak bağlama göre anlam ve üslup seçimini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "203-1",
        title: "İroni, Alay ve Hiciv",
        titleEn: "Irony, Sarcasm and Satire",
        paragraphs: [
          "**İroni, Alay ve Hiciv** ****\\Irony\\**, **\\Sarcasm\\**, **\\Satire\\**, **\\Tone\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Irony\\**, birinde **\\Tone\\** farkını hissettir.",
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
            en: "\\Irony\\ says one thing but means another.",
            tr: "İroni bir şey söyler ama başkasını kasteder.",
            note: "Irony",
          },
          {
            en: "Tone of voice often signals \\irony\\.",
            tr: "Ses tonu çoğu zaman ironiyi işaret eder.",
            note: "Irony",
          },
          {
            en: "\\Sarcasm\\ can wound even when it sounds funny.",
            tr: "Alaycılık komik duysa bile yaralayabilir.",
            note: "Sarcasm",
          },
          {
            en: "Avoid \\sarcasm\\ in sensitive feedback.",
            tr: "Hassas geri bildirimde alaycılıktan kaçın.",
            note: "Sarcasm",
          },
          {
            en: "\\Satire\\ criticises society through exaggeration.",
            tr: "Hiciv toplumu abartıyla eleştirir.",
            note: "Satire",
          },
          {
            en: "Readers must recognise \\satire\\ to get the joke.",
            tr: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
            note: "Satire",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "203-mc-1",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"İroni bir şey söyler ama başkasını kasteder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid sarcasm in sensitive feedback.",
        "Irony says one thing but means another.",
        "Sarcasm can wound even when it sounds funny.",
        "Tone of voice often signals irony.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Irony says one thing but means another..",
    },
    {
      id: "203-mc-2",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Ses tonu çoğu zaman ironiyi işaret eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid sarcasm in sensitive feedback.",
        "Irony says one thing but means another.",
        "Sarcasm can wound even when it sounds funny.",
        "Tone of voice often signals irony.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Tone of voice often signals irony..",
    },
    {
      id: "203-mc-3",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Alaycılık komik duysa bile yaralayabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Irony says one thing but means another.",
        "Tone of voice often signals irony.",
        "Sarcasm can wound even when it sounds funny.",
        "Avoid sarcasm in sensitive feedback.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "203-mc-4",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Hassas geri bildirimde alaycılıktan kaçın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Sarcasm can wound even when it sounds funny.",
        "Irony says one thing but means another.",
        "Avoid sarcasm in sensitive feedback.",
        "Tone of voice often signals irony.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-mc-5",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Hiciv toplumu abartıyla eleştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Irony says one thing but means another.",
        "Sarcasm can wound even when it sounds funny.",
        "Satire criticises society through exaggeration.",
        "Tone of voice often signals irony.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Satire criticises society through exaggeration..",
    },
    {
      id: "203-mc-6",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Şakayı anlamak için okuyucu hicivi tanımalıdır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Readers must recognise satire to get the joke.",
        "Sarcasm can wound even when it sounds funny.",
        "Tone of voice often signals irony.",
        "Irony says one thing but means another.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Readers must recognise satire to get the joke..",
    },
    {
      id: "203-mc-7",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Irony says one thing but means another." ne demektir?',
      options: [
        "Alaycılık komik duysa bile yaralayabilir.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: İroni bir şey söyler ama başkasını kasteder..",
    },
    {
      id: "203-mc-8",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Tone of voice often signals irony." ne demektir?',
      options: [
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Alaycılık komik duysa bile yaralayabilir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Ses tonu çoğu zaman ironiyi işaret eder..",
    },
    {
      id: "203-mc-9",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Sarcasm can wound even when it sounds funny." ne demektir?',
      options: [
        "İroni bir şey söyler ama başkasını kasteder.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Alaycılık komik duysa bile yaralayabilir..",
    },
    {
      id: "203-mc-10",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Avoid sarcasm in sensitive feedback." ne demektir?',
      options: [
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Hassas geri bildirimde alaycılıktan kaçın..",
    },
    {
      id: "203-mc-11",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Satire criticises society through exaggeration." ne demektir?',
      options: [
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Hiciv toplumu abartıyla eleştirir.",
        "İroni bir şey söyler ama başkasını kasteder.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Hiciv toplumu abartıyla eleştirir..",
    },
    {
      id: "203-mc-12",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Readers must recognise satire to get the joke." ne demektir?',
      options: [
        "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Şakayı anlamak için okuyucu hicivi tanımalıdır..",
    },
    {
      id: "203-mc-13",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"İroni bir şey söyler ama başkasını kasteder." için doğru İngilizce hangisi?',
      options: [
        "Avoid sarcasm in sensitive feedback.",
        "Irony says one thing but means another.",
        "Tone of voice often signals irony.",
        "Sarcasm can wound even when it sounds funny.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Irony says one thing but means another..",
    },
    {
      id: "203-mc-14",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Ses tonu çoğu zaman ironiyi işaret eder." için doğru İngilizce hangisi?',
      options: [
        "Tone of voice often signals irony.",
        "Irony says one thing but means another.",
        "Sarcasm can wound even when it sounds funny.",
        "Avoid sarcasm in sensitive feedback.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Tone of voice often signals irony..",
    },
    {
      id: "203-mc-15",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Alaycılık komik duysa bile yaralayabilir." için doğru İngilizce hangisi?',
      options: [
        "Tone of voice often signals irony.",
        "Sarcasm can wound even when it sounds funny.",
        "Avoid sarcasm in sensitive feedback.",
        "Irony says one thing but means another.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "203-mc-16",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Hassas geri bildirimde alaycılıktan kaçın." için doğru İngilizce hangisi?',
      options: [
        "Avoid sarcasm in sensitive feedback.",
        "Sarcasm can wound even when it sounds funny.",
        "Irony says one thing but means another.",
        "Tone of voice often signals irony.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-mc-17",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Hiciv toplumu abartıyla eleştirir." için doğru İngilizce hangisi?',
      options: [
        "Irony says one thing but means another.",
        "Satire criticises society through exaggeration.",
        "Tone of voice often signals irony.",
        "Sarcasm can wound even when it sounds funny.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Satire criticises society through exaggeration..",
    },
    {
      id: "203-mc-18",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Şakayı anlamak için okuyucu hicivi tanımalıdır." için doğru İngilizce hangisi?',
      options: [
        "Sarcasm can wound even when it sounds funny.",
        "Irony says one thing but means another.",
        "Tone of voice often signals irony.",
        "Readers must recognise satire to get the joke.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Readers must recognise satire to get the joke..",
    },
    {
      id: "203-mc-19",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Irony says one thing but means another." için Türkçesi hangisidir?',
      options: [
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: İroni bir şey söyler ama başkasını kasteder..",
    },
    {
      id: "203-mc-20",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Tone of voice often signals irony." için Türkçesi hangisidir?',
      options: [
        "Alaycılık komik duysa bile yaralayabilir.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Ses tonu çoğu zaman ironiyi işaret eder..",
    },
    {
      id: "203-mc-21",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Sarcasm can wound even when it sounds funny." için Türkçesi hangisidir?',
      options: [
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Alaycılık komik duysa bile yaralayabilir..",
    },
    {
      id: "203-mc-22",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Avoid sarcasm in sensitive feedback." için Türkçesi hangisidir?',
      options: [
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "İroni bir şey söyler ama başkasını kasteder.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Hassas geri bildirimde alaycılıktan kaçın..",
    },
    {
      id: "203-mc-23",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Satire criticises society through exaggeration." için Türkçesi hangisidir?',
      options: [
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Hiciv toplumu abartıyla eleştirir.",
        "Alaycılık komik duysa bile yaralayabilir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Hiciv toplumu abartıyla eleştirir..",
    },
    {
      id: "203-mc-24",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Readers must recognise satire to get the joke." için Türkçesi hangisidir?',
      options: [
        "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Şakayı anlamak için okuyucu hicivi tanımalıdır..",
    },
    {
      id: "203-mc-25",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"İroni bir şey söyler ama başkasını kasteder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Tone of voice often signals irony.",
        "Irony says one thing but means another.",
        "Avoid sarcasm in sensitive feedback.",
        "Sarcasm can wound even when it sounds funny.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Irony says one thing but means another..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "203-fb-1",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ says one thing but means another.",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
      explanation: "Tam cümle: Irony says one thing but means another..",
    },
    {
      id: "203-fb-2",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Tone of voice often signals _____.",
      answer: "irony",
      acceptedAnswers: ["irony", "IRONY"],
      explanation: "Tam cümle: Tone of voice often signals irony..",
    },
    {
      id: "203-fb-3",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can wound even when it sounds funny.",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Tam cümle: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "203-fb-4",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Avoid _____ in sensitive feedback.",
      answer: "sarcasm",
      acceptedAnswers: ["sarcasm"],
      explanation: "Tam cümle: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-fb-5",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ criticises society through exaggeration.",
      answer: "Satire",
      acceptedAnswers: ["Satire", "SATIRE"],
      explanation:
        "Tam cümle: Satire criticises society through exaggeration..",
    },
    {
      id: "203-fb-6",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Readers must recognise _____ to get the joke.",
      answer: "satire",
      acceptedAnswers: ["satire", "SATIRE"],
      explanation: "Tam cümle: Readers must recognise satire to get the joke..",
    },
    {
      id: "203-fb-7",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ says one thing but means another.",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
      explanation: "Tam cümle: Irony says one thing but means another..",
    },
    {
      id: "203-fb-8",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Tone of voice often signals _____.",
      answer: "irony",
      acceptedAnswers: ["irony", "IRONY"],
      explanation: "Tam cümle: Tone of voice often signals irony..",
    },
    {
      id: "203-fb-9",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can wound even when it sounds funny.",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Tam cümle: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "203-fb-10",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Avoid _____ in sensitive feedback.",
      answer: "sarcasm",
      acceptedAnswers: ["sarcasm"],
      explanation: "Tam cümle: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-fb-11",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ criticises society through exaggeration.",
      answer: "Satire",
      acceptedAnswers: ["Satire", "SATIRE"],
      explanation:
        "Tam cümle: Satire criticises society through exaggeration..",
    },
    {
      id: "203-fb-12",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Readers must recognise _____ to get the joke.",
      answer: "satire",
      acceptedAnswers: ["satire", "SATIRE"],
      explanation: "Tam cümle: Readers must recognise satire to get the joke..",
    },
    {
      id: "203-fb-13",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ says one thing but means another.",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
      explanation: "Tam cümle: Irony says one thing but means another..",
    },
    {
      id: "203-fb-14",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Tone of voice often signals _____.",
      answer: "irony",
      acceptedAnswers: ["irony", "IRONY"],
      explanation: "Tam cümle: Tone of voice often signals irony..",
    },
    {
      id: "203-fb-15",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can wound even when it sounds funny.",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Tam cümle: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "203-fb-16",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Avoid _____ in sensitive feedback.",
      answer: "sarcasm",
      acceptedAnswers: ["sarcasm"],
      explanation: "Tam cümle: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-fb-17",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ criticises society through exaggeration.",
      answer: "Satire",
      acceptedAnswers: ["Satire", "SATIRE"],
      explanation:
        "Tam cümle: Satire criticises society through exaggeration..",
    },
    {
      id: "203-fb-18",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Readers must recognise _____ to get the joke.",
      answer: "satire",
      acceptedAnswers: ["satire", "SATIRE"],
      explanation: "Tam cümle: Readers must recognise satire to get the joke..",
    },
    {
      id: "203-fb-19",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ says one thing but means another.",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
      explanation: "Tam cümle: Irony says one thing but means another..",
    },
    {
      id: "203-fb-20",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Tone of voice often signals _____.",
      answer: "irony",
      acceptedAnswers: ["irony", "IRONY"],
      explanation: "Tam cümle: Tone of voice often signals irony..",
    },
    {
      id: "203-fb-21",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can wound even when it sounds funny.",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Tam cümle: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "203-fb-22",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Avoid _____ in sensitive feedback.",
      answer: "sarcasm",
      acceptedAnswers: ["sarcasm"],
      explanation: "Tam cümle: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-fb-23",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ criticises society through exaggeration.",
      answer: "Satire",
      acceptedAnswers: ["Satire", "SATIRE"],
      explanation:
        "Tam cümle: Satire criticises society through exaggeration..",
    },
    {
      id: "203-fb-24",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Readers must recognise _____ to get the joke.",
      answer: "satire",
      acceptedAnswers: ["satire", "SATIRE"],
      explanation: "Tam cümle: Readers must recognise satire to get the joke..",
    },
    {
      id: "203-fb-25",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ says one thing but means another.",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
      explanation: "Tam cümle: Irony says one thing but means another..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "203-tf-1",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İroni bir şey söyler ama başkasını kasteder..",
    },
    {
      id: "203-tf-2",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Tone of voice often signals irony." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ses tonu çoğu zaman ironiyi işaret eder.".',
    },
    {
      id: "203-tf-3",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Sarcasm can wound even when it sounds funny." ifadesinin Türkçesi "Alaycılık komik duysa bile yaralayabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Alaycılık komik duysa bile yaralayabilir..",
    },
    {
      id: "203-tf-4",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Avoid sarcasm in sensitive feedback." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hassas geri bildirimde alaycılıktan kaçın.".',
    },
    {
      id: "203-tf-5",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Satire criticises society through exaggeration." ifadesinin Türkçesi "Hiciv toplumu abartıyla eleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Hiciv toplumu abartıyla eleştirir..",
    },
    {
      id: "203-tf-6",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Readers must recognise satire to get the joke." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Şakayı anlamak için okuyucu hicivi tanımalıdır.".',
    },
    {
      id: "203-tf-7",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İroni bir şey söyler ama başkasını kasteder..",
    },
    {
      id: "203-tf-8",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Tone of voice often signals irony." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ses tonu çoğu zaman ironiyi işaret eder.".',
    },
    {
      id: "203-tf-9",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Sarcasm can wound even when it sounds funny." ifadesinin Türkçesi "Alaycılık komik duysa bile yaralayabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Alaycılık komik duysa bile yaralayabilir..",
    },
    {
      id: "203-tf-10",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Avoid sarcasm in sensitive feedback." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hassas geri bildirimde alaycılıktan kaçın.".',
    },
    {
      id: "203-tf-11",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Satire criticises society through exaggeration." ifadesinin Türkçesi "Hiciv toplumu abartıyla eleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Hiciv toplumu abartıyla eleştirir..",
    },
    {
      id: "203-tf-12",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Readers must recognise satire to get the joke." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Şakayı anlamak için okuyucu hicivi tanımalıdır.".',
    },
    {
      id: "203-tf-13",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İroni bir şey söyler ama başkasını kasteder..",
    },
    {
      id: "203-tf-14",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Tone of voice often signals irony." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ses tonu çoğu zaman ironiyi işaret eder.".',
    },
    {
      id: "203-tf-15",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Sarcasm can wound even when it sounds funny." ifadesinin Türkçesi "Alaycılık komik duysa bile yaralayabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Alaycılık komik duysa bile yaralayabilir..",
    },
    {
      id: "203-tf-16",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Avoid sarcasm in sensitive feedback." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hassas geri bildirimde alaycılıktan kaçın.".',
    },
    {
      id: "203-tf-17",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Satire criticises society through exaggeration." ifadesinin Türkçesi "Hiciv toplumu abartıyla eleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Hiciv toplumu abartıyla eleştirir..",
    },
    {
      id: "203-tf-18",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Readers must recognise satire to get the joke." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Şakayı anlamak için okuyucu hicivi tanımalıdır.".',
    },
    {
      id: "203-tf-19",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İroni bir şey söyler ama başkasını kasteder..",
    },
    {
      id: "203-tf-20",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Tone of voice often signals irony." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ses tonu çoğu zaman ironiyi işaret eder.".',
    },
    {
      id: "203-tf-21",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Sarcasm can wound even when it sounds funny." ifadesinin Türkçesi "Alaycılık komik duysa bile yaralayabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Alaycılık komik duysa bile yaralayabilir..",
    },
    {
      id: "203-tf-22",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Avoid sarcasm in sensitive feedback." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hassas geri bildirimde alaycılıktan kaçın.".',
    },
    {
      id: "203-tf-23",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Satire criticises society through exaggeration." ifadesinin Türkçesi "Hiciv toplumu abartıyla eleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Hiciv toplumu abartıyla eleştirir..",
    },
    {
      id: "203-tf-24",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Readers must recognise satire to get the joke." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Şakayı anlamak için okuyucu hicivi tanımalıdır.".',
    },
    {
      id: "203-tf-25",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi "İroni bir şey söyler ama başkasını kasteder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İroni bir şey söyler ama başkasını kasteder..",
    },
  ],
  exercisesMatching: [
    {
      id: "203-match-1",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "irony",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "sarcasm",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
      ],
    },
    {
      id: "203-match-2",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
      ],
    },
    {
      id: "203-match-3",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "sarcasm",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "satire",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
    {
      id: "203-match-4",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
      ],
    },
    {
      id: "203-match-5",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "satire",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "irony",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
      ],
    },
    {
      id: "203-match-6",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
      ],
    },
    {
      id: "203-match-7",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "irony",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "sarcasm",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
      ],
    },
    {
      id: "203-match-8",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
      ],
    },
    {
      id: "203-match-9",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "sarcasm",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "satire",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
    {
      id: "203-match-10",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
      ],
    },
    {
      id: "203-match-11",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "satire",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "irony",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
      ],
    },
    {
      id: "203-match-12",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
      ],
    },
    {
      id: "203-match-13",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "irony",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "sarcasm",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
      ],
    },
    {
      id: "203-match-14",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
      ],
    },
    {
      id: "203-match-15",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "sarcasm",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "satire",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "203-cw-1",
      subtopicId: "203-1",
      type: "crossword",
      rows: 15,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"İroni bir şey söyler ama başkasını kasteder." karşılığındaki kelime',
          answer: "IRONY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"İroni bir şey söyler ama başkasını kasteder." karşılığındaki kelime',
          answer: "SAYS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"İroni bir şey söyler ama başkasını kasteder." karşılığındaki kelime',
          answer: "ONE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"İroni bir şey söyler ama başkasını kasteder." karşılığındaki kelime',
          answer: "THING",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"İroni bir şey söyler ama başkasını kasteder." karşılığındaki kelime',
          answer: "MEANS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"İroni bir şey söyler ama başkasını kasteder." karşılığındaki kelime',
          answer: "ANOTHER",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Ses tonu çoğu zaman ironiyi işaret eder." karşılığındaki kelime',
          answer: "TONE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Ses tonu çoğu zaman ironiyi işaret eder." karşılığındaki kelime',
          answer: "VOICE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Ses tonu çoğu zaman ironiyi işaret eder." karşılığındaki kelime',
          answer: "OFTEN",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Ses tonu çoğu zaman ironiyi işaret eder." karşılığındaki kelime',
          answer: "SIGNALS",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Alaycılık komik duysa bile yaralayabilir." karşılığındaki kelime',
          answer: "SARCASM",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Alaycılık komik duysa bile yaralayabilir." karşılığındaki kelime',
          answer: "WOUND",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Alaycılık komik duysa bile yaralayabilir." karşılığındaki kelime',
          answer: "EVEN",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Alaycılık komik duysa bile yaralayabilir." karşılığındaki kelime',
          answer: "SOUNDS",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Alaycılık komik duysa bile yaralayabilir." karşılığındaki kelime',
          answer: "FUNNY",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "203-listen-1",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation: "Duyulan ifade: Irony says one thing but means another..",
    },
    {
      id: "203-listen-2",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Tone of voice often signals irony.",
      answer: "Tone of voice often signals irony.",
      acceptedAnswers: [
        "Tone of voice often signals irony.",
        "Tone of voice often signals irony",
      ],
      explanation: "Duyulan ifade: Tone of voice often signals irony..",
    },
    {
      id: "203-listen-3",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Sarcasm",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Duyulan ifade: Sarcasm.",
    },
    {
      id: "203-listen-4",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Avoid sarcasm in sensitive feedback.",
      answer: "Avoid sarcasm in sensitive feedback.",
      acceptedAnswers: [
        "Avoid sarcasm in sensitive feedback.",
        "Avoid sarcasm in sensitive feedback",
      ],
      explanation: "Duyulan ifade: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-listen-5",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Satire criticises society through exaggeration.",
      answer: "Satire criticises society through exaggeration.",
      acceptedAnswers: [
        "Satire criticises society through exaggeration.",
        "Satire criticises society through exaggeration",
      ],
      explanation:
        "Duyulan ifade: Satire criticises society through exaggeration..",
    },
    {
      id: "203-listen-6",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "satire",
      answer: "satire",
      acceptedAnswers: ["satire"],
      explanation: "Duyulan ifade: satire.",
    },
    {
      id: "203-listen-7",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation: "Duyulan ifade: Irony says one thing but means another..",
    },
    {
      id: "203-listen-8",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Tone of voice often signals irony.",
      answer: "Tone of voice often signals irony.",
      acceptedAnswers: [
        "Tone of voice often signals irony.",
        "Tone of voice often signals irony",
      ],
      explanation: "Duyulan ifade: Tone of voice often signals irony..",
    },
    {
      id: "203-listen-9",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Sarcasm",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Duyulan ifade: Sarcasm.",
    },
    {
      id: "203-listen-10",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Avoid sarcasm in sensitive feedback.",
      answer: "Avoid sarcasm in sensitive feedback.",
      acceptedAnswers: [
        "Avoid sarcasm in sensitive feedback.",
        "Avoid sarcasm in sensitive feedback",
      ],
      explanation: "Duyulan ifade: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-listen-11",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Satire criticises society through exaggeration.",
      answer: "Satire criticises society through exaggeration.",
      acceptedAnswers: [
        "Satire criticises society through exaggeration.",
        "Satire criticises society through exaggeration",
      ],
      explanation:
        "Duyulan ifade: Satire criticises society through exaggeration..",
    },
    {
      id: "203-listen-12",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "satire",
      answer: "satire",
      acceptedAnswers: ["satire"],
      explanation: "Duyulan ifade: satire.",
    },
    {
      id: "203-listen-13",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation: "Duyulan ifade: Irony says one thing but means another..",
    },
    {
      id: "203-listen-14",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Tone of voice often signals irony.",
      answer: "Tone of voice often signals irony.",
      acceptedAnswers: [
        "Tone of voice often signals irony.",
        "Tone of voice often signals irony",
      ],
      explanation: "Duyulan ifade: Tone of voice often signals irony..",
    },
    {
      id: "203-listen-15",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Sarcasm",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Duyulan ifade: Sarcasm.",
    },
    {
      id: "203-listen-16",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Avoid sarcasm in sensitive feedback.",
      answer: "Avoid sarcasm in sensitive feedback.",
      acceptedAnswers: [
        "Avoid sarcasm in sensitive feedback.",
        "Avoid sarcasm in sensitive feedback",
      ],
      explanation: "Duyulan ifade: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-listen-17",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Satire criticises society through exaggeration.",
      answer: "Satire criticises society through exaggeration.",
      acceptedAnswers: [
        "Satire criticises society through exaggeration.",
        "Satire criticises society through exaggeration",
      ],
      explanation:
        "Duyulan ifade: Satire criticises society through exaggeration..",
    },
    {
      id: "203-listen-18",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "satire",
      answer: "satire",
      acceptedAnswers: ["satire"],
      explanation: "Duyulan ifade: satire.",
    },
    {
      id: "203-listen-19",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation: "Duyulan ifade: Irony says one thing but means another..",
    },
    {
      id: "203-listen-20",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Tone of voice often signals irony.",
      answer: "Tone of voice often signals irony.",
      acceptedAnswers: [
        "Tone of voice often signals irony.",
        "Tone of voice often signals irony",
      ],
      explanation: "Duyulan ifade: Tone of voice often signals irony..",
    },
    {
      id: "203-listen-21",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Sarcasm",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Duyulan ifade: Sarcasm.",
    },
    {
      id: "203-listen-22",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Avoid sarcasm in sensitive feedback.",
      answer: "Avoid sarcasm in sensitive feedback.",
      acceptedAnswers: [
        "Avoid sarcasm in sensitive feedback.",
        "Avoid sarcasm in sensitive feedback",
      ],
      explanation: "Duyulan ifade: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "203-listen-23",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Satire criticises society through exaggeration.",
      answer: "Satire criticises society through exaggeration.",
      acceptedAnswers: [
        "Satire criticises society through exaggeration.",
        "Satire criticises society through exaggeration",
      ],
      explanation:
        "Duyulan ifade: Satire criticises society through exaggeration..",
    },
    {
      id: "203-listen-24",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "satire",
      answer: "satire",
      acceptedAnswers: ["satire"],
      explanation: "Duyulan ifade: satire.",
    },
    {
      id: "203-listen-25",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation: "Duyulan ifade: Irony says one thing but means another..",
    },
  ],
  quiz: [
    {
      id: "quiz-203-mc-1",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Hassas geri bildirimde alaycılıktan kaçın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid sarcasm in sensitive feedback.",
        "Satire criticises society through exaggeration.",
        "Readers must recognise satire to get the joke.",
        "Irony says one thing but means another.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "quiz-203-mc-2",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Hiciv toplumu abartıyla eleştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Irony says one thing but means another.",
        "Satire criticises society through exaggeration.",
        "Avoid sarcasm in sensitive feedback.",
        "Readers must recognise satire to get the joke.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Satire criticises society through exaggeration..",
    },
    {
      id: "quiz-203-mc-3",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Şakayı anlamak için okuyucu hicivi tanımalıdır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Satire criticises society through exaggeration.",
        "Irony says one thing but means another.",
        "Readers must recognise satire to get the joke.",
        "Avoid sarcasm in sensitive feedback.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Readers must recognise satire to get the joke..",
    },
    {
      id: "quiz-203-mc-4",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"İroni bir şey söyler ama başkasını kasteder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid sarcasm in sensitive feedback.",
        "Satire criticises society through exaggeration.",
        "Readers must recognise satire to get the joke.",
        "Irony says one thing but means another.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Irony says one thing but means another..",
    },
    {
      id: "quiz-203-mc-5",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Ses tonu çoğu zaman ironiyi işaret eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Tone of voice often signals irony.",
        "Avoid sarcasm in sensitive feedback.",
        "Readers must recognise satire to get the joke.",
        "Satire criticises society through exaggeration.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Tone of voice often signals irony..",
    },
    {
      id: "quiz-203-mc-6",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Alaycılık komik duysa bile yaralayabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Readers must recognise satire to get the joke.",
        "Sarcasm can wound even when it sounds funny.",
        "Avoid sarcasm in sensitive feedback.",
        "Satire criticises society through exaggeration.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "quiz-203-mc-7",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"Avoid sarcasm in sensitive feedback." ne demektir?',
      options: [
        "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        "Hiciv toplumu abartıyla eleştirir.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Hassas geri bildirimde alaycılıktan kaçın..",
    },
    {
      id: "quiz-203-fb-1",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can wound even when it sounds funny.",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Tam cümle: Sarcasm can wound even when it sounds funny..",
    },
    {
      id: "quiz-203-fb-2",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Readers must recognise _____ to get the joke.",
      answer: "satire",
      acceptedAnswers: ["satire", "SATIRE"],
      explanation: "Tam cümle: Readers must recognise satire to get the joke..",
    },
    {
      id: "quiz-203-fb-3",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ criticises society through exaggeration.",
      answer: "Satire",
      acceptedAnswers: ["Satire", "SATIRE"],
      explanation:
        "Tam cümle: Satire criticises society through exaggeration..",
    },
    {
      id: "quiz-203-fb-4",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Tone of voice often signals _____.",
      answer: "irony",
      acceptedAnswers: ["irony", "IRONY"],
      explanation: "Tam cümle: Tone of voice often signals irony..",
    },
    {
      id: "quiz-203-fb-5",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ says one thing but means another.",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
      explanation: "Tam cümle: Irony says one thing but means another..",
    },
    {
      id: "quiz-203-fb-6",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Avoid _____ in sensitive feedback.",
      answer: "sarcasm",
      acceptedAnswers: ["sarcasm"],
      explanation: "Tam cümle: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "quiz-203-tf-1",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Avoid sarcasm in sensitive feedback." ifadesinin Türkçesi "Hassas geri bildirimde alaycılıktan kaçın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Hassas geri bildirimde alaycılıktan kaçın..",
    },
    {
      id: "quiz-203-tf-2",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Satire criticises society through exaggeration." ifadesinin Türkçesi "Hassas geri bildirimde alaycılıktan kaçın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hiciv toplumu abartıyla eleştirir.".',
    },
    {
      id: "quiz-203-tf-3",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Readers must recognise satire to get the joke." ifadesinin Türkçesi "Şakayı anlamak için okuyucu hicivi tanımalıdır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şakayı anlamak için okuyucu hicivi tanımalıdır..",
    },
    {
      id: "quiz-203-tf-4",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi "Hassas geri bildirimde alaycılıktan kaçın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İroni bir şey söyler ama başkasını kasteder.".',
    },
    {
      id: "quiz-203-tf-5",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Tone of voice often signals irony." ifadesinin Türkçesi "Ses tonu çoğu zaman ironiyi işaret eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ses tonu çoğu zaman ironiyi işaret eder..",
    },
    {
      id: "quiz-203-tf-6",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Sarcasm can wound even when it sounds funny." ifadesinin Türkçesi "Hassas geri bildirimde alaycılıktan kaçın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Alaycılık komik duysa bile yaralayabilir.".',
    },
    {
      id: "quiz-203-listen-1",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Avoid sarcasm in sensitive feedback.",
      answer: "Avoid sarcasm in sensitive feedback.",
      acceptedAnswers: [
        "Avoid sarcasm in sensitive feedback.",
        "Avoid sarcasm in sensitive feedback",
      ],
      explanation: "Duyulan ifade: Avoid sarcasm in sensitive feedback..",
    },
    {
      id: "quiz-203-listen-2",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Satire criticises society through exaggeration.",
      answer: "Satire criticises society through exaggeration.",
      acceptedAnswers: [
        "Satire criticises society through exaggeration.",
        "Satire criticises society through exaggeration",
      ],
      explanation:
        "Duyulan ifade: Satire criticises society through exaggeration..",
    },
    {
      id: "quiz-203-listen-3",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "satire",
      answer: "satire",
      acceptedAnswers: ["satire"],
      explanation: "Duyulan ifade: satire.",
    },
    {
      id: "quiz-203-listen-4",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation: "Duyulan ifade: Irony says one thing but means another..",
    },
    {
      id: "quiz-203-listen-5",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Tone of voice often signals irony.",
      answer: "Tone of voice often signals irony.",
      acceptedAnswers: [
        "Tone of voice often signals irony.",
        "Tone of voice often signals irony",
      ],
      explanation: "Duyulan ifade: Tone of voice often signals irony..",
    },
    {
      id: "quiz-203-listen-6",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Sarcasm",
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation: "Duyulan ifade: Sarcasm.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İroni, Alay ve Hiciv bölümünü pekiştiren quiz. Başarılar.",
};
