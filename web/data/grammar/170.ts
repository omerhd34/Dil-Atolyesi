import type { TopicContent } from "@/data/grammar/types";

export const topicContent170: TopicContent = {
  topicId: "170",
  level: "C1",
  title: "İleri İsimleştirme",
  titleEng: "Advanced Nominalisation",
  titleEx: "Nominalisation, Abstract Nouns, Density",
  intro:
    "İleri isimleştirme, bütün bir olayı tek bir isim öbeğine sığdırır: **\\The government reduced taxes, and people were surprised\\** yerine **\\The reduction in taxes surprised people\\** yazılır. Soyut isimler neden–sonuç zincirlerini kolaylaştırır ve metni yoğunlaştırır. Fazlası ise cümleyi ağırlaştırır, kimin ne yaptığını gizler. İyi akademik yazı, isimlerle fiiller arasında denge kurar.",
  testIntro:
    "Bu test, **İleri İsimleştirme** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "170-1",
        title: "İleri İsimleştirme",
        titleEn: "Advanced Nominalisation",
        paragraphs: [
          "**İleri İsimleştirme** **\\Nominalisation\\**, **\\Abstract Nouns\\**, **\\Density\\** fiil köklerini isim yaparak cümleyi yoğunlaştırır.",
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
            en: "\\Abstract nouns\\ like freedom resist easy pictures.",
            tr: "Özgürlük gibi soyut isimler kolay resmedilmez.",
            note: "Abstract Nouns",
          },
          {
            en: "Too many \\abstract nouns\\ can hide the real agent.",
            tr: "Fazla soyut isim gerçek özneyi gizleyebilir.",
            note: "Abstract Nouns",
          },
          {
            en: "Lexical \\density\\ rises when verbs become nouns.",
            tr: "Fiiller isimleşince sözcük yoğunluğu artar.",
            note: "Density",
          },
          {
            en: "Edit for \\density\\: keep one idea per sentence.",
            tr: "Yoğunluk için düzenle: cümle başına tek fikir.",
            note: "Density",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "170-mc-1",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        '"Too many abstract nouns can hide the real agent." ifadesinin Türkçesi hangisidir?',
      options: [
        "Özgürlük gibi soyut isimler kolay resmedilmez.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "Fazla soyut isim gerçek özneyi gizleyebilir.",
        "Fiiller isimleşince sözcük yoğunluğu artar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Fazla soyut isim gerçek özneyi gizleyebilir.**",
      speakText: "Too many abstract nouns can hide the real agent.",
    },
    {
      id: "170-mc-2",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        '"Edit for density: keep one idea per sentence." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiiller isimleşince sözcük yoğunluğu artar.",
        "Yoğunluk için düzenle: cümle başına tek fikir.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        "Fazla soyut isim gerçek özneyi gizleyebilir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Yoğunluk için düzenle: cümle başına tek fikir.**",
      speakText: "Edit for density: keep one idea per sentence.",
    },
    {
      id: "170-mc-3",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        '"Prefer nominalisation in abstracts, not in dialogue." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiiller isimleşince sözcük yoğunluğu artar.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        "Özgürlük gibi soyut isimler kolay resmedilmez.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Özetlerde isimleştirmeyi tercih et, diyalogda değil.**",
      speakText: "Prefer nominalisation in abstracts, not in dialogue.",
    },
    {
      id: "170-mc-4",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        '"Nominalisation makes paragraphs denser but more formal." ifadesinin Türkçesi hangisidir?',
      options: [
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "Fazla soyut isim gerçek özneyi gizleyebilir.",
        "Fiiller isimleşince sözcük yoğunluğu artar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.**",
      speakText: "Nominalisation makes paragraphs denser but more formal.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "170-fb-1",
      subtopicId: "170-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Edit for _____: keep one idea per sentence.** ("Yoğunluk için düzenle: cümle başına tek fikir.")',
      answer: "density",
      acceptedAnswers: ["density"],
      explanation:
        "Doğru cevap **density**: Edit for density: keep one idea per sentence. (Density)",
      speakText: "Edit for density: keep one idea per sentence.",
    },
    {
      id: "170-fb-2",
      subtopicId: "170-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Too many _____ can hide the real agent.** ("Fazla soyut isim gerçek özneyi gizleyebilir.")',
      answer: "abstract nouns",
      acceptedAnswers: ["abstract nouns"],
      explanation:
        "Doğru cevap **abstract nouns**: Too many abstract nouns can hide the real agent. (Abstract Nouns)",
      speakText: "Too many abstract nouns can hide the real agent.",
    },
    {
      id: "170-fb-3",
      subtopicId: "170-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Lexical _____ rises when verbs become nouns.** ("Fiiller isimleşince sözcük yoğunluğu artar.")',
      answer: "density",
      acceptedAnswers: ["density"],
      explanation:
        "Doğru cevap **density**: Lexical density rises when verbs become nouns. (Density)",
      speakText: "Lexical density rises when verbs become nouns.",
    },
    {
      id: "170-fb-4",
      subtopicId: "170-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Prefer _____ in abstracts, not in dialogue.** ("Özetlerde isimleştirmeyi tercih et, diyalogda değil.")',
      answer: "nominalisation",
      acceptedAnswers: ["nominalisation"],
      explanation:
        "Doğru cevap **nominalisation**: Prefer nominalisation in abstracts, not in dialogue. (Nominalisation)",
      speakText: "Prefer nominalisation in abstracts, not in dialogue.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "170-tf-1",
      subtopicId: "170-1",
      type: "true_false",
      prompt:
        '"Too many abstract nouns can hide the real agent." cümlesi ("Fazla soyut isim gerçek özneyi gizleyebilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Too many abstract nouns can hide the real agent.** (Abstract Nouns)",
      speakText: "Too many abstract nouns can hide the real agent.",
    },
    {
      id: "170-tf-2",
      subtopicId: "170-1",
      type: "true_false",
      prompt:
        '"Lexical density rises when verbs become nouns." cümlesi ("Fiiller isimleşince sözcük yoğunluğu artar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Lexical density rises when verbs become nouns.** (Density)",
      speakText: "Lexical density rises when verbs become nouns.",
    },
    {
      id: "170-tf-3",
      subtopicId: "170-1",
      type: "true_false",
      prompt:
        '"Abstract nouns like freedom resist easy pictures." cümlesi ("Özgürlük gibi soyut isimler kolay resmedilmez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Abstract nouns like freedom resist easy pictures.** (Abstract Nouns)",
      speakText: "Abstract nouns like freedom resist easy pictures.",
    },
    {
      id: "170-tf-4",
      subtopicId: "170-1",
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
      id: "170-match-1",
      subtopicId: "170-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
      ],
    },
    {
      id: "170-match-2",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
      ],
    },
    {
      id: "170-match-3",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
      ],
    },
    {
      id: "170-match-4",
      subtopicId: "170-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "170-match-5",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
      ],
    },
    {
      id: "170-match-6",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "170-match-7",
      subtopicId: "170-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "170-match-8",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
      ],
    },
    {
      id: "170-match-9",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
      ],
    },
    {
      id: "170-match-10",
      subtopicId: "170-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
      ],
    },
    {
      id: "170-match-11",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
      ],
    },
    {
      id: "170-match-12",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
      ],
    },
    {
      id: "170-match-13",
      subtopicId: "170-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
      ],
    },
    {
      id: "170-match-14",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Nominalisation makes paragraphs denser but more formal.",
          right:
            "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
      ],
    },
    {
      id: "170-match-15",
      subtopicId: "170-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Too many abstract nouns can hide the real agent.",
          right: "Fazla soyut isim gerçek özneyi gizleyebilir.",
        },
        {
          left: "Abstract nouns like freedom resist easy pictures.",
          right: "Özgürlük gibi soyut isimler kolay resmedilmez.",
        },
        {
          left: "Prefer nominalisation in abstracts, not in dialogue.",
          right: "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "170-listen-1",
      subtopicId: "170-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Lexical density rises when verbs become nouns.",
      answer: "Lexical density rises when verbs become nouns.",
      acceptedAnswers: [
        "Lexical density rises when verbs become nouns.",
        "Lexical density rises when verbs become nouns",
      ],
      explanation:
        'Duyulan cümle: **Lexical density rises when verbs become nouns.** ("Fiiller isimleşince sözcük yoğunluğu artar.")',
    },
    {
      id: "170-listen-2",
      subtopicId: "170-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Edit for density: keep one idea per sentence.",
      answer: "Edit for density: keep one idea per sentence.",
      acceptedAnswers: [
        "Edit for density: keep one idea per sentence.",
        "Edit for density keep one idea per sentence.",
        "Edit for density: keep one idea per sentence",
      ],
      explanation:
        'Duyulan cümle: **Edit for density: keep one idea per sentence.** ("Yoğunluk için düzenle: cümle başına tek fikir.")',
    },
    {
      id: "170-listen-3",
      subtopicId: "170-1",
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
    {
      id: "170-listen-4",
      subtopicId: "170-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Abstract nouns like freedom resist easy pictures.",
      answer: "Abstract nouns like freedom resist easy pictures.",
      acceptedAnswers: [
        "Abstract nouns like freedom resist easy pictures.",
        "Abstract nouns like freedom resist easy pictures",
      ],
      explanation:
        'Duyulan cümle: **Abstract nouns like freedom resist easy pictures.** ("Özgürlük gibi soyut isimler kolay resmedilmez.")',
    },
  ],
  test: [
    {
      id: "test-170-mc-1",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        '"Abstract nouns like freedom resist easy pictures." ifadesinin Türkçesi hangisidir?',
      options: [
        "Özgürlük gibi soyut isimler kolay resmedilmez.",
        "Özetlerde isimleştirmeyi tercih et, diyalogda değil.",
        "Fazla soyut isim gerçek özneyi gizleyebilir.",
        "İsimleştirme paragrafları yoğunlaştırır ama daha resmî yapar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Özgürlük gibi soyut isimler kolay resmedilmez.**",
      speakText: "Abstract nouns like freedom resist easy pictures.",
    },
    {
      id: "test-170-mc-2",
      subtopicId: "170-1",
      type: "multiple_choice",
      prompt:
        '"Lexical density rises when verbs become nouns." ifadesinin Türkçesi hangisidir?',
      options: [
        "Özgürlük gibi soyut isimler kolay resmedilmez.",
        "Yoğunluk için düzenle: cümle başına tek fikir.",
        "Fazla soyut isim gerçek özneyi gizleyebilir.",
        "Fiiller isimleşince sözcük yoğunluğu artar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Fiiller isimleşince sözcük yoğunluğu artar.**",
      speakText: "Lexical density rises when verbs become nouns.",
    },
    {
      id: "test-170-fb-1",
      subtopicId: "170-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ like freedom resist easy pictures.** ("Özgürlük gibi soyut isimler kolay resmedilmez.")',
      answer: "Abstract nouns",
      acceptedAnswers: ["Abstract nouns"],
      explanation:
        "Doğru cevap **Abstract nouns**: Abstract nouns like freedom resist easy pictures. (Abstract Nouns)",
      speakText: "Abstract nouns like freedom resist easy pictures.",
    },
    {
      id: "test-170-fb-2",
      subtopicId: "170-1",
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
      id: "test-170-tf-1",
      subtopicId: "170-1",
      type: "true_false",
      prompt:
        '"Edit for density: keep one idea per sentence." cümlesi ("Yoğunluk için düzenle: cümle başına tek fikir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Edit for density: keep one idea per sentence.** (Density)",
      speakText: "Edit for density: keep one idea per sentence.",
    },
    {
      id: "test-170-tf-2",
      subtopicId: "170-1",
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
      id: "test-170-listen-1",
      subtopicId: "170-1",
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
    {
      id: "test-170-listen-2",
      subtopicId: "170-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Too many abstract nouns can hide the real agent.",
      answer: "Too many abstract nouns can hide the real agent.",
      acceptedAnswers: [
        "Too many abstract nouns can hide the real agent.",
        "Too many abstract nouns can hide the real agent",
      ],
      explanation:
        'Duyulan cümle: **Too many abstract nouns can hide the real agent.** ("Fazla soyut isim gerçek özneyi gizleyebilir.")',
    },
  ],
};
