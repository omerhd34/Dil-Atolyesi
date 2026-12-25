import type { TopicContent } from "@/data/grammar/types";

export const topicContent183: TopicContent = {
  topicId: "183",
  level: "C2",
  title: "Zaman ve Görünüş İncelikleri",
  titleEng: "Advanced Tense and Aspect Nuances",
  titleEx: "Aspect Nuances, Narrative Time",
  intro:
    "Anlatıda zaman seçimi, olayların sırasından fazlasını söyler. Hikâye **Past Simple** ile ilerler, **Past Continuous** sahneyi kurar, **Past Perfect** geriye döner. Geçmiş bir olayı şimdiki zamanla anlatmak ise dinleyeni olayın içine çeker: **\\So I walk in, and he looks at me…\\** **\\I was wondering if…\\** cümlesindeki geçmiş biçim de zaman değil, nezaket mesafesi bildirir.",
  testIntro:
    "Bu test, **Zaman ve Görünüş İncelikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "183-1",
        title: "Zaman ve Görünüş İncelikleri",
        titleEn: "Advanced Tense and Aspect Nuances",
        paragraphs: [
          "**Zaman ve Görünüş İncelikleri** **\\Aspect Nuances\\**, **\\Narrative Time\\** eylemin sürekliliği, tamamlanması ve alışkanlığı arasındaki ince farkları işler.",
          "**\\Aspect\\** biçimle «devam eden / bitmiş» anlamı birleştirir. **\\Ongoing\\** ve **\\Completed\\** anlatıda farklı his verir.",
          "**\\Complex Perfect\\** / **\\Layered Tenses\\** geçmişteki geçmişi katmanlar. **\\Habitual\\** düzenli eylemi gösterir.",
          "Aynı olayı iki cümleyle anlat: biri **\\Aspect Nuances\\** sürekliliğinde, diğeri tamamlanmış.",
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
            en: "\\Aspect nuances\\ separate a quick glance from a long stare.",
            tr: "Görünüş incelikleri kısa bakışla uzun bakışı ayırır.",
            note: "Aspect Nuances",
          },
          {
            en: "Narrators exploit \\aspect nuances\\ to control pace.",
            tr: "Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.",
            note: "Aspect Nuances",
          },
          {
            en: "\\Narrative time\\ can jump while story time stays linear.",
            tr: "Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.",
            note: "Narrative Time",
          },
          {
            en: "Shift \\narrative time\\ with perfect and progressive forms.",
            tr: "Anlatı zamanını perfect ve progressive formlarla kaydır.",
            note: "Narrative Time",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "183-mc-1",
      subtopicId: "183-1",
      type: "multiple_choice",
      prompt:
        '"Aspect nuances separate a quick glance from a long stare." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.",
        "Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.",
        "Anlatı zamanını perfect ve progressive formlarla kaydır.",
        "Görünüş incelikleri kısa bakışla uzun bakışı ayırır.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Görünüş incelikleri kısa bakışla uzun bakışı ayırır.**",
      speakText: "Aspect nuances separate a quick glance from a long stare.",
    },
    {
      id: "183-mc-2",
      subtopicId: "183-1",
      type: "multiple_choice",
      prompt:
        '"Narrators exploit aspect nuances to control pace." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.",
        "Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.",
        "Anlatı zamanını perfect ve progressive formlarla kaydır.",
        "Görünüş incelikleri kısa bakışla uzun bakışı ayırır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.**",
      speakText: "Narrators exploit aspect nuances to control pace.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "183-fb-1",
      subtopicId: "183-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ can jump while story time stays linear.** ("Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.")',
      answer: "Narrative time",
      acceptedAnswers: ["Narrative time"],
      explanation:
        "Doğru cevap **Narrative time**: Narrative time can jump while story time stays linear. (Narrative Time)",
      speakText: "Narrative time can jump while story time stays linear.",
    },
    {
      id: "183-fb-2",
      subtopicId: "183-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Narrators exploit _____ to control pace.** ("Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.")',
      answer: "aspect nuances",
      acceptedAnswers: ["aspect nuances"],
      explanation:
        "Doğru cevap **aspect nuances**: Narrators exploit aspect nuances to control pace. (Aspect Nuances)",
      speakText: "Narrators exploit aspect nuances to control pace.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "183-tf-1",
      subtopicId: "183-1",
      type: "true_false",
      prompt:
        '"Aspect nuances separate a quick glance from a long stare." cümlesi ("Görünüş incelikleri kısa bakışla uzun bakışı ayırır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Aspect nuances separate a quick glance from a long stare.** (Aspect Nuances)",
      speakText: "Aspect nuances separate a quick glance from a long stare.",
    },
    {
      id: "183-tf-2",
      subtopicId: "183-1",
      type: "true_false",
      prompt:
        '"Shift narrative time with perfect and progressive forms." cümlesi ("Anlatı zamanını perfect ve progressive formlarla kaydır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Shift narrative time with perfect and progressive forms.** (Narrative Time)",
      speakText: "Shift narrative time with perfect and progressive forms.",
    },
  ],
  exercisesMatching: [
    {
      id: "183-match-1",
      subtopicId: "183-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Shift narrative time with perfect and progressive forms.",
          right: "Anlatı zamanını perfect ve progressive formlarla kaydır.",
        },
        {
          left: "Narrative time can jump while story time stays linear.",
          right: "Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.",
        },
        {
          left: "Aspect nuances separate a quick glance from a long stare.",
          right: "Görünüş incelikleri kısa bakışla uzun bakışı ayırır.",
        },
        {
          left: "Narrators exploit aspect nuances to control pace.",
          right:
            "Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "183-listen-1",
      subtopicId: "183-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Narrative time can jump while story time stays linear.",
      answer: "Narrative time can jump while story time stays linear.",
      acceptedAnswers: [
        "Narrative time can jump while story time stays linear.",
        "Narrative time can jump while story time stays linear",
      ],
      explanation:
        'Duyulan cümle: **Narrative time can jump while story time stays linear.** ("Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.")',
    },
    {
      id: "183-listen-2",
      subtopicId: "183-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Shift narrative time with perfect and progressive forms.",
      answer: "Shift narrative time with perfect and progressive forms.",
      acceptedAnswers: [
        "Shift narrative time with perfect and progressive forms.",
        "Shift narrative time with perfect and progressive forms",
      ],
      explanation:
        'Duyulan cümle: **Shift narrative time with perfect and progressive forms.** ("Anlatı zamanını perfect ve progressive formlarla kaydır.")',
    },
  ],
  test: [
    {
      id: "test-183-mc-1",
      subtopicId: "183-1",
      type: "multiple_choice",
      prompt:
        '"Shift narrative time with perfect and progressive forms." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.",
        "Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.",
        "Görünüş incelikleri kısa bakışla uzun bakışı ayırır.",
        "Anlatı zamanını perfect ve progressive formlarla kaydır.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Anlatı zamanını perfect ve progressive formlarla kaydır.**",
      speakText: "Shift narrative time with perfect and progressive forms.",
    },
    {
      id: "test-183-mc-2",
      subtopicId: "183-1",
      type: "multiple_choice",
      prompt:
        '"Narrative time can jump while story time stays linear." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.",
        "Görünüş incelikleri kısa bakışla uzun bakışı ayırır.",
        "Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.",
        "Anlatı zamanını perfect ve progressive formlarla kaydır.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.**",
      speakText: "Narrative time can jump while story time stays linear.",
    },
    {
      id: "test-183-fb-1",
      subtopicId: "183-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Shift _____ with perfect and progressive forms.** ("Anlatı zamanını perfect ve progressive formlarla kaydır.")',
      answer: "narrative time",
      acceptedAnswers: ["narrative time"],
      explanation:
        "Doğru cevap **narrative time**: Shift narrative time with perfect and progressive forms. (Narrative Time)",
      speakText: "Shift narrative time with perfect and progressive forms.",
    },
    {
      id: "test-183-fb-2",
      subtopicId: "183-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ separate a quick glance from a long stare.** ("Görünüş incelikleri kısa bakışla uzun bakışı ayırır.")',
      answer: "Aspect nuances",
      acceptedAnswers: ["Aspect nuances"],
      explanation:
        "Doğru cevap **Aspect nuances**: Aspect nuances separate a quick glance from a long stare. (Aspect Nuances)",
      speakText: "Aspect nuances separate a quick glance from a long stare.",
    },
    {
      id: "test-183-tf-1",
      subtopicId: "183-1",
      type: "true_false",
      prompt:
        '"Narrators exploit aspect nuances to control pace." cümlesi ("Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Narrators exploit aspect nuances to control pace.** (Aspect Nuances)",
      speakText: "Narrators exploit aspect nuances to control pace.",
    },
    {
      id: "test-183-tf-2",
      subtopicId: "183-1",
      type: "true_false",
      prompt:
        '"Narrative time can jump while story time stays linear." cümlesi ("Anlatı zamanı atlarken olay zamanı doğrusal kalabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Narrative time can jump while story time stays linear.** (Narrative Time)",
      speakText: "Narrative time can jump while story time stays linear.",
    },
    {
      id: "test-183-listen-1",
      subtopicId: "183-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Aspect nuances separate a quick glance from a long stare.",
      answer: "Aspect nuances separate a quick glance from a long stare.",
      acceptedAnswers: [
        "Aspect nuances separate a quick glance from a long stare.",
        "Aspect nuances separate a quick glance from a long stare",
      ],
      explanation:
        'Duyulan cümle: **Aspect nuances separate a quick glance from a long stare.** ("Görünüş incelikleri kısa bakışla uzun bakışı ayırır.")',
    },
    {
      id: "test-183-listen-2",
      subtopicId: "183-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Narrators exploit aspect nuances to control pace.",
      answer: "Narrators exploit aspect nuances to control pace.",
      acceptedAnswers: [
        "Narrators exploit aspect nuances to control pace.",
        "Narrators exploit aspect nuances to control pace",
      ],
      explanation:
        'Duyulan cümle: **Narrators exploit aspect nuances to control pace.** ("Anlatıcılar tempoyu kontrol etmek için görünüş inceliklerinden yararlanır.")',
    },
  ],
};
