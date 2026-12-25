import type { TopicContent } from "@/data/grammar/types";

export const topicContent12: TopicContent = {
  topicId: "12",
  level: "A1",
  title: "Yer Edatları",
  titleEng: "Prepositions of Place",
  titleEx: "In, On, At, Under, Behind, Between, Next To",
  intro:
    "Yer edatları bir kişinin ya da nesnenin nerede olduğunu gösterir. Türkçede bu işi çoğunlukla **-de / -da** eki yapar; İngilizcede ise ismin önüne ayrı bir kelime gelir. **\\In\\** bir şeyin içini, **\\on\\** yüzeyini, **\\at\\** belirli bir noktayı anlatır: **\\in the box\\**, **\\on the table\\**, **\\at the door\\**. **\\Under\\** altında, **\\behind\\** arkasında, **\\between\\** iki şeyin arasında, **\\next to\\** ise yanında demektir.",
  testIntro:
    "Bu test, **Yer Edatları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "12-1",
        title: "Yer Edatları",
        titleEn: "Prepositions of Place",
        paragraphs: [
          "Yer edatları bir kişinin veya nesnenin **başka bir şeye göre nerede** olduğunu gösterir. Türkçede çoğu zaman **-de / -da** yeterlidir; İngilizcede ise **\\in\\**, **\\on\\**, **\\at\\** gibi kelimeler farklı «içinde–üstünde–noktada» ayrımını zorunlu kılar.",
          "**\\In\\** kapalı veya sınırlı alan / büyük yer: **\\in the box\\**, **\\in the kitchen\\**, **\\in Istanbul\\**. **\\On\\** yüzey teması: **\\on the table\\**, **\\on the wall\\**. **\\At\\** belirli bir nokta veya adres: **\\at the door\\**, **\\at school\\**, **\\at 25 Main Street\\**.",
          "**\\Under\\** altında, **\\behind\\** arkasında, **\\between\\** ikisinin arasında (**\\between\\** + iki isim veya **\\and\\**), **\\next to\\** bitişiğinde yer alır. Bu edatlar **\\to be\\** veya **\\there is\\** ile sık kurulur: **\\The keys are on the desk.\\**",
          "Önce nesneyi hayal et, sonra ilişkiyi sor: içeride mi, üstünde mi, tam nokta mı? Karttaki her cümleyi kendi odanı tarif ederek değiştir; **\\The bed is next to the window.\\** gibi.",
        ],
        examplesTitle: "Yer edatları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The cat is \\in\\ the box.",
            tr: "Kedi kutunun içinde.",
            note: "in — içinde",
          },
          {
            en: "The book is \\on\\ the table.",
            tr: "Kitap masanın üstünde.",
            note: "on — üstünde",
          },
          {
            en: "We meet \\at\\ the station.",
            tr: "İstasyonda buluşuyoruz.",
            note: "at — nokta",
          },
          {
            en: "The shoes are \\under\\ the bed.",
            tr: "Ayakkabılar yatağın altında.",
            note: "under",
          },
          {
            en: "The park is \\behind\\ the school.",
            tr: "Park okulun arkasında.",
            note: "behind",
          },
          {
            en: "The shop is \\between\\ the bank and the café.",
            tr: "Dükkan banka ile kafe arasında.",
            note: "between",
          },
          {
            en: "She sits \\next to\\ me.",
            tr: "Benim yanında oturuyor.",
            note: "next to",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "12-mc-1",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt: '"She sits next to me." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kitap masanın üstünde.",
        "Park okulun arkasında.",
        "Dükkan banka ile kafe arasında.",
        "Benim yanında oturuyor.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Benim yanında oturuyor.**",
      speakText: "She sits next to me.",
    },
    {
      id: "12-mc-2",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt: '"The cat is in the box." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dükkan banka ile kafe arasında.",
        "Benim yanında oturuyor.",
        "Kedi kutunun içinde.",
        "Kitap masanın üstünde.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kedi kutunun içinde.**",
      speakText: "The cat is in the box.",
    },
    {
      id: "12-mc-3",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt: '"The book is on the table." ifadesinin Türkçesi hangisidir?',
      options: [
        "Benim yanında oturuyor.",
        "Park okulun arkasında.",
        "Kitap masanın üstünde.",
        "İstasyonda buluşuyoruz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kitap masanın üstünde.**",
      speakText: "The book is on the table.",
    },
    {
      id: "12-mc-4",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The cat is _____ the box.** ("Kedi kutunun içinde.")',
      options: ["on", "at", "in"],
      correctIndex: 2,
      explanation: "Doğru cevap **in**: The cat is in the box. (in — içinde)",
      speakText: "The cat is in the box.",
    },
    {
      id: "12-mc-5",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        '"The shop is between the bank and the café." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ayakkabılar yatağın altında.",
        "İstasyonda buluşuyoruz.",
        "Benim yanında oturuyor.",
        "Dükkan banka ile kafe arasında.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Dükkan banka ile kafe arasında.**",
      speakText: "The shop is between the bank and the café.",
    },
    {
      id: "12-mc-6",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt: '"We meet at the station." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ayakkabılar yatağın altında.",
        "Park okulun arkasında.",
        "Kedi kutunun içinde.",
        "İstasyonda buluşuyoruz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İstasyonda buluşuyoruz.**",
      speakText: "We meet at the station.",
    },
    {
      id: "12-mc-7",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt: '"Kedi kutunun içinde." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The cat is in the box.",
        "The cat is on the box.",
        "The cat is at the box.",
        "The shoes are under the bed.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **The cat is in the box.** (in — içinde)",
    },
    {
      id: "12-mc-8",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        '"The park is behind the school." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ayakkabılar yatağın altında.",
        "Kitap masanın üstünde.",
        "Park okulun arkasında.",
        "Dükkan banka ile kafe arasında.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Park okulun arkasında.**",
      speakText: "The park is behind the school.",
    },
    {
      id: "12-mc-9",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt: '"The shoes are under the bed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ayakkabılar yatağın altında.",
        "İstasyonda buluşuyoruz.",
        "Kitap masanın üstünde.",
        "Kedi kutunun içinde.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ayakkabılar yatağın altında.**",
      speakText: "The shoes are under the bed.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "12-fb-1",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The book is _____ the table.** ("Kitap masanın üstünde.")',
      answer: "on",
      acceptedAnswers: ["on"],
      explanation:
        "Doğru cevap **on**: The book is on the table. (on — üstünde)",
      speakText: "The book is on the table.",
    },
    {
      id: "12-fb-2",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The cat is _____ the box.** ("Kedi kutunun içinde.")',
      answer: "in",
      acceptedAnswers: ["in"],
      explanation: "Doğru cevap **in**: The cat is in the box. (in — içinde)",
      speakText: "The cat is in the box.",
    },
    {
      id: "12-fb-3",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The shop is _____ the bank and the café.** ("Dükkan banka ile kafe arasında.")',
      answer: "between",
      acceptedAnswers: ["between"],
      explanation:
        "Doğru cevap **between**: The shop is between the bank and the café. (between)",
      speakText: "The shop is between the bank and the café.",
    },
    {
      id: "12-fb-4",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The shoes are _____ the bed.** ("Ayakkabılar yatağın altında.")',
      answer: "under",
      acceptedAnswers: ["under"],
      explanation:
        "Doğru cevap **under**: The shoes are under the bed. (under)",
      speakText: "The shoes are under the bed.",
    },
    {
      id: "12-fb-5",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We meet _____ the station.** ("İstasyonda buluşuyoruz.")',
      answer: "at",
      acceptedAnswers: ["at"],
      explanation: "Doğru cevap **at**: We meet at the station. (at — nokta)",
      speakText: "We meet at the station.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "12-tf-1",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The book is on the table." cümlesi ("Kitap masanın üstünde.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The book is on the table.** (on — üstünde)",
      speakText: "The book is on the table.",
    },
    {
      id: "12-tf-2",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"We meet in the station." cümlesi ("İstasyonda buluşuyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **in** yerine **at** gelmeli: We meet at the station.",
    },
    {
      id: "12-tf-3",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The book is in the table." cümlesi ("Kitap masanın üstünde.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **in** yerine **on** gelmeli: The book is on the table.",
    },
    {
      id: "12-tf-4",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The cat is on the box." cümlesi ("Kedi kutunun içinde.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **on** yerine **in** gelmeli: The cat is in the box.",
    },
    {
      id: "12-tf-5",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The shop is between the bank and the café." cümlesi ("Dükkan banka ile kafe arasında.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The shop is between the bank and the café.** (between)",
      speakText: "The shop is between the bank and the café.",
    },
    {
      id: "12-tf-6",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The shoes are under the bed." cümlesi ("Ayakkabılar yatağın altında.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The shoes are under the bed.** (under)",
      speakText: "The shoes are under the bed.",
    },
    {
      id: "12-tf-7",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"We meet at the station." cümlesi ("İstasyonda buluşuyoruz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We meet at the station.** (at — nokta)",
      speakText: "We meet at the station.",
    },
  ],
  exercisesMatching: [
    {
      id: "12-match-1",
      subtopicId: "12-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
      ],
    },
    {
      id: "12-match-2",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
      ],
    },
    {
      id: "12-match-3",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
      ],
    },
    {
      id: "12-match-4",
      subtopicId: "12-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
      ],
    },
    {
      id: "12-match-5",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
      ],
    },
    {
      id: "12-match-6",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
      ],
    },
    {
      id: "12-match-7",
      subtopicId: "12-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
      ],
    },
    {
      id: "12-match-8",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
      ],
    },
    {
      id: "12-match-9",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
      ],
    },
    {
      id: "12-match-10",
      subtopicId: "12-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
      ],
    },
    {
      id: "12-match-11",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
      ],
    },
    {
      id: "12-match-12",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
      ],
    },
    {
      id: "12-match-13",
      subtopicId: "12-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
      ],
    },
    {
      id: "12-match-14",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The shop is between the bank and the café.",
          right: "Dükkan banka ile kafe arasında.",
        },
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The shoes are under the bed.",
          right: "Ayakkabılar yatağın altında.",
        },
        {
          left: "She sits next to me.",
          right: "Benim yanında oturuyor.",
        },
      ],
    },
    {
      id: "12-match-15",
      subtopicId: "12-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The park is behind the school.",
          right: "Park okulun arkasında.",
        },
        {
          left: "The cat is in the box.",
          right: "Kedi kutunun içinde.",
        },
        {
          left: "The book is on the table.",
          right: "Kitap masanın üstünde.",
        },
        {
          left: "We meet at the station.",
          right: "İstasyonda buluşuyoruz.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "12-cw-1",
      subtopicId: "12-1",
      type: "crossword",
      rows: 6,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The book is _____ the table. ("Kitap masanın üstünde.")',
          answer: "ON",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'The cat is _____ the box. ("Kedi kutunun içinde.")',
          answer: "IN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The park is _____ the school. ("Park okulun arkasında.")',
          answer: "BEHIND",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The shoes are _____ the bed. ("Ayakkabılar yatağın altında.")',
          answer: "UNDER",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'The shop is _____ the bank and the café. ("Dükkan banka ile kafe arasında.")',
          answer: "BETWEEN",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'We meet _____ the station. ("İstasyonda buluşuyoruz.")',
          answer: "AT",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "12-listen-1",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The book is on the table.",
      answer: "The book is on the table.",
      acceptedAnswers: [
        "The book is on the table.",
        "The book is on the table",
      ],
      explanation:
        'Duyulan cümle: **The book is on the table.** ("Kitap masanın üstünde.")',
    },
    {
      id: "12-listen-2",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The shop is between the bank and the café.",
      answer: "The shop is between the bank and the café.",
      acceptedAnswers: [
        "The shop is between the bank and the café.",
        "The shop is between the bank and the café",
      ],
      explanation:
        'Duyulan cümle: **The shop is between the bank and the café.** ("Dükkan banka ile kafe arasında.")',
    },
    {
      id: "12-listen-3",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The cat is in the box.",
      answer: "The cat is in the box.",
      acceptedAnswers: ["The cat is in the box.", "The cat is in the box"],
      explanation:
        'Duyulan cümle: **The cat is in the box.** ("Kedi kutunun içinde.")',
    },
    {
      id: "12-listen-4",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The shoes are under the bed.",
      answer: "The shoes are under the bed.",
      acceptedAnswers: [
        "The shoes are under the bed.",
        "The shoes are under the bed",
      ],
      explanation:
        'Duyulan cümle: **The shoes are under the bed.** ("Ayakkabılar yatağın altında.")',
    },
    {
      id: "12-listen-5",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She sits next to me.",
      answer: "She sits next to me.",
      acceptedAnswers: ["She sits next to me.", "She sits next to me"],
      explanation:
        'Duyulan cümle: **She sits next to me.** ("Benim yanında oturuyor.")',
    },
  ],
  test: [
    {
      id: "test-12-mc-1",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        '"İstasyonda buluşuyoruz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We meet at the station.",
        "She sits next to me.",
        "We meet in the station.",
        "We meet on the station.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We meet at the station.** (at — nokta)",
    },
    {
      id: "test-12-mc-2",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The book is _____ the table.** ("Kitap masanın üstünde.")',
      options: ["in", "on", "at"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **on**: The book is on the table. (on — üstünde)",
      speakText: "The book is on the table.",
    },
    {
      id: "test-12-mc-3",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We meet _____ the station.** ("İstasyonda buluşuyoruz.")',
      options: ["at", "in", "on"],
      correctIndex: 0,
      explanation: "Doğru cevap **at**: We meet at the station. (at — nokta)",
      speakText: "We meet at the station.",
    },
    {
      id: "test-12-mc-4",
      subtopicId: "12-1",
      type: "multiple_choice",
      prompt:
        '"Kitap masanın üstünde." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The book is at the table.",
        "The book is in the table.",
        "The park is behind the school.",
        "The book is on the table.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **The book is on the table.** (on — üstünde)",
    },
    {
      id: "test-12-fb-1",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The park is _____ the school.** ("Park okulun arkasında.")',
      answer: "behind",
      acceptedAnswers: ["behind"],
      explanation:
        "Doğru cevap **behind**: The park is behind the school. (behind)",
      speakText: "The park is behind the school.",
    },
    {
      id: "test-12-fb-2",
      subtopicId: "12-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She sits _____ me.** ("Benim yanında oturuyor.")',
      answer: "next to",
      acceptedAnswers: ["next to"],
      explanation: "Doğru cevap **next to**: She sits next to me. (next to)",
      speakText: "She sits next to me.",
    },
    {
      id: "test-12-tf-1",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"She sits next to me." cümlesi ("Benim yanında oturuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She sits next to me.** (next to)",
      speakText: "She sits next to me.",
    },
    {
      id: "test-12-tf-2",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The park is behind the school." cümlesi ("Park okulun arkasında.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The park is behind the school.** (behind)",
      speakText: "The park is behind the school.",
    },
    {
      id: "test-12-tf-3",
      subtopicId: "12-1",
      type: "true_false",
      prompt:
        '"The cat is in the box." cümlesi ("Kedi kutunun içinde.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The cat is in the box.** (in — içinde)",
      speakText: "The cat is in the box.",
    },
    {
      id: "test-12-listen-1",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We meet at the station.",
      answer: "We meet at the station.",
      acceptedAnswers: ["We meet at the station.", "We meet at the station"],
      explanation:
        'Duyulan cümle: **We meet at the station.** ("İstasyonda buluşuyoruz.")',
    },
    {
      id: "test-12-listen-2",
      subtopicId: "12-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The park is behind the school.",
      answer: "The park is behind the school.",
      acceptedAnswers: [
        "The park is behind the school.",
        "The park is behind the school",
      ],
      explanation:
        'Duyulan cümle: **The park is behind the school.** ("Park okulun arkasında.")',
    },
  ],
};
