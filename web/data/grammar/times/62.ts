import type { TopicContent } from "@/data/grammar/types";

export const topicContent62: TopicContent = {
  topicId: "62",
  level: "B1",
  title: "Yakın Geçmiş Zaman",
  titleEng: "Present Perfect",
  titleEx: "Have / Has + Past Participle, Ever, Never, Just",
  intro:
    "**Present Perfect**, geçmişte olan bir şeyi bugüne bağlar; olayın tam zamanı değil, deneyimi veya sonucu önemlidir. Kalıbı **\\have / has\\** + **V3** şeklindedir: **\\I have lost my key.\\** (Anahtarımı kaybettim, hâlâ yok.) **\\Ever\\** ve **\\never\\** hayat boyu deneyimleri, **\\just\\** az önce olanı anlatır. Türkçede tek bir karşılığı yoktur; cümleye göre **-di**, **-miş** ya da «hiç … -din mi» diye çevrilir.",
  testIntro:
    "Bu test, **Yakın Geçmiş Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "62-1",
        title: "Yakın Geçmiş Zaman",
        titleEn: "Present Perfect",
        paragraphs: [
          "**\\Present Perfect\\** geçmişteki olayı bugünle ilişkilendirir: **\\I have finished my homework.\\** Ödev bitti ve sonuç şimdi geçerli. Zamanı belirtilmiş geçmiş için **\\Past Simple\\** tercih edilir.",
          "Olumlu: **özne + have/has + V3**. **\\I\\**, **\\we\\**, **\\they\\** → **\\have\\**; **\\he\\**, **\\she\\**, **\\it\\** → **\\has\\**. **\\She has lived here for five years.\\**",
          "**\\Ever\\** ve **\\never\\** deneyim sorar veya vurgular: **\\Have you ever been to London?\\** **\\Just\\** «az önce»: **\\He has just arrived.\\**",
          "Günlük rutininden üç cümle yaz; biri **\\ever\\**, biri **\\never\\**, biri **\\just\\** içersin.",
        ],
        examplesTitle: "Present Perfect örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\have finished\\ my lunch.",
            tr: "Öğle yemeğimi bitirdim.",
            note: "have + V3",
          },
          {
            en: "She \\has never tried\\ sushi.",
            tr: "Hiç suşi denemedi.",
            note: "never",
          },
          {
            en: "\\Have you ever\\ been to Turkey?",
            tr: "Hiç Türkiye'ye gittin mi?",
            note: "ever (soru)",
          },
          {
            en: "They \\have just\\ left.",
            tr: "Az önce ayrıldılar.",
            note: "just",
          },
          {
            en: "He \\has broken\\ his phone.",
            tr: "Telefonunu kırdı.",
            note: "sonuç şimdi",
          },
          {
            en: "We \\have known\\ each other since 2020.",
            tr: "2020'den beri birbirimizi tanıyoruz.",
            note: "since",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "62-mc-1",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        '"2020\'den beri birbirimizi tanıyoruz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We have knew each other since 2020.",
        "We have known each other since 2020.",
        "I have finished my lunch.",
        "We have know each other since 2020.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **We have known each other since 2020.** (since)",
    },
    {
      id: "62-mc-2",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"They have just left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Telefonunu kırdı.",
        "Hiç Türkiye'ye gittin mi?",
        "Az önce ayrıldılar.",
        "2020'den beri birbirimizi tanıyoruz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Az önce ayrıldılar.**",
      speakText: "They have just left.",
    },
    {
      id: "62-mc-3",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ my lunch.** ("Öğle yemeğimi bitirdim.")',
      options: [
        "have finished",
        "have finish",
        "has finished",
        "have finishing",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **have finished**: I have finished my lunch. (have + V3)",
      speakText: "I have finished my lunch.",
    },
    {
      id: "62-mc-4",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        '"We have known each other since 2020." ifadesinin Türkçesi hangisidir?',
      options: [
        "2020'den beri birbirimizi tanıyoruz.",
        "Öğle yemeğimi bitirdim.",
        "Hiç suşi denemedi.",
        "Az önce ayrıldılar.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **2020'den beri birbirimizi tanıyoruz.**",
      speakText: "We have known each other since 2020.",
    },
    {
      id: "62-mc-5",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"He has broken his phone." ifadesinin Türkçesi hangisidir?',
      options: [
        "2020'den beri birbirimizi tanıyoruz.",
        "Telefonunu kırdı.",
        "Öğle yemeğimi bitirdim.",
        "Hiç Türkiye'ye gittin mi?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Telefonunu kırdı.**",
      speakText: "He has broken his phone.",
    },
    {
      id: "62-mc-6",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        '"Hiç Türkiye\'ye gittin mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Has you ever been to Turkey?",
        "They have just left.",
        "Have your ever been to Turkey?",
        "Have you ever been to Turkey?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Have you ever been to Turkey?** (ever (soru))",
    },
    {
      id: "62-mc-7",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Have you ever been to Turkey?" ifadesinin Türkçesi hangisidir?',
      options: [
        "2020'den beri birbirimizi tanıyoruz.",
        "Hiç suşi denemedi.",
        "Az önce ayrıldılar.",
        "Hiç Türkiye'ye gittin mi?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Hiç Türkiye'ye gittin mi?**",
      speakText: "Have you ever been to Turkey?",
    },
    {
      id: "62-mc-8",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ left.** ("Az önce ayrıldılar.")',
      options: ["has just", "having just", "is just", "have just"],
      correctIndex: 3,
      explanation: "Doğru cevap **have just**: They have just left. (just)",
      speakText: "They have just left.",
    },
    {
      id: "62-mc-9",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ each other since 2020.** ("2020\'den beri birbirimizi tanıyoruz.")',
      options: ["have known", "have knowing", "have knew", "have know"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **have known**: We have known each other since 2020. (since)",
      speakText: "We have known each other since 2020.",
    },
    {
      id: "62-mc-10",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"I have finished my lunch." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiç suşi denemedi.",
        "Telefonunu kırdı.",
        "Öğle yemeğimi bitirdim.",
        "2020'den beri birbirimizi tanıyoruz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Öğle yemeğimi bitirdim.**",
      speakText: "I have finished my lunch.",
    },
    {
      id: "62-mc-11",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"She has never tried sushi." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiç suşi denemedi.",
        "Öğle yemeğimi bitirdim.",
        "2020'den beri birbirimizi tanıyoruz.",
        "Az önce ayrıldılar.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Hiç suşi denemedi.**",
      speakText: "She has never tried sushi.",
    },
    {
      id: "62-mc-12",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Az önce ayrıldılar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They has just left.",
        "They having just left.",
        "We have known each other since 2020.",
        "They have just left.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **They have just left.** (just)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "62-fb-1",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (break) his phone.** ("Telefonunu kırdı.")',
      answer: "has broken",
      acceptedAnswers: ["has broken"],
      explanation:
        "Doğru cevap **has broken**: He has broken his phone. (sonuç şimdi)",
      speakText: "He has broken his phone.",
    },
    {
      id: "62-fb-2",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (try) sushi.** ("Hiç suşi denemedi.")',
      answer: "has never tried",
      acceptedAnswers: ["has never tried"],
      explanation:
        "Doğru cevap **has never tried**: She has never tried sushi. (never)",
      speakText: "She has never tried sushi.",
    },
    {
      id: "62-fb-3",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ been to Turkey?** ("Hiç Türkiye\'ye gittin mi?")',
      answer: "Have you ever",
      acceptedAnswers: ["Have you ever"],
      explanation:
        "Doğru cevap **Have you ever**: Have you ever been to Turkey? (ever (soru))",
      speakText: "Have you ever been to Turkey?",
    },
    {
      id: "62-fb-4",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (know) each other since 2020.** ("2020\'den beri birbirimizi tanıyoruz.")',
      answer: "have known",
      acceptedAnswers: ["have known"],
      explanation:
        "Doğru cevap **have known**: We have known each other since 2020. (since)",
      speakText: "We have known each other since 2020.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "62-tf-1",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"We have known each other since 2020." cümlesi ("2020\'den beri birbirimizi tanıyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We have known each other since 2020.** (since)",
      speakText: "We have known each other since 2020.",
    },
    {
      id: "62-tf-2",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"We have knew each other since 2020." cümlesi ("2020\'den beri birbirimizi tanıyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have knew** yerine **have known** gelmeli: We have known each other since 2020.",
    },
    {
      id: "62-tf-3",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"I have finished my lunch." cümlesi ("Öğle yemeğimi bitirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have finished my lunch.** (have + V3)",
      speakText: "I have finished my lunch.",
    },
    {
      id: "62-tf-4",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"They has just left." cümlesi ("Az önce ayrıldılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has just** yerine **have just** gelmeli: They have just left.",
    },
    {
      id: "62-tf-5",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"He has broke his phone." cümlesi ("Telefonunu kırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has broke** yerine **has broken** gelmeli: He has broken his phone.",
    },
    {
      id: "62-tf-6",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"I have finish my lunch." cümlesi ("Öğle yemeğimi bitirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have finish** yerine **have finished** gelmeli: I have finished my lunch.",
    },
    {
      id: "62-tf-7",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"Has you ever been to Turkey?" cümlesi ("Hiç Türkiye\'ye gittin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Has you ever** yerine **Have you ever** gelmeli: Have you ever been to Turkey?",
    },
    {
      id: "62-tf-8",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"She has never try sushi." cümlesi ("Hiç suşi denemedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has never try** yerine **has never tried** gelmeli: She has never tried sushi.",
    },
  ],
  exercisesMatching: [
    {
      id: "62-match-1",
      subtopicId: "62-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
      ],
    },
    {
      id: "62-match-2",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
      ],
    },
    {
      id: "62-match-3",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
      ],
    },
    {
      id: "62-match-4",
      subtopicId: "62-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
      ],
    },
    {
      id: "62-match-5",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
      ],
    },
    {
      id: "62-match-6",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
      ],
    },
    {
      id: "62-match-7",
      subtopicId: "62-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
      ],
    },
    {
      id: "62-match-8",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
      ],
    },
    {
      id: "62-match-9",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
      ],
    },
    {
      id: "62-match-10",
      subtopicId: "62-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
      ],
    },
    {
      id: "62-match-11",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
      ],
    },
    {
      id: "62-match-12",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
      ],
    },
    {
      id: "62-match-13",
      subtopicId: "62-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
      ],
    },
    {
      id: "62-match-14",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They have just left.",
          right: "Az önce ayrıldılar.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "I have finished my lunch.",
          right: "Öğle yemeğimi bitirdim.",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
      ],
    },
    {
      id: "62-match-15",
      subtopicId: "62-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We have known each other since 2020.",
          right: "2020'den beri birbirimizi tanıyoruz.",
        },
        {
          left: "She has never tried sushi.",
          right: "Hiç suşi denemedi.",
        },
        {
          left: "He has broken his phone.",
          right: "Telefonunu kırdı.",
        },
        {
          left: "Have you ever been to Turkey?",
          right: "Hiç Türkiye'ye gittin mi?",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "62-listen-1",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He has broken his phone.",
      answer: "He has broken his phone.",
      acceptedAnswers: ["He has broken his phone.", "He has broken his phone"],
      explanation:
        'Duyulan cümle: **He has broken his phone.** ("Telefonunu kırdı.")',
    },
    {
      id: "62-listen-2",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We have known each other since 2020.",
      answer: "We have known each other since 2020.",
      acceptedAnswers: [
        "We have known each other since 2020.",
        "We have known each other since 2020",
        "We've known each other since 2020.",
        "We've known each other since 2020",
      ],
      explanation:
        'Duyulan cümle: **We have known each other since 2020.** ("2020\'den beri birbirimizi tanıyoruz.")',
    },
    {
      id: "62-listen-3",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They have just left.",
      answer: "They have just left.",
      acceptedAnswers: [
        "They have just left.",
        "They have just left",
        "They've just left.",
        "They've just left",
      ],
      explanation:
        'Duyulan cümle: **They have just left.** ("Az önce ayrıldılar.")',
    },
    {
      id: "62-listen-4",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She has never tried sushi.",
      answer: "She has never tried sushi.",
      acceptedAnswers: [
        "She has never tried sushi.",
        "She has never tried sushi",
      ],
      explanation:
        'Duyulan cümle: **She has never tried sushi.** ("Hiç suşi denemedi.")',
    },
  ],
  test: [
    {
      id: "test-62-mc-1",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        '"Öğle yemeğimi bitirdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have finish my lunch.",
        "I have finished my lunch.",
        "They have just left.",
        "I have finishing my lunch.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I have finished my lunch.** (have + V3)",
    },
    {
      id: "test-62-mc-2",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Hiç suşi denemedi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has never tried sushi.",
        "She has never try sushi.",
        "We have known each other since 2020.",
        "She has never trying sushi.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **She has never tried sushi.** (never)",
    },
    {
      id: "test-62-mc-3",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ his phone.** ("Telefonunu kırdı.")',
      options: ["has break", "has broken", "has breaking", "has broke"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **has broken**: He has broken his phone. (sonuç şimdi)",
      speakText: "He has broken his phone.",
    },
    {
      id: "test-62-mc-4",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ sushi.** ("Hiç suşi denemedi.")',
      options: [
        "has never tried",
        "has never try",
        "have never tried",
        "has never trying",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **has never tried**: She has never tried sushi. (never)",
      speakText: "She has never tried sushi.",
    },
    {
      id: "test-62-mc-5",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt: '"Telefonunu kırdı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He has broken his phone.",
        "He has broke his phone.",
        "Have you ever been to Turkey?",
        "He has break his phone.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He has broken his phone.** (sonuç şimdi)",
    },
    {
      id: "test-62-mc-6",
      subtopicId: "62-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ been to Turkey?** ("Hiç Türkiye\'ye gittin mi?")',
      options: [
        "Have you ever",
        "Having you ever",
        "Have your ever",
        "Has you ever",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Have you ever**: Have you ever been to Turkey? (ever (soru))",
      speakText: "Have you ever been to Turkey?",
    },
    {
      id: "test-62-fb-1",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **They _____ left.** ("Az önce ayrıldılar.")',
      answer: "have just",
      acceptedAnswers: ["have just"],
      explanation: "Doğru cevap **have just**: They have just left. (just)",
      speakText: "They have just left.",
    },
    {
      id: "test-62-fb-2",
      subtopicId: "62-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (finish) my lunch.** ("Öğle yemeğimi bitirdim.")',
      answer: "have finished",
      acceptedAnswers: ["have finished"],
      explanation:
        "Doğru cevap **have finished**: I have finished my lunch. (have + V3)",
      speakText: "I have finished my lunch.",
    },
    {
      id: "test-62-tf-1",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"They have just left." cümlesi ("Az önce ayrıldılar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They have just left.** (just)",
      speakText: "They have just left.",
    },
    {
      id: "test-62-tf-2",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"He has broken his phone." cümlesi ("Telefonunu kırdı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He has broken his phone.** (sonuç şimdi)",
      speakText: "He has broken his phone.",
    },
    {
      id: "test-62-tf-3",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"She has never tried sushi." cümlesi ("Hiç suşi denemedi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She has never tried sushi.** (never)",
      speakText: "She has never tried sushi.",
    },
    {
      id: "test-62-tf-4",
      subtopicId: "62-1",
      type: "true_false",
      prompt:
        '"Have you ever been to Turkey?" cümlesi ("Hiç Türkiye\'ye gittin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Have you ever been to Turkey?** (ever (soru))",
      speakText: "Have you ever been to Turkey?",
    },
    {
      id: "test-62-listen-1",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Have you ever been to Turkey?",
      answer: "Have you ever been to Turkey?",
      acceptedAnswers: [
        "Have you ever been to Turkey?",
        "Have you ever been to Turkey",
      ],
      explanation:
        'Duyulan cümle: **Have you ever been to Turkey?** ("Hiç Türkiye\'ye gittin mi?")',
    },
    {
      id: "test-62-listen-2",
      subtopicId: "62-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have finished my lunch.",
      answer: "I have finished my lunch.",
      acceptedAnswers: [
        "I have finished my lunch.",
        "I have finished my lunch",
        "I've finished my lunch.",
        "I've finished my lunch",
      ],
      explanation:
        'Duyulan cümle: **I have finished my lunch.** ("Öğle yemeğimi bitirdim.")',
    },
  ],
};
