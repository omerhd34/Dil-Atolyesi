import type { TopicContent } from "@/data/grammar/types";

export const topicContent70: TopicContent = {
  topicId: "70",
  level: "B1",
  title: "Past Perfect vs Past Simple",
  titleEng: "Past Perfect vs Past Simple",
  titleEx: "Had + V3, Past Simple, By The Time",
  intro:
    "Geçmişteki iki olaydan hangisinin önce olduğunu göstermek gerektiğinde bu iki zaman birlikte çalışır: önce olan **Past Perfect**, sonra olan **Past Simple** ile anlatılır. **\\By the time we got there, the film had started.\\** cümlesinde film biz varmadan başlamıştır. Olaylar zaten sırayla anlatılıyorsa ya da **\\before / after\\** sırayı açıkça gösteriyorsa Past Simple çoğu zaman yeterlidir.",
  testIntro:
    "Bu test, **Past Perfect vs Past Simple** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "70-1",
        title: "Past Perfect vs Past Simple",
        titleEn: "Past Perfect vs Past Simple",
        paragraphs: [
          "**\\Past Simple\\** geçmişte tek olay; **\\Past Perfect\\** aynı geçmiş zaman çizgisinde daha erken olay. Türkçede çoğu zaman «-mişti» çevirisi **\\Past Perfect\\**e gider.",
          "Yalnızca kronolojik sıra net değilse **\\Past Perfect\\** zorunlu değildir; bağlam yeterince açıksa iki **\\Past Simple\\** de kullanılabilir — sınav ve resmi metinlerde önce olanı **\\had + V3\\** ile yazmak tercih edilir.",
          "**\\By the time\\** + **\\Past Simple\\** cümlesi, ardından **\\Past Perfect\\** ana eylemi gelir.",
          "Aynı hikâyeyi iki versiyonda yaz: birinde **\\Past Perfect\\** ile önceliği netleştir.",
        ],
        examplesTitle: "Past Perfect vs Past Simple",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "When I \\got\\ home, dinner \\was\\ ready.",
            tr: "Eve vardığımda yemek hazırdı.",
            note: "Past Simple (durum)",
          },
          {
            en: "When I \\got\\ home, she \\had cooked\\ dinner.",
            tr: "Eve vardığımda yemeği pişirmişti.",
            note: "Past Perfect",
          },
          {
            en: "I \\lost\\ the keys I \\had bought\\ the day before.",
            tr: "Bir gün önce aldığım anahtarları kaybettim.",
            note: "önce alma",
          },
          {
            en: "\\By the time\\ he \\woke up\\, we \\had left\\.",
            tr: "Uyandığında çoktan gitmiştik.",
            note: "by the time",
          },
          {
            en: "She \\didn't know\\ he \\had resigned\\.",
            tr: "İstifa ettiğini bilmiyordu.",
            note: "dolaylı bilgi",
          },
          {
            en: "They \\arrived\\ after the film \\had started\\.",
            tr: "Film başladıktan sonra geldiler.",
            note: "after + Perfect",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "70-mc-1",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"By the time he woke up, we had left." ifadesinin Türkçesi hangisidir?',
      options: [
        "İstifa ettiğini bilmiyordu.",
        "Film başladıktan sonra geldiler.",
        "Bir gün önce aldığım anahtarları kaybettim.",
        "Uyandığında çoktan gitmiştik.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Uyandığında çoktan gitmiştik.**",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "70-mc-2",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ he woke up, we had left.** ("Uyandığında çoktan gitmiştik.")',
      options: ["By the time", "By an time"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **By the time**: By the time he woke up, we had left. (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "70-mc-3",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ the keys I had bought the day before.** ("Bir gün önce aldığım anahtarları kaybettim.")',
      options: ["losed", "lose", "losing", "lost"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **lost**: I lost the keys I had bought the day before. (önce alma)",
      speakText: "I lost the keys I had bought the day before.",
    },
    {
      id: "70-mc-4",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiğini bilmiyordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She didn't knowing he had resigned.",
        "She didn't know he has resigned.",
        "She didn't know he had resigned.",
        "She didn't knows he had resigned.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She didn't know he had resigned.** (dolaylı bilgi)",
    },
    {
      id: "70-mc-5",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She didn\'t know he _____.** ("İstifa ettiğini bilmiyordu.")',
      options: [
        "having resigned",
        "have resigned",
        "has resigned",
        "had resigned",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had resigned**: She didn't know he had resigned. (dolaylı bilgi)",
      speakText: "She didn't know he had resigned.",
    },
    {
      id: "70-mc-6",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"When I got home, she had cooked dinner." ifadesinin Türkçesi hangisidir?',
      options: [
        "İstifa ettiğini bilmiyordu.",
        "Eve vardığımda yemeği pişirmişti.",
        "Bir gün önce aldığım anahtarları kaybettim.",
        "Film başladıktan sonra geldiler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Eve vardığımda yemeği pişirmişti.**",
      speakText: "When I got home, she had cooked dinner.",
    },
    {
      id: "70-mc-7",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Film başladıktan sonra geldiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They arrived after the film had starting.",
        "They arrive after the film had started.",
        "They arrived after the film had start.",
        "They arrived after the film had started.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **They arrived after the film had started.** (after + Perfect)",
    },
    {
      id: "70-mc-8",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Eve vardığımda yemek hazırdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "When I getting home, dinner was ready.",
        "When I getted home, dinner was ready.",
        "When I got home, dinner was ready.",
        "When I got home, dinner be ready.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **When I got home, dinner was ready.** (Past Simple (durum))",
    },
    {
      id: "70-mc-9",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"She didn\'t know he had resigned." ifadesinin Türkçesi hangisidir?',
      options: [
        "İstifa ettiğini bilmiyordu.",
        "Eve vardığımda yemeği pişirmişti.",
        "Eve vardığımda yemek hazırdı.",
        "Film başladıktan sonra geldiler.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **İstifa ettiğini bilmiyordu.**",
      speakText: "She didn't know he had resigned.",
    },
    {
      id: "70-mc-10",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"When I got home, dinner was ready." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir gün önce aldığım anahtarları kaybettim.",
        "Film başladıktan sonra geldiler.",
        "Eve vardığımda yemek hazırdı.",
        "Uyandığında çoktan gitmiştik.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Eve vardığımda yemek hazırdı.**",
      speakText: "When I got home, dinner was ready.",
    },
    {
      id: "70-mc-11",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Eve vardığımda yemeği pişirmişti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "When I getting home, she had cooked dinner.",
        "When I got home, she had cook dinner.",
        "When I got home, she had cooked dinner.",
        "When I getted home, she had cooked dinner.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **When I got home, she had cooked dinner.** (Past Perfect)",
    },
    {
      id: "70-mc-12",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **When I got home, she _____ dinner.** ("Eve vardığımda yemeği pişirmişti.")',
      options: ["has cooked", "had cook", "had cooked", "had cooking"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **had cooked**: When I got home, she had cooked dinner. (Past Perfect)",
      speakText: "When I got home, she had cooked dinner.",
    },
    {
      id: "70-mc-13",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **When I _____ home, dinner was ready.** ("Eve vardığımda yemek hazırdı.")',
      options: ["get", "getted", "getting", "got"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **got**: When I got home, dinner was ready. (Past Simple (durum))",
      speakText: "When I got home, dinner was ready.",
    },
    {
      id: "70-mc-14",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"They arrived after the film had started." ifadesinin Türkçesi hangisidir?',
      options: [
        "Eve vardığımda yemek hazırdı.",
        "Film başladıktan sonra geldiler.",
        "İstifa ettiğini bilmiyordu.",
        "Bir gün önce aldığım anahtarları kaybettim.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Film başladıktan sonra geldiler.**",
      speakText: "They arrived after the film had started.",
    },
    {
      id: "70-mc-15",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I lost the keys I _____ the day before.** ("Bir gün önce aldığım anahtarları kaybettim.")',
      options: ["had buy", "had bought", "had buying", "had buyed"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **had bought**: I lost the keys I had bought the day before. (önce alma)",
      speakText: "I lost the keys I had bought the day before.",
    },
    {
      id: "70-mc-16",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time he _____, we had left.** ("Uyandığında çoktan gitmiştik.")',
      options: ["woke up", "waked up", "woken up", "waking up"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **woke up**: By the time he woke up, we had left. (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "70-mc-17",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"I lost the keys I had bought the day before." ifadesinin Türkçesi hangisidir?',
      options: [
        "Film başladıktan sonra geldiler.",
        "İstifa ettiğini bilmiyordu.",
        "Eve vardığımda yemek hazırdı.",
        "Bir gün önce aldığım anahtarları kaybettim.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Bir gün önce aldığım anahtarları kaybettim.**",
      speakText: "I lost the keys I had bought the day before.",
    },
    {
      id: "70-mc-18",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Uyandığında çoktan gitmiştik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By the time he waked up, we had left.",
        "By the time he woke up, we had left.",
        "By the time he woke up, we had leaving.",
        "By an time he woke up, we had left.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **By the time he woke up, we had left.** (by the time)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "70-fb-1",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **When I got home, she _____ (cook) dinner.** ("Eve vardığımda yemeği pişirmişti.")',
      answer: "had cooked",
      acceptedAnswers: ["had cooked"],
      explanation:
        "Doğru cevap **had cooked**: When I got home, she had cooked dinner. (Past Perfect)",
      speakText: "When I got home, she had cooked dinner.",
    },
    {
      id: "70-fb-2",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I lost the keys I _____ (buy) the day before.** ("Bir gün önce aldığım anahtarları kaybettim.")',
      answer: "had bought",
      acceptedAnswers: ["had bought"],
      explanation:
        "Doğru cevap **had bought**: I lost the keys I had bought the day before. (önce alma)",
      speakText: "I lost the keys I had bought the day before.",
    },
    {
      id: "70-fb-3",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **When I got home, dinner _____ (be) ready.** ("Eve vardığımda yemek hazırdı.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation:
        "Doğru cevap **was**: When I got home, dinner was ready. (Past Simple (durum))",
      speakText: "When I got home, dinner was ready.",
    },
    {
      id: "70-fb-4",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (know) he had resigned.** ("İstifa ettiğini bilmiyordu.")',
      answer: "didn't know",
      acceptedAnswers: ["didn't know", "did not know"],
      explanation:
        "Doğru cevap **didn't know**: She didn't know he had resigned. (dolaylı bilgi)",
      speakText: "She didn't know he had resigned.",
    },
    {
      id: "70-fb-5",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ he woke up, we had left.** ("Uyandığında çoktan gitmiştik.")',
      answer: "By the time",
      acceptedAnswers: ["By the time"],
      explanation:
        "Doğru cevap **By the time**: By the time he woke up, we had left. (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "70-fb-6",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (lose) the keys I had bought the day before.** ("Bir gün önce aldığım anahtarları kaybettim.")',
      answer: "lost",
      acceptedAnswers: ["lost"],
      explanation:
        "Doğru cevap **lost**: I lost the keys I had bought the day before. (önce alma)",
      speakText: "I lost the keys I had bought the day before.",
    },
    {
      id: "70-fb-7",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (arrive) after the film had started.** ("Film başladıktan sonra geldiler.")',
      answer: "arrived",
      acceptedAnswers: ["arrived"],
      explanation:
        "Doğru cevap **arrived**: They arrived after the film had started. (after + Perfect)",
      speakText: "They arrived after the film had started.",
    },
    {
      id: "70-fb-8",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time he woke up, we _____ (leave).** ("Uyandığında çoktan gitmiştik.")',
      answer: "had left",
      acceptedAnswers: ["had left"],
      explanation:
        "Doğru cevap **had left**: By the time he woke up, we had left. (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "70-fb-9",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **When I _____ (get) home, dinner was ready.** ("Eve vardığımda yemek hazırdı.")',
      answer: "got",
      acceptedAnswers: ["got"],
      explanation:
        "Doğru cevap **got**: When I got home, dinner was ready. (Past Simple (durum))",
      speakText: "When I got home, dinner was ready.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "70-tf-1",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"I losed the keys I had bought the day before." cümlesi ("Bir gün önce aldığım anahtarları kaybettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **losed** yerine **lost** gelmeli: I lost the keys I had bought the day before.",
    },
    {
      id: "70-tf-2",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"When I got home, dinner was ready." cümlesi ("Eve vardığımda yemek hazırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **When I got home, dinner was ready.** (Past Simple (durum))",
      speakText: "When I got home, dinner was ready.",
    },
    {
      id: "70-tf-3",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"When I got home, she had cooked dinner." cümlesi ("Eve vardığımda yemeği pişirmişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **When I got home, she had cooked dinner.** (Past Perfect)",
      speakText: "When I got home, she had cooked dinner.",
    },
    {
      id: "70-tf-4",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"They arrived after the film had started." cümlesi ("Film başladıktan sonra geldiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They arrived after the film had started.** (after + Perfect)",
      speakText: "They arrived after the film had started.",
    },
    {
      id: "70-tf-5",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"By the time he woke up, we had leave." cümlesi ("Uyandığında çoktan gitmiştik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **had leave** yerine **had left** gelmeli: By the time he woke up, we had left.",
    },
    {
      id: "70-tf-6",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"By the time he woke up, we had left." cümlesi ("Uyandığında çoktan gitmiştik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By the time he woke up, we had left.** (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "70-tf-7",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"When I getted home, dinner was ready." cümlesi ("Eve vardığımda yemek hazırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted** yerine **got** gelmeli: When I got home, dinner was ready.",
    },
    {
      id: "70-tf-8",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"When I getted home, she had cooked dinner." cümlesi ("Eve vardığımda yemeği pişirmişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **getted** yerine **got** gelmeli: When I got home, she had cooked dinner.",
    },
  ],
  exercisesMatching: [
    {
      id: "70-match-1",
      subtopicId: "70-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
      ],
    },
    {
      id: "70-match-2",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
      ],
    },
    {
      id: "70-match-3",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
      ],
    },
    {
      id: "70-match-4",
      subtopicId: "70-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
      ],
    },
    {
      id: "70-match-5",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
      ],
    },
    {
      id: "70-match-6",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
      ],
    },
    {
      id: "70-match-7",
      subtopicId: "70-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
      ],
    },
    {
      id: "70-match-8",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
      ],
    },
    {
      id: "70-match-9",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
      ],
    },
    {
      id: "70-match-10",
      subtopicId: "70-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
      ],
    },
    {
      id: "70-match-11",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
      ],
    },
    {
      id: "70-match-12",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
      ],
    },
    {
      id: "70-match-13",
      subtopicId: "70-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
      ],
    },
    {
      id: "70-match-14",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "By the time he woke up, we had left.",
          right: "Uyandığında çoktan gitmiştik.",
        },
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "When I got home, dinner was ready.",
          right: "Eve vardığımda yemek hazırdı.",
        },
      ],
    },
    {
      id: "70-match-15",
      subtopicId: "70-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "When I got home, she had cooked dinner.",
          right: "Eve vardığımda yemeği pişirmişti.",
        },
        {
          left: "They arrived after the film had started.",
          right: "Film başladıktan sonra geldiler.",
        },
        {
          left: "She didn't know he had resigned.",
          right: "İstifa ettiğini bilmiyordu.",
        },
        {
          left: "I lost the keys I had bought the day before.",
          right: "Bir gün önce aldığım anahtarları kaybettim.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "70-cw-1",
      subtopicId: "70-1",
      type: "crossword",
      rows: 4,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'They _____ (arrive) after the film had started. ("Film başladıktan sonra geldiler.")',
          answer: "ARRIVED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'When I got home, dinner _____ (be) ready. ("Eve vardığımda yemek hazırdı.")',
          answer: "WAS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I _____ (lose) the keys I had bought the day before. ("Bir gün önce aldığım anahtarları kaybettim.")',
          answer: "LOST",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'When I _____ (get) home, dinner was ready. ("Eve vardığımda yemek hazırdı.")',
          answer: "GOT",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "70-listen-1",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They arrived after the film had started.",
      answer: "They arrived after the film had started.",
      acceptedAnswers: [
        "They arrived after the film had started.",
        "They arrived after the film had started",
      ],
      explanation:
        'Duyulan cümle: **They arrived after the film had started.** ("Film başladıktan sonra geldiler.")',
    },
    {
      id: "70-listen-2",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I lost the keys I had bought the day before.",
      answer: "I lost the keys I had bought the day before.",
      acceptedAnswers: [
        "I lost the keys I had bought the day before.",
        "I lost the keys I had bought the day before",
      ],
      explanation:
        'Duyulan cümle: **I lost the keys I had bought the day before.** ("Bir gün önce aldığım anahtarları kaybettim.")',
    },
    {
      id: "70-listen-3",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By the time he woke up, we had left.",
      answer: "By the time he woke up, we had left.",
      acceptedAnswers: [
        "By the time he woke up, we had left.",
        "By the time he woke up we had left.",
        "By the time he woke up, we had left",
      ],
      explanation:
        'Duyulan cümle: **By the time he woke up, we had left.** ("Uyandığında çoktan gitmiştik.")',
    },
    {
      id: "70-listen-4",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "When I got home, she had cooked dinner.",
      answer: "When I got home, she had cooked dinner.",
      acceptedAnswers: [
        "When I got home, she had cooked dinner.",
        "When I got home she had cooked dinner.",
        "When I got home, she had cooked dinner",
      ],
      explanation:
        'Duyulan cümle: **When I got home, she had cooked dinner.** ("Eve vardığımda yemeği pişirmişti.")',
    },
  ],
  test: [
    {
      id: "test-70-mc-1",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time he woke up, we _____.** ("Uyandığında çoktan gitmiştik.")',
      options: ["had leave", "had leaving", "had leaved", "had left"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had left**: By the time he woke up, we had left. (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "test-70-mc-2",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **When I got home, dinner _____ ready.** ("Eve vardığımda yemek hazırdı.")',
      options: ["been", "were", "be", "was"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **was**: When I got home, dinner was ready. (Past Simple (durum))",
      speakText: "When I got home, dinner was ready.",
    },
    {
      id: "test-70-mc-3",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **When I _____ home, she had cooked dinner.** ("Eve vardığımda yemeği pişirmişti.")',
      options: ["get", "getting", "getted", "got"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **got**: When I got home, she had cooked dinner. (Past Perfect)",
      speakText: "When I got home, she had cooked dinner.",
    },
    {
      id: "test-70-mc-4",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Bir gün önce aldığım anahtarları kaybettim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I lost the keys I had bought the day before.",
        "I lost the keys I had buy the day before.",
        "I lost the keys I had buying the day before.",
        "I losed the keys I had bought the day before.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I lost the keys I had bought the day before.** (önce alma)",
    },
    {
      id: "test-70-mc-5",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ he had resigned.** ("İstifa ettiğini bilmiyordu.")',
      options: ["didn't knows", "didn't knew", "didn't know", "didn't knowing"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **didn't know**: She didn't know he had resigned. (dolaylı bilgi)",
      speakText: "She didn't know he had resigned.",
    },
    {
      id: "test-70-mc-6",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ after the film had started.** ("Film başladıktan sonra geldiler.")',
      options: ["arrive", "arriving", "arrived"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **arrived**: They arrived after the film had started. (after + Perfect)",
      speakText: "They arrived after the film had started.",
    },
    {
      id: "test-70-mc-7",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They arrived after the film _____.** ("Film başladıktan sonra geldiler.")',
      options: ["had started", "had start", "had starting", "has started"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **had started**: They arrived after the film had started. (after + Perfect)",
      speakText: "They arrived after the film had started.",
    },
    {
      id: "test-70-fb-1",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **When I _____ (get) home, she had cooked dinner.** ("Eve vardığımda yemeği pişirmişti.")',
      answer: "got",
      acceptedAnswers: ["got"],
      explanation:
        "Doğru cevap **got**: When I got home, she had cooked dinner. (Past Perfect)",
      speakText: "When I got home, she had cooked dinner.",
    },
    {
      id: "test-70-fb-2",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time he _____ (wake), we had left.** ("Uyandığında çoktan gitmiştik.")',
      answer: "woke up",
      acceptedAnswers: ["woke up"],
      explanation:
        "Doğru cevap **woke up**: By the time he woke up, we had left. (by the time)",
      speakText: "By the time he woke up, we had left.",
    },
    {
      id: "test-70-fb-3",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She didn\'t know he _____.** ("İstifa ettiğini bilmiyordu.")',
      answer: "had resigned",
      acceptedAnswers: ["had resigned"],
      explanation:
        "Doğru cevap **had resigned**: She didn't know he had resigned. (dolaylı bilgi)",
      speakText: "She didn't know he had resigned.",
    },
    {
      id: "test-70-fb-4",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They arrived after the film _____ (start).** ("Film başladıktan sonra geldiler.")',
      answer: "had started",
      acceptedAnswers: ["had started"],
      explanation:
        "Doğru cevap **had started**: They arrived after the film had started. (after + Perfect)",
      speakText: "They arrived after the film had started.",
    },
    {
      id: "test-70-tf-1",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"I lost the keys I had bought the day before." cümlesi ("Bir gün önce aldığım anahtarları kaybettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I lost the keys I had bought the day before.** (önce alma)",
      speakText: "I lost the keys I had bought the day before.",
    },
    {
      id: "test-70-tf-2",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"They arriving after the film had started." cümlesi ("Film başladıktan sonra geldiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **arriving** yerine **arrived** gelmeli: They arrived after the film had started.",
    },
    {
      id: "test-70-tf-3",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"She didn\'t know he had resigned." cümlesi ("İstifa ettiğini bilmiyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She didn't know he had resigned.** (dolaylı bilgi)",
      speakText: "She didn't know he had resigned.",
    },
    {
      id: "test-70-tf-4",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"She didn\'t knows he had resigned." cümlesi ("İstifa ettiğini bilmiyordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **didn't knows** yerine **didn't know** gelmeli: She didn't know he had resigned.",
    },
    {
      id: "test-70-listen-1",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "When I got home, dinner was ready.",
      answer: "When I got home, dinner was ready.",
      acceptedAnswers: [
        "When I got home, dinner was ready.",
        "When I got home dinner was ready.",
        "When I got home, dinner was ready",
      ],
      explanation:
        'Duyulan cümle: **When I got home, dinner was ready.** ("Eve vardığımda yemek hazırdı.")',
    },
    {
      id: "test-70-listen-2",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She didn't know he had resigned.",
      answer: "She didn't know he had resigned.",
      acceptedAnswers: [
        "She didn't know he had resigned.",
        "She didn't know he had resigned",
        "She did not know he had resigned.",
        "She did not know he had resigned",
      ],
      explanation:
        'Duyulan cümle: **She didn\'t know he had resigned.** ("İstifa ettiğini bilmiyordu.")',
    },
  ],
};
