import type { TopicContent } from "@/data/grammar/types";

export const topicContent151: TopicContent = {
  topicId: "151",
  level: "C1",
  title: "Mandative Subjunctive",
  titleEng: "Mandative Subjunctive",
  titleEx: "Suggest That He Be, Insist That She Go",
  intro:
    "**Mandative subjunctive**, emir, öneri ve gereklilik bildiren kelimelerden sonraki **\\that\\** cümleciğinde görülür: **\\I suggest that he be informed.\\**, **\\It is essential that she go.\\** Fiil özneye ve zamana göre çekimlenmez; **\\-s\\** eki de almaz. Olumsuzda **\\not\\** doğrudan fiilin önüne gelir: **\\We ask that you not smoke.\\** İngiliz İngilizcesinde aynı anlam çoğu zaman **\\should\\** ile de kurulur.",
  testIntro:
    "Bu test, **Mandative Subjunctive** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "151-1",
        title: "Mandative Subjunctive",
        titleEn: "Mandative Subjunctive",
        paragraphs: [
          "**Mandative Subjunctive** **\\Suggest That He Be\\**, **\\Insist That She Go\\** resmî istek, öneri ve sabit kalıplarda kullanılır.",
          "**\\Subjunctive\\** özellikle **\\that\\** yan cümlesinde **yalın fiil** ister. **\\Were\\** ve **\\Be\\** hayali durumlarda görülür.",
          "**\\Suggest That He Be\\** / **\\Insist That She Go\\** mandative örnekleridir. **\\Fixed Subjunctive\\** deyimsel kalıplarda kalır.",
          "Toplantı notu yaz: bir **\\Suggest That He Be\\** önerisi ve bir **\\were\\** hayali cümle ekle.",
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
            en: "I \\suggest that he be\\ included in the meeting.",
            tr: "Toplantıya dahil edilmesini öneririm.",
            note: "Suggest That He Be",
          },
          {
            en: "They suggested that he be transferred to the Madrid office.",
            tr: "Madrid ofisine atanmasını önerdiler.",
            note: "Suggest That He Be",
          },
          {
            en: "The doctor insisted that she go home and rest.",
            tr: "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
            note: "Insist That She Go",
          },
          {
            en: "We \\insist that she go\\ with a colleague.",
            tr: "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
            note: "Insist That She Go",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "151-mc-1",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"The doctor insisted that she go home and rest." ifadesinin Türkçesi hangisidir?',
      options: [
        "Madrid ofisine atanmasını önerdiler.",
        "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
        "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
        "Toplantıya dahil edilmesini öneririm.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Doktor eve gidip dinlenmesi konusunda ısrar etti.**",
      speakText: "The doctor insisted that she go home and rest.",
    },
    {
      id: "151-mc-2",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"Doktor eve gidip dinlenmesi konusunda ısrar etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The doctor insisted that she go home and rest.",
        "The doctor insisting that she go home and rest.",
        "I suggest that he be included in the meeting.",
        "The doctor insist that she go home and rest.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **The doctor insisted that she go home and rest.** (Insist That She Go)",
    },
    {
      id: "151-mc-3",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"I suggest that he be included in the meeting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
        "Madrid ofisine atanmasını önerdiler.",
        "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
        "Toplantıya dahil edilmesini öneririm.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Toplantıya dahil edilmesini öneririm.**",
      speakText: "I suggest that he be included in the meeting.",
    },
    {
      id: "151-mc-4",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"We insist that she go with a colleague." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantıya dahil edilmesini öneririm.",
        "Madrid ofisine atanmasını önerdiler.",
        "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
        "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Bir meslektaşıyla gitmesinde ısrar ediyoruz.**",
      speakText: "We insist that she go with a colleague.",
    },
    {
      id: "151-mc-5",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"They suggested that he be transferred to the Madrid office." ifadesinin Türkçesi hangisidir?',
      options: [
        "Madrid ofisine atanmasını önerdiler.",
        "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
        "Toplantıya dahil edilmesini öneririm.",
        "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Madrid ofisine atanmasını önerdiler.**",
      speakText: "They suggested that he be transferred to the Madrid office.",
    },
    {
      id: "151-mc-6",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ included in the meeting.** ("Toplantıya dahil edilmesini öneririm.")',
      options: [
        "suggest that he be",
        "suggest what he be",
        "suggests that he be",
        "suggest that him be",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **suggest that he be**: I suggest that he be included in the meeting. (Suggest That He Be)",
      speakText: "I suggest that he be included in the meeting.",
    },
    {
      id: "151-mc-7",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"Madrid ofisine atanmasını önerdiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They suggesting that he be transferred to the Madrid office.",
        "The doctor insisted that she go home and rest.",
        "They suggest that he be transferred to the Madrid office.",
        "They suggested that he be transferred to the Madrid office.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **They suggested that he be transferred to the Madrid office.** (Suggest That He Be)",
    },
    {
      id: "151-mc-8",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The doctor _____ that she go home and rest.** ("Doktor eve gidip dinlenmesi konusunda ısrar etti.")',
      options: ["insist", "insisted", "insisting"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **insisted**: The doctor insisted that she go home and rest. (Insist That She Go)",
      speakText: "The doctor insisted that she go home and rest.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "151-fb-1",
      subtopicId: "151-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The doctor _____ (insist) that she go home and rest.** ("Doktor eve gidip dinlenmesi konusunda ısrar etti.")',
      answer: "insisted",
      acceptedAnswers: ["insisted"],
      explanation:
        "Doğru cevap **insisted**: The doctor insisted that she go home and rest. (Insist That She Go)",
      speakText: "The doctor insisted that she go home and rest.",
    },
    {
      id: "151-fb-2",
      subtopicId: "151-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (suggest) that he be transferred to the Madrid office.** ("Madrid ofisine atanmasını önerdiler.")',
      answer: "suggested",
      acceptedAnswers: ["suggested"],
      explanation:
        "Doğru cevap **suggested**: They suggested that he be transferred to the Madrid office. (Suggest That He Be)",
      speakText: "They suggested that he be transferred to the Madrid office.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "151-tf-1",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"I suggests that he be included in the meeting." cümlesi ("Toplantıya dahil edilmesini öneririm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **suggests that he be** yerine **suggest that he be** gelmeli: I suggest that he be included in the meeting.",
    },
    {
      id: "151-tf-2",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"We insists that she go with a colleague." cümlesi ("Bir meslektaşıyla gitmesinde ısrar ediyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **insists that she go** yerine **insist that she go** gelmeli: We insist that she go with a colleague.",
    },
    {
      id: "151-tf-3",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"We insist that she go with a colleague." cümlesi ("Bir meslektaşıyla gitmesinde ısrar ediyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We insist that she go with a colleague.** (Insist That She Go)",
      speakText: "We insist that she go with a colleague.",
    },
    {
      id: "151-tf-4",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"They suggested that he be transferred to the Madrid office." cümlesi ("Madrid ofisine atanmasını önerdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They suggested that he be transferred to the Madrid office.** (Suggest That He Be)",
      speakText: "They suggested that he be transferred to the Madrid office.",
    },
    {
      id: "151-tf-5",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"I suggest that he be included in the meeting." cümlesi ("Toplantıya dahil edilmesini öneririm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I suggest that he be included in the meeting.** (Suggest That He Be)",
      speakText: "I suggest that he be included in the meeting.",
    },
    {
      id: "151-tf-6",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"The doctor insisting that she go home and rest." cümlesi ("Doktor eve gidip dinlenmesi konusunda ısrar etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **insisting** yerine **insisted** gelmeli: The doctor insisted that she go home and rest.",
    },
  ],
  exercisesMatching: [
    {
      id: "151-match-1",
      subtopicId: "151-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The doctor insisted that she go home and rest.",
          right: "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
        },
        {
          left: "They suggested that he be transferred to the Madrid office.",
          right: "Madrid ofisine atanmasını önerdiler.",
        },
        {
          left: "We insist that she go with a colleague.",
          right: "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
        },
        {
          left: "I suggest that he be included in the meeting.",
          right: "Toplantıya dahil edilmesini öneririm.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "151-listen-1",
      subtopicId: "151-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The doctor insisted that she go home and rest.",
      answer: "The doctor insisted that she go home and rest.",
      acceptedAnswers: [
        "The doctor insisted that she go home and rest.",
        "The doctor insisted that she go home and rest",
      ],
      explanation:
        'Duyulan cümle: **The doctor insisted that she go home and rest.** ("Doktor eve gidip dinlenmesi konusunda ısrar etti.")',
    },
    {
      id: "151-listen-2",
      subtopicId: "151-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I suggest that he be included in the meeting.",
      answer: "I suggest that he be included in the meeting.",
      acceptedAnswers: [
        "I suggest that he be included in the meeting.",
        "I suggest that he be included in the meeting",
      ],
      explanation:
        'Duyulan cümle: **I suggest that he be included in the meeting.** ("Toplantıya dahil edilmesini öneririm.")',
    },
  ],
  test: [
    {
      id: "test-151-mc-1",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"Bir meslektaşıyla gitmesinde ısrar ediyoruz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We insists that she go with a colleague.",
        "We insist what she go with a colleague.",
        "We insist that she go with a colleague.",
        "They suggested that he be transferred to the Madrid office.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We insist that she go with a colleague.** (Insist That She Go)",
    },
    {
      id: "test-151-mc-2",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ with a colleague.** ("Bir meslektaşıyla gitmesinde ısrar ediyoruz.")',
      options: [
        "insist that she go",
        "insist what she go",
        "insists that she go",
        "insist that her go",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **insist that she go**: We insist that she go with a colleague. (Insist That She Go)",
      speakText: "We insist that she go with a colleague.",
    },
    {
      id: "test-151-mc-3",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        '"Toplantıya dahil edilmesini öneririm." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I suggest what he be included in the meeting.",
        "I suggests that he be included in the meeting.",
        "I suggest that he be included in the meeting.",
        "We insist that she go with a colleague.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I suggest that he be included in the meeting.** (Suggest That He Be)",
    },
    {
      id: "test-151-mc-4",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ that he be transferred to the Madrid office.** ("Madrid ofisine atanmasını önerdiler.")',
      options: ["suggested", "suggest", "suggesting"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **suggested**: They suggested that he be transferred to the Madrid office. (Suggest That He Be)",
      speakText: "They suggested that he be transferred to the Madrid office.",
    },
    {
      id: "test-151-tf-1",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"The doctor insisted that she go home and rest." cümlesi ("Doktor eve gidip dinlenmesi konusunda ısrar etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The doctor insisted that she go home and rest.** (Insist That She Go)",
      speakText: "The doctor insisted that she go home and rest.",
    },
    {
      id: "test-151-tf-2",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"They suggesting that he be transferred to the Madrid office." cümlesi ("Madrid ofisine atanmasını önerdiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **suggesting** yerine **suggested** gelmeli: They suggested that he be transferred to the Madrid office.",
    },
    {
      id: "test-151-listen-1",
      subtopicId: "151-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We insist that she go with a colleague.",
      answer: "We insist that she go with a colleague.",
      acceptedAnswers: [
        "We insist that she go with a colleague.",
        "We insist that she go with a colleague",
      ],
      explanation:
        'Duyulan cümle: **We insist that she go with a colleague.** ("Bir meslektaşıyla gitmesinde ısrar ediyoruz.")',
    },
    {
      id: "test-151-listen-2",
      subtopicId: "151-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "They suggested that he be transferred to the Madrid office.",
      answer: "They suggested that he be transferred to the Madrid office.",
      acceptedAnswers: [
        "They suggested that he be transferred to the Madrid office.",
        "They suggested that he be transferred to the Madrid office",
      ],
      explanation:
        'Duyulan cümle: **They suggested that he be transferred to the Madrid office.** ("Madrid ofisine atanmasını önerdiler.")',
    },
  ],
};
