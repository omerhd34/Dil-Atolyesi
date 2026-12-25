import type { TopicContent } from "@/data/grammar/types";

export const topicContent89: TopicContent = {
  topicId: "89",
  level: "B1",
  title: "İleri Gerund ve Infinitive",
  titleEng: "Advanced Gerunds and Infinitives",
  titleEx: "Verb + -ing, Verb + To Infinitive, Enjoy Doing",
  intro:
    "Bir fiilden sonra **\\-ing\\** mi yoksa **\\to\\** mu geleceği bazen yalnızca kalıp, bazen de anlam meselesidir. **\\I remember locking the door.\\** kapıyı kilitlediğini hatırlamak, **\\Remember to lock the door.\\** kilitlemeyi unutmamaktır. **\\Try\\**, **\\stop\\**, **\\forget\\** ve **\\regret\\** fiillerinde de benzer bir ayrım vardır. Genel eğilim olarak **\\-ing\\** gerçekleşmiş ya da yaşanan eyleme, **\\to\\** ise ileriye dönük niyete bakar.",
  testIntro:
    "Bu test, **İleri Gerund ve Infinitive** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (3), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "89-1",
        title: "İleri Gerund ve Infinitive",
        titleEn: "Advanced Gerunds and Infinitives",
        paragraphs: [
          "Bazı fiillerden sonra yalnızca **\\‑ing\\**: **\\enjoy\\**, **\\avoid\\**, **\\finish\\**: **\\I enjoy reading.\\**",
          "Yalnızca **\\to\\**: **\\decide\\**, **\\hope\\**, **\\want\\**: **\\She decided to leave.\\**",
          "İkisi de mümkün, anlam farkı: **\\remember doing\\** (geçmişi hatırlama) / **\\remember to do\\** (yapmayı unutmama). **\\Stop doing\\** / **\\stop to do\\**.",
          "Beş fiili listele: üçü **\\‑ing\\**, ikisi **\\to\\** alır — örnek cümleyle.",
        ],
        examplesTitle: "Gerund ve infinitive",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\enjoy\\ \\cooking\\.",
            tr: "Yemek yapmayı seviyorum.",
            note: "enjoy + -ing",
          },
          {
            en: "She \\decided\\ \\to study\\ abroad.",
            tr: "Yurtdışında okumaya karar verdi.",
            note: "decide + to",
          },
          {
            en: "I \\remember\\ \\meeting\\ him before.",
            tr: "Onunla daha önce tanıştığımı hatırlıyorum.",
            note: "remember + -ing",
          },
          {
            en: "Remember \\to lock\\ the door.",
            tr: "Kapıyı kilitlemeyi unutma.",
            note: "remember + to",
          },
          {
            en: "He \\stopped\\ \\smoking\\ last year.",
            tr: "Geçen yıl sigarayı bıraktı.",
            note: "stop + -ing",
          },
          {
            en: "We \\stopped\\ \\to buy\\ milk.",
            tr: "Süt almak için durduk.",
            note: "stop + to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "89-mc-1",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"I remember meeting him before." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl sigarayı bıraktı.",
        "Kapıyı kilitlemeyi unutma.",
        "Süt almak için durduk.",
        "Onunla daha önce tanıştığımı hatırlıyorum.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Onunla daha önce tanıştığımı hatırlıyorum.**",
      speakText: "I remember meeting him before.",
    },
    {
      id: "89-mc-2",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"Yemek yapmayı seviyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I enjoys cooking.",
        "I enjoy cook.",
        "I enjoy cooking.",
        "I enjoying cooking.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **I enjoy cooking.** (enjoy + -ing)",
    },
    {
      id: "89-mc-3",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ cooking.** ("Yemek yapmayı seviyorum.")',
      options: ["enjoying", "enjoys", "enjoy", "to enjoy"],
      correctIndex: 2,
      explanation: "Doğru cevap **enjoy**: I enjoy cooking. (enjoy + -ing)",
      speakText: "I enjoy cooking.",
    },
    {
      id: "89-mc-4",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We stopped _____ milk.** ("Süt almak için durduk.")',
      options: ["to buy", "to bought", "to buys", "to buying"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **to buy**: We stopped to buy milk. (stop + to)",
      speakText: "We stopped to buy milk.",
    },
    {
      id: "89-mc-5",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"Onunla daha önce tanıştığımı hatırlıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He stopped smoking last year.",
        "I remembering meeting him before.",
        "I remembers meeting him before.",
        "I remember meeting him before.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I remember meeting him before.** (remember + -ing)",
    },
    {
      id: "89-mc-6",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"I enjoy cooking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek yapmayı seviyorum.",
        "Yurtdışında okumaya karar verdi.",
        "Onunla daha önce tanıştığımı hatırlıyorum.",
        "Kapıyı kilitlemeyi unutma.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yemek yapmayı seviyorum.**",
      speakText: "I enjoy cooking.",
    },
    {
      id: "89-mc-7",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"We stopped to buy milk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onunla daha önce tanıştığımı hatırlıyorum.",
        "Yemek yapmayı seviyorum.",
        "Kapıyı kilitlemeyi unutma.",
        "Süt almak için durduk.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Süt almak için durduk.**",
      speakText: "We stopped to buy milk.",
    },
    {
      id: "89-mc-8",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"He stopped smoking last year." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl sigarayı bıraktı.",
        "Kapıyı kilitlemeyi unutma.",
        "Yurtdışında okumaya karar verdi.",
        "Yemek yapmayı seviyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Geçen yıl sigarayı bıraktı.**",
      speakText: "He stopped smoking last year.",
    },
    {
      id: "89-mc-9",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ meeting him before.** ("Onunla daha önce tanıştığımı hatırlıyorum.")',
      options: ["remembering", "remember", "remembers", "to remember"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **remember**: I remember meeting him before. (remember + -ing)",
      speakText: "I remember meeting him before.",
    },
    {
      id: "89-mc-10",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"Yurtdışında okumaya karar verdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She decide to study abroad.",
        "She decided to study abroad.",
        "She decided study abroad.",
        "She deciding to study abroad.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She decided to study abroad.** (decide + to)",
    },
    {
      id: "89-mc-11",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"Remember to lock the door." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yurtdışında okumaya karar verdi.",
        "Onunla daha önce tanıştığımı hatırlıyorum.",
        "Kapıyı kilitlemeyi unutma.",
        "Geçen yıl sigarayı bıraktı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kapıyı kilitlemeyi unutma.**",
      speakText: "Remember to lock the door.",
    },
    {
      id: "89-mc-12",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"She decided to study abroad." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geçen yıl sigarayı bıraktı.",
        "Yurtdışında okumaya karar verdi.",
        "Yemek yapmayı seviyorum.",
        "Onunla daha önce tanıştığımı hatırlıyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yurtdışında okumaya karar verdi.**",
      speakText: "She decided to study abroad.",
    },
    {
      id: "89-mc-13",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ to study abroad.** ("Yurtdışında okumaya karar verdi.")',
      options: ["decide", "deciding", "decided"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **decided**: She decided to study abroad. (decide + to)",
      speakText: "She decided to study abroad.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "89-fb-1",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He stopped _____ last year.** ("Geçen yıl sigarayı bıraktı.")',
      answer: "smoking",
      acceptedAnswers: ["smoking"],
      explanation:
        "Doğru cevap **smoking**: He stopped smoking last year. (stop + -ing)",
      speakText: "He stopped smoking last year.",
    },
    {
      id: "89-fb-2",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (decide) to study abroad.** ("Yurtdışında okumaya karar verdi.")',
      answer: "decided",
      acceptedAnswers: ["decided"],
      explanation:
        "Doğru cevap **decided**: She decided to study abroad. (decide + to)",
      speakText: "She decided to study abroad.",
    },
    {
      id: "89-fb-3",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ meeting him before.** ("Onunla daha önce tanıştığımı hatırlıyorum.")',
      answer: "remember",
      acceptedAnswers: ["remember"],
      explanation:
        "Doğru cevap **remember**: I remember meeting him before. (remember + -ing)",
      speakText: "I remember meeting him before.",
    },
    {
      id: "89-fb-4",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We stopped _____ (buy) milk.** ("Süt almak için durduk.")',
      answer: "to buy",
      acceptedAnswers: ["to buy"],
      explanation:
        "Doğru cevap **to buy**: We stopped to buy milk. (stop + to)",
      speakText: "We stopped to buy milk.",
    },
    {
      id: "89-fb-5",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Remember _____ the door.** ("Kapıyı kilitlemeyi unutma.")',
      answer: "to lock",
      acceptedAnswers: ["to lock"],
      explanation:
        "Doğru cevap **to lock**: Remember to lock the door. (remember + to)",
      speakText: "Remember to lock the door.",
    },
    {
      id: "89-fb-6",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I remember _____ (meet) him before.** ("Onunla daha önce tanıştığımı hatırlıyorum.")',
      answer: "meeting",
      acceptedAnswers: ["meeting"],
      explanation:
        "Doğru cevap **meeting**: I remember meeting him before. (remember + -ing)",
      speakText: "I remember meeting him before.",
    },
    {
      id: "89-fb-7",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ cooking.** ("Yemek yapmayı seviyorum.")',
      answer: "enjoy",
      acceptedAnswers: ["enjoy"],
      explanation: "Doğru cevap **enjoy**: I enjoy cooking. (enjoy + -ing)",
      speakText: "I enjoy cooking.",
    },
    {
      id: "89-fb-8",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (stop) smoking last year.** ("Geçen yıl sigarayı bıraktı.")',
      answer: "stopped",
      acceptedAnswers: ["stopped"],
      explanation:
        "Doğru cevap **stopped**: He stopped smoking last year. (stop + -ing)",
      speakText: "He stopped smoking last year.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "89-tf-1",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"He stopped smoking last year." cümlesi ("Geçen yıl sigarayı bıraktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He stopped smoking last year.** (stop + -ing)",
      speakText: "He stopped smoking last year.",
    },
    {
      id: "89-tf-2",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"We stopped to buy milk." cümlesi ("Süt almak için durduk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We stopped to buy milk.** (stop + to)",
      speakText: "We stopped to buy milk.",
    },
    {
      id: "89-tf-3",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"I remember meeting him before." cümlesi ("Onunla daha önce tanıştığımı hatırlıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I remember meeting him before.** (remember + -ing)",
      speakText: "I remember meeting him before.",
    },
    {
      id: "89-tf-4",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"She deciding to study abroad." cümlesi ("Yurtdışında okumaya karar verdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **deciding** yerine **decided** gelmeli: She decided to study abroad.",
    },
    {
      id: "89-tf-5",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"She decided to study abroad." cümlesi ("Yurtdışında okumaya karar verdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She decided to study abroad.** (decide + to)",
      speakText: "She decided to study abroad.",
    },
    {
      id: "89-tf-6",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"He stopping smoking last year." cümlesi ("Geçen yıl sigarayı bıraktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **stopping** yerine **stopped** gelmeli: He stopped smoking last year.",
    },
    {
      id: "89-tf-7",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"I remembers meeting him before." cümlesi ("Onunla daha önce tanıştığımı hatırlıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **remembers** yerine **remember** gelmeli: I remember meeting him before.",
    },
    {
      id: "89-tf-8",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"I enjoys cooking." cümlesi ("Yemek yapmayı seviyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **enjoys** yerine **enjoy** gelmeli: I enjoy cooking.",
    },
  ],
  exercisesMatching: [
    {
      id: "89-match-1",
      subtopicId: "89-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
      ],
    },
    {
      id: "89-match-2",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
      ],
    },
    {
      id: "89-match-3",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
      ],
    },
    {
      id: "89-match-4",
      subtopicId: "89-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
      ],
    },
    {
      id: "89-match-5",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
      ],
    },
    {
      id: "89-match-6",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
      ],
    },
    {
      id: "89-match-7",
      subtopicId: "89-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
      ],
    },
    {
      id: "89-match-8",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
      ],
    },
    {
      id: "89-match-9",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
      ],
    },
    {
      id: "89-match-10",
      subtopicId: "89-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
      ],
    },
    {
      id: "89-match-11",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
      ],
    },
    {
      id: "89-match-12",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
      ],
    },
    {
      id: "89-match-13",
      subtopicId: "89-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
      ],
    },
    {
      id: "89-match-14",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He stopped smoking last year.",
          right: "Geçen yıl sigarayı bıraktı.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
        {
          left: "She decided to study abroad.",
          right: "Yurtdışında okumaya karar verdi.",
        },
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
      ],
    },
    {
      id: "89-match-15",
      subtopicId: "89-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We stopped to buy milk.",
          right: "Süt almak için durduk.",
        },
        {
          left: "I remember meeting him before.",
          right: "Onunla daha önce tanıştığımı hatırlıyorum.",
        },
        {
          left: "Remember to lock the door.",
          right: "Kapıyı kilitlemeyi unutma.",
        },
        {
          left: "I enjoy cooking.",
          right: "Yemek yapmayı seviyorum.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "89-cw-1",
      subtopicId: "89-1",
      type: "crossword",
      rows: 7,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I _____ meeting him before. ("Onunla daha önce tanıştığımı hatırlıyorum.")',
          answer: "REMEMBER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He stopped _____ last year. ("Geçen yıl sigarayı bıraktı.")',
          answer: "SMOKING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I remember _____ (meet) him before. ("Onunla daha önce tanıştığımı hatırlıyorum.")',
          answer: "MEETING",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'He _____ (stop) smoking last year. ("Geçen yıl sigarayı bıraktı.")',
          answer: "STOPPED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I _____ cooking. ("Yemek yapmayı seviyorum.")',
          answer: "ENJOY",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'I enjoy _____ (cook). ("Yemek yapmayı seviyorum.")',
          answer: "COOKING",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'She _____ (decide) to study abroad. ("Yurtdışında okumaya karar verdi.")',
          answer: "DECIDED",
          row: 6,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "89-listen-1",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She decided to study abroad.",
      answer: "She decided to study abroad.",
      acceptedAnswers: [
        "She decided to study abroad.",
        "She decided to study abroad",
      ],
      explanation:
        'Duyulan cümle: **She decided to study abroad.** ("Yurtdışında okumaya karar verdi.")',
    },
    {
      id: "89-listen-2",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He stopped smoking last year.",
      answer: "He stopped smoking last year.",
      acceptedAnswers: [
        "He stopped smoking last year.",
        "He stopped smoking last year",
      ],
      explanation:
        'Duyulan cümle: **He stopped smoking last year.** ("Geçen yıl sigarayı bıraktı.")',
    },
    {
      id: "89-listen-3",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We stopped to buy milk.",
      answer: "We stopped to buy milk.",
      acceptedAnswers: ["We stopped to buy milk.", "We stopped to buy milk"],
      explanation:
        'Duyulan cümle: **We stopped to buy milk.** ("Süt almak için durduk.")',
    },
    {
      id: "89-listen-4",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Remember to lock the door.",
      answer: "Remember to lock the door.",
      acceptedAnswers: [
        "Remember to lock the door.",
        "Remember to lock the door",
      ],
      explanation:
        'Duyulan cümle: **Remember to lock the door.** ("Kapıyı kilitlemeyi unutma.")',
    },
  ],
  test: [
    {
      id: "test-89-mc-1",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ to buy milk.** ("Süt almak için durduk.")',
      options: ["stopped", "stopping", "stop"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **stopped**: We stopped to buy milk. (stop + to)",
      speakText: "We stopped to buy milk.",
    },
    {
      id: "test-89-mc-2",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She decided _____ abroad.** ("Yurtdışında okumaya karar verdi.")',
      options: ["study", "studying", "to study", "to studying"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **to study**: She decided to study abroad. (decide + to)",
      speakText: "She decided to study abroad.",
    },
    {
      id: "test-89-mc-3",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ smoking last year.** ("Geçen yıl sigarayı bıraktı.")',
      options: ["stopped", "stop", "stopping"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **stopped**: He stopped smoking last year. (stop + -ing)",
      speakText: "He stopped smoking last year.",
    },
    {
      id: "test-89-mc-4",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"Geçen yıl sigarayı bıraktı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He stopped smoking last year.",
        "Remember to lock the door.",
        "He stopping smoking last year.",
        "He stop smoking last year.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He stopped smoking last year.** (stop + -ing)",
    },
    {
      id: "test-89-mc-5",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I enjoy _____.** ("Yemek yapmayı seviyorum.")',
      options: ["cooking", "to cook", "cooked", "cook"],
      correctIndex: 0,
      explanation: "Doğru cevap **cooking**: I enjoy cooking. (enjoy + -ing)",
      speakText: "I enjoy cooking.",
    },
    {
      id: "test-89-mc-6",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"Süt almak için durduk." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We stop to buy milk.",
        "We stopped to buy milk.",
        "We stopping to buy milk.",
        "We stopped to buys milk.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **We stopped to buy milk.** (stop + to)",
    },
    {
      id: "test-89-fb-1",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I enjoy _____ (cook).** ("Yemek yapmayı seviyorum.")',
      answer: "cooking",
      acceptedAnswers: ["cooking"],
      explanation: "Doğru cevap **cooking**: I enjoy cooking. (enjoy + -ing)",
      speakText: "I enjoy cooking.",
    },
    {
      id: "test-89-fb-2",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She decided _____ (study) abroad.** ("Yurtdışında okumaya karar verdi.")',
      answer: "to study",
      acceptedAnswers: ["to study"],
      explanation:
        "Doğru cevap **to study**: She decided to study abroad. (decide + to)",
      speakText: "She decided to study abroad.",
    },
    {
      id: "test-89-fb-3",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (stop) to buy milk.** ("Süt almak için durduk.")',
      answer: "stopped",
      acceptedAnswers: ["stopped"],
      explanation:
        "Doğru cevap **stopped**: We stopped to buy milk. (stop + to)",
      speakText: "We stopped to buy milk.",
    },
    {
      id: "test-89-tf-1",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"Remember to lock the door." cümlesi ("Kapıyı kilitlemeyi unutma.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Remember to lock the door.** (remember + to)",
      speakText: "Remember to lock the door.",
    },
    {
      id: "test-89-tf-2",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"I enjoy cooking." cümlesi ("Yemek yapmayı seviyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I enjoy cooking.** (enjoy + -ing)",
      speakText: "I enjoy cooking.",
    },
    {
      id: "test-89-tf-3",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"We stopped to buys milk." cümlesi ("Süt almak için durduk.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **to buys** yerine **to buy** gelmeli: We stopped to buy milk.",
    },
    {
      id: "test-89-listen-1",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I remember meeting him before.",
      answer: "I remember meeting him before.",
      acceptedAnswers: [
        "I remember meeting him before.",
        "I remember meeting him before",
      ],
      explanation:
        'Duyulan cümle: **I remember meeting him before.** ("Onunla daha önce tanıştığımı hatırlıyorum.")',
    },
    {
      id: "test-89-listen-2",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I enjoy cooking.",
      answer: "I enjoy cooking.",
      acceptedAnswers: ["I enjoy cooking.", "I enjoy cooking"],
      explanation:
        'Duyulan cümle: **I enjoy cooking.** ("Yemek yapmayı seviyorum.")',
    },
  ],
};
