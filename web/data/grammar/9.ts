import type { TopicContent } from "@/data/grammar/types";

export const topicContent9: TopicContent = {
  topicId: "9",
  level: "A1",
  title: "Varlık Bildirme",
  titleEng: "Declaration of Assets",
  titleEx: "There is / There are",
  intro:
    "**\\There is\\** ve **\\there are\\**, bir yerde bir şeyin **var** olduğunu söyler. Tekil ve sayılamayan isimlerle **\\there is\\**, çoğul isimlerle **\\there are\\** kullanılır: **\\There is a cat in the garden.\\**, **\\There are two chairs in the room.\\** «Yok» demek için **\\there isn't / there aren't\\**, sormak için **\\Is there…? / Are there…?\\** kalıbı gelir. Buradaki **\\there\\** «orada» anlamı taşımaz; yalnızca varlık bildiren yapının parçasıdır.",
  testIntro:
    "Bu test, **Varlık Bildirme** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "9-1",
        title: "Varlık Bildirme",
        titleEn: "Declaration of Assets",
        paragraphs: [
          "**\\There is\\** ve **\\There are\\** ile bir **yerde ne olduğunu** veya **ne olmadığını** anlatırsın. Cümlenin öznesi aslında **\\there\\** değil; **\\there\\** burada **yer tutucu** görevi görür, asıl bilgi isimdedir. Türkçede çoğu zaman özne gizlenir: **Masada bir kitap var.** → **\\There is a book on the table.\\**",
          "Tekil (veya sayılamayan) isimle **\\There is\\**, çoğul isimle **\\There are\\** kullanılır. **\\There is a hospital near my house.\\** — Hastane tekil. **\\There are three bedrooms in this house.\\** — Yatak odası çoğul. Yanlış fiil seçimi dinleyicide hemen fark edilir; önce ismin tekil mi çoğul mu olduğuna bak.",
          "Olumsuzda **\\not\\** fiile eklenir: **\\There isn't\\** any milk…, **\\There aren't\\** any students…**. Soruda **\\Is there…?\\** / **\\Are there…?\\** kalıbı kullanılır. **\\any\\** çoğu soru ve olumsuz cümlede «herhangi bir / hiç» nuansı verir; olumlu günlük cümlelerde bazen **\\some\\** tercih edilir (ileri seviyede).",
          "Bu yapı oda tarifi, şehir anlatımı veya liste verirken çok kullanılır. Önce **ne var?** sorusunu sor, sonra tekil mi çoğul mu netleştir, en son **\\There is\\** veya **\\There are\\** seç. Karttaki her örneği kendi çevrende uyarlamayı dene: **\\There is a pharmacy around here.\\** gibi.",
        ],
        examplesTitle: "İşlenecek kalıplar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Açıklama",
        },
        examples: [
          {
            en: "There is / There are",
            tr: "Bir yerde ne olduğunu \\var / vardır\\ ile söylersin.",
          },
          {
            en: "\\There is\\ a hospital near my house.",
            tr: "Evimin yakınında bir hastane \\var\\.",
            note: "There is + tekil isim",
          },
          {
            en: "\\There are\\ three bedrooms in this house.",
            tr: "Bu evde üç yatak odası \\var\\.",
            note: "There are + çoğul isim",
          },
          {
            en: "\\There isn't\\ any milk in the fridge.",
            tr: "Buzdolabında hiç süt \\yok\\.",
            note: "There isn't + sayılamayan isim",
          },
          {
            en: "\\There aren't\\ any students in the classroom.",
            tr: "Sınıfta hiç öğrenci \\yok\\.",
            note: "There aren't + çoğul isim",
          },
          {
            en: "\\Are there\\ any restaurants near the hotel?",
            tr: "Otelin yakınında restoran \\var mı\\?",
            note: "Are there + çoğul isim",
          },
          {
            en: "\\Is there\\ a pharmacy around here?",
            tr: "Buralarda bir eczane \\var mı\\?",
            note: "Is there + tekil isim",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "9-mc-1",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Are there any restaurants near the hotel?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Buzdolabında hiç süt yok.",
        "Bu evde üç yatak odası var.",
        "Otelin yakınında restoran var mı?",
        "Buralarda bir eczane var mı?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Otelin yakınında restoran var mı?**",
      speakText: "Are there any restaurants near the hotel?",
    },
    {
      id: "9-mc-2",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ a pharmacy around here?** ("Buralarda bir eczane var mı?")',
      options: ["Be there", "Am there", "Is there", "Are there"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Is there**: Is there a pharmacy around here? (Is there + tekil isim)",
      speakText: "Is there a pharmacy around here?",
    },
    {
      id: "9-mc-3",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ three bedrooms in this house.** ("Bu evde üç yatak odası var.")',
      options: ["There is", "There am", "There be", "There are"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **There are**: There are three bedrooms in this house. (There are + çoğul isim)",
      speakText: "There are three bedrooms in this house.",
    },
    {
      id: "9-mc-4",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ a hospital near my house.** ("Evimin yakınında bir hastane var.")',
      options: ["There be", "There am", "There is", "There are"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **There is**: There is a hospital near my house. (There is + tekil isim)",
      speakText: "There is a hospital near my house.",
    },
    {
      id: "9-mc-5",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Is there a pharmacy around here?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Sınıfta hiç öğrenci yok.",
        "Otelin yakınında restoran var mı?",
        "Buzdolabında hiç süt yok.",
        "Buralarda bir eczane var mı?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Buralarda bir eczane var mı?**",
      speakText: "Is there a pharmacy around here?",
    },
    {
      id: "9-mc-6",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"There isn\'t any milk in the fridge." ifadesinin Türkçesi hangisidir?',
      options: [
        "Evimin yakınında bir hastane var.",
        "Buzdolabında hiç süt yok.",
        "Otelin yakınında restoran var mı?",
        "Bu evde üç yatak odası var.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Buzdolabında hiç süt yok.**",
      speakText: "There isn't any milk in the fridge.",
    },
    {
      id: "9-mc-7",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"There aren\'t any students in the classroom." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sınıfta hiç öğrenci yok.",
        "Bu evde üç yatak odası var.",
        "Evimin yakınında bir hastane var.",
        "Buralarda bir eczane var mı?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Sınıfta hiç öğrenci yok.**",
      speakText: "There aren't any students in the classroom.",
    },
    {
      id: "9-mc-8",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Buralarda bir eczane var mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Am there a pharmacy around here?",
        "There aren't any students in the classroom.",
        "Are there a pharmacy around here?",
        "Is there a pharmacy around here?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Is there a pharmacy around here?** (Is there + tekil isim)",
    },
    {
      id: "9-mc-9",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"There are three bedrooms in this house." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu evde üç yatak odası var.",
        "Evimin yakınında bir hastane var.",
        "Buzdolabında hiç süt yok.",
        "Sınıfta hiç öğrenci yok.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu evde üç yatak odası var.**",
      speakText: "There are three bedrooms in this house.",
    },
    {
      id: "9-mc-10",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Sınıfta hiç öğrenci yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There isn't any students in the classroom.",
        "There is a hospital near my house.",
        "There aren't any students in the classroom.",
        "There doesn't any students in the classroom.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **There aren't any students in the classroom.** (There aren't + çoğul isim)",
    },
    {
      id: "9-mc-11",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ any milk in the fridge.** ("Buzdolabında hiç süt yok.")',
      options: ["There doesn't", "There isn't", "There don't", "There aren't"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **There isn't**: There isn't any milk in the fridge. (There isn't + sayılamayan isim)",
      speakText: "There isn't any milk in the fridge.",
    },
    {
      id: "9-mc-12",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"There is a hospital near my house." ifadesinin Türkçesi hangisidir?',
      options: [
        "Buzdolabında hiç süt yok.",
        "Bu evde üç yatak odası var.",
        "Evimin yakınında bir hastane var.",
        "Sınıfta hiç öğrenci yok.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Evimin yakınında bir hastane var.**",
      speakText: "There is a hospital near my house.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "9-fb-1",
      subtopicId: "9-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ three bedrooms in this house.** ("Bu evde üç yatak odası var.")',
      answer: "There are",
      acceptedAnswers: ["There are"],
      explanation:
        "Doğru cevap **There are**: There are three bedrooms in this house. (There are + çoğul isim)",
      speakText: "There are three bedrooms in this house.",
    },
    {
      id: "9-fb-2",
      subtopicId: "9-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ any restaurants near the hotel?** ("Otelin yakınında restoran var mı?")',
      answer: "Are there",
      acceptedAnswers: ["Are there"],
      explanation:
        "Doğru cevap **Are there**: Are there any restaurants near the hotel? (Are there + çoğul isim)",
      speakText: "Are there any restaurants near the hotel?",
    },
    {
      id: "9-fb-3",
      subtopicId: "9-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ a pharmacy around here?** ("Buralarda bir eczane var mı?")',
      answer: "Is there",
      acceptedAnswers: ["Is there"],
      explanation:
        "Doğru cevap **Is there**: Is there a pharmacy around here? (Is there + tekil isim)",
      speakText: "Is there a pharmacy around here?",
    },
    {
      id: "9-fb-4",
      subtopicId: "9-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ any students in the classroom.** ("Sınıfta hiç öğrenci yok.")',
      answer: "There aren't",
      acceptedAnswers: ["There aren't", "There are not"],
      explanation:
        "Doğru cevap **There aren't**: There aren't any students in the classroom. (There aren't + çoğul isim)",
      speakText: "There aren't any students in the classroom.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "9-tf-1",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"Are there any restaurants near the hotel?" cümlesi ("Otelin yakınında restoran var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Are there any restaurants near the hotel?** (Are there + çoğul isim)",
      speakText: "Are there any restaurants near the hotel?",
    },
    {
      id: "9-tf-2",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"Is there a pharmacy around here?" cümlesi ("Buralarda bir eczane var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Is there a pharmacy around here?** (Is there + tekil isim)",
      speakText: "Is there a pharmacy around here?",
    },
    {
      id: "9-tf-3",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There isn\'t any students in the classroom." cümlesi ("Sınıfta hiç öğrenci yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **There isn't** yerine **There aren't** gelmeli: There aren't any students in the classroom.",
    },
    {
      id: "9-tf-4",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There aren\'t any milk in the fridge." cümlesi ("Buzdolabında hiç süt yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **There aren't** yerine **There isn't** gelmeli: There isn't any milk in the fridge.",
    },
    {
      id: "9-tf-5",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There are three bedrooms in this house." cümlesi ("Bu evde üç yatak odası var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There are three bedrooms in this house.** (There are + çoğul isim)",
      speakText: "There are three bedrooms in this house.",
    },
    {
      id: "9-tf-6",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There isn\'t any milk in the fridge." cümlesi ("Buzdolabında hiç süt yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There isn't any milk in the fridge.** (There isn't + sayılamayan isim)",
      speakText: "There isn't any milk in the fridge.",
    },
    {
      id: "9-tf-7",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There am three bedrooms in this house." cümlesi ("Bu evde üç yatak odası var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **There am** yerine **There are** gelmeli: There are three bedrooms in this house.",
    },
    {
      id: "9-tf-8",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There am a hospital near my house." cümlesi ("Evimin yakınında bir hastane var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **There am** yerine **There is** gelmeli: There is a hospital near my house.",
    },
  ],
  exercisesMatching: [
    {
      id: "9-match-1",
      subtopicId: "9-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
      ],
    },
    {
      id: "9-match-2",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
      ],
    },
    {
      id: "9-match-3",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
      ],
    },
    {
      id: "9-match-4",
      subtopicId: "9-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
      ],
    },
    {
      id: "9-match-5",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
      ],
    },
    {
      id: "9-match-6",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
      ],
    },
    {
      id: "9-match-7",
      subtopicId: "9-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
      ],
    },
    {
      id: "9-match-8",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
      ],
    },
    {
      id: "9-match-9",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
      ],
    },
    {
      id: "9-match-10",
      subtopicId: "9-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
      ],
    },
    {
      id: "9-match-11",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
      ],
    },
    {
      id: "9-match-12",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
      ],
    },
    {
      id: "9-match-13",
      subtopicId: "9-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There is a hospital near my house.",
          right: "Evimin yakınında bir hastane var.",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
      ],
    },
    {
      id: "9-match-14",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
        {
          left: "There are three bedrooms in this house.",
          right: "Bu evde üç yatak odası var.",
        },
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "There aren't any students in the classroom.",
          right: "Sınıfta hiç öğrenci yok.",
        },
      ],
    },
    {
      id: "9-match-15",
      subtopicId: "9-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Are there any restaurants near the hotel?",
          right: "Otelin yakınında restoran var mı?",
        },
        {
          left: "Is there a pharmacy around here?",
          right: "Buralarda bir eczane var mı?",
        },
        {
          left: "There is / There are",
          right: "Bir yerde ne olduğunu var / vardır ile söylersin.",
        },
        {
          left: "There isn't any milk in the fridge.",
          right: "Buzdolabında hiç süt yok.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "9-listen-1",
      subtopicId: "9-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "There is a hospital near my house.",
      answer: "There is a hospital near my house.",
      acceptedAnswers: [
        "There is a hospital near my house.",
        "There is a hospital near my house",
      ],
      explanation:
        'Duyulan cümle: **There is a hospital near my house.** ("Evimin yakınında bir hastane var.")',
    },
    {
      id: "9-listen-2",
      subtopicId: "9-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Are there any restaurants near the hotel?",
      answer: "Are there any restaurants near the hotel?",
      acceptedAnswers: [
        "Are there any restaurants near the hotel?",
        "Are there any restaurants near the hotel",
      ],
      explanation:
        'Duyulan cümle: **Are there any restaurants near the hotel?** ("Otelin yakınında restoran var mı?")',
    },
    {
      id: "9-listen-3",
      subtopicId: "9-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "There are three bedrooms in this house.",
      answer: "There are three bedrooms in this house.",
      acceptedAnswers: [
        "There are three bedrooms in this house.",
        "There are three bedrooms in this house",
      ],
      explanation:
        'Duyulan cümle: **There are three bedrooms in this house.** ("Bu evde üç yatak odası var.")',
    },
    {
      id: "9-listen-4",
      subtopicId: "9-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "There aren't any students in the classroom.",
      answer: "There aren't any students in the classroom.",
      acceptedAnswers: [
        "There aren't any students in the classroom.",
        "There aren't any students in the classroom",
        "There are not any students in the classroom.",
        "There are not any students in the classroom",
      ],
      explanation:
        'Duyulan cümle: **There aren\'t any students in the classroom.** ("Sınıfta hiç öğrenci yok.")',
    },
  ],
  test: [
    {
      id: "test-9-mc-1",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Bu evde üç yatak odası var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There is three bedrooms in this house.",
        "Are there any restaurants near the hotel?",
        "There am three bedrooms in this house.",
        "There are three bedrooms in this house.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **There are three bedrooms in this house.** (There are + çoğul isim)",
    },
    {
      id: "test-9-mc-2",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ any restaurants near the hotel?** ("Otelin yakınında restoran var mı?")',
      options: ["Are there", "Be there", "Is there", "Am there"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Are there**: Are there any restaurants near the hotel? (Are there + çoğul isim)",
      speakText: "Are there any restaurants near the hotel?",
    },
    {
      id: "test-9-mc-3",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ any students in the classroom.** ("Sınıfta hiç öğrenci yok.")',
      options: ["There aren't", "There isn't", "There don't", "There doesn't"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **There aren't**: There aren't any students in the classroom. (There aren't + çoğul isim)",
      speakText: "There aren't any students in the classroom.",
    },
    {
      id: "test-9-mc-4",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Buzdolabında hiç süt yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There isn't any milk in the fridge.",
        "There are three bedrooms in this house.",
        "There aren't any milk in the fridge.",
        "There doesn't any milk in the fridge.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **There isn't any milk in the fridge.** (There isn't + sayılamayan isim)",
    },
    {
      id: "test-9-mc-5",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Evimin yakınında bir hastane var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There is a hospital near my house.",
        "There are a hospital near my house.",
        "There am a hospital near my house.",
        "There aren't any students in the classroom.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **There is a hospital near my house.** (There is + tekil isim)",
    },
    {
      id: "test-9-mc-6",
      subtopicId: "9-1",
      type: "multiple_choice",
      prompt:
        '"Otelin yakınında restoran var mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Are there any restaurants near the hotel?",
        "Is there any restaurants near the hotel?",
        "Am there any restaurants near the hotel?",
        "There are three bedrooms in this house.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Are there any restaurants near the hotel?** (Are there + çoğul isim)",
    },
    {
      id: "test-9-fb-1",
      subtopicId: "9-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ any milk in the fridge.** ("Buzdolabında hiç süt yok.")',
      answer: "There isn't",
      acceptedAnswers: ["There isn't", "There is not"],
      explanation:
        "Doğru cevap **There isn't**: There isn't any milk in the fridge. (There isn't + sayılamayan isim)",
      speakText: "There isn't any milk in the fridge.",
    },
    {
      id: "test-9-fb-2",
      subtopicId: "9-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ a hospital near my house.** ("Evimin yakınında bir hastane var.")',
      answer: "There is",
      acceptedAnswers: ["There is"],
      explanation:
        "Doğru cevap **There is**: There is a hospital near my house. (There is + tekil isim)",
      speakText: "There is a hospital near my house.",
    },
    {
      id: "test-9-tf-1",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"Am there any restaurants near the hotel?" cümlesi ("Otelin yakınında restoran var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Am there** yerine **Are there** gelmeli: Are there any restaurants near the hotel?",
    },
    {
      id: "test-9-tf-2",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"Am there a pharmacy around here?" cümlesi ("Buralarda bir eczane var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Am there** yerine **Is there** gelmeli: Is there a pharmacy around here?",
    },
    {
      id: "test-9-tf-3",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There is a hospital near my house." cümlesi ("Evimin yakınında bir hastane var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There is a hospital near my house.** (There is + tekil isim)",
      speakText: "There is a hospital near my house.",
    },
    {
      id: "test-9-tf-4",
      subtopicId: "9-1",
      type: "true_false",
      prompt:
        '"There aren\'t any students in the classroom." cümlesi ("Sınıfta hiç öğrenci yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There aren't any students in the classroom.** (There aren't + çoğul isim)",
      speakText: "There aren't any students in the classroom.",
    },
    {
      id: "test-9-listen-1",
      subtopicId: "9-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Is there a pharmacy around here?",
      answer: "Is there a pharmacy around here?",
      acceptedAnswers: [
        "Is there a pharmacy around here?",
        "Is there a pharmacy around here",
      ],
      explanation:
        'Duyulan cümle: **Is there a pharmacy around here?** ("Buralarda bir eczane var mı?")',
    },
    {
      id: "test-9-listen-2",
      subtopicId: "9-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "There isn't any milk in the fridge.",
      answer: "There isn't any milk in the fridge.",
      acceptedAnswers: [
        "There isn't any milk in the fridge.",
        "There isn't any milk in the fridge",
        "There is not any milk in the fridge.",
        "There is not any milk in the fridge",
      ],
      explanation:
        'Duyulan cümle: **There isn\'t any milk in the fridge.** ("Buzdolabında hiç süt yok.")',
    },
  ],
};
