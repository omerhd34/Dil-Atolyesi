import type { TopicContent } from "@/data/grammar/types";

export const topicContent154: TopicContent = {
  topicId: "154",
  level: "C1",
  title: "Perfect Edilgen Yapılar",
  titleEng: "Perfect Passive Structures",
  titleEx: "Has Been Done, Had Been Built",
  intro:
    "Perfect edilgen, bir işin tamamlanmış olduğunu yapanı söylemeden bildirir. Kalıbı **\\have / has / had been\\** + **V3** şeklindedir: **\\The bridge has been repaired\\** bugüne uzanan sonucu, **\\The bridge had been built before the war\\** geçmişteki bir andan öncesini anlatır. Gelecekte ise **\\will have been\\** + **V3** kullanılır. **\\Been\\** atılırsa anlam bozulur, çünkü cümleyi edilgen yapan odur.",
  testIntro:
    "Bu test, **Perfect Edilgen Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "154-1",
        title: "Perfect Edilgen Yapılar",
        titleEn: "Perfect Passive Structures",
        paragraphs: [
          "**Perfect Edilgen Yapılar** **\\Has Been Done\\**, **\\Had Been Built\\** özneyi eylemden çok sürece taşır.",
          "**\\Advanced Passive\\** / **\\Impersonal Passive\\** (ör. **\\It is said that…\\**) raporlarda sıktır. **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** tamamlama kalıplarıdır.",
          "**\\Has Been Done\\** / **\\Had Been Built\\** perfect pasif zinciri kurar. **\\Have Done\\** / **\\Get Done\\** ettirgen varyantlardır.",
          "Haber cümlesi: aktifi pasife çevir; **\\Has Been Done\\** ile özne bilinmiyorsa impersonel kullan.",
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
            en: "Most of the preparation \\has been done\\ already.",
            tr: "Hazırlığın çoğu çoktan yapıldı.",
            note: "Has Been Done",
          },
          {
            en: "All that could have been done \\has been done\\.",
            tr: "Yapılabilecek her şey yapıldı.",
            note: "Has Been Done",
          },
          {
            en: "The bridge \\had been built\\ before the war.",
            tr: "Köprü savaştan önce inşa edilmişti.",
            note: "Had Been Built",
          },
          {
            en: "Houses \\had been built\\ too close to the river.",
            tr: "Evler nehre fazla yakın inşa edilmişti.",
            note: "Had Been Built",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "154-mc-1",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"Köprü savaştan önce inşa edilmişti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The bridge had been build before the war.",
        "The bridge had been built before the war.",
        "The bridge had been building before the war.",
        "Houses had been built too close to the river.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The bridge had been built before the war.** (Had Been Built)",
    },
    {
      id: "154-mc-2",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Most of the preparation _____ already.** ("Hazırlığın çoğu çoktan yapıldı.")',
      options: [
        "have been done",
        "has been done",
        "having been done",
        "is been done",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **has been done**: Most of the preparation has been done already. (Has Been Done)",
      speakText: "Most of the preparation has been done already.",
    },
    {
      id: "154-mc-3",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"Houses had been built too close to the river." ifadesinin Türkçesi hangisidir?',
      options: [
        "Evler nehre fazla yakın inşa edilmişti.",
        "Yapılabilecek her şey yapıldı.",
        "Köprü savaştan önce inşa edilmişti.",
        "Hazırlığın çoğu çoktan yapıldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Evler nehre fazla yakın inşa edilmişti.**",
      speakText: "Houses had been built too close to the river.",
    },
    {
      id: "154-mc-4",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"Hazırlığın çoğu çoktan yapıldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Houses had been built too close to the river.",
        "Most of the preparation have been done already.",
        "Most of the preparation has been done already.",
        "Most of the preparation having been done already.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Most of the preparation has been done already.** (Has Been Done)",
    },
    {
      id: "154-mc-5",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **All that could have been done _____.** ("Yapılabilecek her şey yapıldı.")',
      options: [
        "having been done",
        "is been done",
        "has been done",
        "have been done",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **has been done**: All that could have been done has been done. (Has Been Done)",
      speakText: "All that could have been done has been done.",
    },
    {
      id: "154-mc-6",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"The bridge had been built before the war." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yapılabilecek her şey yapıldı.",
        "Köprü savaştan önce inşa edilmişti.",
        "Hazırlığın çoğu çoktan yapıldı.",
        "Evler nehre fazla yakın inşa edilmişti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Köprü savaştan önce inşa edilmişti.**",
      speakText: "The bridge had been built before the war.",
    },
    {
      id: "154-mc-7",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"Most of the preparation has been done already." ifadesinin Türkçesi hangisidir?',
      options: [
        "Köprü savaştan önce inşa edilmişti.",
        "Evler nehre fazla yakın inşa edilmişti.",
        "Hazırlığın çoğu çoktan yapıldı.",
        "Yapılabilecek her şey yapıldı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hazırlığın çoğu çoktan yapıldı.**",
      speakText: "Most of the preparation has been done already.",
    },
    {
      id: "154-mc-8",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"All that could have been done has been done." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hazırlığın çoğu çoktan yapıldı.",
        "Köprü savaştan önce inşa edilmişti.",
        "Yapılabilecek her şey yapıldı.",
        "Evler nehre fazla yakın inşa edilmişti.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yapılabilecek her şey yapıldı.**",
      speakText: "All that could have been done has been done.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "154-fb-1",
      subtopicId: "154-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **All that could have been done _____.** ("Yapılabilecek her şey yapıldı.")',
      answer: "has been done",
      acceptedAnswers: ["has been done"],
      explanation:
        "Doğru cevap **has been done**: All that could have been done has been done. (Has Been Done)",
      speakText: "All that could have been done has been done.",
    },
    {
      id: "154-fb-2",
      subtopicId: "154-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The bridge _____ (build) before the war.** ("Köprü savaştan önce inşa edilmişti.")',
      answer: "had been built",
      acceptedAnswers: ["had been built"],
      explanation:
        "Doğru cevap **had been built**: The bridge had been built before the war. (Had Been Built)",
      speakText: "The bridge had been built before the war.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "154-tf-1",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"All that could have been done has been done." cümlesi ("Yapılabilecek her şey yapıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **All that could have been done has been done.** (Has Been Done)",
      speakText: "All that could have been done has been done.",
    },
    {
      id: "154-tf-2",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"Houses had been built too close to the river." cümlesi ("Evler nehre fazla yakın inşa edilmişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Houses had been built too close to the river.** (Had Been Built)",
      speakText: "Houses had been built too close to the river.",
    },
    {
      id: "154-tf-3",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"All that could have been done have been done." cümlesi ("Yapılabilecek her şey yapıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have been done** yerine **has been done** gelmeli: All that could have been done has been done.",
    },
    {
      id: "154-tf-4",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"The bridge had been build before the war." cümlesi ("Köprü savaştan önce inşa edilmişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had been build** yerine **had been built** gelmeli: The bridge had been built before the war.",
    },
    {
      id: "154-tf-5",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"Houses had been build too close to the river." cümlesi ("Evler nehre fazla yakın inşa edilmişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had been build** yerine **had been built** gelmeli: Houses had been built too close to the river.",
    },
    {
      id: "154-tf-6",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"Most of the preparation have been done already." cümlesi ("Hazırlığın çoğu çoktan yapıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have been done** yerine **has been done** gelmeli: Most of the preparation has been done already.",
    },
  ],
  exercisesMatching: [
    {
      id: "154-match-1",
      subtopicId: "154-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "All that could have been done has been done.",
          right: "Yapılabilecek her şey yapıldı.",
        },
        {
          left: "Houses had been built too close to the river.",
          right: "Evler nehre fazla yakın inşa edilmişti.",
        },
        {
          left: "Most of the preparation has been done already.",
          right: "Hazırlığın çoğu çoktan yapıldı.",
        },
        {
          left: "The bridge had been built before the war.",
          right: "Köprü savaştan önce inşa edilmişti.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "154-listen-1",
      subtopicId: "154-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "All that could have been done has been done.",
      answer: "All that could have been done has been done.",
      acceptedAnswers: [
        "All that could have been done has been done.",
        "All that could have been done has been done",
      ],
      explanation:
        'Duyulan cümle: **All that could have been done has been done.** ("Yapılabilecek her şey yapıldı.")',
    },
    {
      id: "154-listen-2",
      subtopicId: "154-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Houses had been built too close to the river.",
      answer: "Houses had been built too close to the river.",
      acceptedAnswers: [
        "Houses had been built too close to the river.",
        "Houses had been built too close to the river",
      ],
      explanation:
        'Duyulan cümle: **Houses had been built too close to the river.** ("Evler nehre fazla yakın inşa edilmişti.")',
    },
  ],
  test: [
    {
      id: "test-154-mc-1",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Houses _____ too close to the river.** ("Evler nehre fazla yakın inşa edilmişti.")',
      options: [
        "had been building",
        "had been build",
        "had been builded",
        "had been built",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had been built**: Houses had been built too close to the river. (Had Been Built)",
      speakText: "Houses had been built too close to the river.",
    },
    {
      id: "test-154-mc-2",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"Yapılabilecek her şey yapıldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "All that could have been done have been done.",
        "All that could have been done having been done.",
        "Houses had been built too close to the river.",
        "All that could have been done has been done.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **All that could have been done has been done.** (Has Been Done)",
    },
    {
      id: "test-154-mc-3",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        '"Evler nehre fazla yakın inşa edilmişti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Houses had been built too close to the river.",
        "All that could have been done has been done.",
        "Houses had been build too close to the river.",
        "Houses had been building too close to the river.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Houses had been built too close to the river.** (Had Been Built)",
    },
    {
      id: "test-154-mc-4",
      subtopicId: "154-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The bridge _____ before the war.** ("Köprü savaştan önce inşa edilmişti.")',
      options: [
        "had been build",
        "had been built",
        "had been building",
        "had been builded",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had been built**: The bridge had been built before the war. (Had Been Built)",
      speakText: "The bridge had been built before the war.",
    },
    {
      id: "test-154-fb-1",
      subtopicId: "154-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Most of the preparation _____ already.** ("Hazırlığın çoğu çoktan yapıldı.")',
      answer: "has been done",
      acceptedAnswers: ["has been done"],
      explanation:
        "Doğru cevap **has been done**: Most of the preparation has been done already. (Has Been Done)",
      speakText: "Most of the preparation has been done already.",
    },
    {
      id: "test-154-fb-2",
      subtopicId: "154-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Houses _____ (build) too close to the river.** ("Evler nehre fazla yakın inşa edilmişti.")',
      answer: "had been built",
      acceptedAnswers: ["had been built"],
      explanation:
        "Doğru cevap **had been built**: Houses had been built too close to the river. (Had Been Built)",
      speakText: "Houses had been built too close to the river.",
    },
    {
      id: "test-154-tf-1",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"The bridge had been built before the war." cümlesi ("Köprü savaştan önce inşa edilmişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The bridge had been built before the war.** (Had Been Built)",
      speakText: "The bridge had been built before the war.",
    },
    {
      id: "test-154-tf-2",
      subtopicId: "154-1",
      type: "true_false",
      prompt:
        '"Most of the preparation has been done already." cümlesi ("Hazırlığın çoğu çoktan yapıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Most of the preparation has been done already.** (Has Been Done)",
      speakText: "Most of the preparation has been done already.",
    },
    {
      id: "test-154-listen-1",
      subtopicId: "154-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The bridge had been built before the war.",
      answer: "The bridge had been built before the war.",
      acceptedAnswers: [
        "The bridge had been built before the war.",
        "The bridge had been built before the war",
      ],
      explanation:
        'Duyulan cümle: **The bridge had been built before the war.** ("Köprü savaştan önce inşa edilmişti.")',
    },
    {
      id: "test-154-listen-2",
      subtopicId: "154-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Most of the preparation has been done already.",
      answer: "Most of the preparation has been done already.",
      acceptedAnswers: [
        "Most of the preparation has been done already.",
        "Most of the preparation has been done already",
      ],
      explanation:
        'Duyulan cümle: **Most of the preparation has been done already.** ("Hazırlığın çoğu çoktan yapıldı.")',
    },
  ],
};
