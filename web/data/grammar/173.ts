import type { TopicContent } from "@/data/grammar/types";

export const topicContent173: TopicContent = {
  topicId: "173",
  level: "C1",
  title: "İleri Taviz Yapıları",
  titleEng: "Advanced Concessive Structures",
  titleEx: "Much As, However + Adj, Concession",
  intro:
    "Taviz yapıları bir gerçeği kabul eder, ama sonucun yine de değişmediğini söyler. **\\Much as I respect him, I disagree.\\** (Ona ne kadar saygı duysam da katılmıyorum.) **\\However\\** bir sıfattan önce geldiğinde «ne kadar … olursa olsun» anlamı verir: **\\However hard it is, keep going.\\** **\\Tired as she was\\** gibi sıfatın öne alındığı yapılar da aynı anlamı daha edebî bir tonla taşır.",
  testIntro:
    "Bu test, **İleri Taviz Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "173-1",
        title: "İleri Taviz Yapıları",
        titleEn: "Advanced Concessive Structures",
        paragraphs: [
          "**İleri Taviz Yapıları** **\\Much As\\**, **\\However + Adj\\**, **\\Concession\\** beklenen sonuca rağmen zıt sonucu bağlar.",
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
            en: "However difficult the task, we must try.",
            tr: "Görev ne kadar zor olursa olsun denemeliyiz.",
            note: "However + Adj",
          },
          {
            en: "However late it is, call me.",
            tr: "Saat ne kadar geç olursa olsun ara.",
            note: "However + Adj",
          },
          {
            en: "Although tired, she finished the shift.",
            tr: "Yorgun olmasına rağmen vardiyasını bitirdi.",
            note: "Concession",
          },
          {
            en: "While I respect him, I disagree.",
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
        '"Although tired, she finished the shift." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Saat ne kadar geç olursa olsun ara.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Yorgun olmasına rağmen vardiyasını bitirdi.**",
      speakText: "Although tired, she finished the shift.",
    },
    {
      id: "173-mc-2",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ I admire her, I cannot support this plan.** ("Ona hayranlık duysam da bu planı destekleyemem.")',
      options: ["Much as", "Many as"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Much as**: Much as I admire her, I cannot support this plan. (Much As)",
      speakText: "Much as I admire her, I cannot support this plan.",
    },
    {
      id: "173-mc-3",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Saat ne kadar geç olursa olsun ara." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "However late it am, call me.",
        "However late it is, call me.",
        "While I respect him, I disagree.",
        "However late it are, call me.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **However late it is, call me.** (However + Adj)",
    },
    {
      id: "173-mc-4",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"However difficult the task, we must try." ifadesinin Türkçesi hangisidir?',
      options: [
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Ne kadar denesek de hata sürdü.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Görev ne kadar zor olursa olsun denemeliyiz.**",
      speakText: "However difficult the task, we must try.",
    },
    {
      id: "173-mc-5",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Görev ne kadar zor olursa olsun denemeliyiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Although tired, she finished the shift.",
        "However difficult the task, we musts try.",
        "However difficult the task, we must to try.",
        "However difficult the task, we must try.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **However difficult the task, we must try.** (However + Adj)",
    },
    {
      id: "173-mc-6",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"While I respect him, I disagree." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ona saygım var ama katılmıyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Ona saygım var ama katılmıyorum.**",
      speakText: "While I respect him, I disagree.",
    },
    {
      id: "173-mc-7",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **However late it _____, call me.** ("Saat ne kadar geç olursa olsun ara.")',
      options: ["am", "are", "be", "is"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **is**: However late it is, call me. (However + Adj)",
      speakText: "However late it is, call me.",
    },
    {
      id: "173-mc-8",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"However late it is, call me." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne kadar denesek de hata sürdü.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ona saygım var ama katılmıyorum.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Saat ne kadar geç olursa olsun ara.**",
      speakText: "However late it is, call me.",
    },
    {
      id: "173-mc-9",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Much as I admire her, I cannot support this plan." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
        "Saat ne kadar geç olursa olsun ara.",
        "Ona hayranlık duysam da bu planı destekleyemem.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Ona hayranlık duysam da bu planı destekleyemem.**",
      speakText: "Much as I admire her, I cannot support this plan.",
    },
    {
      id: "173-mc-10",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Much as we tried, the error persisted." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ona hayranlık duysam da bu planı destekleyemem.",
        "Ne kadar denesek de hata sürdü.",
        "Saat ne kadar geç olursa olsun ara.",
        "Görev ne kadar zor olursa olsun denemeliyiz.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ne kadar denesek de hata sürdü.**",
      speakText: "Much as we tried, the error persisted.",
    },
    {
      id: "173-mc-11",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Although tired, she _____ the shift.** ("Yorgun olmasına rağmen vardiyasını bitirdi.")',
      options: ["finish", "finishing", "finished"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **finished**: Although tired, she finished the shift. (Concession)",
      speakText: "Although tired, she finished the shift.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "173-fb-1",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we tried, the error persisted.** ("Ne kadar denesek de hata sürdü.")',
      answer: "Much as",
      acceptedAnswers: ["Much as"],
      explanation:
        "Doğru cevap **Much as**: Much as we tried, the error persisted. (Much As)",
      speakText: "Much as we tried, the error persisted.",
    },
    {
      id: "173-fb-2",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I admire her, I cannot support this plan.** ("Ona hayranlık duysam da bu planı destekleyemem.")',
      answer: "Much as",
      acceptedAnswers: ["Much as"],
      explanation:
        "Doğru cevap **Much as**: Much as I admire her, I cannot support this plan. (Much As)",
      speakText: "Much as I admire her, I cannot support this plan.",
    },
    {
      id: "173-fb-3",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **However difficult the task, we _____ try.** ("Görev ne kadar zor olursa olsun denemeliyiz.")',
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Doğru cevap **must**: However difficult the task, we must try. (However + Adj)",
      speakText: "However difficult the task, we must try.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "173-tf-1",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However late it am, call me." cümlesi ("Saat ne kadar geç olursa olsun ara.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: However late it is, call me.",
    },
    {
      id: "173-tf-2",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"While I respect him, I disagree." cümlesi ("Ona saygım var ama katılmıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **While I respect him, I disagree.** (Concession)",
      speakText: "While I respect him, I disagree.",
    },
    {
      id: "173-tf-3",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Many as we tried, the error persisted." cümlesi ("Ne kadar denesek de hata sürdü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Many as** yerine **Much as** gelmeli: Much as we tried, the error persisted.",
    },
    {
      id: "173-tf-4",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Although tired, she finishing the shift." cümlesi ("Yorgun olmasına rağmen vardiyasını bitirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finishing** yerine **finished** gelmeli: Although tired, she finished the shift.",
    },
    {
      id: "173-tf-5",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as we tried, the error persisted." cümlesi ("Ne kadar denesek de hata sürdü.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Much as we tried, the error persisted.** (Much As)",
      speakText: "Much as we tried, the error persisted.",
    },
    {
      id: "173-tf-6",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However difficult the task, we must try." cümlesi ("Görev ne kadar zor olursa olsun denemeliyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **However difficult the task, we must try.** (However + Adj)",
      speakText: "However difficult the task, we must try.",
    },
    {
      id: "173-tf-7",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Much as I admire her, I cannot support this plan." cümlesi ("Ona hayranlık duysam da bu planı destekleyemem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Much as I admire her, I cannot support this plan.** (Much As)",
      speakText: "Much as I admire her, I cannot support this plan.",
    },
    {
      id: "173-tf-8",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However late it is, call me." cümlesi ("Saat ne kadar geç olursa olsun ara.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **However late it is, call me.** (However + Adj)",
      speakText: "However late it is, call me.",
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
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
      ],
    },
    {
      id: "173-match-2",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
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
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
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
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
      ],
    },
    {
      id: "173-match-5",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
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
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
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
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
      ],
    },
    {
      id: "173-match-8",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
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
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "While I respect him, I disagree.",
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
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
      ],
    },
    {
      id: "173-match-11",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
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
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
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
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
      ],
    },
    {
      id: "173-match-14",
      subtopicId: "173-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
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
          left: "Much as we tried, the error persisted.",
          right: "Ne kadar denesek de hata sürdü.",
        },
        {
          left: "However difficult the task, we must try.",
          right: "Görev ne kadar zor olursa olsun denemeliyiz.",
        },
        {
          left: "However late it is, call me.",
          right: "Saat ne kadar geç olursa olsun ara.",
        },
        {
          left: "Much as I admire her, I cannot support this plan.",
          right: "Ona hayranlık duysam da bu planı destekleyemem.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "173-cw-1",
      subtopicId: "173-1",
      type: "crossword",
      rows: 3,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'However late it _____ (be), call me. ("Saat ne kadar geç olursa olsun ara.")',
          answer: "IS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'However difficult the task, we _____ try. ("Görev ne kadar zor olursa olsun denemeliyiz.")',
          answer: "MUST",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Although tired, she _____ (finish) the shift. ("Yorgun olmasına rağmen vardiyasını bitirdi.")',
          answer: "FINISHED",
          row: 2,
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
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Much as we tried, the error persisted.",
      answer: "Much as we tried, the error persisted.",
      acceptedAnswers: [
        "Much as we tried, the error persisted.",
        "Much as we tried the error persisted.",
        "Much as we tried, the error persisted",
      ],
      explanation:
        'Duyulan cümle: **Much as we tried, the error persisted.** ("Ne kadar denesek de hata sürdü.")',
    },
    {
      id: "173-listen-2",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Although tired, she finished the shift.",
      answer: "Although tired, she finished the shift.",
      acceptedAnswers: [
        "Although tired, she finished the shift.",
        "Although tired she finished the shift.",
        "Although tired, she finished the shift",
      ],
      explanation:
        'Duyulan cümle: **Although tired, she finished the shift.** ("Yorgun olmasına rağmen vardiyasını bitirdi.")',
    },
    {
      id: "173-listen-3",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "However difficult the task, we must try.",
      answer: "However difficult the task, we must try.",
      acceptedAnswers: [
        "However difficult the task, we must try.",
        "However difficult the task we must try.",
        "However difficult the task, we must try",
      ],
      explanation:
        'Duyulan cümle: **However difficult the task, we must try.** ("Görev ne kadar zor olursa olsun denemeliyiz.")',
    },
    {
      id: "173-listen-4",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "While I respect him, I disagree.",
      answer: "While I respect him, I disagree.",
      acceptedAnswers: [
        "While I respect him, I disagree.",
        "While I respect him I disagree.",
        "While I respect him, I disagree",
      ],
      explanation:
        'Duyulan cümle: **While I respect him, I disagree.** ("Ona saygım var ama katılmıyorum.")',
    },
  ],
  test: [
    {
      id: "test-173-mc-1",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we tried, the error persisted.** ("Ne kadar denesek de hata sürdü.")',
      options: ["Many as", "Much as"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Much as**: Much as we tried, the error persisted. (Much As)",
      speakText: "Much as we tried, the error persisted.",
    },
    {
      id: "test-173-mc-2",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **However difficult the task, we _____ try.** ("Görev ne kadar zor olursa olsun denemeliyiz.")',
      options: ["must", "musts", "must to", "does must"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must**: However difficult the task, we must try. (However + Adj)",
      speakText: "However difficult the task, we must try.",
    },
    {
      id: "test-173-mc-3",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ne kadar denesek de hata sürdü." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Although tired, she finished the shift.",
        "Many as we tried, the error persisted.",
        "Much as we tried, the error persisted.",
        "While I respect him, I disagree.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Much as we tried, the error persisted.** (Much As)",
    },
    {
      id: "test-173-mc-4",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Ona hayranlık duysam da bu planı destekleyemem." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Much as I admire her, I cannot support this plan.",
        "Many as I admire her, I cannot support this plan.",
        "However late it is, call me.",
        "Although tired, she finished the shift.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Much as I admire her, I cannot support this plan.** (Much As)",
    },
    {
      id: "test-173-mc-5",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "However late it is, call me.",
        "Although tired, she finished the shift.",
        "Although tired, she finishing the shift.",
        "Although tired, she finish the shift.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Although tired, she finished the shift.** (Concession)",
    },
    {
      id: "test-173-fb-1",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Although tired, she _____ (finish) the shift.** ("Yorgun olmasına rağmen vardiyasını bitirdi.")',
      answer: "finished",
      acceptedAnswers: ["finished"],
      explanation:
        "Doğru cevap **finished**: Although tired, she finished the shift. (Concession)",
      speakText: "Although tired, she finished the shift.",
    },
    {
      id: "test-173-fb-2",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **However late it _____ (be), call me.** ("Saat ne kadar geç olursa olsun ara.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: However late it is, call me. (However + Adj)",
      speakText: "However late it is, call me.",
    },
    {
      id: "test-173-tf-1",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Although tired, she finished the shift." cümlesi ("Yorgun olmasına rağmen vardiyasını bitirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Although tired, she finished the shift.** (Concession)",
      speakText: "Although tired, she finished the shift.",
    },
    {
      id: "test-173-tf-2",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"Many as I admire her, I cannot support this plan." cümlesi ("Ona hayranlık duysam da bu planı destekleyemem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Many as** yerine **Much as** gelmeli: Much as I admire her, I cannot support this plan.",
    },
    {
      id: "test-173-tf-3",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"However difficult the task, we musts try." cümlesi ("Görev ne kadar zor olursa olsun denemeliyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **musts** yerine **must** gelmeli: However difficult the task, we must try.",
    },
    {
      id: "test-173-listen-1",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Much as I admire her, I cannot support this plan.",
      answer: "Much as I admire her, I cannot support this plan.",
      acceptedAnswers: [
        "Much as I admire her, I cannot support this plan.",
        "Much as I admire her I cannot support this plan.",
        "Much as I admire her, I cannot support this plan",
        "Much as I admire her, I can't support this plan.",
        "Much as I admire her I can't support this plan.",
        "Much as I admire her, I can't support this plan",
      ],
      explanation:
        'Duyulan cümle: **Much as I admire her, I cannot support this plan.** ("Ona hayranlık duysam da bu planı destekleyemem.")',
    },
    {
      id: "test-173-listen-2",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "However late it is, call me.",
      answer: "However late it is, call me.",
      acceptedAnswers: [
        "However late it is, call me.",
        "However late it is call me.",
        "However late it is, call me",
        "However late it's, call me.",
        "However late it's call me.",
        "However late it's, call me",
      ],
      explanation:
        'Duyulan cümle: **However late it is, call me.** ("Saat ne kadar geç olursa olsun ara.")',
    },
  ],
};
