import type { TopicContent } from "@/data/grammar/types";

export const topicContent162: TopicContent = {
  topicId: "162",
  level: "C1",
  title: "Perfect Gerund ve Infinitive",
  titleEng: "Perfect Gerund and Infinitive",
  titleEx: "Having Done, To Have Done",
  intro:
    "Perfect gerund ve perfect infinitive, eylemin ana fiilden önce gerçekleştiğini gösterir: **\\He admitted having lied.\\**, **\\She seems to have left.\\** **\\He seems to be ill\\** şimdiki, **\\He seems to have been ill\\** önceki bir durumdan söz eder. Sıra zaten açıksa **\\admitted lying\\** gibi yalın biçim de yeterlidir. **\\Would like to have seen\\** gibi kalıplarda ise gerçekleşmemiş bir istek duyulur.",
  testIntro:
    "Bu test, **Perfect Gerund ve Infinitive** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "162-1",
        title: "Perfect Gerund ve Infinitive",
        titleEn: "Perfect Gerund and Infinitive",
        paragraphs: [
          "**Perfect Gerund ve Infinitive** **\\Having Done\\**, **\\To Have Done\\** fiilden sonra hangi tamamlayıcının geleceğini belirler.",
          "**\\For Her To Leave\\** / **\\Infinitive Clause\\** özne farkı olan infinitive öbekleri kurar.",
          "**\\Having Done\\** / **\\To Have Done\\** perfect gerund ve infinitive geçmişi öne çeker.",
          "**\\Verb Complementation\\** sözlük notlarıyla öğrenilir; **\\Patterns\\** listene her fiili kaydet.",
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
            en: "\\Having finished\\ the report, she sent it to her boss.",
            tr: "Raporu bitirdikten sonra patronuna gönderdi.",
            note: "önce biten eylem",
          },
          {
            en: "\\Having lived\\ abroad, he speaks fluent English.",
            tr: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
            note: "geçmiş deneyim",
          },
          {
            en: "She claims \\to have done\\ the work alone.",
            tr: "İşi tek başına yaptığını iddia ediyor.",
            note: "To Have Done",
          },
          {
            en: "He seems \\to have done\\ enough already.",
            tr: "Yeterince yapmış görünüyor.",
            note: "To Have Done",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "162-mc-1",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having finished the report, she sent it to her boss.",
        "She claims to have done the work alone.",
        "Having finishing the report, she sent it to her boss.",
        "Having finish the report, she sent it to her boss.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Having finished the report, she sent it to her boss.** (önce biten eylem)",
    },
    {
      id: "162-mc-2",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İşi tek başına yaptığını iddia ediyor.",
        "Yeterince yapmış görünüyor.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Raporu bitirdikten sonra patronuna gönderdi.**",
      speakText: "Having finished the report, she sent it to her boss.",
    },
    {
      id: "162-mc-3",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He seems _____ enough already.** ("Yeterince yapmış görünüyor.")',
      options: ["to is done", "to have done", "to having done", "to has done"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **to have done**: He seems to have done enough already. (To Have Done)",
      speakText: "He seems to have done enough already.",
    },
    {
      id: "162-mc-4",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"Yeterince yapmış görünüyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He seems to having done enough already.",
        "He seems to has done enough already.",
        "Having finished the report, she sent it to her boss.",
        "He seems to have done enough already.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He seems to have done enough already.** (To Have Done)",
    },
    {
      id: "162-mc-5",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"She claims to have done the work alone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Yeterince yapmış görünüyor.",
        "İşi tek başına yaptığını iddia ediyor.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İşi tek başına yaptığını iddia ediyor.**",
      speakText: "She claims to have done the work alone.",
    },
    {
      id: "162-mc-6",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi hangisidir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Yeterince yapmış görünüyor.",
        "İşi tek başına yaptığını iddia ediyor.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.**",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
    {
      id: "162-mc-7",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"He seems to have done enough already." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeterince yapmış görünüyor.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İşi tek başına yaptığını iddia ediyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yeterince yapmış görünüyor.**",
      speakText: "He seems to have done enough already.",
    },
    {
      id: "162-mc-8",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ abroad, he speaks fluent English.** ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.")',
      options: ["Having living", "Having live", "Having lived"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Having lived**: Having lived abroad, he speaks fluent English. (geçmiş deneyim)",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "162-fb-1",
      subtopicId: "162-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (finish) the report, she sent it to her boss.** ("Raporu bitirdikten sonra patronuna gönderdi.")',
      answer: "Having finished",
      acceptedAnswers: ["Having finished"],
      explanation:
        "Doğru cevap **Having finished**: Having finished the report, she sent it to her boss. (önce biten eylem)",
      speakText: "Having finished the report, she sent it to her boss.",
    },
    {
      id: "162-fb-2",
      subtopicId: "162-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (live) abroad, he speaks fluent English.** ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.")',
      answer: "Having lived",
      acceptedAnswers: ["Having lived"],
      explanation:
        "Doğru cevap **Having lived**: Having lived abroad, he speaks fluent English. (geçmiş deneyim)",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "162-tf-1",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." cümlesi ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Having lived abroad, he speaks fluent English.** (geçmiş deneyim)",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
    {
      id: "162-tf-2",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"She claims to has done the work alone." cümlesi ("İşi tek başına yaptığını iddia ediyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to has done** yerine **to have done** gelmeli: She claims to have done the work alone.",
    },
    {
      id: "162-tf-3",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"He seems to has done enough already." cümlesi ("Yeterince yapmış görünüyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to has done** yerine **to have done** gelmeli: He seems to have done enough already.",
    },
    {
      id: "162-tf-4",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"She claims to have done the work alone." cümlesi ("İşi tek başına yaptığını iddia ediyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She claims to have done the work alone.** (To Have Done)",
      speakText: "She claims to have done the work alone.",
    },
    {
      id: "162-tf-5",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"Having living abroad, he speaks fluent English." cümlesi ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Having living** yerine **Having lived** gelmeli: Having lived abroad, he speaks fluent English.",
    },
    {
      id: "162-tf-6",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"Having finishing the report, she sent it to her boss." cümlesi ("Raporu bitirdikten sonra patronuna gönderdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Having finishing** yerine **Having finished** gelmeli: Having finished the report, she sent it to her boss.",
    },
  ],
  exercisesMatching: [
    {
      id: "162-match-1",
      subtopicId: "162-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He seems to have done enough already.",
          right: "Yeterince yapmış görünüyor.",
        },
        {
          left: "She claims to have done the work alone.",
          right: "İşi tek başına yaptığını iddia ediyor.",
        },
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "162-listen-1",
      subtopicId: "162-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He seems to have done enough already.",
      answer: "He seems to have done enough already.",
      acceptedAnswers: [
        "He seems to have done enough already.",
        "He seems to have done enough already",
      ],
      explanation:
        'Duyulan cümle: **He seems to have done enough already.** ("Yeterince yapmış görünüyor.")',
    },
    {
      id: "162-listen-2",
      subtopicId: "162-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Having finished the report, she sent it to her boss.",
      answer: "Having finished the report, she sent it to her boss.",
      acceptedAnswers: [
        "Having finished the report, she sent it to her boss.",
        "Having finished the report she sent it to her boss.",
        "Having finished the report, she sent it to her boss",
      ],
      explanation:
        'Duyulan cümle: **Having finished the report, she sent it to her boss.** ("Raporu bitirdikten sonra patronuna gönderdi.")',
    },
  ],
  test: [
    {
      id: "test-162-mc-1",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the report, she sent it to her boss.** ("Raporu bitirdikten sonra patronuna gönderdi.")',
      options: ["Having finishing", "Having finished", "Having finish"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Having finished**: Having finished the report, she sent it to her boss. (önce biten eylem)",
      speakText: "Having finished the report, she sent it to her boss.",
    },
    {
      id: "test-162-mc-2",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She claims _____ the work alone.** ("İşi tek başına yaptığını iddia ediyor.")',
      options: ["to have done", "to having done", "to is done", "to has done"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **to have done**: She claims to have done the work alone. (To Have Done)",
      speakText: "She claims to have done the work alone.",
    },
    {
      id: "test-162-mc-3",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having living abroad, he speaks fluent English.",
        "Having lived abroad, he speaks fluent English.",
        "Having live abroad, he speaks fluent English.",
        "Having finished the report, she sent it to her boss.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Having lived abroad, he speaks fluent English.** (geçmiş deneyim)",
    },
    {
      id: "test-162-mc-4",
      subtopicId: "162-1",
      type: "multiple_choice",
      prompt:
        '"İşi tek başına yaptığını iddia ediyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She claims to has done the work alone.",
        "She claims to having done the work alone.",
        "Having finished the report, she sent it to her boss.",
        "She claims to have done the work alone.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She claims to have done the work alone.** (To Have Done)",
    },
    {
      id: "test-162-fb-1",
      subtopicId: "162-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She claims _____ the work alone.** ("İşi tek başına yaptığını iddia ediyor.")',
      answer: "to have done",
      acceptedAnswers: ["to have done"],
      explanation:
        "Doğru cevap **to have done**: She claims to have done the work alone. (To Have Done)",
      speakText: "She claims to have done the work alone.",
    },
    {
      id: "test-162-fb-2",
      subtopicId: "162-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He seems _____ enough already.** ("Yeterince yapmış görünüyor.")',
      answer: "to have done",
      acceptedAnswers: ["to have done"],
      explanation:
        "Doğru cevap **to have done**: He seems to have done enough already. (To Have Done)",
      speakText: "He seems to have done enough already.",
    },
    {
      id: "test-162-tf-1",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"Having finished the report, she sent it to her boss." cümlesi ("Raporu bitirdikten sonra patronuna gönderdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Having finished the report, she sent it to her boss.** (önce biten eylem)",
      speakText: "Having finished the report, she sent it to her boss.",
    },
    {
      id: "test-162-tf-2",
      subtopicId: "162-1",
      type: "true_false",
      prompt:
        '"He seems to have done enough already." cümlesi ("Yeterince yapmış görünüyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He seems to have done enough already.** (To Have Done)",
      speakText: "He seems to have done enough already.",
    },
    {
      id: "test-162-listen-1",
      subtopicId: "162-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She claims to have done the work alone.",
      answer: "She claims to have done the work alone.",
      acceptedAnswers: [
        "She claims to have done the work alone.",
        "She claims to have done the work alone",
      ],
      explanation:
        'Duyulan cümle: **She claims to have done the work alone.** ("İşi tek başına yaptığını iddia ediyor.")',
    },
    {
      id: "test-162-listen-2",
      subtopicId: "162-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Having lived abroad, he speaks fluent English.",
      answer: "Having lived abroad, he speaks fluent English.",
      acceptedAnswers: [
        "Having lived abroad, he speaks fluent English.",
        "Having lived abroad he speaks fluent English.",
        "Having lived abroad, he speaks fluent English",
      ],
      explanation:
        'Duyulan cümle: **Having lived abroad, he speaks fluent English.** ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.")',
    },
  ],
};
