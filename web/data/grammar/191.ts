import type { TopicContent } from "@/data/grammar/types";

export const topicContent191: TopicContent = {
  topicId: "191",
  level: "C2",
  title: "İleri Cümlecik Kısaltmaları",
  titleEng: "Advanced Clause Reduction",
  titleEx: "Clause Reduction, Ellipsis in Clauses",
  intro:
    "Kısaltma, okurun kendi tamamlayabileceği kelimeleri metinden çıkarır. **\\If it is necessary\\** yerine **\\if necessary\\**, **\\when you are in doubt\\** yerine **\\when in doubt\\** yazılır. Paralel cümlelerde ortak fiil de düşebilir: **\\Ömer ordered tea, and Nisa coffee.\\** Anlam tek biçimde geri kurulabiliyorsa kısaltma şıktır; birden fazla yorum doğuyorsa tam cümle daha iyidir.",
  testIntro:
    "Bu test, **İleri Cümlecik Kısaltmaları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "191-1",
        title: "İleri Cümlecik Kısaltmaları",
        titleEn: "Advanced Clause Reduction",
        paragraphs: [
          "**İleri Cümlecik Kısaltmaları** (Advanced Clause Reduction) bağlamda anlaşılan sözcükleri bilinçli atar; **\\Clause Reduction\\**, **\\Ellipsis in Clauses\\** tekrarı azaltır.",
          "**\\Omission\\** cevaplarda tam fiil öbeğini değil yalnızca yardımcıyı bırakır: **\\— Are you ready? — I am.\\** **\\So Do I\\** önceki cümleye katılımı kısaltır.",
          "**\\Auxiliary Ellipsis\\** koordinasyonda tekrar eden yardımcıyı düşürür: **\\She can swim and he can too.\\** Anlam kaybı olmamalıdır.",
          "Kısa diyalog yaz: üç cümlede **\\Clause Reduction\\** kullan; atlanan parçayı Türkçe çeviride parantezle göster.",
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
            en: "\\Clause reduction\\ trims redundant words.",
            tr: "Cümlecik kısaltma gereksiz sözcükleri atar.",
            note: "Clause Reduction",
          },
          {
            en: "After \\clause reduction\\, check the subject.",
            tr: "Kısaltmadan sonra özneyi kontrol et.",
            note: "Clause Reduction",
          },
          {
            en: "\\Ellipsis in clauses\\ is fine when the verb is obvious.",
            tr: "Fiil açıksa cümlecikte ellipsis uygundur.",
            note: "Ellipsis in Clauses",
          },
          {
            en: "Coordinate clauses often allow \\ellipsis in clauses\\.",
            tr: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
            note: "Ellipsis in Clauses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "191-mc-1",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Clause reduction trims redundant words." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiil açıksa cümlecikte ellipsis uygundur.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Cümlecik kısaltma gereksiz sözcükleri atar.**",
      speakText: "Clause reduction trims redundant words.",
    },
    {
      id: "191-mc-2",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." ifadesinin Türkçesi hangisidir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Eşgüdümlü cümlecikler sık ellipsis kabul eder.**",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "191-fb-1",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is fine when the verb is obvious.** ("Fiil açıksa cümlecikte ellipsis uygundur.")',
      answer: "Ellipsis in clauses",
      acceptedAnswers: ["Ellipsis in clauses"],
      explanation:
        "Doğru cevap **Ellipsis in clauses**: Ellipsis in clauses is fine when the verb is obvious. (Ellipsis in Clauses)",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
    },
    {
      id: "191-fb-2",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **After _____, check the subject.** ("Kısaltmadan sonra özneyi kontrol et.")',
      answer: "clause reduction",
      acceptedAnswers: ["clause reduction"],
      explanation:
        "Doğru cevap **clause reduction**: After clause reduction, check the subject. (Clause Reduction)",
      speakText: "After clause reduction, check the subject.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "191-tf-1",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"After clause reduction, check the subject." cümlesi ("Kısaltmadan sonra özneyi kontrol et.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **After clause reduction, check the subject.** (Clause Reduction)",
      speakText: "After clause reduction, check the subject.",
    },
    {
      id: "191-tf-2",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." cümlesi ("Fiil açıksa cümlecikte ellipsis uygundur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Ellipsis in clauses is fine when the verb is obvious.** (Ellipsis in Clauses)",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
    },
  ],
  exercisesMatching: [
    {
      id: "191-match-1",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Ellipsis in clauses is fine when the verb is obvious.",
          right: "Fiil açıksa cümlecikte ellipsis uygundur.",
        },
        {
          left: "Clause reduction trims redundant words.",
          right: "Cümlecik kısaltma gereksiz sözcükleri atar.",
        },
        {
          left: "Coordinate clauses often allow ellipsis in clauses.",
          right: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        },
        {
          left: "After clause reduction, check the subject.",
          right: "Kısaltmadan sonra özneyi kontrol et.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "191-listen-1",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
      answer: "Coordinate clauses often allow ellipsis in clauses.",
      acceptedAnswers: [
        "Coordinate clauses often allow ellipsis in clauses.",
        "Coordinate clauses often allow ellipsis in clauses",
      ],
      explanation:
        'Duyulan cümle: **Coordinate clauses often allow ellipsis in clauses.** ("Eşgüdümlü cümlecikler sık ellipsis kabul eder.")',
    },
    {
      id: "191-listen-2",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Clause reduction trims redundant words.",
      answer: "Clause reduction trims redundant words.",
      acceptedAnswers: [
        "Clause reduction trims redundant words.",
        "Clause reduction trims redundant words",
      ],
      explanation:
        'Duyulan cümle: **Clause reduction trims redundant words.** ("Cümlecik kısaltma gereksiz sözcükleri atar.")',
    },
  ],
  test: [
    {
      id: "test-191-mc-1",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"Ellipsis in clauses is fine when the verb is obvious." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kısaltmadan sonra özneyi kontrol et.",
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Fiil açıksa cümlecikte ellipsis uygundur.**",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
    },
    {
      id: "test-191-mc-2",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"After clause reduction, check the subject." ifadesinin Türkçesi hangisidir?',
      options: [
        "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
        "Cümlecik kısaltma gereksiz sözcükleri atar.",
        "Kısaltmadan sonra özneyi kontrol et.",
        "Fiil açıksa cümlecikte ellipsis uygundur.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kısaltmadan sonra özneyi kontrol et.**",
      speakText: "After clause reduction, check the subject.",
    },
    {
      id: "test-191-fb-1",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Coordinate clauses often allow _____.** ("Eşgüdümlü cümlecikler sık ellipsis kabul eder.")',
      answer: "ellipsis in clauses",
      acceptedAnswers: ["ellipsis in clauses"],
      explanation:
        "Doğru cevap **ellipsis in clauses**: Coordinate clauses often allow ellipsis in clauses. (Ellipsis in Clauses)",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
    },
    {
      id: "test-191-fb-2",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ trims redundant words.** ("Cümlecik kısaltma gereksiz sözcükleri atar.")',
      answer: "Clause reduction",
      acceptedAnswers: ["Clause reduction"],
      explanation:
        "Doğru cevap **Clause reduction**: Clause reduction trims redundant words. (Clause Reduction)",
      speakText: "Clause reduction trims redundant words.",
    },
    {
      id: "test-191-tf-1",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Coordinate clauses often allow ellipsis in clauses." cümlesi ("Eşgüdümlü cümlecikler sık ellipsis kabul eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Coordinate clauses often allow ellipsis in clauses.** (Ellipsis in Clauses)",
      speakText: "Coordinate clauses often allow ellipsis in clauses.",
    },
    {
      id: "test-191-tf-2",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"Clause reduction trims redundant words." cümlesi ("Cümlecik kısaltma gereksiz sözcükleri atar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Clause reduction trims redundant words.** (Clause Reduction)",
      speakText: "Clause reduction trims redundant words.",
    },
    {
      id: "test-191-listen-1",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Ellipsis in clauses is fine when the verb is obvious.",
      answer: "Ellipsis in clauses is fine when the verb is obvious.",
      acceptedAnswers: [
        "Ellipsis in clauses is fine when the verb is obvious.",
        "Ellipsis in clauses is fine when the verb is obvious",
      ],
      explanation:
        'Duyulan cümle: **Ellipsis in clauses is fine when the verb is obvious.** ("Fiil açıksa cümlecikte ellipsis uygundur.")',
    },
    {
      id: "test-191-listen-2",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "After clause reduction, check the subject.",
      answer: "After clause reduction, check the subject.",
      acceptedAnswers: [
        "After clause reduction, check the subject.",
        "After clause reduction check the subject.",
        "After clause reduction, check the subject",
      ],
      explanation:
        'Duyulan cümle: **After clause reduction, check the subject.** ("Kısaltmadan sonra özneyi kontrol et.")',
    },
  ],
};
