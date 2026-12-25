import type { TopicContent } from "@/data/grammar/types";

export const topicContent185: TopicContent = {
  topicId: "185",
  level: "C2",
  title: "İleri Subjunctive Yapıları",
  titleEng: "Advanced Subjunctive Constructions",
  titleEx: "Fixed Subjunctive, Be That As It May",
  intro:
    "Subjunctive, günümüz İngilizcesinde en çok kalıplaşmış ifadelerde yaşar. **\\Be that as it may\\** «her ne olursa olsun», **\\come what may\\** «ne olursa olsun», **\\suffice it to say\\** «şu kadarını söylemek yeter», **\\far be it from me\\** «bana düşmez ama» demektir. Bu ifadeler sözcük sözcük çözülmez ve değiştirilmez. Yerinde kullanıldıklarında konuşmaya ağırlık, bazen de hafif bir ironi katarlar.",
  testIntro:
    "Bu test, **İleri Subjunctive Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **7 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (1), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "185-1",
        title: "İleri Subjunctive Yapıları",
        titleEn: "Advanced Subjunctive Constructions",
        paragraphs: [
          "**İleri Subjunctive Yapıları** **\\Fixed Subjunctive\\**, **\\Be That As It May\\** resmî istek, öneri ve sabit kalıplarda kullanılır.",
          "**\\Subjunctive\\** özellikle **\\that\\** yan cümlesinde **yalın fiil** ister. **\\Were\\** ve **\\Be\\** hayali durumlarda görülür.",
          "**\\Suggest That He Be\\** / **\\Insist That She Go\\** mandative örnekleridir. **\\Fixed Subjunctive\\** deyimsel kalıplarda kalır.",
          "Toplantı notu yaz: bir **\\Fixed Subjunctive\\** önerisi ve bir **\\were\\** hayali cümle ekle.",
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
            en: "Be that as it may, we must proceed.",
            tr: "Öyle olsa bile devam etmeliyiz.",
            note: "Fixed Subjunctive",
          },
          {
            en: "Far be it from me to criticise.",
            tr: "Benim nazarımda eleştirmek olmasın.",
            note: "fixed phrase",
          },
          {
            en: "\\Be that as it may\\, the deadline stands.",
            tr: "Öyle olsa bile son tarih geçerli.",
            note: "Be That As It May",
          },
          {
            en: "\\Be that as it may\\, I still disagree.",
            tr: "Ne olursa olsun hâlâ katılmıyorum.",
            note: "Be That As It May",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "185-mc-1",
      subtopicId: "185-1",
      type: "multiple_choice",
      prompt:
        '"Far be it from me to criticise." ifadesinin Türkçesi hangisidir?',
      options: [
        "Benim nazarımda eleştirmek olmasın.",
        "Öyle olsa bile devam etmeliyiz.",
        "Öyle olsa bile son tarih geçerli.",
        "Ne olursa olsun hâlâ katılmıyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Benim nazarımda eleştirmek olmasın.**",
      speakText: "Far be it from me to criticise.",
    },
    {
      id: "185-mc-2",
      subtopicId: "185-1",
      type: "multiple_choice",
      prompt:
        '"Be that as it may, the deadline stands." ifadesinin Türkçesi hangisidir?',
      options: [
        "Benim nazarımda eleştirmek olmasın.",
        "Öyle olsa bile son tarih geçerli.",
        "Ne olursa olsun hâlâ katılmıyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Öyle olsa bile son tarih geçerli.**",
      speakText: "Be that as it may, the deadline stands.",
    },
    {
      id: "185-mc-3",
      subtopicId: "185-1",
      type: "multiple_choice",
      prompt:
        '"Be that as it may, I still disagree." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne olursa olsun hâlâ katılmıyorum.",
        "Öyle olsa bile son tarih geçerli.",
        "Benim nazarımda eleştirmek olmasın.",
        "Öyle olsa bile devam etmeliyiz.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ne olursa olsun hâlâ katılmıyorum.**",
      speakText: "Be that as it may, I still disagree.",
    },
    {
      id: "185-mc-4",
      subtopicId: "185-1",
      type: "multiple_choice",
      prompt:
        '"Be that as it may, we must proceed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Benim nazarımda eleştirmek olmasın.",
        "Ne olursa olsun hâlâ katılmıyorum.",
        "Öyle olsa bile devam etmeliyiz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Öyle olsa bile devam etmeliyiz.**",
      speakText: "Be that as it may, we must proceed.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "185-fb-1",
      subtopicId: "185-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Be that as it may, we _____ proceed.** ("Öyle olsa bile devam etmeliyiz.")',
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Doğru cevap **must**: Be that as it may, we must proceed. (Fixed Subjunctive)",
      speakText: "Be that as it may, we must proceed.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "185-tf-1",
      subtopicId: "185-1",
      type: "true_false",
      prompt:
        '"Be that as it may, I still disagree." cümlesi ("Ne olursa olsun hâlâ katılmıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Be that as it may, I still disagree.** (Be That As It May)",
      speakText: "Be that as it may, I still disagree.",
    },
    {
      id: "185-tf-2",
      subtopicId: "185-1",
      type: "true_false",
      prompt:
        '"Be that as it may, we must proceed." cümlesi ("Öyle olsa bile devam etmeliyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Be that as it may, we must proceed.** (Fixed Subjunctive)",
      speakText: "Be that as it may, we must proceed.",
    },
    {
      id: "185-tf-3",
      subtopicId: "185-1",
      type: "true_false",
      prompt:
        '"Be that as it may, we musts proceed." cümlesi ("Öyle olsa bile devam etmeliyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **musts** yerine **must** gelmeli: Be that as it may, we must proceed.",
    },
  ],
  exercisesMatching: [
    {
      id: "185-match-1",
      subtopicId: "185-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Far be it from me to criticise.",
          right: "Benim nazarımda eleştirmek olmasın.",
        },
        {
          left: "Be that as it may, I still disagree.",
          right: "Ne olursa olsun hâlâ katılmıyorum.",
        },
        {
          left: "Be that as it may, the deadline stands.",
          right: "Öyle olsa bile son tarih geçerli.",
        },
        {
          left: "Be that as it may, we must proceed.",
          right: "Öyle olsa bile devam etmeliyiz.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "185-listen-1",
      subtopicId: "185-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Be that as it may, we must proceed.",
      answer: "Be that as it may, we must proceed.",
      acceptedAnswers: [
        "Be that as it may, we must proceed.",
        "Be that as it may we must proceed.",
        "Be that as it may, we must proceed",
      ],
      explanation:
        'Duyulan cümle: **Be that as it may, we must proceed.** ("Öyle olsa bile devam etmeliyiz.")',
    },
    {
      id: "185-listen-2",
      subtopicId: "185-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Far be it from me to criticise.",
      answer: "Far be it from me to criticise.",
      acceptedAnswers: [
        "Far be it from me to criticise.",
        "Far be it from me to criticise",
      ],
      explanation:
        'Duyulan cümle: **Far be it from me to criticise.** ("Benim nazarımda eleştirmek olmasın.")',
    },
  ],
  test: [
    {
      id: "test-185-mc-1",
      subtopicId: "185-1",
      type: "multiple_choice",
      prompt:
        '"Öyle olsa bile devam etmeliyiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Be that as it may, we musts proceed.",
        "Be that as it may, we must proceed.",
        "Be that as it may, we must to proceed.",
        "Far be it from me to criticise.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Be that as it may, we must proceed.** (Fixed Subjunctive)",
    },
    {
      id: "test-185-mc-2",
      subtopicId: "185-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Be that as it may, we _____ proceed.** ("Öyle olsa bile devam etmeliyiz.")',
      options: ["must", "does must", "must to", "musts"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must**: Be that as it may, we must proceed. (Fixed Subjunctive)",
      speakText: "Be that as it may, we must proceed.",
    },
    {
      id: "test-185-tf-1",
      subtopicId: "185-1",
      type: "true_false",
      prompt:
        '"Far be it from me to criticise." cümlesi ("Benim nazarımda eleştirmek olmasın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Far be it from me to criticise.** (fixed phrase)",
      speakText: "Far be it from me to criticise.",
    },
    {
      id: "test-185-tf-2",
      subtopicId: "185-1",
      type: "true_false",
      prompt:
        '"Be that as it may, the deadline stands." cümlesi ("Öyle olsa bile son tarih geçerli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Be that as it may, the deadline stands.** (Be That As It May)",
      speakText: "Be that as it may, the deadline stands.",
    },
    {
      id: "test-185-listen-1",
      subtopicId: "185-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Be that as it may, I still disagree.",
      answer: "Be that as it may, I still disagree.",
      acceptedAnswers: [
        "Be that as it may, I still disagree.",
        "Be that as it may I still disagree.",
        "Be that as it may, I still disagree",
      ],
      explanation:
        'Duyulan cümle: **Be that as it may, I still disagree.** ("Ne olursa olsun hâlâ katılmıyorum.")',
    },
    {
      id: "test-185-listen-2",
      subtopicId: "185-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Be that as it may, the deadline stands.",
      answer: "Be that as it may, the deadline stands.",
      acceptedAnswers: [
        "Be that as it may, the deadline stands.",
        "Be that as it may the deadline stands.",
        "Be that as it may, the deadline stands",
      ],
      explanation:
        'Duyulan cümle: **Be that as it may, the deadline stands.** ("Öyle olsa bile son tarih geçerli.")',
    },
  ],
};
