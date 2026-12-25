import type { TopicContent } from "@/data/grammar/types";

export const topicContent8: TopicContent = {
  topicId: "8",
  level: "A1",
  title: "Sahiplik Bildirme",
  titleEng: "Possession",
  titleEx: "Have got / Has got",
  intro:
    "**\\Have got\\** ve **\\has got\\**, «bende var, sahibim» demenin özellikle İngiliz İngilizcesinde yaygın yoludur. Eşya, aile üyesi ve fiziksel özellik anlatırken kullanılır: **\\I have got a brother.\\**, **\\She has got blue eyes.\\** **\\He / she / it\\** ile **\\has got\\**, diğer öznelerle **\\have got\\** gelir. Olumsuzda **\\haven't got / hasn't got\\** kullanılır, soruda ise **\\have / has\\** başa geçer: **\\Have you got a pen?\\**",
  testIntro:
    "Bu test, **Sahiplik Bildirme** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **19 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (6) ve **Dinleme** (3). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "8-1",
        title: "Sahiplik Bildirme",
        titleEn: "Possession",
        paragraphs: [
          "**\\Have got\\** ve **\\has got\\** yapısı özellikle **İngiliz İngilizcesinde** sahiplik ve **yanında bir şeyin bulunması** anlamını verir. Türkçedeki **…ım var / …ları var** veya **bir … var** ifadelerine yakındır. Amerikan İngilizcesinde aynı anlam çoğu zaman yalnızca **\\have\\** ile de kurulur.",
          "Olumlu cümle: **özne + have/has got + isim**. **\\I\\**, **\\we\\**, **\\they\\** ile **\\have got\\**; **\\he\\**, **\\she\\**, **\\it\\** ile **\\has got\\**. **\\I have got a dog.\\** = Bir köpeğim var. **\\She has got long hair.\\** = Uzun saçları var. Burada **\\got\\** fiilin parçasıdır; ayrı «almak» anlamına gelmez.",
          "Olumsuzda **\\not\\** **\\have\\** / **\\has\\** ile birleşir: **\\haven't got\\**, **\\hasn't got\\**. **\\I haven't got a car.\\** — Arabam yok. Soruda **\\have\\** veya **\\has\\** öznenin önüne gelir: **\\Have you got a sister?\\**, **\\Has he got a brother?\\**",
          "Kısa cevaplarda tamamlayıcıyı tekrar etmezsin. **\\Have they got a garden? — Yes, they have. / No, they haven't.\\** Olumlu kısa cevapta **\\got\\** kullanılmaz; yalnızca **\\have\\** veya **\\has\\** yeterlidir. Karttaki olumlu, olumsuz ve soru satırlarını tek bir mini diyalogda birleştirerek çalış.",
        ],
        examplesTitle: "Olumlu, olumsuz ve soru",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\have got\\ a dog.",
            tr: "Bir köpeğim var.",
            note: "I → have got",
          },
          {
            en: "We \\have got\\ a small flat.",
            tr: "Küçük bir dairemiz var.",
            note: "We → have got",
          },
          {
            en: "They \\have got\\ two children.",
            tr: "İki çocukları var.",
            note: "They → have got",
          },
          {
            en: "He \\has got\\ a new phone.",
            tr: "Yeni bir telefonu var.",
            note: "He → has got",
          },
          {
            en: "She \\has got\\ long hair.",
            tr: "Uzun saçları var.",
            note: "She → has got",
          },
          {
            en: "It \\has got\\ four wheels.",
            tr: "Dört tekerleği var.",
            note: "It → has got",
          },
          {
            en: "I \\haven't got\\ a car.",
            tr: "Arabam yok.",
            note: "have not got = haven't got",
          },
          {
            en: "She \\hasn't got\\ a laptop.",
            tr: "Dizüstü bilgisayarı yok.",
            note: "has not got = hasn't got",
          },
          {
            en: "\\Have\\ you got a sister?",
            tr: "Kız kardeşin var mı?",
            note: "Yes, I have.",
            note2: "Evet, var.",
          },
          {
            en: "\\Has\\ he got a brother?",
            tr: "Erkek kardeşi var mı?",
            note: "Yes, he has.",
            note2: "Evet, var.",
          },
          {
            en: "\\Have\\ they got a garden?",
            tr: "Bahçeleri var mı?",
            note: "No, they haven't.",
            note2: "Hayır, yok.",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "8-mc-1",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ a new phone.** ("Yeni bir telefonu var.")',
      options: ["has getted", "has get", "has getting", "has got"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **has got**: He has got a new phone. (He → has got)",
      speakText: "He has got a new phone.",
    },
    {
      id: "8-mc-2",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        '"Dizüstü bilgisayarı yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She hasn't got a laptop.",
        "They have got two children.",
        "She hasn't get a laptop.",
        "She hasn't getting a laptop.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She hasn't got a laptop.** (has not got = hasn't got)",
    },
    {
      id: "8-mc-3",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ long hair.** ("Uzun saçları var.")',
      options: ["has got", "has get", "has getting", "has getted"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **has got**: She has got long hair. (She → has got)",
      speakText: "She has got long hair.",
    },
    {
      id: "8-mc-4",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"I haven\'t got a car." ifadesinin Türkçesi hangisidir?',
      options: [
        "Uzun saçları var.",
        "Kız kardeşin var mı?",
        "Bahçeleri var mı?",
        "Arabam yok.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Arabam yok.**",
      speakText: "I haven't got a car.",
    },
    {
      id: "8-mc-5",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ he got a brother?** ("Erkek kardeşi var mı?")',
      options: ["Have", "Has", "Having", "Is"],
      correctIndex: 1,
      explanation: "Doğru cevap **Has**: Has he got a brother? (Yes, he has.)",
      speakText: "Has he got a brother?",
    },
    {
      id: "8-mc-6",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ four wheels.** ("Dört tekerleği var.")',
      options: ["has get", "has got", "has getting", "has getted"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **has got**: It has got four wheels. (It → has got)",
      speakText: "It has got four wheels.",
    },
    {
      id: "8-mc-7",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ a small flat.** ("Küçük bir dairemiz var.")',
      options: ["have got", "have getting", "have get", "have getted"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **have got**: We have got a small flat. (We → have got)",
      speakText: "We have got a small flat.",
    },
    {
      id: "8-mc-8",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Dört tekerleği var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It has get four wheels.",
        "Has he got a brother?",
        "It has got four wheels.",
        "It has getting four wheels.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **It has got four wheels.** (It → has got)",
    },
    {
      id: "8-mc-9",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"We have got a small flat." ifadesinin Türkçesi hangisidir?',
      options: [
        "Küçük bir dairemiz var.",
        "Uzun saçları var.",
        "İki çocukları var.",
        "Dört tekerleği var.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Küçük bir dairemiz var.**",
      speakText: "We have got a small flat.",
    },
    {
      id: "8-mc-10",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"She has got long hair." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bir telefonu var.",
        "Uzun saçları var.",
        "Erkek kardeşi var mı?",
        "Bir köpeğim var.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Uzun saçları var.**",
      speakText: "She has got long hair.",
    },
    {
      id: "8-mc-11",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Uzun saçları var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Have you got a sister?",
        "She has got long hair.",
        "She has get long hair.",
        "She has getting long hair.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She has got long hair.** (She → has got)",
    },
    {
      id: "8-mc-12",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Bahçeleri var mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having they got a garden?",
        "Have they got a garden?",
        "Has they got a garden?",
        "She hasn't got a laptop.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Have they got a garden?** (No, they haven't.)",
    },
    {
      id: "8-mc-13",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Have they got a garden?" ifadesinin Türkçesi hangisidir?',
      options: ["Dizüstü bilgisayarı yok.", "Bahçeleri var mı?", "Arabam yok."],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bahçeleri var mı?**",
      speakText: "Have they got a garden?",
    },
    {
      id: "8-mc-14",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"He has got a new phone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Uzun saçları var.",
        "Erkek kardeşi var mı?",
        "Arabam yok.",
        "Yeni bir telefonu var.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yeni bir telefonu var.**",
      speakText: "He has got a new phone.",
    },
    {
      id: "8-mc-15",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        '"Küçük bir dairemiz var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We have get a small flat.",
        "It has got four wheels.",
        "We have got a small flat.",
        "We have getting a small flat.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **We have got a small flat.** (We → have got)",
    },
    {
      id: "8-mc-16",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Has he got a brother?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Dizüstü bilgisayarı yok.",
        "Küçük bir dairemiz var.",
        "İki çocukları var.",
        "Erkek kardeşi var mı?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Erkek kardeşi var mı?**",
      speakText: "Has he got a brother?",
    },
    {
      id: "8-mc-17",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Bir köpeğim var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She hasn't got a laptop.",
        "I have got a dog.",
        "I have get a dog.",
        "I have getting a dog.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **I have got a dog.** (I → have got)",
    },
    {
      id: "8-mc-18",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        '"Erkek kardeşi var mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Has he got a brother?",
        "Having he got a brother?",
        "Have he got a brother?",
        "We have got a small flat.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Has he got a brother?** (Yes, he has.)",
    },
    {
      id: "8-mc-19",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **I _____ a car.** ("Arabam yok.")',
      options: [
        "haven't getted",
        "haven't get",
        "haven't getting",
        "haven't got",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **haven't got**: I haven't got a car. (have not got = haven't got)",
      speakText: "I haven't got a car.",
    },
    {
      id: "8-mc-20",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ a laptop.** ("Dizüstü bilgisayarı yok.")',
      options: ["hasn't get", "hasn't getting", "hasn't got", "hasn't getted"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **hasn't got**: She hasn't got a laptop. (has not got = hasn't got)",
      speakText: "She hasn't got a laptop.",
    },
    {
      id: "8-mc-21",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"I have got a dog." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dizüstü bilgisayarı yok.",
        "Bir köpeğim var.",
        "Erkek kardeşi var mı?",
        "İki çocukları var.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Bir köpeğim var.**",
      speakText: "I have got a dog.",
    },
    {
      id: "8-mc-22",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"It has got four wheels." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dört tekerleği var.",
        "Bir köpeğim var.",
        "İki çocukları var.",
        "Erkek kardeşi var mı?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Dört tekerleği var.**",
      speakText: "It has got four wheels.",
    },
    {
      id: "8-mc-23",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"They have got two children." ifadesinin Türkçesi hangisidir?',
      options: [
        "Arabam yok.",
        "İki çocukları var.",
        "Erkek kardeşi var mı?",
        "Bir köpeğim var.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İki çocukları var.**",
      speakText: "They have got two children.",
    },
    {
      id: "8-mc-24",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Arabam yok." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I haven't get a car.",
        "I haven't got a car.",
        "I haven't getting a car.",
        "We have got a small flat.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I haven't got a car.** (have not got = haven't got)",
    },
    {
      id: "8-mc-25",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"She hasn\'t got a laptop." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bir köpeğim var.",
        "Dört tekerleği var.",
        "Dizüstü bilgisayarı yok.",
        "Erkek kardeşi var mı?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Dizüstü bilgisayarı yok.**",
      speakText: "She hasn't got a laptop.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "8-fb-1",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ (get) a dog.** ("Bir köpeğim var.")',
      answer: "have got",
      acceptedAnswers: ["have got"],
      explanation: "Doğru cevap **have got**: I have got a dog. (I → have got)",
      speakText: "I have got a dog.",
    },
    {
      id: "8-fb-2",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ they got a garden?** ("Bahçeleri var mı?")',
      answer: "Have",
      acceptedAnswers: ["Have"],
      explanation:
        "Doğru cevap **Have**: Have they got a garden? (No, they haven't.)",
      speakText: "Have they got a garden?",
    },
    {
      id: "8-fb-3",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ (get) four wheels.** ("Dört tekerleği var.")',
      answer: "has got",
      acceptedAnswers: ["has got"],
      explanation:
        "Doğru cevap **has got**: It has got four wheels. (It → has got)",
      speakText: "It has got four wheels.",
    },
    {
      id: "8-fb-4",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ he got a brother?** ("Erkek kardeşi var mı?")',
      answer: "Has",
      acceptedAnswers: ["Has"],
      explanation: "Doğru cevap **Has**: Has he got a brother? (Yes, he has.)",
      speakText: "Has he got a brother?",
    },
    {
      id: "8-fb-5",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **I _____ (get) a car.** ("Arabam yok.")',
      answer: "haven't got",
      acceptedAnswers: ["haven't got", "have not got"],
      explanation:
        "Doğru cevap **haven't got**: I haven't got a car. (have not got = haven't got)",
      speakText: "I haven't got a car.",
    },
    {
      id: "8-fb-6",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (get) a new phone.** ("Yeni bir telefonu var.")',
      answer: "has got",
      acceptedAnswers: ["has got"],
      explanation:
        "Doğru cevap **has got**: He has got a new phone. (He → has got)",
      speakText: "He has got a new phone.",
    },
    {
      id: "8-fb-7",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you got a sister?** ("Kız kardeşin var mı?")',
      answer: "Have",
      acceptedAnswers: ["Have"],
      explanation:
        "Doğru cevap **Have**: Have you got a sister? (Yes, I have.)",
      speakText: "Have you got a sister?",
    },
    {
      id: "8-fb-8",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (get) two children.** ("İki çocukları var.")',
      answer: "have got",
      acceptedAnswers: ["have got"],
      explanation:
        "Doğru cevap **have got**: They have got two children. (They → have got)",
      speakText: "They have got two children.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "8-tf-1",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"I haven\'t got a car." cümlesi ("Arabam yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I haven't got a car.** (have not got = haven't got)",
      speakText: "I haven't got a car.",
    },
    {
      id: "8-tf-2",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"I have get a dog." cümlesi ("Bir köpeğim var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have get** yerine **have got** gelmeli: I have got a dog.",
    },
    {
      id: "8-tf-3",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"Have you got a sister?" cümlesi ("Kız kardeşin var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Have you got a sister?** (Yes, I have.)",
      speakText: "Have you got a sister?",
    },
    {
      id: "8-tf-4",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"She has get long hair." cümlesi ("Uzun saçları var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has get** yerine **has got** gelmeli: She has got long hair.",
    },
    {
      id: "8-tf-5",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"Has they got a garden?" cümlesi ("Bahçeleri var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Has** yerine **Have** gelmeli: Have they got a garden?",
    },
    {
      id: "8-tf-6",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"She hasn\'t got a laptop." cümlesi ("Dizüstü bilgisayarı yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She hasn't got a laptop.** (has not got = hasn't got)",
      speakText: "She hasn't got a laptop.",
    },
    {
      id: "8-tf-7",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"I haven\'t get a car." cümlesi ("Arabam yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **haven't get** yerine **haven't got** gelmeli: I haven't got a car.",
    },
    {
      id: "8-tf-8",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"Have they got a garden?" cümlesi ("Bahçeleri var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Have they got a garden?** (No, they haven't.)",
      speakText: "Have they got a garden?",
    },
    {
      id: "8-tf-9",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"Has he got a brother?" cümlesi ("Erkek kardeşi var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Has he got a brother?** (Yes, he has.)",
      speakText: "Has he got a brother?",
    },
    {
      id: "8-tf-10",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"Has you got a sister?" cümlesi ("Kız kardeşin var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Has** yerine **Have** gelmeli: Have you got a sister?",
    },
    {
      id: "8-tf-11",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"Have he got a brother?" cümlesi ("Erkek kardeşi var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Have** yerine **Has** gelmeli: Has he got a brother?",
    },
    {
      id: "8-tf-12",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"He has get a new phone." cümlesi ("Yeni bir telefonu var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has get** yerine **has got** gelmeli: He has got a new phone.",
    },
    {
      id: "8-tf-13",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"She has got long hair." cümlesi ("Uzun saçları var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She has got long hair.** (She → has got)",
      speakText: "She has got long hair.",
    },
    {
      id: "8-tf-14",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"I have got a dog." cümlesi ("Bir köpeğim var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have got a dog.** (I → have got)",
      speakText: "I have got a dog.",
    },
    {
      id: "8-tf-15",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"She hasn\'t get a laptop." cümlesi ("Dizüstü bilgisayarı yok.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hasn't get** yerine **hasn't got** gelmeli: She hasn't got a laptop.",
    },
    {
      id: "8-tf-16",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"They have get two children." cümlesi ("İki çocukları var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have get** yerine **have got** gelmeli: They have got two children.",
    },
  ],
  exercisesMatching: [
    {
      id: "8-match-1",
      subtopicId: "8-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "I have got a dog.",
          right: "Bir köpeğim var.",
        },
        {
          left: "It has got four wheels.",
          right: "Dört tekerleği var.",
        },
        {
          left: "We have got a small flat.",
          right: "Küçük bir dairemiz var.",
        },
      ],
    },
    {
      id: "8-match-2",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "Have they got a garden?",
          right: "Bahçeleri var mı?",
        },
        {
          left: "Has he got a brother?",
          right: "Erkek kardeşi var mı?",
        },
        {
          left: "I haven't got a car.",
          right: "Arabam yok.",
        },
      ],
    },
    {
      id: "8-match-3",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I haven't got a car.",
          right: "Arabam yok.",
        },
        {
          left: "She hasn't got a laptop.",
          right: "Dizüstü bilgisayarı yok.",
        },
        {
          left: "Has he got a brother?",
          right: "Erkek kardeşi var mı?",
        },
        {
          left: "Have they got a garden?",
          right: "Bahçeleri var mı?",
        },
      ],
    },
    {
      id: "8-match-4",
      subtopicId: "8-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "We have got a small flat.",
          right: "Küçük bir dairemiz var.",
        },
        {
          left: "I have got a dog.",
          right: "Bir köpeğim var.",
        },
        {
          left: "He has got a new phone.",
          right: "Yeni bir telefonu var.",
        },
      ],
    },
    {
      id: "8-match-5",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They have got two children.",
          right: "İki çocukları var.",
        },
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "I haven't got a car.",
          right: "Arabam yok.",
        },
        {
          left: "She hasn't got a laptop.",
          right: "Dizüstü bilgisayarı yok.",
        },
      ],
    },
    {
      id: "8-match-6",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Have you got a sister?",
          right: "Kız kardeşin var mı?",
        },
        {
          left: "Has he got a brother?",
          right: "Erkek kardeşi var mı?",
        },
        {
          left: "Have they got a garden?",
          right: "Bahçeleri var mı?",
        },
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
      ],
    },
    {
      id: "8-match-7",
      subtopicId: "8-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He has got a new phone.",
          right: "Yeni bir telefonu var.",
        },
        {
          left: "Have they got a garden?",
          right: "Bahçeleri var mı?",
        },
        {
          left: "They have got two children.",
          right: "İki çocukları var.",
        },
        {
          left: "Has he got a brother?",
          right: "Erkek kardeşi var mı?",
        },
      ],
    },
    {
      id: "8-match-8",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "He has got a new phone.",
          right: "Yeni bir telefonu var.",
        },
        {
          left: "Have they got a garden?",
          right: "Bahçeleri var mı?",
        },
        {
          left: "They have got two children.",
          right: "İki çocukları var.",
        },
      ],
    },
    {
      id: "8-match-9",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He has got a new phone.",
          right: "Yeni bir telefonu var.",
        },
        {
          left: "Have you got a sister?",
          right: "Kız kardeşin var mı?",
        },
        {
          left: "It has got four wheels.",
          right: "Dört tekerleği var.",
        },
        {
          left: "I haven't got a car.",
          right: "Arabam yok.",
        },
      ],
    },
    {
      id: "8-match-10",
      subtopicId: "8-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have you got a sister?",
          right: "Kız kardeşin var mı?",
        },
        {
          left: "I haven't got a car.",
          right: "Arabam yok.",
        },
        {
          left: "They have got two children.",
          right: "İki çocukları var.",
        },
        {
          left: "He has got a new phone.",
          right: "Yeni bir telefonu var.",
        },
      ],
    },
    {
      id: "8-match-11",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It has got four wheels.",
          right: "Dört tekerleği var.",
        },
        {
          left: "She hasn't got a laptop.",
          right: "Dizüstü bilgisayarı yok.",
        },
        {
          left: "Has he got a brother?",
          right: "Erkek kardeşi var mı?",
        },
        {
          left: "Have they got a garden?",
          right: "Bahçeleri var mı?",
        },
      ],
    },
    {
      id: "8-match-12",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They have got two children.",
          right: "İki çocukları var.",
        },
        {
          left: "It has got four wheels.",
          right: "Dört tekerleği var.",
        },
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "I have got a dog.",
          right: "Bir köpeğim var.",
        },
      ],
    },
    {
      id: "8-match-13",
      subtopicId: "8-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We have got a small flat.",
          right: "Küçük bir dairemiz var.",
        },
        {
          left: "He has got a new phone.",
          right: "Yeni bir telefonu var.",
        },
        {
          left: "Has he got a brother?",
          right: "Erkek kardeşi var mı?",
        },
        {
          left: "I haven't got a car.",
          right: "Arabam yok.",
        },
      ],
    },
    {
      id: "8-match-14",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She hasn't got a laptop.",
          right: "Dizüstü bilgisayarı yok.",
        },
        {
          left: "Have you got a sister?",
          right: "Kız kardeşin var mı?",
        },
        {
          left: "She has got long hair.",
          right: "Uzun saçları var.",
        },
        {
          left: "It has got four wheels.",
          right: "Dört tekerleği var.",
        },
      ],
    },
    {
      id: "8-match-15",
      subtopicId: "8-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She hasn't got a laptop.",
          right: "Dizüstü bilgisayarı yok.",
        },
        {
          left: "It has got four wheels.",
          right: "Dört tekerleği var.",
        },
        {
          left: "We have got a small flat.",
          right: "Küçük bir dairemiz var.",
        },
        {
          left: "I have got a dog.",
          right: "Bir köpeğim var.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "8-listen-1",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Have they got a garden?",
      answer: "Have they got a garden?",
      acceptedAnswers: ["Have they got a garden?", "Have they got a garden"],
      explanation:
        'Duyulan cümle: **Have they got a garden?** ("Bahçeleri var mı?")',
    },
    {
      id: "8-listen-2",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have got a dog.",
      answer: "I have got a dog.",
      acceptedAnswers: [
        "I have got a dog.",
        "I have got a dog",
        "I've got a dog.",
        "I've got a dog",
      ],
      explanation: 'Duyulan cümle: **I have got a dog.** ("Bir köpeğim var.")',
    },
    {
      id: "8-listen-3",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He has got a new phone.",
      answer: "He has got a new phone.",
      acceptedAnswers: ["He has got a new phone.", "He has got a new phone"],
      explanation:
        'Duyulan cümle: **He has got a new phone.** ("Yeni bir telefonu var.")',
    },
    {
      id: "8-listen-4",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Have you got a sister?",
      answer: "Have you got a sister?",
      acceptedAnswers: ["Have you got a sister?", "Have you got a sister"],
      explanation:
        'Duyulan cümle: **Have you got a sister?** ("Kız kardeşin var mı?")',
    },
    {
      id: "8-listen-5",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "We have got a small flat.",
      answer: "We have got a small flat.",
      acceptedAnswers: [
        "We have got a small flat.",
        "We have got a small flat",
        "We've got a small flat.",
        "We've got a small flat",
      ],
      explanation:
        'Duyulan cümle: **We have got a small flat.** ("Küçük bir dairemiz var.")',
    },
    {
      id: "8-listen-6",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Has he got a brother?",
      answer: "Has he got a brother?",
      acceptedAnswers: ["Has he got a brother?", "Has he got a brother"],
      explanation:
        'Duyulan cümle: **Has he got a brother?** ("Erkek kardeşi var mı?")',
    },
    {
      id: "8-listen-7",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "It has got four wheels.",
      answer: "It has got four wheels.",
      acceptedAnswers: ["It has got four wheels.", "It has got four wheels"],
      explanation:
        'Duyulan cümle: **It has got four wheels.** ("Dört tekerleği var.")',
    },
    {
      id: "8-listen-8",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They have got two children.",
      answer: "They have got two children.",
      acceptedAnswers: [
        "They have got two children.",
        "They have got two children",
        "They've got two children.",
        "They've got two children",
      ],
      explanation:
        'Duyulan cümle: **They have got two children.** ("İki çocukları var.")',
    },
  ],
  test: [
    {
      id: "test-8-mc-1",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"İki çocukları var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They have getting two children.",
        "He has got a new phone.",
        "They have get two children.",
        "They have got two children.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **They have got two children.** (They → have got)",
    },
    {
      id: "test-8-mc-2",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ a dog.** ("Bir köpeğim var.")',
      options: ["have got", "have get", "have getted", "have getting"],
      correctIndex: 0,
      explanation: "Doğru cevap **have got**: I have got a dog. (I → have got)",
      speakText: "I have got a dog.",
    },
    {
      id: "test-8-mc-3",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ two children.** ("İki çocukları var.")',
      options: ["have getted", "have got", "have get", "have getting"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **have got**: They have got two children. (They → have got)",
      speakText: "They have got two children.",
    },
    {
      id: "test-8-mc-4",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir telefonu var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He has got a new phone.",
        "He has get a new phone.",
        "He has getting a new phone.",
        "It has got four wheels.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He has got a new phone.** (He → has got)",
    },
    {
      id: "test-8-mc-5",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt: '"Kız kardeşin var mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Having you got a sister?",
        "We have got a small flat.",
        "Has you got a sister?",
        "Have you got a sister?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Have you got a sister?** (Yes, I have.)",
    },
    {
      id: "test-8-mc-6",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you got a sister?** ("Kız kardeşin var mı?")',
      options: ["Having", "Is", "Has", "Have"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **Have**: Have you got a sister? (Yes, I have.)",
      speakText: "Have you got a sister?",
    },
    {
      id: "test-8-mc-7",
      subtopicId: "8-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ they got a garden?** ("Bahçeleri var mı?")',
      options: ["Having", "Has", "Have", "Is"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Have**: Have they got a garden? (No, they haven't.)",
      speakText: "Have they got a garden?",
    },
    {
      id: "test-8-fb-1",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (get) long hair.** ("Uzun saçları var.")',
      answer: "has got",
      acceptedAnswers: ["has got"],
      explanation:
        "Doğru cevap **has got**: She has got long hair. (She → has got)",
      speakText: "She has got long hair.",
    },
    {
      id: "test-8-fb-2",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (get) a small flat.** ("Küçük bir dairemiz var.")',
      answer: "have got",
      acceptedAnswers: ["have got"],
      explanation:
        "Doğru cevap **have got**: We have got a small flat. (We → have got)",
      speakText: "We have got a small flat.",
    },
    {
      id: "test-8-fb-3",
      subtopicId: "8-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (get) a laptop.** ("Dizüstü bilgisayarı yok.")',
      answer: "hasn't got",
      acceptedAnswers: ["hasn't got", "has not got"],
      explanation:
        "Doğru cevap **hasn't got**: She hasn't got a laptop. (has not got = hasn't got)",
      speakText: "She hasn't got a laptop.",
    },
    {
      id: "test-8-tf-1",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"He has got a new phone." cümlesi ("Yeni bir telefonu var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He has got a new phone.** (He → has got)",
      speakText: "He has got a new phone.",
    },
    {
      id: "test-8-tf-2",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"It has got four wheels." cümlesi ("Dört tekerleği var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It has got four wheels.** (It → has got)",
      speakText: "It has got four wheels.",
    },
    {
      id: "test-8-tf-3",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"We have got a small flat." cümlesi ("Küçük bir dairemiz var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We have got a small flat.** (We → have got)",
      speakText: "We have got a small flat.",
    },
    {
      id: "test-8-tf-4",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"It has get four wheels." cümlesi ("Dört tekerleği var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has get** yerine **has got** gelmeli: It has got four wheels.",
    },
    {
      id: "test-8-tf-5",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"We have get a small flat." cümlesi ("Küçük bir dairemiz var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have get** yerine **have got** gelmeli: We have got a small flat.",
    },
    {
      id: "test-8-tf-6",
      subtopicId: "8-1",
      type: "true_false",
      prompt:
        '"They have got two children." cümlesi ("İki çocukları var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They have got two children.** (They → have got)",
      speakText: "They have got two children.",
    },
    {
      id: "test-8-listen-1",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She has got long hair.",
      answer: "She has got long hair.",
      acceptedAnswers: ["She has got long hair.", "She has got long hair"],
      explanation:
        'Duyulan cümle: **She has got long hair.** ("Uzun saçları var.")',
    },
    {
      id: "test-8-listen-2",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She hasn't got a laptop.",
      answer: "She hasn't got a laptop.",
      acceptedAnswers: [
        "She hasn't got a laptop.",
        "She hasn't got a laptop",
        "She has not got a laptop.",
        "She has not got a laptop",
      ],
      explanation:
        'Duyulan cümle: **She hasn\'t got a laptop.** ("Dizüstü bilgisayarı yok.")',
    },
    {
      id: "test-8-listen-3",
      subtopicId: "8-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I haven't got a car.",
      answer: "I haven't got a car.",
      acceptedAnswers: [
        "I haven't got a car.",
        "I haven't got a car",
        "I have not got a car.",
        "I have not got a car",
        "I've not got a car.",
        "I've not got a car",
      ],
      explanation: 'Duyulan cümle: **I haven\'t got a car.** ("Arabam yok.")',
    },
  ],
};
