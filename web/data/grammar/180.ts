import type { TopicContent } from "@/data/grammar/types";

export const topicContent180: TopicContent = {
  topicId: "180",
  level: "C1",
  title: "Bağdaşıklık ve Tutarlılık",
  titleEng: "Cohesion and Coherence",
  titleEx: "Cohesion, Coherence, Reference, Lexical Chains",
  intro:
    "**Bağdaşıklık** cümlelerin dil yoluyla, **tutarlılık** ise fikirlerin mantık yoluyla birbirine bağlanmasıdır. İlkini zamirler, **\\this\\** ve **\\such\\** gibi göndermeler, bağlayıcılar ve aynı alandan kelimeler sağlar. Ancak bağlayıcılarla dolu bir metin de dağınık olabilir; sıralama ve konu bütünlüğü yoksa kelimeler yetmez. İyi bir paragrafta her cümle bir öncekinin bıraktığı yerden devam eder.",
  testIntro:
    "Bu test, **Bağdaşıklık ve Tutarlılık** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "180-1",
        title: "Bağdaşıklık ve Tutarlılık",
        titleEn: "Cohesion and Coherence",
        paragraphs: [
          "**Bağdaşıklık ve Tutarlılık** **\\Cohesion\\**, **\\Coherence\\**, **\\Reference\\**, **\\Lexical Chains\\** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Cohesion\\**, sonuçta **\\Lexical Chains\\** kullan.",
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
            en: "\\Cohesion\\ links sentences with pronouns and connectors.",
            tr: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
            note: "Cohesion",
          },
          {
            en: "Without \\cohesion\\, paragraphs feel like lists.",
            tr: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
            note: "Cohesion",
          },
          {
            en: "\\Coherence\\ means ideas follow a logical order.",
            tr: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
            note: "Coherence",
          },
          {
            en: "Topic sentences improve \\coherence\\.",
            tr: "Konu cümleleri tutarlılığı artırır.",
            note: "Coherence",
          },
          {
            en: "Clear \\reference\\ prevents pronoun confusion.",
            tr: "Net referans zamir karışıklığını önler.",
            note: "Reference",
          },
          {
            en: "Check that each this and it has a clear \\reference\\.",
            tr: "Her this ve it için net bir referans olduğunu kontrol et.",
            note: "Reference",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "180-mc-1",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Clear reference prevents pronoun confusion." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Konu cümleleri tutarlılığı artırır.",
        "Net referans zamir karışıklığını önler.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Net referans zamir karışıklığını önler.**",
      speakText: "Clear reference prevents pronoun confusion.",
    },
    {
      id: "180-mc-2",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Check that each this and it has a clear reference." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Net referans zamir karışıklığını önler.",
        "Her this ve it için net bir referans olduğunu kontrol et.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Her this ve it için net bir referans olduğunu kontrol et.**",
      speakText: "Check that each this and it has a clear reference.",
    },
    {
      id: "180-mc-3",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Coherence means ideas follow a logical order." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her this ve it için net bir referans olduğunu kontrol et.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Net referans zamir karışıklığını önler.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.**",
      speakText: "Coherence means ideas follow a logical order.",
    },
    {
      id: "180-mc-4",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi hangisidir?',
      options: [
        "Konu cümleleri tutarlılığı artırır.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Her this ve it için net bir referans olduğunu kontrol et.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.**",
      speakText: "Cohesion links sentences with pronouns and connectors.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "180-fb-1",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ means ideas follow a logical order.** ("Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.")',
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation:
        "Doğru cevap **Coherence**: Coherence means ideas follow a logical order. (Coherence)",
      speakText: "Coherence means ideas follow a logical order.",
    },
    {
      id: "180-fb-2",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Without _____, paragraphs feel like lists.** ("Bağdaşıklık olmadan paragraflar liste gibi durur.")',
      answer: "cohesion",
      acceptedAnswers: ["cohesion"],
      explanation:
        "Doğru cevap **cohesion**: Without cohesion, paragraphs feel like lists. (Cohesion)",
      speakText: "Without cohesion, paragraphs feel like lists.",
    },
    {
      id: "180-fb-3",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Topic sentences improve _____.** ("Konu cümleleri tutarlılığı artırır.")',
      answer: "coherence",
      acceptedAnswers: ["coherence"],
      explanation:
        "Doğru cevap **coherence**: Topic sentences improve coherence. (Coherence)",
      speakText: "Topic sentences improve coherence.",
    },
    {
      id: "180-fb-4",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Clear _____ prevents pronoun confusion.** ("Net referans zamir karışıklığını önler.")',
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Doğru cevap **reference**: Clear reference prevents pronoun confusion. (Reference)",
      speakText: "Clear reference prevents pronoun confusion.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "180-tf-1",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." cümlesi ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Cohesion links sentences with pronouns and connectors.** (Cohesion)",
      speakText: "Cohesion links sentences with pronouns and connectors.",
    },
    {
      id: "180-tf-2",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Check that each this and it has a clear reference." cümlesi ("Her this ve it için net bir referans olduğunu kontrol et.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Check that each this and it has a clear reference.** (Reference)",
      speakText: "Check that each this and it has a clear reference.",
    },
    {
      id: "180-tf-3",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Clear reference prevents pronoun confusion." cümlesi ("Net referans zamir karışıklığını önler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Clear reference prevents pronoun confusion.** (Reference)",
      speakText: "Clear reference prevents pronoun confusion.",
    },
    {
      id: "180-tf-4",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Coherence means ideas follow a logical order." cümlesi ("Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Coherence means ideas follow a logical order.** (Coherence)",
      speakText: "Coherence means ideas follow a logical order.",
    },
  ],
  exercisesMatching: [
    {
      id: "180-match-1",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "180-match-2",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
      ],
    },
    {
      id: "180-match-3",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "180-match-4",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
      ],
    },
    {
      id: "180-match-5",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "180-match-6",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
      ],
    },
    {
      id: "180-match-7",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
      ],
    },
    {
      id: "180-match-8",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
      ],
    },
    {
      id: "180-match-9",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
      ],
    },
    {
      id: "180-match-10",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "180-match-11",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
      ],
    },
    {
      id: "180-match-12",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "180-match-13",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
      ],
    },
    {
      id: "180-match-14",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
      ],
    },
    {
      id: "180-match-15",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "180-cw-1",
      subtopicId: "180-1",
      type: "crossword",
      rows: 3,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ links sentences with pronouns and connectors. ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.")',
          answer: "COHESION",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ means ideas follow a logical order. ("Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.")',
          answer: "COHERENCE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Clear _____ prevents pronoun confusion. ("Net referans zamir karışıklığını önler.")',
          answer: "REFERENCE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "180-listen-1",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        'Duyulan cümle: **Without cohesion, paragraphs feel like lists.** ("Bağdaşıklık olmadan paragraflar liste gibi durur.")',
    },
    {
      id: "180-listen-2",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Coherence means ideas follow a logical order.",
      answer: "Coherence means ideas follow a logical order.",
      acceptedAnswers: [
        "Coherence means ideas follow a logical order.",
        "Coherence means ideas follow a logical order",
      ],
      explanation:
        'Duyulan cümle: **Coherence means ideas follow a logical order.** ("Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.")',
    },
    {
      id: "180-listen-3",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        'Duyulan cümle: **Cohesion links sentences with pronouns and connectors.** ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.")',
    },
    {
      id: "180-listen-4",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Check that each this and it has a clear reference.",
      answer: "Check that each this and it has a clear reference.",
      acceptedAnswers: [
        "Check that each this and it has a clear reference.",
        "Check that each this and it has a clear reference",
      ],
      explanation:
        'Duyulan cümle: **Check that each this and it has a clear reference.** ("Her this ve it için net bir referans olduğunu kontrol et.")',
    },
  ],
  test: [
    {
      id: "test-180-mc-1",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Her this ve it için net bir referans olduğunu kontrol et.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bağdaşıklık olmadan paragraflar liste gibi durur.**",
      speakText: "Without cohesion, paragraphs feel like lists.",
    },
    {
      id: "test-180-mc-2",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Topic sentences improve coherence." ifadesinin Türkçesi hangisidir?',
      options: [
        "Her this ve it için net bir referans olduğunu kontrol et.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Net referans zamir karışıklığını önler.",
        "Konu cümleleri tutarlılığı artırır.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Konu cümleleri tutarlılığı artırır.**",
      speakText: "Topic sentences improve coherence.",
    },
    {
      id: "test-180-fb-1",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ links sentences with pronouns and connectors.** ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.")',
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation:
        "Doğru cevap **Cohesion**: Cohesion links sentences with pronouns and connectors. (Cohesion)",
      speakText: "Cohesion links sentences with pronouns and connectors.",
    },
    {
      id: "test-180-fb-2",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Check that each this and it has a clear _____.** ("Her this ve it için net bir referans olduğunu kontrol et.")',
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Doğru cevap **reference**: Check that each this and it has a clear reference. (Reference)",
      speakText: "Check that each this and it has a clear reference.",
    },
    {
      id: "test-180-tf-1",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Topic sentences improve coherence." cümlesi ("Konu cümleleri tutarlılığı artırır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Topic sentences improve coherence.** (Coherence)",
      speakText: "Topic sentences improve coherence.",
    },
    {
      id: "test-180-tf-2",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." cümlesi ("Bağdaşıklık olmadan paragraflar liste gibi durur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Without cohesion, paragraphs feel like lists.** (Cohesion)",
      speakText: "Without cohesion, paragraphs feel like lists.",
    },
    {
      id: "test-180-listen-1",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Topic sentences improve coherence.",
      answer: "Topic sentences improve coherence.",
      acceptedAnswers: [
        "Topic sentences improve coherence.",
        "Topic sentences improve coherence",
      ],
      explanation:
        'Duyulan cümle: **Topic sentences improve coherence.** ("Konu cümleleri tutarlılığı artırır.")',
    },
    {
      id: "test-180-listen-2",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Clear reference prevents pronoun confusion.",
      answer: "Clear reference prevents pronoun confusion.",
      acceptedAnswers: [
        "Clear reference prevents pronoun confusion.",
        "Clear reference prevents pronoun confusion",
      ],
      explanation:
        'Duyulan cümle: **Clear reference prevents pronoun confusion.** ("Net referans zamir karışıklığını önler.")',
    },
  ],
};
