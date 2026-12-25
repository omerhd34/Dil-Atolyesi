import type { TopicContent } from "@/data/grammar/types";

export const topicContent11: TopicContent = {
  topicId: "11",
  level: "A1",
  title: "Miktar Belirteçleri",
  titleEng: "Quantifiers",
  titleEx: "Some, Any, Much, Many, A Lot Of, Lots Of",
  intro:
    "Miktar belirteçleri kesin sayı vermeden «biraz, birkaç, çok, hiç» demeyi sağlar. **\\Some\\** çoğunlukla olumlu cümlelerde, **\\any\\** olumsuz ve soru cümlelerinde görülür: **\\I have some milk.\\**, **\\I don't have any milk.\\** **\\Many\\** sayılabilen, **\\much\\** sayılamayan isimlerle kullanılır. **\\A lot of\\** ve **\\lots of\\** her iki isim türüyle de rahatça söylenir.",
  testIntro:
    "Bu test, **Miktar Belirteçleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "11-1",
        title: "Miktar Belirteçleri",
        titleEn: "Quantifiers",
        paragraphs: [
          "Miktar belirteçleri isimden **önce** gelir ve **ne kadar** veya **yaklaşık ne miktarda** olduğunu anlatır. Önce ismin **sayılabilen** mi **sayılamayan** mı olduğunu bilmen gerekir; aynı kelime her iki türde çalışmaz.",
          "**\\Some\\** olumlu cümlelerde ve kibar tekliflerde kullanılır: **\\I have some friends.\\**, **\\Would you like some tea?\\** **\\Any\\** çoğu olumsuz ve soruda «herhangi / hiç» nuansı verir: **\\I don't have any money.\\**, **\\Do you have any brothers?\\** Olumlu günlük cümlede **\\any\\** de mümkündür; A1 düzeyinde önce olumsuz–soru ile eşleştirmeyi öğren.",
          "**\\Much\\** sayılamayan isimlerle, **\\many\\** sayılabilen çoğullarla gelir. **\\A lot of\\** ve **\\lots of\\** (konuşma dili) her iki türde de doğaldır: **\\a lot of time\\**, **\\lots of people\\**. **\\Much\\** olumlu kısa cümlede daha resmi kalır; günlük dilde **\\a lot of\\** tercih edilir.",
          "Cümle kurarken şu sırayı izle: olumlu mu olumsuz mu? → isim türü → uygun belirteç. Karttaki örnekleri sesli okuyup **\\some\\** ile **\\any\\** çiftini aynı isimle karşılaştırmayı dene.",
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
            en: "I have \\some\\ apples.",
            tr: "Biraz elmam var.",
            note: "Some — olumlu, sayılabilen",
          },
          {
            en: "There isn't \\any\\ milk.",
            tr: "Hiç süt yok.",
            note: "Any — olumsuz",
          },
          {
            en: "Do you have \\any\\ questions?",
            tr: "Herhangi bir sorunuz var mı?",
            note: "Any — soru",
          },
          {
            en: "She has \\many\\ books.",
            tr: "Çok kitabı var.",
            note: "Many — countable",
          },
          {
            en: "We don't have \\much\\ time.",
            tr: "Çok vaktimiz yok.",
            note: "Much — uncountable",
          },
          {
            en: "There are \\a lot of\\ students.",
            tr: "Çok öğrenci var.",
            note: "A lot of — her iki tür",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "11-mc-1",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Do you have any questions?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok vaktimiz yok.",
        "Herhangi bir sorunuz var mı?",
        "Çok öğrenci var.",
        "Biraz elmam var.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Herhangi bir sorunuz var mı?**",
      speakText: "Do you have any questions?",
    },
    {
      id: "11-mc-2",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There isn\'t _____ milk.** ("Hiç süt yok.")',
      options: ["many", "any", "some"],
      correctIndex: 1,
      explanation: "Doğru cevap **any**: There isn't any milk. (Any — olumsuz)",
      speakText: "There isn't any milk.",
    },
    {
      id: "11-mc-3",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There are _____ students.** ("Çok öğrenci var.")',
      options: ["a lot of", "an lot of"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **a lot of**: There are a lot of students. (A lot of — her iki tür)",
      speakText: "There are a lot of students.",
    },
    {
      id: "11-mc-4",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"We don\'t have much time." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok kitabı var.",
        "Herhangi bir sorunuz var mı?",
        "Çok vaktimiz yok.",
        "Çok öğrenci var.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çok vaktimiz yok.**",
      speakText: "We don't have much time.",
    },
    {
      id: "11-mc-5",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She has _____ books.** ("Çok kitabı var.")',
      options: ["many", "much"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **many**: She has many books. (Many — countable)",
      speakText: "She has many books.",
    },
    {
      id: "11-mc-6",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"There are a lot of students." ifadesinin Türkçesi hangisidir?',
      options: [
        "Biraz elmam var.",
        "Çok vaktimiz yok.",
        "Çok öğrenci var.",
        "Hiç süt yok.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çok öğrenci var.**",
      speakText: "There are a lot of students.",
    },
    {
      id: "11-mc-7",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Çok kitabı var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has much books.",
        "She has many books.",
        "There isn't any milk.",
        "We don't have much time.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She has many books.** (Many — countable)",
    },
    {
      id: "11-mc-8",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Çok öğrenci var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There are an lot of students.",
        "There isn't any milk.",
        "I have some apples.",
        "There are a lot of students.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **There are a lot of students.** (A lot of — her iki tür)",
    },
    {
      id: "11-mc-9",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"She has many books." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok kitabı var.",
        "Herhangi bir sorunuz var mı?",
        "Biraz elmam var.",
        "Hiç süt yok.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Çok kitabı var.**",
      speakText: "She has many books.",
    },
    {
      id: "11-mc-10",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"I have some apples." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok kitabı var.",
        "Herhangi bir sorunuz var mı?",
        "Çok öğrenci var.",
        "Biraz elmam var.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Biraz elmam var.**",
      speakText: "I have some apples.",
    },
    {
      id: "11-mc-11",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"There isn\'t any milk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok öğrenci var.",
        "Çok kitabı var.",
        "Hiç süt yok.",
        "Çok vaktimiz yok.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hiç süt yok.**",
      speakText: "There isn't any milk.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "11-fb-1",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **There are _____ students.** ("Çok öğrenci var.")',
      answer: "a lot of",
      acceptedAnswers: ["a lot of"],
      explanation:
        "Doğru cevap **a lot of**: There are a lot of students. (A lot of — her iki tür)",
      speakText: "There are a lot of students.",
    },
    {
      id: "11-fb-2",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We don\'t have _____ time.** ("Çok vaktimiz yok.")',
      answer: "much",
      acceptedAnswers: ["much"],
      explanation:
        "Doğru cevap **much**: We don't have much time. (Much — uncountable)",
      speakText: "We don't have much time.",
    },
    {
      id: "11-fb-3",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She has _____ books.** ("Çok kitabı var.")',
      answer: "many",
      acceptedAnswers: ["many"],
      explanation:
        "Doğru cevap **many**: She has many books. (Many — countable)",
      speakText: "She has many books.",
    },
    {
      id: "11-fb-4",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **There isn\'t _____ milk.** ("Hiç süt yok.")',
      answer: "any",
      acceptedAnswers: ["any"],
      explanation: "Doğru cevap **any**: There isn't any milk. (Any — olumsuz)",
      speakText: "There isn't any milk.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "11-tf-1",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"We don\'t have many time." cümlesi ("Çok vaktimiz yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **many** yerine **much** gelmeli: We don't have much time.",
    },
    {
      id: "11-tf-2",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"There are a lot of students." cümlesi ("Çok öğrenci var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There are a lot of students.** (A lot of — her iki tür)",
      speakText: "There are a lot of students.",
    },
    {
      id: "11-tf-3",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"Do you have any questions?" cümlesi ("Herhangi bir sorunuz var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Do you have any questions?** (Any — soru)",
      speakText: "Do you have any questions?",
    },
    {
      id: "11-tf-4",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"There are an lot of students." cümlesi ("Çok öğrenci var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **an lot of** yerine **a lot of** gelmeli: There are a lot of students.",
    },
    {
      id: "11-tf-5",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"We don\'t have much time." cümlesi ("Çok vaktimiz yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We don't have much time.** (Much — uncountable)",
      speakText: "We don't have much time.",
    },
    {
      id: "11-tf-6",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"She has many books." cümlesi ("Çok kitabı var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She has many books.** (Many — countable)",
      speakText: "She has many books.",
    },
    {
      id: "11-tf-7",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"There isn\'t some milk." cümlesi ("Hiç süt yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **some** yerine **any** gelmeli: There isn't any milk.",
    },
    {
      id: "11-tf-8",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"She has much books." cümlesi ("Çok kitabı var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **much** yerine **many** gelmeli: She has many books.",
    },
  ],
  exercisesMatching: [
    {
      id: "11-match-1",
      subtopicId: "11-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
      ],
    },
    {
      id: "11-match-2",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
      ],
    },
    {
      id: "11-match-3",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
      ],
    },
    {
      id: "11-match-4",
      subtopicId: "11-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
      ],
    },
    {
      id: "11-match-5",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
      ],
    },
    {
      id: "11-match-6",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
      ],
    },
    {
      id: "11-match-7",
      subtopicId: "11-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
      ],
    },
    {
      id: "11-match-8",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
      ],
    },
    {
      id: "11-match-9",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
      ],
    },
    {
      id: "11-match-10",
      subtopicId: "11-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
      ],
    },
    {
      id: "11-match-11",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
      ],
    },
    {
      id: "11-match-12",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
      ],
    },
    {
      id: "11-match-13",
      subtopicId: "11-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There are a lot of students.",
          right: "Çok öğrenci var.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
      ],
    },
    {
      id: "11-match-14",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "We don't have much time.",
          right: "Çok vaktimiz yok.",
        },
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
      ],
    },
    {
      id: "11-match-15",
      subtopicId: "11-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Do you have any questions?",
          right: "Herhangi bir sorunuz var mı?",
        },
        {
          left: "I have some apples.",
          right: "Biraz elmam var.",
        },
        {
          left: "She has many books.",
          right: "Çok kitabı var.",
        },
        {
          left: "There isn't any milk.",
          right: "Hiç süt yok.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "11-cw-1",
      subtopicId: "11-1",
      type: "crossword",
      rows: 4,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She has _____ books. ("Çok kitabı var.")',
          answer: "MANY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'We don\'t have _____ time. ("Çok vaktimiz yok.")',
          answer: "MUCH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I have _____ apples. ("Biraz elmam var.")',
          answer: "SOME",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'There isn\'t _____ milk. ("Hiç süt yok.")',
          answer: "ANY",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "11-listen-1",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "There are a lot of students.",
      answer: "There are a lot of students.",
      acceptedAnswers: [
        "There are a lot of students.",
        "There are a lot of students",
      ],
      explanation:
        'Duyulan cümle: **There are a lot of students.** ("Çok öğrenci var.")',
    },
    {
      id: "11-listen-2",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We don't have much time.",
      answer: "We don't have much time.",
      acceptedAnswers: [
        "We don't have much time.",
        "We don't have much time",
        "We do not have much time.",
        "We do not have much time",
      ],
      explanation:
        'Duyulan cümle: **We don\'t have much time.** ("Çok vaktimiz yok.")',
    },
    {
      id: "11-listen-3",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Do you have any questions?",
      answer: "Do you have any questions?",
      acceptedAnswers: [
        "Do you have any questions?",
        "Do you have any questions",
        "Do you've any questions?",
        "Do you've any questions",
      ],
      explanation:
        'Duyulan cümle: **Do you have any questions?** ("Herhangi bir sorunuz var mı?")',
    },
    {
      id: "11-listen-4",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "There isn't any milk.",
      answer: "There isn't any milk.",
      acceptedAnswers: [
        "There isn't any milk.",
        "There isn't any milk",
        "There is not any milk.",
        "There is not any milk",
      ],
      explanation: 'Duyulan cümle: **There isn\'t any milk.** ("Hiç süt yok.")',
    },
  ],
  test: [
    {
      id: "test-11-mc-1",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Çok vaktimiz yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has many books.",
        "Do you have any questions?",
        "We don't have many time.",
        "We don't have much time.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **We don't have much time.** (Much — uncountable)",
    },
    {
      id: "test-11-mc-2",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Hiç süt yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There isn't many milk.",
        "There isn't some milk.",
        "I have some apples.",
        "There isn't any milk.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **There isn't any milk.** (Any — olumsuz)",
    },
    {
      id: "test-11-mc-3",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We don\'t have _____ time.** ("Çok vaktimiz yok.")',
      options: ["many", "much"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **much**: We don't have much time. (Much — uncountable)",
      speakText: "We don't have much time.",
    },
    {
      id: "test-11-mc-4",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I have _____ apples.** ("Biraz elmam var.")',
      options: ["any", "some", "much"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **some**: I have some apples. (Some — olumlu, sayılabilen)",
      speakText: "I have some apples.",
    },
    {
      id: "test-11-mc-5",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Biraz elmam var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have some apples.",
        "I have any apples.",
        "There isn't any milk.",
        "I have much apples.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I have some apples.** (Some — olumlu, sayılabilen)",
    },
    {
      id: "test-11-fb-1",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Do you have _____ questions?** ("Herhangi bir sorunuz var mı?")',
      answer: "any",
      acceptedAnswers: ["any"],
      explanation:
        "Doğru cevap **any**: Do you have any questions? (Any — soru)",
      speakText: "Do you have any questions?",
    },
    {
      id: "test-11-fb-2",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I have _____ apples.** ("Biraz elmam var.")',
      answer: "some",
      acceptedAnswers: ["some"],
      explanation:
        "Doğru cevap **some**: I have some apples. (Some — olumlu, sayılabilen)",
      speakText: "I have some apples.",
    },
    {
      id: "test-11-tf-1",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"I have any apples." cümlesi ("Biraz elmam var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **any** yerine **some** gelmeli: I have some apples.",
    },
    {
      id: "test-11-tf-2",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"There isn\'t any milk." cümlesi ("Hiç süt yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **There isn't any milk.** (Any — olumsuz)",
      speakText: "There isn't any milk.",
    },
    {
      id: "test-11-tf-3",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"I have some apples." cümlesi ("Biraz elmam var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I have some apples.** (Some — olumlu, sayılabilen)",
      speakText: "I have some apples.",
    },
    {
      id: "test-11-listen-1",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have some apples.",
      answer: "I have some apples.",
      acceptedAnswers: [
        "I have some apples.",
        "I have some apples",
        "I've some apples.",
        "I've some apples",
      ],
      explanation:
        'Duyulan cümle: **I have some apples.** ("Biraz elmam var.")',
    },
    {
      id: "test-11-listen-2",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She has many books.",
      answer: "She has many books.",
      acceptedAnswers: ["She has many books.", "She has many books"],
      explanation: 'Duyulan cümle: **She has many books.** ("Çok kitabı var.")',
    },
  ],
};
