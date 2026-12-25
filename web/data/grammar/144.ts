import type { TopicContent } from "@/data/grammar/types";

export const topicContent144: TopicContent = {
  topicId: "144",
  level: "C1",
  title: "Karmaşık Perfect Yapıları",
  titleEng: "Complex Perfect Structures",
  titleEx: "Complex Perfect, Layered Tenses",
  intro:
    "Perfect yapılar bir olayı başka bir zaman noktasına bağlar; karmaşık cümlelerde bu bağlar üst üste biner. **\\By the time she retires, she will have been teaching for forty years.\\** cümlesinde hem gelecekteki bir sınır hem de o ana uzanan bir süreç vardır. Mastarlar da perfect olabilir: **\\He seems to have forgotten.\\** Doğru biçimi bulmak için önce hangi ana göre konuşulduğunu belirlemek gerekir.",
  testIntro:
    "Bu test, **Karmaşık Perfect Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "144-1",
        title: "Karmaşık Perfect Yapıları",
        titleEn: "Complex Perfect Structures",
        paragraphs: [
          "**Karmaşık Perfect Yapıları** **\\Complex Perfect\\**, **\\Layered Tenses\\** eylemin sürekliliği, tamamlanması ve alışkanlığı arasındaki ince farkları işler.",
          "**\\Aspect\\** biçimle «devam eden / bitmiş» anlamı birleştirir. **\\Ongoing\\** ve **\\Completed\\** anlatıda farklı his verir.",
          "**\\Complex Perfect\\** / **\\Layered Tenses\\** geçmişteki geçmişi katmanlar. **\\Habitual\\** düzenli eylemi gösterir.",
          "Aynı olayı iki cümleyle anlat: biri **\\Complex Perfect\\** sürekliliğinde, diğeri tamamlanmış.",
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
            en: "By noon she had had enough of the noise.",
            tr: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
            note: "past perfect + have",
          },
          {
            en: "They had been waiting for hours before help arrived.",
            tr: "Yardım gelmeden önce saatlerce bekliyorlardı.",
            note: "Complex Perfect",
          },
          {
            en: "He said he would call when he had finished.",
            tr: "Bitirince arayacağını söyledi.",
            note: "reported + perfect",
          },
          {
            en: "She knew they had been living abroad for years.",
            tr: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
            note: "Layered Tenses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "144-mc-1",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ he would call when he had finished.** ("Bitirince arayacağını söyledi.")',
      options: ["sayed", "say", "said", "saying"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **said**: He said he would call when he had finished. (reported + perfect)",
      speakText: "He said he would call when he had finished.",
    },
    {
      id: "144-mc-2",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"They had been waiting for hours before help arrived." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Bitirince arayacağını söyledi.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Yardım gelmeden önce saatlerce bekliyorlardı.**",
      speakText: "They had been waiting for hours before help arrived.",
    },
    {
      id: "144-mc-3",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"He said he would call when he had finished." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bitirince arayacağını söyledi.**",
      speakText: "He said he would call when he had finished.",
    },
    {
      id: "144-mc-4",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"She knew they had been living abroad for years." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Yıllardır yurtdışında yaşadıklarını biliyordu.**",
      speakText: "She knew they had been living abroad for years.",
    },
    {
      id: "144-mc-5",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ been waiting for hours before help arrived.** ("Yardım gelmeden önce saatlerce bekliyorlardı.")',
      options: ["has", "having", "had", "have"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had**: They had been waiting for hours before help arrived. (Complex Perfect)",
      speakText: "They had been waiting for hours before help arrived.",
    },
    {
      id: "144-mc-6",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Bitirince arayacağını söyledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He said he would call when he had finished.",
        "He saying he would call when he had finished.",
        "He sayed he would call when he had finished.",
        "She knew they had been living abroad for years.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He said he would call when he had finished.** (reported + perfect)",
    },
    {
      id: "144-mc-7",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yardım gelmeden önce saatlerce bekliyorlardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By noon she had had enough of the noise.",
        "They had been waiting for hours before help arrived.",
        "They has been waiting for hours before help arrived.",
        "They have been waiting for hours before help arrived.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **They had been waiting for hours before help arrived.** (Complex Perfect)",
    },
    {
      id: "144-mc-8",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"By noon she had had enough of the noise." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Bitirince arayacağını söyledi.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Öğlene kadar gürültüden fazlasıyla bıkmıştı.**",
      speakText: "By noon she had had enough of the noise.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "144-fb-1",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ been waiting for hours before help arrived.** ("Yardım gelmeden önce saatlerce bekliyorlardı.")',
      answer: "had",
      acceptedAnswers: ["had"],
      explanation:
        "Doğru cevap **had**: They had been waiting for hours before help arrived. (Complex Perfect)",
      speakText: "They had been waiting for hours before help arrived.",
    },
    {
      id: "144-fb-2",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (know) they had been living abroad for years.** ("Yıllardır yurtdışında yaşadıklarını biliyordu.")',
      answer: "knew",
      acceptedAnswers: ["knew"],
      explanation:
        "Doğru cevap **knew**: She knew they had been living abroad for years. (Layered Tenses)",
      speakText: "She knew they had been living abroad for years.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "144-tf-1",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"By noon she has had enough of the noise." cümlesi ("Öğlene kadar gürültüden fazlasıyla bıkmıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **had** gelmeli: By noon she had had enough of the noise.",
    },
    {
      id: "144-tf-2",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"She knew they had been living abroad for years." cümlesi ("Yıllardır yurtdışında yaşadıklarını biliyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She knew they had been living abroad for years.** (Layered Tenses)",
      speakText: "She knew they had been living abroad for years.",
    },
    {
      id: "144-tf-3",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"She knowed they had been living abroad for years." cümlesi ("Yıllardır yurtdışında yaşadıklarını biliyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **knowed** yerine **knew** gelmeli: She knew they had been living abroad for years.",
    },
    {
      id: "144-tf-4",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"He said he would call when he had finished." cümlesi ("Bitirince arayacağını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He said he would call when he had finished.** (reported + perfect)",
      speakText: "He said he would call when he had finished.",
    },
    {
      id: "144-tf-5",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"They has been waiting for hours before help arrived." cümlesi ("Yardım gelmeden önce saatlerce bekliyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **had** gelmeli: They had been waiting for hours before help arrived.",
    },
    {
      id: "144-tf-6",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"They had been waiting for hours before help arrived." cümlesi ("Yardım gelmeden önce saatlerce bekliyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They had been waiting for hours before help arrived.** (Complex Perfect)",
      speakText: "They had been waiting for hours before help arrived.",
    },
  ],
  exercisesMatching: [
    {
      id: "144-match-1",
      subtopicId: "144-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "144-cw-1",
      subtopicId: "144-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'He _____ (say) he would call when he had finished. ("Bitirince arayacağını söyledi.")',
          answer: "SAID",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'She _____ (know) they had been living abroad for years. ("Yıllardır yurtdışında yaşadıklarını biliyordu.")',
          answer: "KNEW",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'By noon she _____ had enough of the noise. ("Öğlene kadar gürültüden fazlasıyla bıkmıştı.")',
          answer: "HAD",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "144-listen-1",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By noon she had had enough of the noise.",
      answer: "By noon she had had enough of the noise.",
      acceptedAnswers: [
        "By noon she had had enough of the noise.",
        "By noon she had had enough of the noise",
      ],
      explanation:
        'Duyulan cümle: **By noon she had had enough of the noise.** ("Öğlene kadar gürültüden fazlasıyla bıkmıştı.")',
    },
    {
      id: "144-listen-2",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She knew they had been living abroad for years.",
      answer: "She knew they had been living abroad for years.",
      acceptedAnswers: [
        "She knew they had been living abroad for years.",
        "She knew they had been living abroad for years",
      ],
      explanation:
        'Duyulan cümle: **She knew they had been living abroad for years.** ("Yıllardır yurtdışında yaşadıklarını biliyordu.")',
    },
  ],
  test: [
    {
      id: "test-144-mc-1",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By noon she has had enough of the noise.",
        "He said he would call when he had finished.",
        "By noon she had had enough of the noise.",
        "By noon she have had enough of the noise.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **By noon she had had enough of the noise.** (past perfect + have)",
    },
    {
      id: "test-144-mc-2",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yıllardır yurtdışında yaşadıklarını biliyordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She known they had been living abroad for years.",
        "By noon she had had enough of the noise.",
        "She knowed they had been living abroad for years.",
        "She knew they had been living abroad for years.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She knew they had been living abroad for years.** (Layered Tenses)",
    },
    {
      id: "test-144-mc-3",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ they had been living abroad for years.** ("Yıllardır yurtdışında yaşadıklarını biliyordu.")',
      options: ["knowed", "knew", "known", "knowing"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **knew**: She knew they had been living abroad for years. (Layered Tenses)",
      speakText: "She knew they had been living abroad for years.",
    },
    {
      id: "test-144-mc-4",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By noon she _____ had enough of the noise.** ("Öğlene kadar gürültüden fazlasıyla bıkmıştı.")',
      options: ["has", "having", "had", "have"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had**: By noon she had had enough of the noise. (past perfect + have)",
      speakText: "By noon she had had enough of the noise.",
    },
    {
      id: "test-144-fb-1",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By noon she _____ had enough of the noise.** ("Öğlene kadar gürültüden fazlasıyla bıkmıştı.")',
      answer: "had",
      acceptedAnswers: ["had"],
      explanation:
        "Doğru cevap **had**: By noon she had had enough of the noise. (past perfect + have)",
      speakText: "By noon she had had enough of the noise.",
    },
    {
      id: "test-144-fb-2",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (say) he would call when he had finished.** ("Bitirince arayacağını söyledi.")',
      answer: "said",
      acceptedAnswers: ["said"],
      explanation:
        "Doğru cevap **said**: He said he would call when he had finished. (reported + perfect)",
      speakText: "He said he would call when he had finished.",
    },
    {
      id: "test-144-tf-1",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"He sayed he would call when he had finished." cümlesi ("Bitirince arayacağını söyledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **sayed** yerine **said** gelmeli: He said he would call when he had finished.",
    },
    {
      id: "test-144-tf-2",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"By noon she had had enough of the noise." cümlesi ("Öğlene kadar gürültüden fazlasıyla bıkmıştı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By noon she had had enough of the noise.** (past perfect + have)",
      speakText: "By noon she had had enough of the noise.",
    },
    {
      id: "test-144-listen-1",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "They had been waiting for hours before help arrived.",
      answer: "They had been waiting for hours before help arrived.",
      acceptedAnswers: [
        "They had been waiting for hours before help arrived.",
        "They had been waiting for hours before help arrived",
      ],
      explanation:
        'Duyulan cümle: **They had been waiting for hours before help arrived.** ("Yardım gelmeden önce saatlerce bekliyorlardı.")',
    },
    {
      id: "test-144-listen-2",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He said he would call when he had finished.",
      answer: "He said he would call when he had finished.",
      acceptedAnswers: [
        "He said he would call when he had finished.",
        "He said he would call when he had finished",
      ],
      explanation:
        'Duyulan cümle: **He said he would call when he had finished.** ("Bitirince arayacağını söyledi.")',
    },
  ],
};
