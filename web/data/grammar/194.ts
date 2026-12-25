import type { TopicContent } from "@/data/grammar/types";

export const topicContent194: TopicContent = {
  topicId: "194",
  level: "C2",
  title: "İsimleştirme ve Fiilleştirme",
  titleEng: "Advanced Nominalisation and Verbalisation",
  titleEx: "Nominalisation, Verbalisation",
  intro:
    "Aynı fikir isimle de fiille de anlatılabilir ve bu seçim metnin karakterini belirler. **\\The implementation of the plan\\** mesafeli ve resmîdir; **\\We implemented the plan\\** canlı ve doğrudandır. İngilizcede isimler de kolayca fiile dönüşür: **\\to email\\**, **\\to google\\**, **\\to chair a meeting\\**. Akademik yazı isimlere yaslanır, etkili anlatım ise eylemi fiile geri verir.",
  testIntro:
    "Bu test, **İsimleştirme ve Fiilleştirme** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "194-1",
        title: "İsimleştirme ve Fiilleştirme",
        titleEn: "Advanced Nominalisation and Verbalisation",
        paragraphs: [
          "**İsimleştirme ve Fiilleştirme** **\\Nominalisation\\**, **\\Verbalisation\\** fiil köklerini isim yaparak cümleyi yoğunlaştırır.",
          "**\\-tion\\**, **\\-ment\\**, **\\-ness\\** yaygın eklerdir. **\\Verb To Noun\\** akademik özetlerde fiil sayısını düşürür.",
          "**\\Nominalisation\\** ve **\\Abstract Nouns\\** metni daha nesnel gösterir; özne–yüklem dengesini izle.",
          "Bir fiil cümlesini **\\Nominalisation\\** ile isim ağırlıklı cümleye dönüştür.",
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
            en: "\\Nominalisation\\ makes paragraphs denser but more formal.",
            tr: "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
            note: "Nominalisation",
          },
          {
            en: "Prefer \\nominalisation\\ in abstracts, not in dialogue.",
            tr: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
            note: "Nominalisation",
          },
          {
            en: "\\Verbalisation\\ turns nouns back into verbs for clarity.",
            tr: "Fiilleştirme netlik için isimleri fiile çevirir.",
            note: "Verbalisation",
          },
          {
            en: "Use \\verbalisation\\ when agents must be visible.",
            tr: "Öznenin görünmesi gerektiğinde fiilleştirme kullan.",
            note: "Verbalisation",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "194-mc-1",
      subtopicId: "194-1",
      type: "multiple_choice",
      prompt:
        '"Prefer nominalisation in abstracts, not in dialogue." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öznenin görünmesi gerektiğinde fiilleştirme kullan.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "Fiilleştirme netlik için isimleri fiile çevirir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Özetlerde isimleştirmeyi tercih et, diyalogda değil.**",
      speakText: "Prefer nominalisation in abstracts, not in dialogue.",
    },
    {
      id: "194-mc-2",
      subtopicId: "194-1",
      type: "multiple_choice",
      prompt:
        '"Use verbalisation when agents must be visible." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öznenin görünmesi gerektiğinde fiilleştirme kullan.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "Fiilleştirme netlik için isimleri fiile çevirir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Öznenin görünmesi gerektiğinde fiilleştirme kullan.**",
      speakText: "Use verbalisation when agents must be visible.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "194-fb-1",
      subtopicId: "194-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Prefer _____ in abstracts, not in dialogue.** ("Özetlerde isimleştirmeyi tercih et, diyalogda değil.")',
      answer: "nominalisation",
      acceptedAnswers: ["nominalisation"],
      explanation:
        "Doğru cevap **nominalisation**: Prefer nominalisation in abstracts, not in dialogue. (Nominalisation)",
      speakText: "Prefer nominalisation in abstracts, not in dialogue.",
    },
    {
      id: "194-fb-2",
      subtopicId: "194-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ turns nouns back into verbs for clarity.** ("Fiilleştirme netlik için isimleri fiile çevirir.")',
      answer: "Verbalisation",
      acceptedAnswers: ["Verbalisation"],
      explanation:
        "Doğru cevap **Verbalisation**: Verbalisation turns nouns back into verbs for clarity. (Verbalisation)",
      speakText: "Verbalisation turns nouns back into verbs for clarity.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "194-tf-1",
      subtopicId: "194-1",
      type: "true_false",
      prompt:
        '"Verbalisation turns nouns back into verbs for clarity." cümlesi ("Fiilleştirme netlik için isimleri fiile çevirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Verbalisation turns nouns back into verbs for clarity.** (Verbalisation)",
      speakText: "Verbalisation turns nouns back into verbs for clarity.",
    },
    {
      id: "194-tf-2",
      subtopicId: "194-1",
      type: "true_false",
      prompt:
        '"Prefer nominalisation in abstracts, not in dialogue." cümlesi ("Özetlerde isimleştirmeyi tercih et, diyalogda değil.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Prefer nominalisation in abstracts, not in dialogue.** (Nominalisation)",
      speakText: "Prefer nominalisation in abstracts, not in dialogue.",
    },
  ],
  exercisesMatching: [
    {
      id: "194-match-1",
      subtopicId: "194-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Use verbalisation when agents must be visible.",
          right: "Öznenin görünmesi gerektiğinde fiilleştirme kullan.",
        },
        {
          left: "Verbalisation turns nouns back into verbs for clarity.",
          right: "Fiilleştirme netlik için isimleri fiile çevirir.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "194-listen-1",
      subtopicId: "194-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Use verbalisation when agents must be visible.",
      answer: "Use verbalisation when agents must be visible.",
      acceptedAnswers: [
        "Use verbalisation when agents must be visible.",
        "Use verbalisation when agents must be visible",
      ],
      explanation:
        'Duyulan cümle: **Use verbalisation when agents must be visible.** ("Öznenin görünmesi gerektiğinde fiilleştirme kullan.")',
    },
    {
      id: "194-listen-2",
      subtopicId: "194-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Nominalisation makes paragraphs denser but more formal.",
      answer: "Nominalisation makes paragraphs denser but more formal.",
      acceptedAnswers: [
        "Nominalisation makes paragraphs denser but more formal.",
        "Nominalisation makes paragraphs denser but more formal",
      ],
      explanation:
        'Duyulan cümle: **Nominalisation makes paragraphs denser but more formal.** ("İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.")',
    },
  ],
  test: [
    {
      id: "test-194-mc-1",
      subtopicId: "194-1",
      type: "multiple_choice",
      prompt:
        '"Verbalisation turns nouns back into verbs for clarity." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öznenin görünmesi gerektiğinde fiilleştirme kullan.",
        "Fiilleştirme netlik için isimleri fiile çevirir.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Fiilleştirme netlik için isimleri fiile çevirir.**",
      speakText: "Verbalisation turns nouns back into verbs for clarity.",
    },
    {
      id: "test-194-mc-2",
      subtopicId: "194-1",
      type: "multiple_choice",
      prompt:
        '"Nominalisation makes paragraphs denser but more formal." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öznenin görünmesi gerektiğinde fiilleştirme kullan.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "Fiilleştirme netlik için isimleri fiile çevirir.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.**",
      speakText: "Nominalisation makes paragraphs denser but more formal.",
    },
    {
      id: "test-194-fb-1",
      subtopicId: "194-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Use _____ when agents must be visible.** ("Öznenin görünmesi gerektiğinde fiilleştirme kullan.")',
      answer: "verbalisation",
      acceptedAnswers: ["verbalisation"],
      explanation:
        "Doğru cevap **verbalisation**: Use verbalisation when agents must be visible. (Verbalisation)",
      speakText: "Use verbalisation when agents must be visible.",
    },
    {
      id: "test-194-fb-2",
      subtopicId: "194-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ makes paragraphs denser but more formal.** ("İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.")',
      answer: "Nominalisation",
      acceptedAnswers: ["Nominalisation"],
      explanation:
        "Doğru cevap **Nominalisation**: Nominalisation makes paragraphs denser but more formal. (Nominalisation)",
      speakText: "Nominalisation makes paragraphs denser but more formal.",
    },
    {
      id: "test-194-tf-1",
      subtopicId: "194-1",
      type: "true_false",
      prompt:
        '"Nominalisation makes paragraphs denser but more formal." cümlesi ("İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Nominalisation makes paragraphs denser but more formal.** (Nominalisation)",
      speakText: "Nominalisation makes paragraphs denser but more formal.",
    },
    {
      id: "test-194-tf-2",
      subtopicId: "194-1",
      type: "true_false",
      prompt:
        '"Use verbalisation when agents must be visible." cümlesi ("Öznenin görünmesi gerektiğinde fiilleştirme kullan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Use verbalisation when agents must be visible.** (Verbalisation)",
      speakText: "Use verbalisation when agents must be visible.",
    },
    {
      id: "test-194-listen-1",
      subtopicId: "194-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Verbalisation turns nouns back into verbs for clarity.",
      answer: "Verbalisation turns nouns back into verbs for clarity.",
      acceptedAnswers: [
        "Verbalisation turns nouns back into verbs for clarity.",
        "Verbalisation turns nouns back into verbs for clarity",
      ],
      explanation:
        'Duyulan cümle: **Verbalisation turns nouns back into verbs for clarity.** ("Fiilleştirme netlik için isimleri fiile çevirir.")',
    },
    {
      id: "test-194-listen-2",
      subtopicId: "194-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Prefer nominalisation in abstracts, not in dialogue.",
      answer: "Prefer nominalisation in abstracts, not in dialogue.",
      acceptedAnswers: [
        "Prefer nominalisation in abstracts, not in dialogue.",
        "Prefer nominalisation in abstracts not in dialogue.",
        "Prefer nominalisation in abstracts, not in dialogue",
      ],
      explanation:
        'Duyulan cümle: **Prefer nominalisation in abstracts, not in dialogue.** ("Özetlerde isimleştirmeyi tercih et, diyalogda değil.")',
    },
  ],
};
