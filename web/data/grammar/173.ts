import type { TopicContent } from "@/data/grammar/types";

export const topicContent173: TopicContent = {
  topicId: "173",
  level: "C1",
  title: "İleri Taviz Yapıları",
  titleEng: "Advanced Concessive Structures",
  titleEx: "Much As, However + Adj, Concession",
  intro:
    "Bu bölümde **İleri Taviz Yapıları** bölümünde **\\Much As\\**, **\\However + Adj\\**, **\\Concession\\** kullanarak taviz ve zıtlık bildiren kalıpları öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "173-1",
        title: "İleri Taviz Yapıları",
        titleEn: "Advanced Concessive Structures",
        paragraphs: [
          "**İleri Taviz Yapıları** ****\\Much As\\**, **\\However + Adj\\**, **\\Concession\\**** beklenen sonuca rağmen zıt sonucu bağlar.",
          "**\\Much As\\** kibar taviz verir. **\\However + Adj\\** sıfatı vurgular. **\\Concession\\** bağlaçları zıtlık taşır.",
          "Taviz cümleleri «yine de» tonu taşır; ana cümledeki sonuç sürpriz olmamalıdır.",
          "İki zıt gerçek yaz; aralarında **\\Much As\\** ve **\\Concession\\** kullan.",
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
            en: "\\Much as\\ I admire her, I cannot support this plan.",
            tr: "Ona hayranlık duysam da bu planı destekleyemem.",
            note: "Much As",
          },
          {
            en: "\\Much as\\ we tried, the error persisted.",
            tr: "Ne kadar denesek de hata sürdü.",
            note: "Much As",
          },
          {
            en: "\\However + Adj\\ — However difficult the task, we must try.",
            tr: "Görev ne kadar zor olursa olsun denemeliyiz.",
            note: "However + Adj",
          },
          {
            en: "\\However + Adj\\ — However late it is, call me.",
            tr: "Saat ne kadar geç olursa olsun ara.",
            note: "However + Adj",
          },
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
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "173-mc-1",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona hayranlık duysam da bu planı destekleyemem." ifadesinin İngilizcesi hangisidir?',
      options: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However difficult the task, we must try.",
        "Much as I admire her, I cannot support this plan.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-mc-2",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar denesek de hata sürdü." ifadesinin İngilizcesi hangisidir?',
      options: [
        "However + Adj — However late it is, call me.",
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However difficult the task, we must try.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Much as we tried, the error persisted..",
    },
    {
      id: "173-mc-3",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Görev ne kadar zor olursa olsun denemeliyiz." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Much as we tried, the error persisted.",
        "However + Adj — However difficult the task, we must try.",
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However late it is, call me.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: However + Adj — However difficult the task, we must try..",
    },
    {
      id: "173-mc-4",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Saat ne kadar geç olursa olsun ara." ifadesinin İngilizcesi hangisidir?',
      options: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However difficult the task, we must try.",
        "Much as I admire her, I cannot support this plan.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: However + Adj — However late it is, call me..",
    },
    {
      id: "173-mc-5",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "However + Adj — However difficult the task, we must try.",
        "Concession — Although tired, she finished the shift.",
        "Much as I admire her, I cannot support this plan.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
    {
      id: "173-mc-6",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona saygım var ama katılmıyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Much as we tried, the error persisted.",
        "However + Adj — However difficult the task, we must try.",
        "Concession — While I respect him, I disagree.",
        "Much as I admire her, I cannot support this plan.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Concession — While I respect him, I disagree..",
    },
    {
      id: "173-mc-7",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Much as I admire her, I cannot support this plan." ne demektir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Saat ne kadar geç olursa olsun ara.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Ona hayranlık duysam da bu planı destekleyemem..",
    },
    {
      id: "173-mc-8",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"Much as we tried, the error persisted." ne demektir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Saat ne kadar geç olursa olsun ara.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Ne kadar denesek de hata sürdü..",
    },
    {
      id: "173-mc-9",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"However + Adj — However difficult the task, we must try." ne demektir?',
      options: [
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ne kadar denesek de hata sürdü.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Saat ne kadar geç olursa olsun ara.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Görev ne kadar zor olursa olsun denemeliyiz..",
    },
    {
      id: "173-mc-10",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"However + Adj — However late it is, call me." ne demektir?',
      options: [
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ne kadar denesek de hata sürdü.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Saat ne kadar geç olursa olsun ara..",
    },
    {
      id: "173-mc-11",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Concession — Although tired, she finished the shift." ne demektir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "173-mc-12",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"Concession — While I respect him, I disagree." ne demektir?',
      options: [
        "Ona saygım var ama katılmıyorum.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ne kadar denesek de hata sürdü.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Ona saygım var ama katılmıyorum..",
    },
    {
      id: "173-mc-13",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona hayranlık duysam da bu planı destekleyemem." için doğru İngilizce hangisi?',
      options: [
        "Much as we tried, the error persisted.",
        "However + Adj — However difficult the task, we must try.",
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However late it is, call me.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-mc-14",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"Ne kadar denesek de hata sürdü." için doğru İngilizce hangisi?',
      options: [
        "However + Adj — However difficult the task, we must try.",
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However late it is, call me.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Much as we tried, the error persisted..",
    },
    {
      id: "173-mc-15",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Görev ne kadar zor olursa olsun denemeliyiz." için doğru İngilizce hangisi?',
      options: [
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However difficult the task, we must try.",
        "However + Adj — However late it is, call me.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: However + Adj — However difficult the task, we must try..",
    },
    {
      id: "173-mc-16",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Saat ne kadar geç olursa olsun ara." için doğru İngilizce hangisi?',
      options: [
        "Much as we tried, the error persisted.",
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However late it is, call me.",
        "However + Adj — However difficult the task, we must try.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: However + Adj — However late it is, call me..",
    },
    {
      id: "173-mc-17",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." için doğru İngilizce hangisi?',
      options: [
        "Much as I admire her, I cannot support this plan.",
        "Much as we tried, the error persisted.",
        "Concession — Although tired, she finished the shift.",
        "However + Adj — However difficult the task, we must try.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
    {
      id: "173-mc-18",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona saygım var ama katılmıyorum." için doğru İngilizce hangisi?',
      options: [
        "However + Adj — However difficult the task, we must try.",
        "Much as we tried, the error persisted.",
        "Much as I admire her, I cannot support this plan.",
        "Concession — While I respect him, I disagree.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Concession — While I respect him, I disagree..",
    },
    {
      id: "173-mc-19",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Much as I admire her, I cannot support this plan." için Türkçesi hangisidir?',
      options: [
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ne kadar denesek de hata sürdü.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Ona hayranlık duysam da bu planı destekleyemem..",
    },
    {
      id: "173-mc-20",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Much as we tried, the error persisted." için Türkçesi hangisidir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Ne kadar denesek de hata sürdü..",
    },
    {
      id: "173-mc-21",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"However + Adj — However difficult the task, we must try." için Türkçesi hangisidir?',
      options: [
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ne kadar denesek de hata sürdü.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Görev ne kadar zor olursa olsun denemeliyiz..",
    },
    {
      id: "173-mc-22",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"However + Adj — However late it is, call me." için Türkçesi hangisidir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Saat ne kadar geç olursa olsun ara..",
    },
    {
      id: "173-mc-23",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Concession — Although tired, she finished the shift." için Türkçesi hangisidir?',
      options: [
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ne kadar denesek de hata sürdü.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "173-mc-24",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Concession — While I respect him, I disagree." için Türkçesi hangisidir?',
      options: [
        "Ona saygım var ama katılmıyorum.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ne kadar denesek de hata sürdü.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Ona saygım var ama katılmıyorum..",
    },
    {
      id: "173-mc-25",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona hayranlık duysam da bu planı destekleyemem." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Much as I admire her, I cannot support this plan.",
        "However + Adj — However late it is, call me.",
        "However + Adj — However difficult the task, we must try.",
        "Much as we tried, the error persisted.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Much as I admire her, I cannot support this plan..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "173-fb-1",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ As",
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Tam cümle: Much As.",
    },
    {
      id: "173-fb-2",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Much as I _____ her, I cannot support this plan.",
      answer: "admire",
      acceptedAnswers: ["admire", "ADMIRE"],
      explanation:
        "Tam cümle: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-fb-3",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: However + Adj — _____ late it is, call me.",
      answer: "However",
      acceptedAnswers: ["However"],
      explanation: "Tam cümle: However + Adj — However late it is, call me..",
    },
    {
      id: "173-fb-4",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: However + _____",
      answer: "Adj",
      acceptedAnswers: ["Adj"],
      explanation: "Tam cümle: However + Adj.",
    },
    {
      id: "173-fb-5",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "173-fb-6",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "173-fb-7",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ As",
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Tam cümle: Much As.",
    },
    {
      id: "173-fb-8",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Much as I admire her, I _____ support this plan.",
      answer: "cannot",
      acceptedAnswers: ["cannot"],
      explanation:
        "Tam cümle: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-fb-9",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: However + Adj — However _____ it is, call me.",
      answer: "late",
      acceptedAnswers: ["late"],
      explanation: "Tam cümle: However + Adj — However late it is, call me..",
    },
    {
      id: "173-fb-10",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: However + _____",
      answer: "Adj",
      acceptedAnswers: ["Adj"],
      explanation: "Tam cümle: However + Adj.",
    },
    {
      id: "173-fb-11",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "173-fb-12",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "173-fb-13",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ As",
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Tam cümle: Much As.",
    },
    {
      id: "173-fb-14",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Much as I admire her, I cannot _____ this plan.",
      answer: "support",
      acceptedAnswers: ["support"],
      explanation:
        "Tam cümle: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-fb-15",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: However + Adj — However late it is, _____ me.",
      answer: "call",
      acceptedAnswers: ["call"],
      explanation: "Tam cümle: However + Adj — However late it is, call me..",
    },
    {
      id: "173-fb-16",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: However + _____",
      answer: "Adj",
      acceptedAnswers: ["Adj"],
      explanation: "Tam cümle: However + Adj.",
    },
    {
      id: "173-fb-17",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "173-fb-18",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "173-fb-19",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ As",
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Tam cümle: Much As.",
    },
    {
      id: "173-fb-20",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Much as I admire her, I cannot support this _____.",
      answer: "plan",
      acceptedAnswers: ["plan"],
      explanation:
        "Tam cümle: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-fb-21",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ + Adj — However late it is, call me.",
      answer: "However",
      acceptedAnswers: ["However"],
      explanation: "Tam cümle: However + Adj — However late it is, call me..",
    },
    {
      id: "173-fb-22",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: However + _____",
      answer: "Adj",
      acceptedAnswers: ["Adj"],
      explanation: "Tam cümle: However + Adj.",
    },
    {
      id: "173-fb-23",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "173-fb-24",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "173-fb-25",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ As",
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Tam cümle: Much As.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "173-tf-1",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ona hayranlık duysam da bu planı destekleyemem..",
    },
    {
      id: "173-tf-2",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as we tried, the error persisted." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne kadar denesek de hata sürdü.".',
    },
    {
      id: "173-tf-3",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However difficult the task, we must try." ifadesinin Türkçesi "Görev ne kadar zor olursa olsun denemeliyiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Görev ne kadar zor olursa olsun denemeliyiz..",
    },
    {
      id: "173-tf-4",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However late it is, call me." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Saat ne kadar geç olursa olsun ara.".',
    },
    {
      id: "173-tf-5",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "173-tf-6",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "173-tf-7",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ona hayranlık duysam da bu planı destekleyemem..",
    },
    {
      id: "173-tf-8",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as we tried, the error persisted." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne kadar denesek de hata sürdü.".',
    },
    {
      id: "173-tf-9",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However difficult the task, we must try." ifadesinin Türkçesi "Görev ne kadar zor olursa olsun denemeliyiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Görev ne kadar zor olursa olsun denemeliyiz..",
    },
    {
      id: "173-tf-10",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However late it is, call me." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Saat ne kadar geç olursa olsun ara.".',
    },
    {
      id: "173-tf-11",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "173-tf-12",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "173-tf-13",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ona hayranlık duysam da bu planı destekleyemem..",
    },
    {
      id: "173-tf-14",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as we tried, the error persisted." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne kadar denesek de hata sürdü.".',
    },
    {
      id: "173-tf-15",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However difficult the task, we must try." ifadesinin Türkçesi "Görev ne kadar zor olursa olsun denemeliyiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Görev ne kadar zor olursa olsun denemeliyiz..",
    },
    {
      id: "173-tf-16",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However late it is, call me." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Saat ne kadar geç olursa olsun ara.".',
    },
    {
      id: "173-tf-17",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "173-tf-18",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "173-tf-19",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ona hayranlık duysam da bu planı destekleyemem..",
    },
    {
      id: "173-tf-20",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as we tried, the error persisted." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne kadar denesek de hata sürdü.".',
    },
    {
      id: "173-tf-21",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However difficult the task, we must try." ifadesinin Türkçesi "Görev ne kadar zor olursa olsun denemeliyiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Görev ne kadar zor olursa olsun denemeliyiz..",
    },
    {
      id: "173-tf-22",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However late it is, call me." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Saat ne kadar geç olursa olsun ara.".',
    },
    {
      id: "173-tf-23",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Yorgun olmasına rağmen vardiyasını bitirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen vardiyasını bitirdi..",
    },
    {
      id: "173-tf-24",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ona saygım var ama katılmıyorum.".',
    },
    {
      id: "173-tf-25",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi "Ona hayranlık duysam da bu planı destekleyemem.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ona hayranlık duysam da bu planı destekleyemem..",
    },
  ],
  exercisesMatching: [
    {
      id: "173-match-1",
      subtopicId: "173-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj — However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
      ],
    },
    {
      id: "173-match-2",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj — However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "173-match-3",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "However + Adj — However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj",
          right: "Saat ne kadar geç olursa olsun ara.",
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
      id: "173-match-4",
      subtopicId: "173-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "However + Adj — However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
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
          left: "Much as",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
      ],
    },
    {
      id: "173-match-5",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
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
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as",
          right: "Ne kadar denesek de hata sürdü.",
        },
      ],
    },
    {
      id: "173-match-6",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Much as",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
      ],
    },
    {
      id: "173-match-7",
      subtopicId: "173-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj — However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
      ],
    },
    {
      id: "173-match-8",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj — However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "173-match-9",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "However + Adj — However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj",
          right: "Saat ne kadar geç olursa olsun ara.",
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
      id: "173-match-10",
      subtopicId: "173-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "However + Adj — However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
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
          left: "Much as",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
      ],
    },
    {
      id: "173-match-11",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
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
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as",
          right: "Ne kadar denesek de hata sürdü.",
        },
      ],
    },
    {
      id: "173-match-12",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Concession — While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Much as",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
      ],
    },
    {
      id: "173-match-13",
      subtopicId: "173-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj — However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
      ],
    },
    {
      id: "173-match-14",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However + Adj",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj — However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Concession",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "173-match-15",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "However + Adj — However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However + Adj",
          right: "Saat ne kadar geç olursa olsun ara.",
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
  ],
  exercisesCrossword: [
    {
      id: "173-cw-1",
      subtopicId: "173-1",
      type: "crossword",
      rows: 15,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Ona hayranlık duysam da bu planı destekleyemem." karşılığındaki kelime',
          answer: "MUCH",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Ona hayranlık duysam da bu planı destekleyemem." karşılığındaki kelime',
          answer: "ADMIRE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Ona hayranlık duysam da bu planı destekleyemem." karşılığındaki kelime',
          answer: "CANNOT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Ona hayranlık duysam da bu planı destekleyemem." karşılığındaki kelime',
          answer: "SUPPORT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Ona hayranlık duysam da bu planı destekleyemem." karşılığındaki kelime',
          answer: "PLAN",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Ona hayranlık duysam da bu planı destekleyemem." karşılığındaki kelime',
          answer: "MUCHAS",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Ne kadar denesek de hata sürdü." karşılığındaki kelime',
          answer: "TRIED",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Ne kadar denesek de hata sürdü." karşılığındaki kelime',
          answer: "ERROR",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Ne kadar denesek de hata sürdü." karşılığındaki kelime',
          answer: "PERSISTED",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Görev ne kadar zor olursa olsun denemeliyiz." karşılığındaki kelime',
          answer: "HOWEVER",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Görev ne kadar zor olursa olsun denemeliyiz." karşılığındaki kelime',
          answer: "ADJ",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Görev ne kadar zor olursa olsun denemeliyiz." karşılığındaki kelime',
          answer: "DIFFICULT",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Görev ne kadar zor olursa olsun denemeliyiz." karşılığındaki kelime',
          answer: "TASK",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Görev ne kadar zor olursa olsun denemeliyiz." karşılığındaki kelime',
          answer: "MUST",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Görev ne kadar zor olursa olsun denemeliyiz." karşılığındaki kelime',
          answer: "TRY",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "173-listen-1",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "much as i admire her, i cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
      ],
      explanation:
        "Duyulan ifade: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-listen-2",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Much as we tried, the error persisted.",
      answer: "Much as we tried, the error persisted.",
      acceptedAnswers: [
        "Much as we tried, the error persisted.",
        "Much as we tried, the error persisted",
      ],
      explanation: "Duyulan ifade: Much as we tried, the error persisted..",
    },
    {
      id: "173-listen-3",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "However + Adj",
      answer: "However + Adj",
      acceptedAnswers: ["However + Adj"],
      explanation: "Duyulan ifade: However + Adj.",
    },
    {
      id: "173-listen-4",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "However + Adj — However late it is, call me.",
      answer: "However + Adj — However late it is, call me.",
      acceptedAnswers: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However late it is, call me",
      ],
      explanation:
        "Duyulan ifade: However + Adj — However late it is, call me..",
    },
    {
      id: "173-listen-5",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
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
      id: "173-listen-6",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Concession",
      answer: "Concession",
      acceptedAnswers: ["Concession"],
      explanation: "Duyulan ifade: Concession.",
    },
    {
      id: "173-listen-7",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "much as i admire her, i cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
      ],
      explanation:
        "Duyulan ifade: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-listen-8",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Much as we tried, the error persisted.",
      answer: "Much as we tried, the error persisted.",
      acceptedAnswers: [
        "Much as we tried, the error persisted.",
        "Much as we tried, the error persisted",
      ],
      explanation: "Duyulan ifade: Much as we tried, the error persisted..",
    },
    {
      id: "173-listen-9",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "However + Adj",
      answer: "However + Adj",
      acceptedAnswers: ["However + Adj"],
      explanation: "Duyulan ifade: However + Adj.",
    },
    {
      id: "173-listen-10",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "However + Adj — However late it is, call me.",
      answer: "However + Adj — However late it is, call me.",
      acceptedAnswers: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However late it is, call me",
      ],
      explanation:
        "Duyulan ifade: However + Adj — However late it is, call me..",
    },
    {
      id: "173-listen-11",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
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
      id: "173-listen-12",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Concession",
      answer: "Concession",
      acceptedAnswers: ["Concession"],
      explanation: "Duyulan ifade: Concession.",
    },
    {
      id: "173-listen-13",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "much as i admire her, i cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
      ],
      explanation:
        "Duyulan ifade: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-listen-14",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Much as we tried, the error persisted.",
      answer: "Much as we tried, the error persisted.",
      acceptedAnswers: [
        "Much as we tried, the error persisted.",
        "Much as we tried, the error persisted",
      ],
      explanation: "Duyulan ifade: Much as we tried, the error persisted..",
    },
    {
      id: "173-listen-15",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "However + Adj",
      answer: "However + Adj",
      acceptedAnswers: ["However + Adj"],
      explanation: "Duyulan ifade: However + Adj.",
    },
    {
      id: "173-listen-16",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "However + Adj — However late it is, call me.",
      answer: "However + Adj — However late it is, call me.",
      acceptedAnswers: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However late it is, call me",
      ],
      explanation:
        "Duyulan ifade: However + Adj — However late it is, call me..",
    },
    {
      id: "173-listen-17",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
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
      id: "173-listen-18",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Concession",
      answer: "Concession",
      acceptedAnswers: ["Concession"],
      explanation: "Duyulan ifade: Concession.",
    },
    {
      id: "173-listen-19",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "much as i admire her, i cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
      ],
      explanation:
        "Duyulan ifade: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "173-listen-20",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Much as we tried, the error persisted.",
      answer: "Much as we tried, the error persisted.",
      acceptedAnswers: [
        "Much as we tried, the error persisted.",
        "Much as we tried, the error persisted",
      ],
      explanation: "Duyulan ifade: Much as we tried, the error persisted..",
    },
    {
      id: "173-listen-21",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "However + Adj",
      answer: "However + Adj",
      acceptedAnswers: ["However + Adj"],
      explanation: "Duyulan ifade: However + Adj.",
    },
    {
      id: "173-listen-22",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "However + Adj — However late it is, call me.",
      answer: "However + Adj — However late it is, call me.",
      acceptedAnswers: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However late it is, call me",
      ],
      explanation:
        "Duyulan ifade: However + Adj — However late it is, call me..",
    },
    {
      id: "173-listen-23",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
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
      id: "173-listen-24",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Concession",
      answer: "Concession",
      acceptedAnswers: ["Concession"],
      explanation: "Duyulan ifade: Concession.",
    },
    {
      id: "173-listen-25",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "much as i admire her, i cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
      ],
      explanation:
        "Duyulan ifade: Much as I admire her, I cannot support this plan..",
    },
  ],
  quiz: [
    {
      id: "quiz-173-mc-1",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Saat ne kadar geç olursa olsun ara." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Much as I admire her, I cannot support this plan.",
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
        "However + Adj — However late it is, call me.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: However + Adj — However late it is, call me..",
    },
    {
      id: "quiz-173-mc-2",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
        "However + Adj — However late it is, call me.",
        "Much as I admire her, I cannot support this plan.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Concession — Although tired, she finished the shift..",
    },
    {
      id: "quiz-173-mc-3",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona saygım var ama katılmıyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Much as I admire her, I cannot support this plan.",
        "Concession — While I respect him, I disagree.",
        "However + Adj — However late it is, call me.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Concession — While I respect him, I disagree..",
    },
    {
      id: "quiz-173-mc-4",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona hayranlık duysam da bu planı destekleyemem." ifadesinin İngilizcesi hangisidir?',
      options: [
        "However + Adj — However late it is, call me.",
        "Concession — While I respect him, I disagree.",
        "Concession — Although tired, she finished the shift.",
        "Much as I admire her, I cannot support this plan.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "quiz-173-mc-5",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar denesek de hata sürdü." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Concession — Although tired, she finished the shift.",
        "Much as we tried, the error persisted.",
        "However + Adj — However late it is, call me.",
        "Concession — While I respect him, I disagree.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Much as we tried, the error persisted..",
    },
    {
      id: "quiz-173-mc-6",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Görev ne kadar zor olursa olsun denemeliyiz." ifadesinin İngilizcesi hangisidir?',
      options: [
        "However + Adj — However late it is, call me.",
        "Concession — While I respect him, I disagree.",
        "However + Adj — However difficult the task, we must try.",
        "Concession — Although tired, she finished the shift.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: However + Adj — However difficult the task, we must try..",
    },
    {
      id: "quiz-173-mc-7",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"However + Adj — However late it is, call me." ne demektir?',
      options: [
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ona saygım var ama katılmıyorum.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Saat ne kadar geç olursa olsun ara..",
    },
    {
      id: "quiz-173-fb-1",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ + Adj",
      answer: "However",
      acceptedAnswers: ["However"],
      explanation: "Tam cümle: However + Adj.",
    },
    {
      id: "quiz-173-fb-2",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — While I respect him, I disagree.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation: "Tam cümle: Concession — While I respect him, I disagree..",
    },
    {
      id: "quiz-173-fb-3",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Although tired, she finished the shift.",
      answer: "Concession",
      acceptedAnswers: ["Concession", "CONCESSION"],
      explanation:
        "Tam cümle: Concession — Although tired, she finished the shift..",
    },
    {
      id: "quiz-173-fb-4",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ As",
      answer: "Much",
      acceptedAnswers: ["Much"],
      explanation: "Tam cümle: Much As.",
    },
    {
      id: "quiz-173-fb-5",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Much as I admire her, I cannot support this _____.",
      answer: "plan",
      acceptedAnswers: ["plan"],
      explanation:
        "Tam cümle: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "quiz-173-fb-6",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ + Adj — However late it is, call me.",
      answer: "However",
      acceptedAnswers: ["However"],
      explanation: "Tam cümle: However + Adj — However late it is, call me..",
    },
    {
      id: "quiz-173-tf-1",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However late it is, call me." ifadesinin Türkçesi "Saat ne kadar geç olursa olsun ara.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Saat ne kadar geç olursa olsun ara..",
    },
    {
      id: "quiz-173-tf-2",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — Although tired, she finished the shift." ifadesinin Türkçesi "Saat ne kadar geç olursa olsun ara.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olmasına rağmen vardiyasını bitirdi.".',
    },
    {
      id: "quiz-173-tf-3",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Concession — While I respect him, I disagree." ifadesinin Türkçesi "Ona saygım var ama katılmıyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ona saygım var ama katılmıyorum..",
    },
    {
      id: "quiz-173-tf-4",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi "Saat ne kadar geç olursa olsun ara.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Ona hayranlık duysam da bu planı destekleyemem.".',
    },
    {
      id: "quiz-173-tf-5",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as we tried, the error persisted." ifadesinin Türkçesi "Ne kadar denesek de hata sürdü.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne kadar denesek de hata sürdü..",
    },
    {
      id: "quiz-173-tf-6",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However + Adj — However difficult the task, we must try." ifadesinin Türkçesi "Saat ne kadar geç olursa olsun ara.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Görev ne kadar zor olursa olsun denemeliyiz.".',
    },
    {
      id: "quiz-173-listen-1",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "However + Adj — However late it is, call me.",
      answer: "However + Adj — However late it is, call me.",
      acceptedAnswers: [
        "However + Adj — However late it is, call me.",
        "However + Adj — However late it is, call me",
      ],
      explanation:
        "Duyulan ifade: However + Adj — However late it is, call me..",
    },
    {
      id: "quiz-173-listen-2",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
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
      id: "quiz-173-listen-3",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Concession",
      answer: "Concession",
      acceptedAnswers: ["Concession"],
      explanation: "Duyulan ifade: Concession.",
    },
    {
      id: "quiz-173-listen-4",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "much as i admire her, i cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
      ],
      explanation:
        "Duyulan ifade: Much as I admire her, I cannot support this plan..",
    },
    {
      id: "quiz-173-listen-5",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Much as we tried, the error persisted.",
      answer: "Much as we tried, the error persisted.",
      acceptedAnswers: [
        "Much as we tried, the error persisted.",
        "Much as we tried, the error persisted",
      ],
      explanation: "Duyulan ifade: Much as we tried, the error persisted..",
    },
    {
      id: "quiz-173-listen-6",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "However + Adj",
      answer: "However + Adj",
      acceptedAnswers: ["However + Adj"],
      explanation: "Duyulan ifade: However + Adj.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Taviz Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
