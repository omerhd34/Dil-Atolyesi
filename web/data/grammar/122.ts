import type { TopicContent } from "@/data/grammar/types";

export const topicContent122: TopicContent = {
  topicId: "122",
  level: "B2",
  title: "Perfect Participle Cümlecikleri",
  titleEng: "Perfect Participle Clauses",
  titleEx: "Having Done, Having Been, Perfect Participle",
  intro:
    "**Perfect participle**, bir eylemin ana cümledeki eylemden önce bittiğini gösterir: **\\Having finished her work, she went home.\\** (İşini bitirdikten sonra eve gitti.) Etken biçimi **\\having\\** + **V3**, edilgen biçimi **\\having been\\** + **V3** şeklindedir. Hem zaman sırasını hem de sebebi anlatabilir: **\\Having been warned, he was careful.\\** Olumsuzda **\\not\\** en başa gelir: **\\Not having slept, I was exhausted.\\**",
  testIntro:
    "Bu test, **Perfect Participle Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "122-1",
        title: "Perfect Participle Cümlecikleri",
        titleEn: "Perfect Participle Clauses",
        paragraphs: [
          "**Perfect Participle Cümlecikleri** (Perfect Participle Clauses) B2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\Having Done\\**, **\\Having Been\\**, **\\Perfect Participle\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\Perfect Participle\\** ile eşzamanlı eylem netleşir.",
          "Perfect participle (**\\Having Done\\**, **\\Having Been\\**) önce tamamlanan eylemi ana cümleden önce gösterir; sırada önce–sonra ilişkisini Türkçe «-dıktan sonra» ile karşılaştır.",
          "Önce iki örneği sesli oku; ardından aynı **\\Having Done\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Having been warned\\ twice, he finally apologised.",
            tr: "İki kez uyarıldıktan sonra sonunda özür diledi.",
            note: "pasif perfect participle",
          },
          {
            en: "\\Having signed\\ the contract, they celebrated.",
            tr: "Sözleşmeyi imzaladıktan sonra kutladılar.",
            note: "perfect participle clause",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "122-mc-1",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having lived abroad, he speaks fluent English." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.**",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
    {
      id: "122-mc-2",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having signed the contract, they celebrated." ifadesinin Türkçesi hangisidir?',
      options: [
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Sözleşmeyi imzaladıktan sonra kutladılar.**",
      speakText: "Having signed the contract, they celebrated.",
    },
    {
      id: "122-mc-3",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having lived abroad, he speaks fluent English.",
        "Having been warned twice, he finally apologised.",
        "Having living abroad, he speaks fluent English.",
        "Having live abroad, he speaks fluent English.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Having lived abroad, he speaks fluent English.** (geçmiş deneyim)",
    },
    {
      id: "122-mc-4",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ abroad, he speaks fluent English.** ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.")',
      options: ["Having living", "Having live", "Having lived"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Having lived**: Having lived abroad, he speaks fluent English. (geçmiş deneyim)",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
    {
      id: "122-mc-5",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having finished the report, she sent it to her boss." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Raporu bitirdikten sonra patronuna gönderdi.**",
      speakText: "Having finished the report, she sent it to her boss.",
    },
    {
      id: "122-mc-6",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Raporu bitirdikten sonra patronuna gönderdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having finishing the report, she sent it to her boss.",
        "Having been warned twice, he finally apologised.",
        "Having finish the report, she sent it to her boss.",
        "Having finished the report, she sent it to her boss.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Having finished the report, she sent it to her boss.** (önce biten eylem)",
    },
    {
      id: "122-mc-7",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"Having been warned twice, he finally apologised." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        "İki kez uyarıldıktan sonra sonunda özür diledi.",
        "Sözleşmeyi imzaladıktan sonra kutladılar.",
        "Raporu bitirdikten sonra patronuna gönderdi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **İki kez uyarıldıktan sonra sonunda özür diledi.**",
      speakText: "Having been warned twice, he finally apologised.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "122-fb-1",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (warn) twice, he finally apologised.** ("İki kez uyarıldıktan sonra sonunda özür diledi.")',
      answer: "Having been warned",
      acceptedAnswers: ["Having been warned"],
      explanation:
        "Doğru cevap **Having been warned**: Having been warned twice, he finally apologised. (pasif perfect participle)",
      speakText: "Having been warned twice, he finally apologised.",
    },
    {
      id: "122-fb-2",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (finish) the report, she sent it to her boss.** ("Raporu bitirdikten sonra patronuna gönderdi.")',
      answer: "Having finished",
      acceptedAnswers: ["Having finished"],
      explanation:
        "Doğru cevap **Having finished**: Having finished the report, she sent it to her boss. (önce biten eylem)",
      speakText: "Having finished the report, she sent it to her boss.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "122-tf-1",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having signed the contract, they celebrated." cümlesi ("Sözleşmeyi imzaladıktan sonra kutladılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Having signed the contract, they celebrated.** (perfect participle clause)",
      speakText: "Having signed the contract, they celebrated.",
    },
    {
      id: "122-tf-2",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warn twice, he finally apologised." cümlesi ("İki kez uyarıldıktan sonra sonunda özür diledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Having been warn** yerine **Having been warned** gelmeli: Having been warned twice, he finally apologised.",
    },
    {
      id: "122-tf-3",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having finishing the report, she sent it to her boss." cümlesi ("Raporu bitirdikten sonra patronuna gönderdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Having finishing** yerine **Having finished** gelmeli: Having finished the report, she sent it to her boss.",
    },
    {
      id: "122-tf-4",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having living abroad, he speaks fluent English." cümlesi ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Having living** yerine **Having lived** gelmeli: Having lived abroad, he speaks fluent English.",
    },
    {
      id: "122-tf-5",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having lived abroad, he speaks fluent English." cümlesi ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Having lived abroad, he speaks fluent English.** (geçmiş deneyim)",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
  ],
  exercisesMatching: [
    {
      id: "122-match-1",
      subtopicId: "122-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Having been warned twice, he finally apologised.",
          right: "İki kez uyarıldıktan sonra sonunda özür diledi.",
        },
        {
          left: "Having finished the report, she sent it to her boss.",
          right: "Raporu bitirdikten sonra patronuna gönderdi.",
        },
        {
          left: "Having signed the contract, they celebrated.",
          right: "Sözleşmeyi imzaladıktan sonra kutladılar.",
        },
        {
          left: "Having lived abroad, he speaks fluent English.",
          right: "Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "122-listen-1",
      subtopicId: "122-1",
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
    {
      id: "122-listen-2",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Having been warned twice, he finally apologised.",
      answer: "Having been warned twice, he finally apologised.",
      acceptedAnswers: [
        "Having been warned twice, he finally apologised.",
        "Having been warned twice he finally apologised.",
        "Having been warned twice, he finally apologised",
      ],
      explanation:
        'Duyulan cümle: **Having been warned twice, he finally apologised.** ("İki kez uyarıldıktan sonra sonunda özür diledi.")',
    },
  ],
  test: [
    {
      id: "test-122-mc-1",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        '"İki kez uyarıldıktan sonra sonunda özür diledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having been warn twice, he finally apologised.",
        "Having been warned twice, he finally apologised.",
        "Having finished the report, she sent it to her boss.",
        "Having been warns twice, he finally apologised.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Having been warned twice, he finally apologised.** (pasif perfect participle)",
    },
    {
      id: "test-122-mc-2",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the report, she sent it to her boss.** ("Raporu bitirdikten sonra patronuna gönderdi.")',
      options: ["Having finishing", "Having finish", "Having finished"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Having finished**: Having finished the report, she sent it to her boss. (önce biten eylem)",
      speakText: "Having finished the report, she sent it to her boss.",
    },
    {
      id: "test-122-mc-3",
      subtopicId: "122-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ twice, he finally apologised.** ("İki kez uyarıldıktan sonra sonunda özür diledi.")',
      options: ["Having been warns", "Having been warned", "Having been warn"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Having been warned**: Having been warned twice, he finally apologised. (pasif perfect participle)",
      speakText: "Having been warned twice, he finally apologised.",
    },
    {
      id: "test-122-fb-1",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (live) abroad, he speaks fluent English.** ("Yurtdışında yaşamış olduğu için akıcı İngilizce konuşur.")',
      answer: "Having lived",
      acceptedAnswers: ["Having lived"],
      explanation:
        "Doğru cevap **Having lived**: Having lived abroad, he speaks fluent English. (geçmiş deneyim)",
      speakText: "Having lived abroad, he speaks fluent English.",
    },
    {
      id: "test-122-fb-2",
      subtopicId: "122-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the contract, they celebrated.** ("Sözleşmeyi imzaladıktan sonra kutladılar.")',
      answer: "Having signed",
      acceptedAnswers: ["Having signed"],
      explanation:
        "Doğru cevap **Having signed**: Having signed the contract, they celebrated. (perfect participle clause)",
      speakText: "Having signed the contract, they celebrated.",
    },
    {
      id: "test-122-tf-1",
      subtopicId: "122-1",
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
      id: "test-122-tf-2",
      subtopicId: "122-1",
      type: "true_false",
      prompt:
        '"Having been warned twice, he finally apologised." cümlesi ("İki kez uyarıldıktan sonra sonunda özür diledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Having been warned twice, he finally apologised.** (pasif perfect participle)",
      speakText: "Having been warned twice, he finally apologised.",
    },
    {
      id: "test-122-listen-1",
      subtopicId: "122-1",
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
    {
      id: "test-122-listen-2",
      subtopicId: "122-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Having signed the contract, they celebrated.",
      answer: "Having signed the contract, they celebrated.",
      acceptedAnswers: [
        "Having signed the contract, they celebrated.",
        "Having signed the contract they celebrated.",
        "Having signed the contract, they celebrated",
      ],
      explanation:
        'Duyulan cümle: **Having signed the contract, they celebrated.** ("Sözleşmeyi imzaladıktan sonra kutladılar.")',
    },
  ],
};
