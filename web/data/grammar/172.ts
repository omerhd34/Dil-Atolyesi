import type { TopicContent } from "@/data/grammar/types";

export const topicContent172: TopicContent = {
  topicId: "172",
  level: "C1",
  title: "İleri Zarf Cümlecikleri",
  titleEng: "Advanced Adverbial Clauses",
  titleEx: "Concession, Purpose, Result Clauses",
  intro:
    "Zarf cümlecikleri ana cümleye amaç, sonuç, sebep, zaman ya da karşıtlık ekler. Amaç **\\so that\\** ve **\\in order that\\**, sonuç **\\so … that\\**, karşıtlık **\\although\\** ve **\\whereas\\** ile kurulur: **\\She left early so that she could catch the train.\\** **\\Lest\\** «-mesin diye» anlamı veren, oldukça resmî bir seçenektir. Başa gelen cümlecikten sonra virgül konur.",
  testIntro:
    "Bu test, **İleri Zarf Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "172-1",
        title: "İleri Zarf Cümlecikleri",
        titleEn: "Advanced Adverbial Clauses",
        paragraphs: [
          "**İleri Zarf Cümlecikleri** **\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** zaman, neden, sonuç ve taviz ilişkisini yan cümlede gösterir.",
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
            en: "Although tired, she finished the shift.",
            tr: "Yorgun olmasına rağmen vardiyasını bitirdi.",
            note: "Concession",
          },
          {
            en: "While I respect him, I disagree.",
            tr: "Ona saygım var ama katılmıyorum.",
            note: "Concession",
          },
          {
            en: "She left early in order to catch the train.",
            tr: "Treni yakalamak için erken ayrıldı.",
            note: "Purpose",
          },
          {
            en: "We met so that everyone could ask questions.",
            tr: "Herkesin soru sorabilmesi için toplandık.",
            note: "Purpose",
          },
          {
            en: "It was so cold that the pipes froze.",
            tr: "Boruların donduğu kadar soğuktu.",
            note: "Result Clauses",
          },
          {
            en: "He spoke loudly enough that everyone heard.",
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
        '"We met so that everyone could ask questions." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Boruların donduğu kadar soğuktu.",
        "Herkesin duyduğu kadar yüksek konuştu.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Herkesin soru sorabilmesi için toplandık.**",
      speakText: "We met so that everyone could ask questions.",
    },
    {
      id: "172-mc-2",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"He spoke loudly enough that everyone heard." ifadesinin Türkçesi hangisidir?',
      options: [
        "Treni yakalamak için erken ayrıldı.",
        "Herkesin duyduğu kadar yüksek konuştu.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Herkesin duyduğu kadar yüksek konuştu.**",
      speakText: "He spoke loudly enough that everyone heard.",
    },
    {
      id: "172-mc-3",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Boruların donduğu kadar soğuktu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We met so that everyone could ask questions.",
        "It were so cold that the pipes froze.",
        "It was so cold that the pipes froze.",
        "It be so cold that the pipes froze.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **It was so cold that the pipes froze.** (Result Clauses)",
    },
    {
      id: "172-mc-4",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"She left early in order to catch the train." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ona saygım var ama katılmıyorum.",
        "Boruların donduğu kadar soğuktu.",
        "Herkesin soru sorabilmesi için toplandık.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Treni yakalamak için erken ayrıldı.**",
      speakText: "She left early in order to catch the train.",
    },
    {
      id: "172-mc-5",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"It was so cold that the pipes froze." ifadesinin Türkçesi hangisidir?',
      options: [
        "Boruların donduğu kadar soğuktu.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Ona saygım var ama katılmıyorum.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Boruların donduğu kadar soğuktu.**",
      speakText: "It was so cold that the pipes froze.",
    },
    {
      id: "172-mc-6",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Although tired, she finished the shift." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Herkesin duyduğu kadar yüksek konuştu.",
        "Ona saygım var ama katılmıyorum.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Yorgun olmasına rağmen vardiyasını bitirdi.**",
      speakText: "Although tired, she finished the shift.",
    },
    {
      id: "172-mc-7",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin soru sorabilmesi için toplandık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We met so that everyone could ask questions.",
        "We meeting so that everyone could ask questions.",
        "We meeted so that everyone could ask questions.",
        "She left early in order to catch the train.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **We met so that everyone could ask questions.** (Purpose)",
    },
    {
      id: "172-mc-8",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Although tired, she _____ the shift.** ("Yorgun olmasına rağmen vardiyasını bitirdi.")',
      options: ["finishing", "finished", "finish"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **finished**: Although tired, she finished the shift. (Concession)",
      speakText: "Although tired, she finished the shift.",
    },
    {
      id: "172-mc-9",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"While I respect him, I disagree." ifadesinin Türkçesi hangisidir?',
      options: [
        "Herkesin soru sorabilmesi için toplandık.",
        "Ona saygım var ama katılmıyorum.",
        "Yorgun olmasına rağmen vardiyasını bitirdi.",
        "Treni yakalamak için erken ayrıldı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ona saygım var ama katılmıyorum.**",
      speakText: "While I respect him, I disagree.",
    },
    {
      id: "172-mc-10",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Treni yakalamak için erken ayrıldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She leaving early in order to catch the train.",
        "We met so that everyone could ask questions.",
        "She leaved early in order to catch the train.",
        "She left early in order to catch the train.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She left early in order to catch the train.** (Purpose)",
    },
    {
      id: "172-mc-11",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ early in order to catch the train.** ("Treni yakalamak için erken ayrıldı.")',
      options: ["leaving", "left", "leaved", "leave"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **left**: She left early in order to catch the train. (Purpose)",
      speakText: "She left early in order to catch the train.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "172-fb-1",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (be) so cold that the pipes froze.** ("Boruların donduğu kadar soğuktu.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: It was so cold that the pipes froze. (Result Clauses)",
      speakText: "It was so cold that the pipes froze.",
    },
    {
      id: "172-fb-2",
      subtopicId: "172-1",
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
      id: "172-fb-3",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (leave) early in order to catch the train.** ("Treni yakalamak için erken ayrıldı.")',
      answer: "left",
      acceptedAnswers: ["left"],
      explanation:
        "Doğru cevap **left**: She left early in order to catch the train. (Purpose)",
      speakText: "She left early in order to catch the train.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "172-tf-1",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"He speaked loudly enough that everyone heard." cümlesi ("Herkesin duyduğu kadar yüksek konuştu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **speaked** yerine **spoke** gelmeli: He spoke loudly enough that everyone heard.",
    },
    {
      id: "172-tf-2",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"He spoke loudly enough that everyone heard." cümlesi ("Herkesin duyduğu kadar yüksek konuştu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He spoke loudly enough that everyone heard.** (Result Clauses)",
      speakText: "He spoke loudly enough that everyone heard.",
    },
    {
      id: "172-tf-3",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"We met so that everyone could ask questions." cümlesi ("Herkesin soru sorabilmesi için toplandık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We met so that everyone could ask questions.** (Purpose)",
      speakText: "We met so that everyone could ask questions.",
    },
    {
      id: "172-tf-4",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"She leaved early in order to catch the train." cümlesi ("Treni yakalamak için erken ayrıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **leaved** yerine **left** gelmeli: She left early in order to catch the train.",
    },
    {
      id: "172-tf-5",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"While I respect him, I disagree." cümlesi ("Ona saygım var ama katılmıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **While I respect him, I disagree.** (Concession)",
      speakText: "While I respect him, I disagree.",
    },
    {
      id: "172-tf-6",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Although tired, she finishing the shift." cümlesi ("Yorgun olmasına rağmen vardiyasını bitirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finishing** yerine **finished** gelmeli: Although tired, she finished the shift.",
    },
    {
      id: "172-tf-7",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"She left early in order to catch the train." cümlesi ("Treni yakalamak için erken ayrıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She left early in order to catch the train.** (Purpose)",
      speakText: "She left early in order to catch the train.",
    },
    {
      id: "172-tf-8",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"Although tired, she finished the shift." cümlesi ("Yorgun olmasına rağmen vardiyasını bitirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Although tired, she finished the shift.** (Concession)",
      speakText: "Although tired, she finished the shift.",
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
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
      ],
    },
    {
      id: "172-match-2",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "It was so cold that the pipes froze.",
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
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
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
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
      ],
    },
    {
      id: "172-match-5",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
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
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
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
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "172-match-8",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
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
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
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
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
      ],
    },
    {
      id: "172-match-11",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "While I respect him, I disagree.",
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
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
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
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "He spoke loudly enough that everyone heard.",
          right: "Herkesin duyduğu kadar yüksek konuştu.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
    {
      id: "172-match-14",
      subtopicId: "172-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We met so that everyone could ask questions.",
          right: "Herkesin soru sorabilmesi için toplandık.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
        {
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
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
          left: "While I respect him, I disagree.",
          right: "Ona saygım var ama katılmıyorum.",
        },
        {
          left: "It was so cold that the pipes froze.",
          right: "Boruların donduğu kadar soğuktu.",
        },
        {
          left: "She left early in order to catch the train.",
          right: "Treni yakalamak için erken ayrıldı.",
        },
        {
          left: "Although tired, she finished the shift.",
          right: "Yorgun olmasına rağmen vardiyasını bitirdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "172-cw-1",
      subtopicId: "172-1",
      type: "crossword",
      rows: 5,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'It _____ (be) so cold that the pipes froze. ("Boruların donduğu kadar soğuktu.")',
          answer: "WAS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He _____ (speak) loudly enough that everyone heard. ("Herkesin duyduğu kadar yüksek konuştu.")',
          answer: "SPOKE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She _____ (leave) early in order to catch the train. ("Treni yakalamak için erken ayrıldı.")',
          answer: "LEFT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'We _____ (meet) so that everyone could ask questions. ("Herkesin soru sorabilmesi için toplandık.")',
          answer: "MET",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'Although tired, she _____ (finish) the shift. ("Yorgun olmasına rağmen vardiyasını bitirdi.")',
          answer: "FINISHED",
          row: 4,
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
      prompt: "Duyduğun İngilizce cümleyi yaz.",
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
    {
      id: "172-listen-2",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We met so that everyone could ask questions.",
      answer: "We met so that everyone could ask questions.",
      acceptedAnswers: [
        "We met so that everyone could ask questions.",
        "We met so that everyone could ask questions",
      ],
      explanation:
        'Duyulan cümle: **We met so that everyone could ask questions.** ("Herkesin soru sorabilmesi için toplandık.")',
    },
    {
      id: "172-listen-3",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She left early in order to catch the train.",
      answer: "She left early in order to catch the train.",
      acceptedAnswers: [
        "She left early in order to catch the train.",
        "She left early in order to catch the train",
      ],
      explanation:
        'Duyulan cümle: **She left early in order to catch the train.** ("Treni yakalamak için erken ayrıldı.")',
    },
    {
      id: "172-listen-4",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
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
  ],
  test: [
    {
      id: "test-172-mc-1",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ loudly enough that everyone heard.** ("Herkesin duyduğu kadar yüksek konuştu.")',
      options: ["spoken", "speaking", "spoke", "speaked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **spoke**: He spoke loudly enough that everyone heard. (Result Clauses)",
      speakText: "He spoke loudly enough that everyone heard.",
    },
    {
      id: "test-172-mc-2",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ so that everyone could ask questions.** ("Herkesin soru sorabilmesi için toplandık.")',
      options: ["met", "meeted", "meeting", "meet"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **met**: We met so that everyone could ask questions. (Purpose)",
      speakText: "We met so that everyone could ask questions.",
    },
    {
      id: "test-172-mc-3",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen vardiyasını bitirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He spoke loudly enough that everyone heard.",
        "Although tired, she finishing the shift.",
        "Although tired, she finished the shift.",
        "Although tired, she finish the shift.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Although tired, she finished the shift.** (Concession)",
    },
    {
      id: "test-172-mc-4",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        '"Herkesin duyduğu kadar yüksek konuştu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Although tired, she finished the shift.",
        "He spoken loudly enough that everyone heard.",
        "He speaked loudly enough that everyone heard.",
        "He spoke loudly enough that everyone heard.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He spoke loudly enough that everyone heard.** (Result Clauses)",
    },
    {
      id: "test-172-mc-5",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ so cold that the pipes froze.** ("Boruların donduğu kadar soğuktu.")',
      options: ["been", "be", "was", "were"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **was**: It was so cold that the pipes froze. (Result Clauses)",
      speakText: "It was so cold that the pipes froze.",
    },
    {
      id: "test-172-fb-1",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (meet) so that everyone could ask questions.** ("Herkesin soru sorabilmesi için toplandık.")',
      answer: "met",
      acceptedAnswers: ["met"],
      explanation:
        "Doğru cevap **met**: We met so that everyone could ask questions. (Purpose)",
      speakText: "We met so that everyone could ask questions.",
    },
    {
      id: "test-172-fb-2",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (speak) loudly enough that everyone heard.** ("Herkesin duyduğu kadar yüksek konuştu.")',
      answer: "spoke",
      acceptedAnswers: ["spoke"],
      explanation:
        "Doğru cevap **spoke**: He spoke loudly enough that everyone heard. (Result Clauses)",
      speakText: "He spoke loudly enough that everyone heard.",
    },
    {
      id: "test-172-tf-1",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"We meeted so that everyone could ask questions." cümlesi ("Herkesin soru sorabilmesi için toplandık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **meeted** yerine **met** gelmeli: We met so that everyone could ask questions.",
    },
    {
      id: "test-172-tf-2",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"It was so cold that the pipes froze." cümlesi ("Boruların donduğu kadar soğuktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was so cold that the pipes froze.** (Result Clauses)",
      speakText: "It was so cold that the pipes froze.",
    },
    {
      id: "test-172-tf-3",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"It were so cold that the pipes froze." cümlesi ("Boruların donduğu kadar soğuktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: It was so cold that the pipes froze.",
    },
    {
      id: "test-172-listen-1",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He spoke loudly enough that everyone heard.",
      answer: "He spoke loudly enough that everyone heard.",
      acceptedAnswers: [
        "He spoke loudly enough that everyone heard.",
        "He spoke loudly enough that everyone heard",
      ],
      explanation:
        'Duyulan cümle: **He spoke loudly enough that everyone heard.** ("Herkesin duyduğu kadar yüksek konuştu.")',
    },
    {
      id: "test-172-listen-2",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It was so cold that the pipes froze.",
      answer: "It was so cold that the pipes froze.",
      acceptedAnswers: [
        "It was so cold that the pipes froze.",
        "It was so cold that the pipes froze",
      ],
      explanation:
        'Duyulan cümle: **It was so cold that the pipes froze.** ("Boruların donduğu kadar soğuktu.")',
    },
  ],
};
