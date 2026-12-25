import type { TopicContent } from "@/data/grammar/types";

export const topicContent80: TopicContent = {
  topicId: "80",
  level: "B1",
  title: "Edilgen Yapı",
  titleEng: "Passive Voice",
  titleEx: "Present Passive, Past Passive, Future Passive, Be + V3",
  intro:
    "Edilgen cümlede eylemden etkilenen kişi ya da nesne özne konumuna geçer. Zaman ne olursa olsun kalıbın özü değişmez: **\\be\\** + **V3**. Yalnızca **\\be\\** fiili çekimlenir: **\\The office is cleaned.\\**, **\\The office was cleaned.\\**, **\\The office will be cleaned.\\** İşi yapan bilinmiyorsa, önemsizse ya da zaten belliyse edilgen tercih edilir; haberlerde, yönergelerde ve resmî yazılarda bu yüzden sık görülür.",
  testIntro:
    "Bu test, **Edilgen Yapı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "80-1",
        title: "Edilgen Yapı",
        titleEn: "Passive Voice",
        paragraphs: [
          "Edilgende **özne eylemi yapan değil, eyleme maruz kalandır**: **\\The letter was written by Nisa.\\** Yapı: **\\be + V3\\**; **\\by\\** + fail (isteğe bağlı).",
          "Zaman **\\be\\** fiilinde taşınır: **\\is made\\**, **\\was built\\**, **\\will be sent\\**. **\\Present Perfect\\** edilgen: **\\has been repaired\\**.",
          "Etken **\\Someone stole my bike.\\** → Edilgen **\\My bike was stolen.\\** Fail belirsiz veya önemsizse **\\by\\** atlanır.",
          "Günlük haber başlığı gibi üç edilgen cümle yaz (farklı zamanlar).",
        ],
        examplesTitle: "Edilgen yapı",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "English \\is spoken\\ in many countries.",
            tr: "Birçok ülkede İngilizce konuşulur.",
            note: "present passive",
          },
          {
            en: "The bridge \\was built\\ in 1990.",
            tr: "Köprü 1990'da inşa edildi.",
            note: "past passive",
          },
          {
            en: "The report \\will be finished\\ tomorrow.",
            tr: "Rapor yarın bitirilecek.",
            note: "future passive",
          },
          {
            en: "My phone \\has been fixed\\.",
            tr: "Telefonum tamir edildi.",
            note: "present perfect passive",
          },
          {
            en: "The cake \\was made\\ by my grandmother.",
            tr: "Kek büyükannem tarafından yapıldı.",
            note: "by + fail",
          },
          {
            en: "Visitors \\are asked\\ not to smoke.",
            tr: "Ziyaretçilerden sigara içmemeleri istenir.",
            note: "genel kural",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "80-mc-1",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt: '"The bridge was built in 1990." ifadesinin Türkçesi hangisidir?',
      options: [
        "Birçok ülkede İngilizce konuşulur.",
        "Köprü 1990'da inşa edildi.",
        "Ziyaretçilerden sigara içmemeleri istenir.",
        "Telefonum tamir edildi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Köprü 1990'da inşa edildi.**",
      speakText: "The bridge was built in 1990.",
    },
    {
      id: "80-mc-2",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Visitors _____ not to smoke.** ("Ziyaretçilerden sigara içmemeleri istenir.")',
      options: ["am asked", "are asks", "are ask", "are asked"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **are asked**: Visitors are asked not to smoke. (genel kural)",
      speakText: "Visitors are asked not to smoke.",
    },
    {
      id: "80-mc-3",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Ziyaretçilerden sigara içmemeleri istenir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Visitors are ask not to smoke.",
        "My phone has been fixed.",
        "Visitors are asks not to smoke.",
        "Visitors are asked not to smoke.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Visitors are asked not to smoke.** (genel kural)",
    },
    {
      id: "80-mc-4",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **English _____ in many countries.** ("Birçok ülkede İngilizce konuşulur.")',
      options: ["is spoken", "is speaks", "is speak", "is spoke"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **is spoken**: English is spoken in many countries. (present passive)",
      speakText: "English is spoken in many countries.",
    },
    {
      id: "80-mc-5",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"The cake was made by my grandmother." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kek büyükannem tarafından yapıldı.",
        "Telefonum tamir edildi.",
        "Birçok ülkede İngilizce konuşulur.",
        "Rapor yarın bitirilecek.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kek büyükannem tarafından yapıldı.**",
      speakText: "The cake was made by my grandmother.",
    },
    {
      id: "80-mc-6",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Telefonum tamir edildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "My phone has been fix.",
        "My phone has been fixed.",
        "The cake was made by my grandmother.",
        "My phone has been fixing.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **My phone has been fixed.** (present perfect passive)",
    },
    {
      id: "80-mc-7",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"English is spoken in many countries." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kek büyükannem tarafından yapıldı.",
        "Ziyaretçilerden sigara içmemeleri istenir.",
        "Rapor yarın bitirilecek.",
        "Birçok ülkede İngilizce konuşulur.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Birçok ülkede İngilizce konuşulur.**",
      speakText: "English is spoken in many countries.",
    },
    {
      id: "80-mc-8",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Visitors are asked not to smoke." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kek büyükannem tarafından yapıldı.",
        "Köprü 1990'da inşa edildi.",
        "Telefonum tamir edildi.",
        "Ziyaretçilerden sigara içmemeleri istenir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Ziyaretçilerden sigara içmemeleri istenir.**",
      speakText: "Visitors are asked not to smoke.",
    },
    {
      id: "80-mc-9",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The bridge _____ in 1990.** ("Köprü 1990\'da inşa edildi.")',
      options: ["was builds", "was build", "was built", "were built"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **was built**: The bridge was built in 1990. (past passive)",
      speakText: "The bridge was built in 1990.",
    },
    {
      id: "80-mc-10",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"The report will be finished tomorrow." ifadesinin Türkçesi hangisidir?',
      options: [
        "Telefonum tamir edildi.",
        "Köprü 1990'da inşa edildi.",
        "Rapor yarın bitirilecek.",
        "Ziyaretçilerden sigara içmemeleri istenir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Rapor yarın bitirilecek.**",
      speakText: "The report will be finished tomorrow.",
    },
    {
      id: "80-mc-11",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Rapor yarın bitirilecek." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The cake was made by my grandmother.",
        "The report will be finish tomorrow.",
        "The report will be finished tomorrow.",
        "The report will be finishes tomorrow.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The report will be finished tomorrow.** (future passive)",
    },
    {
      id: "80-mc-12",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt: '"My phone has been fixed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kek büyükannem tarafından yapıldı.",
        "Telefonum tamir edildi.",
        "Rapor yarın bitirilecek.",
        "Birçok ülkede İngilizce konuşulur.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Telefonum tamir edildi.**",
      speakText: "My phone has been fixed.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "80-fb-1",
      subtopicId: "80-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **English _____ (speak) in many countries.** ("Birçok ülkede İngilizce konuşulur.")',
      answer: "is spoken",
      acceptedAnswers: ["is spoken"],
      explanation:
        "Doğru cevap **is spoken**: English is spoken in many countries. (present passive)",
      speakText: "English is spoken in many countries.",
    },
    {
      id: "80-fb-2",
      subtopicId: "80-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The report _____ (finish) tomorrow.** ("Rapor yarın bitirilecek.")',
      answer: "will be finished",
      acceptedAnswers: ["will be finished"],
      explanation:
        "Doğru cevap **will be finished**: The report will be finished tomorrow. (future passive)",
      speakText: "The report will be finished tomorrow.",
    },
    {
      id: "80-fb-3",
      subtopicId: "80-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The cake _____ (make) by my grandmother.** ("Kek büyükannem tarafından yapıldı.")',
      answer: "was made",
      acceptedAnswers: ["was made"],
      explanation:
        "Doğru cevap **was made**: The cake was made by my grandmother. (by + fail)",
      speakText: "The cake was made by my grandmother.",
    },
    {
      id: "80-fb-4",
      subtopicId: "80-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The bridge _____ (build) in 1990.** ("Köprü 1990\'da inşa edildi.")',
      answer: "was built",
      acceptedAnswers: ["was built"],
      explanation:
        "Doğru cevap **was built**: The bridge was built in 1990. (past passive)",
      speakText: "The bridge was built in 1990.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "80-tf-1",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"The report will be finish tomorrow." cümlesi ("Rapor yarın bitirilecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will be finish** yerine **will be finished** gelmeli: The report will be finished tomorrow.",
    },
    {
      id: "80-tf-2",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"English is spoken in many countries." cümlesi ("Birçok ülkede İngilizce konuşulur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **English is spoken in many countries.** (present passive)",
      speakText: "English is spoken in many countries.",
    },
    {
      id: "80-tf-3",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"My phone has been fixed." cümlesi ("Telefonum tamir edildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **My phone has been fixed.** (present perfect passive)",
      speakText: "My phone has been fixed.",
    },
    {
      id: "80-tf-4",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"English is spoke in many countries." cümlesi ("Birçok ülkede İngilizce konuşulur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **is spoke** yerine **is spoken** gelmeli: English is spoken in many countries.",
    },
    {
      id: "80-tf-5",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"Visitors are ask not to smoke." cümlesi ("Ziyaretçilerden sigara içmemeleri istenir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are ask** yerine **are asked** gelmeli: Visitors are asked not to smoke.",
    },
    {
      id: "80-tf-6",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"The cake was make by my grandmother." cümlesi ("Kek büyükannem tarafından yapıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was make** yerine **was made** gelmeli: The cake was made by my grandmother.",
    },
    {
      id: "80-tf-7",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"The report will be finished tomorrow." cümlesi ("Rapor yarın bitirilecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The report will be finished tomorrow.** (future passive)",
      speakText: "The report will be finished tomorrow.",
    },
    {
      id: "80-tf-8",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"The bridge was build in 1990." cümlesi ("Köprü 1990\'da inşa edildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was build** yerine **was built** gelmeli: The bridge was built in 1990.",
    },
  ],
  exercisesMatching: [
    {
      id: "80-match-1",
      subtopicId: "80-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
      ],
    },
    {
      id: "80-match-2",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
      ],
    },
    {
      id: "80-match-3",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
      ],
    },
    {
      id: "80-match-4",
      subtopicId: "80-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
      ],
    },
    {
      id: "80-match-5",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
      ],
    },
    {
      id: "80-match-6",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
      ],
    },
    {
      id: "80-match-7",
      subtopicId: "80-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
      ],
    },
    {
      id: "80-match-8",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
      ],
    },
    {
      id: "80-match-9",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
      ],
    },
    {
      id: "80-match-10",
      subtopicId: "80-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
      ],
    },
    {
      id: "80-match-11",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
      ],
    },
    {
      id: "80-match-12",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
      ],
    },
    {
      id: "80-match-13",
      subtopicId: "80-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
      ],
    },
    {
      id: "80-match-14",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "The cake was made by my grandmother.",
          right: "Kek büyükannem tarafından yapıldı.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
        {
          left: "The bridge was built in 1990.",
          right: "Köprü 1990'da inşa edildi.",
        },
      ],
    },
    {
      id: "80-match-15",
      subtopicId: "80-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The report will be finished tomorrow.",
          right: "Rapor yarın bitirilecek.",
        },
        {
          left: "My phone has been fixed.",
          right: "Telefonum tamir edildi.",
        },
        {
          left: "Visitors are asked not to smoke.",
          right: "Ziyaretçilerden sigara içmemeleri istenir.",
        },
        {
          left: "English is spoken in many countries.",
          right: "Birçok ülkede İngilizce konuşulur.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "80-listen-1",
      subtopicId: "80-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The cake was made by my grandmother.",
      answer: "The cake was made by my grandmother.",
      acceptedAnswers: [
        "The cake was made by my grandmother.",
        "The cake was made by my grandmother",
      ],
      explanation:
        'Duyulan cümle: **The cake was made by my grandmother.** ("Kek büyükannem tarafından yapıldı.")',
    },
    {
      id: "80-listen-2",
      subtopicId: "80-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "English is spoken in many countries.",
      answer: "English is spoken in many countries.",
      acceptedAnswers: [
        "English is spoken in many countries.",
        "English is spoken in many countries",
      ],
      explanation:
        'Duyulan cümle: **English is spoken in many countries.** ("Birçok ülkede İngilizce konuşulur.")',
    },
    {
      id: "80-listen-3",
      subtopicId: "80-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The report will be finished tomorrow.",
      answer: "The report will be finished tomorrow.",
      acceptedAnswers: [
        "The report will be finished tomorrow.",
        "The report will be finished tomorrow",
      ],
      explanation:
        'Duyulan cümle: **The report will be finished tomorrow.** ("Rapor yarın bitirilecek.")',
    },
    {
      id: "80-listen-4",
      subtopicId: "80-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The bridge was built in 1990.",
      answer: "The bridge was built in 1990.",
      acceptedAnswers: [
        "The bridge was built in 1990.",
        "The bridge was built in 1990",
      ],
      explanation:
        'Duyulan cümle: **The bridge was built in 1990.** ("Köprü 1990\'da inşa edildi.")',
    },
  ],
  test: [
    {
      id: "test-80-mc-1",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The report _____ tomorrow.** ("Rapor yarın bitirilecek.")',
      options: [
        "will be finished",
        "wills be finished",
        "will be finishes",
        "will be finish",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will be finished**: The report will be finished tomorrow. (future passive)",
      speakText: "The report will be finished tomorrow.",
    },
    {
      id: "test-80-mc-2",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The cake _____ by my grandmother.** ("Kek büyükannem tarafından yapıldı.")',
      options: ["was made", "was make", "was makes", "were made"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was made**: The cake was made by my grandmother. (by + fail)",
      speakText: "The cake was made by my grandmother.",
    },
    {
      id: "test-80-mc-3",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Birçok ülkede İngilizce konuşulur." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The bridge was built in 1990.",
        "English is spoke in many countries.",
        "English is speak in many countries.",
        "English is spoken in many countries.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **English is spoken in many countries.** (present passive)",
    },
    {
      id: "test-80-mc-4",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Kek büyükannem tarafından yapıldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The cake was made by my grandmother.",
        "Visitors are asked not to smoke.",
        "The cake was make by my grandmother.",
        "The cake was makes by my grandmother.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **The cake was made by my grandmother.** (by + fail)",
    },
    {
      id: "test-80-mc-5",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        '"Köprü 1990\'da inşa edildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The bridge was builds in 1990.",
        "The bridge was built in 1990.",
        "The bridge was build in 1990.",
        "The report will be finished tomorrow.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The bridge was built in 1990.** (past passive)",
    },
    {
      id: "test-80-mc-6",
      subtopicId: "80-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **My phone _____.** ("Telefonum tamir edildi.")',
      options: [
        "has been fix",
        "have been fixed",
        "has been fixing",
        "has been fixed",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **has been fixed**: My phone has been fixed. (present perfect passive)",
      speakText: "My phone has been fixed.",
    },
    {
      id: "test-80-fb-1",
      subtopicId: "80-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Visitors _____ (ask) not to smoke.** ("Ziyaretçilerden sigara içmemeleri istenir.")',
      answer: "are asked",
      acceptedAnswers: ["are asked"],
      explanation:
        "Doğru cevap **are asked**: Visitors are asked not to smoke. (genel kural)",
      speakText: "Visitors are asked not to smoke.",
    },
    {
      id: "test-80-fb-2",
      subtopicId: "80-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **My phone _____ (fix).** ("Telefonum tamir edildi.")',
      answer: "has been fixed",
      acceptedAnswers: ["has been fixed"],
      explanation:
        "Doğru cevap **has been fixed**: My phone has been fixed. (present perfect passive)",
      speakText: "My phone has been fixed.",
    },
    {
      id: "test-80-tf-1",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"Visitors are asked not to smoke." cümlesi ("Ziyaretçilerden sigara içmemeleri istenir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Visitors are asked not to smoke.** (genel kural)",
      speakText: "Visitors are asked not to smoke.",
    },
    {
      id: "test-80-tf-2",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"The bridge was built in 1990." cümlesi ("Köprü 1990\'da inşa edildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The bridge was built in 1990.** (past passive)",
      speakText: "The bridge was built in 1990.",
    },
    {
      id: "test-80-tf-3",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"The cake was made by my grandmother." cümlesi ("Kek büyükannem tarafından yapıldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The cake was made by my grandmother.** (by + fail)",
      speakText: "The cake was made by my grandmother.",
    },
    {
      id: "test-80-tf-4",
      subtopicId: "80-1",
      type: "true_false",
      prompt:
        '"My phone has been fix." cümlesi ("Telefonum tamir edildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has been fix** yerine **has been fixed** gelmeli: My phone has been fixed.",
    },
    {
      id: "test-80-listen-1",
      subtopicId: "80-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "My phone has been fixed.",
      answer: "My phone has been fixed.",
      acceptedAnswers: ["My phone has been fixed.", "My phone has been fixed"],
      explanation:
        'Duyulan cümle: **My phone has been fixed.** ("Telefonum tamir edildi.")',
    },
    {
      id: "test-80-listen-2",
      subtopicId: "80-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Visitors are asked not to smoke.",
      answer: "Visitors are asked not to smoke.",
      acceptedAnswers: [
        "Visitors are asked not to smoke.",
        "Visitors are asked not to smoke",
      ],
      explanation:
        'Duyulan cümle: **Visitors are asked not to smoke.** ("Ziyaretçilerden sigara içmemeleri istenir.")',
    },
  ],
};
