import type { TopicContent } from "@/data/grammar/types";

export const topicContent204: TopicContent = {
  topicId: "204",
  level: "C2",
  title: "İleri Deyimsel Dil Yapıları",
  titleEng: "Advanced Idiomatic Language Structures",
  titleEx: "Idioms, Fixed Expressions",
  intro:
    "Deyimler, anlamı kelimelerinin toplamından çıkmayan kalıplardır: **\\spill the beans\\** «baklayı ağzından çıkarmak», **\\once in a blue moon\\** «kırk yılda bir» demektir. Kelimeleri çoğunlukla değiştirilemez; **\\spill the peas\\** kimseye bir şey anlatmaz. Birçoğu gündelik dile aittir ve resmî metinde sırıtabilir. Anlam kadar, hangi ortamda ve ne sıklıkla kullanıldıklarını bilmek de gerekir.",
  testIntro:
    "Bu test, **İleri Deyimsel Dil Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "204-1",
        title: "İleri Deyimsel Dil Yapıları",
        titleEn: "Advanced Idiomatic Language Structures",
        paragraphs: [
          "**İleri Deyimsel Dil Yapıları** **\\Idioms\\**, **\\Fixed Expressions\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Idioms\\**, birinde **\\Fixed Expressions\\** farkını hissettir.",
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
            en: "\\Idioms\\ rarely translate word for word.",
            tr: "Deyimler nadiren kelime kelime çevrilir.",
            note: "Idioms",
          },
          {
            en: "Learn \\idioms\\ in whole phrases.",
            tr: "Deyimleri bütün ifade olarak öğren.",
            note: "Idioms",
          },
          {
            en: "\\Fixed expressions\\ behave like single words.",
            tr: "Sabit ifadeler tek sözcük gibi davranır.",
            note: "Fixed Expressions",
          },
          {
            en: "By and large is a fixed expression.",
            tr: "By and large sabit bir ifadedir.",
            note: "Fixed Expressions",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "204-mc-1",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi hangisidir?',
      options: [
        "Deyimler nadiren kelime kelime çevrilir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimleri bütün ifade olarak öğren.",
        "By and large sabit bir ifadedir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Deyimleri bütün ifade olarak öğren.**",
      speakText: "Learn idioms in whole phrases.",
    },
    {
      id: "204-mc-2",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"By and large is a fixed expression." ifadesinin Türkçesi hangisidir?',
      options: [
        "By and large sabit bir ifadedir.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Deyimleri bütün ifade olarak öğren.",
        "Sabit ifadeler tek sözcük gibi davranır.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **By and large sabit bir ifadedir.**",
      speakText: "By and large is a fixed expression.",
    },
    {
      id: "204-mc-3",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By and large _____ a fixed expression.** ("By and large sabit bir ifadedir.")',
      options: ["am", "be", "is", "are"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is**: By and large is a fixed expression. (Fixed Expressions)",
      speakText: "By and large is a fixed expression.",
    },
    {
      id: "204-mc-4",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi hangisidir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "By and large sabit bir ifadedir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Sabit ifadeler tek sözcük gibi davranır.**",
      speakText: "Fixed expressions behave like single words.",
    },
    {
      id: "204-mc-5",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"By and large sabit bir ifadedir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By and large am a fixed expression.",
        "By and large is a fixed expression.",
        "Fixed expressions behave like single words.",
        "By and large are a fixed expression.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **By and large is a fixed expression.** (Fixed Expressions)",
    },
    {
      id: "204-mc-6",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sabit ifadeler tek sözcük gibi davranır.",
        "By and large sabit bir ifadedir.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Deyimleri bütün ifade olarak öğren.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Deyimler nadiren kelime kelime çevrilir.**",
      speakText: "Idioms rarely translate word for word.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "204-fb-1",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (fix) behave like single words.** ("Sabit ifadeler tek sözcük gibi davranır.")',
      answer: "Fixed expressions",
      acceptedAnswers: ["Fixed expressions"],
      explanation:
        "Doğru cevap **Fixed expressions**: Fixed expressions behave like single words. (Fixed Expressions)",
      speakText: "Fixed expressions behave like single words.",
    },
    {
      id: "204-fb-2",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ rarely translate word for word.** ("Deyimler nadiren kelime kelime çevrilir.")',
      answer: "Idioms",
      acceptedAnswers: ["Idioms"],
      explanation:
        "Doğru cevap **Idioms**: Idioms rarely translate word for word. (Idioms)",
      speakText: "Idioms rarely translate word for word.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "204-tf-1",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"By and large is a fixed expression." cümlesi ("By and large sabit bir ifadedir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By and large is a fixed expression.** (Fixed Expressions)",
      speakText: "By and large is a fixed expression.",
    },
    {
      id: "204-tf-2",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." cümlesi ("Deyimler nadiren kelime kelime çevrilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Idioms rarely translate word for word.** (Idioms)",
      speakText: "Idioms rarely translate word for word.",
    },
    {
      id: "204-tf-3",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." cümlesi ("Deyimleri bütün ifade olarak öğren.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Learn idioms in whole phrases.** (Idioms)",
      speakText: "Learn idioms in whole phrases.",
    },
    {
      id: "204-tf-4",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"By and large am a fixed expression." cümlesi ("By and large sabit bir ifadedir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: By and large is a fixed expression.",
    },
  ],
  exercisesMatching: [
    {
      id: "204-match-1",
      subtopicId: "204-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "204-listen-1",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation:
        'Duyulan cümle: **Idioms rarely translate word for word.** ("Deyimler nadiren kelime kelime çevrilir.")',
    },
    {
      id: "204-listen-2",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Learn idioms in whole phrases.",
      answer: "Learn idioms in whole phrases.",
      acceptedAnswers: [
        "Learn idioms in whole phrases.",
        "Learn idioms in whole phrases",
      ],
      explanation:
        'Duyulan cümle: **Learn idioms in whole phrases.** ("Deyimleri bütün ifade olarak öğren.")',
    },
  ],
  test: [
    {
      id: "test-204-mc-1",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ behave like single words.** ("Sabit ifadeler tek sözcük gibi davranır.")',
      options: ["Fixing expressions", "Fix expressions", "Fixed expressions"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Fixed expressions**: Fixed expressions behave like single words. (Fixed Expressions)",
      speakText: "Fixed expressions behave like single words.",
    },
    {
      id: "test-204-mc-2",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Sabit ifadeler tek sözcük gibi davranır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Fixed expressions behave like single words.",
        "Fixing expressions behave like single words.",
        "Fix expressions behave like single words.",
        "By and large is a fixed expression.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Fixed expressions behave like single words.** (Fixed Expressions)",
    },
    {
      id: "test-204-fb-1",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By and large _____ (be) a fixed expression.** ("By and large sabit bir ifadedir.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: By and large is a fixed expression. (Fixed Expressions)",
      speakText: "By and large is a fixed expression.",
    },
    {
      id: "test-204-fb-2",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Learn _____ in whole phrases.** ("Deyimleri bütün ifade olarak öğren.")',
      answer: "idioms",
      acceptedAnswers: ["idioms"],
      explanation:
        "Doğru cevap **idioms**: Learn idioms in whole phrases. (Idioms)",
      speakText: "Learn idioms in whole phrases.",
    },
    {
      id: "test-204-tf-1",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." cümlesi ("Sabit ifadeler tek sözcük gibi davranır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Fixed expressions behave like single words.** (Fixed Expressions)",
      speakText: "Fixed expressions behave like single words.",
    },
    {
      id: "test-204-tf-2",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixing expressions behave like single words." cümlesi ("Sabit ifadeler tek sözcük gibi davranır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Fixing expressions** yerine **Fixed expressions** gelmeli: Fixed expressions behave like single words.",
    },
    {
      id: "test-204-listen-1",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "By and large is a fixed expression.",
      answer: "By and large is a fixed expression.",
      acceptedAnswers: [
        "By and large is a fixed expression.",
        "By and large is a fixed expression",
      ],
      explanation:
        'Duyulan cümle: **By and large is a fixed expression.** ("By and large sabit bir ifadedir.")',
    },
    {
      id: "test-204-listen-2",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Fixed expressions behave like single words.",
      answer: "Fixed expressions behave like single words.",
      acceptedAnswers: [
        "Fixed expressions behave like single words.",
        "Fixed expressions behave like single words",
      ],
      explanation:
        'Duyulan cümle: **Fixed expressions behave like single words.** ("Sabit ifadeler tek sözcük gibi davranır.")',
    },
  ],
};
