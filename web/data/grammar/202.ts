import type { TopicContent } from "@/data/grammar/types";

export const topicContent202: TopicContent = {
  topicId: "202",
  level: "C2",
  title: "İleri Retorik Yapılar",
  titleEng: "Advanced Rhetorical Structures",
  titleEx: "Rhetoric, Antithesis, Parallelism",
  intro:
    "Retorik, düşünceyi yalnızca doğru değil, etkili ve akılda kalıcı söyleme sanatıdır. **Paralellik** aynı yapıyı tekrarlayarak ritim kurar; **antitez** karşıt fikirleri yan yana getirir: **\\To err is human; to forgive, divine.\\** Üçlü sıralamalar, bilinçli tekrarlar ve cevabı beklenmeyen sorular da aynı amaca hizmet eder. Güçlü konuşmaların çoğu, dikkatle kurulmuş basit cümlelerden oluşur.",
  testIntro:
    "Bu test, **İleri Retorik Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "202-1",
        title: "İleri Retorik Yapılar",
        titleEn: "Advanced Rhetorical Structures",
        paragraphs: [
          "**İleri Retorik Yapılar** **\\Rhetoric\\**, **\\Antithesis\\**, **\\Parallelism\\** liste ve bağlı cümlelerde aynı dilbilgisel biçimi tekrarlar.",
          "**\\Parallelism\\** öğeleri aynı türde tutar (-ing, to-inf, noun). **\\Not Only But Also\\** devrik başlayabilir.",
          "**\\Either Or\\** zorunlu seçim sunar; paralel yapı bozulursa anlam belirsizleşir.",
          "Üç maddelik slogan yaz: **\\Rhetoric\\** kuralına uyarak aynı formu sürdür.",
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
            en: "\\Rhetoric\\ arranges ideas for persuasion.",
            tr: "Retorik fikirleri ikna için düzenler.",
            note: "Rhetoric",
          },
          {
            en: "Strong \\rhetoric\\ still needs facts.",
            tr: "Güçlü retorik yine de veriye ihtiyaç duyar.",
            note: "Rhetoric",
          },
          {
            en: "\\Antithesis\\ pairs opposite ideas for contrast.",
            tr: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
            note: "Antithesis",
          },
          {
            en: "It was the best of times, the worst of times—classic \\antithesis\\.",
            tr: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
            note: "Antithesis",
          },
          {
            en: "She likes \\reading, swimming, and cycling\\.",
            tr: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
            note: "paralel -ing listesi",
          },
          {
            en: "The job requires planning, organising, and leading.",
            tr: "İş planlama, organize etme ve yönetme gerektirir.",
            note: "Parallelism",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "202-mc-1",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Rhetoric arranges ideas for persuasion." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Retorik fikirleri ikna için düzenler.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "İş planlama, organize etme ve yönetme gerektirir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Retorik fikirleri ikna için düzenler.**",
      speakText: "Rhetoric arranges ideas for persuasion.",
    },
    {
      id: "202-mc-2",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Strong rhetoric still needs facts." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Retorik fikirleri ikna için düzenler.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Güçlü retorik yine de veriye ihtiyaç duyar.**",
      speakText: "Strong rhetoric still needs facts.",
    },
    {
      id: "202-mc-3",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"The job requires planning, organising, and leading." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "İş planlama, organize etme ve yönetme gerektirir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İş planlama, organize etme ve yönetme gerektirir.**",
      speakText: "The job requires planning, organising, and leading.",
    },
    {
      id: "202-mc-4",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"She likes reading, swimming, and cycling." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Retorik fikirleri ikna için düzenler.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Okumayı, yüzmeyi ve bisiklete binmeyi sever.**",
      speakText: "She likes reading, swimming, and cycling.",
    },
    {
      id: "202-mc-5",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." ifadesinin Türkçesi hangisidir?',
      options: [
        "İş planlama, organize etme ve yönetme gerektirir.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **En iyi zamanlardı, en kötü zamanlardı—klasik antitez.**",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
    },
    {
      id: "202-mc-6",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü retorik yine de veriye ihtiyaç duyar.",
        "İş planlama, organize etme ve yönetme gerektirir.",
        "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        "Antitez zıt fikirleri karşıtlık için eşleştirir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Antitez zıt fikirleri karşıtlık için eşleştirir.**",
      speakText: "Antithesis pairs opposite ideas for contrast.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "202-fb-1",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ pairs opposite ideas for contrast.** ("Antitez zıt fikirleri karşıtlık için eşleştirir.")',
      answer: "Antithesis",
      acceptedAnswers: ["Antithesis"],
      explanation:
        "Doğru cevap **Antithesis**: Antithesis pairs opposite ideas for contrast. (Antithesis)",
      speakText: "Antithesis pairs opposite ideas for contrast.",
    },
    {
      id: "202-fb-2",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The job requires _____ (plan), organising, and leading.** ("İş planlama, organize etme ve yönetme gerektirir.")',
      answer: "planning",
      acceptedAnswers: ["planning"],
      explanation:
        "Doğru cevap **planning**: The job requires planning, organising, and leading. (Parallelism)",
      speakText: "The job requires planning, organising, and leading.",
    },
    {
      id: "202-fb-3",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was the best of times, the worst of times—classic _____.** ("En iyi zamanlardı, en kötü zamanlardı—klasik antitez.")',
      answer: "antithesis",
      acceptedAnswers: ["antithesis"],
      explanation:
        "Doğru cevap **antithesis**: It was the best of times, the worst of times—classic antithesis. (Antithesis)",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "202-tf-1",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, and cycling." cümlesi ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She likes reading, swimming, and cycling.** (paralel -ing listesi)",
      speakText: "She likes reading, swimming, and cycling.",
    },
    {
      id: "202-tf-2",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Antithesis pairs opposite ideas for contrast." cümlesi ("Antitez zıt fikirleri karşıtlık için eşleştirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Antithesis pairs opposite ideas for contrast.** (Antithesis)",
      speakText: "Antithesis pairs opposite ideas for contrast.",
    },
    {
      id: "202-tf-3",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"It was the best of times, the worst of times—classic antithesis." cümlesi ("En iyi zamanlardı, en kötü zamanlardı—klasik antitez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was the best of times, the worst of times—classic antithesis.** (Antithesis)",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
    },
    {
      id: "202-tf-4",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Strong rhetoric still needs facts." cümlesi ("Güçlü retorik yine de veriye ihtiyaç duyar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Strong rhetoric still needs facts.** (Rhetoric)",
      speakText: "Strong rhetoric still needs facts.",
    },
    {
      id: "202-tf-5",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"Rhetoric arranges ideas for persuasion." cümlesi ("Retorik fikirleri ikna için düzenler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Rhetoric arranges ideas for persuasion.** (Rhetoric)",
      speakText: "Rhetoric arranges ideas for persuasion.",
    },
  ],
  exercisesMatching: [
    {
      id: "202-match-1",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
      ],
    },
    {
      id: "202-match-2",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
      ],
    },
    {
      id: "202-match-3",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
      ],
    },
    {
      id: "202-match-4",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
      ],
    },
    {
      id: "202-match-5",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
      ],
    },
    {
      id: "202-match-6",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-7",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-8",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
      ],
    },
    {
      id: "202-match-9",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
      ],
    },
    {
      id: "202-match-10",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
      ],
    },
    {
      id: "202-match-11",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
      ],
    },
    {
      id: "202-match-12",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The job requires planning, organising, and leading.",
          right: "İş planlama, organize etme ve yönetme gerektirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-13",
      subtopicId: "202-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
      ],
    },
    {
      id: "202-match-14",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "She likes reading, swimming, and cycling.",
          right: "Okumayı, yüzmeyi ve bisiklete binmeyi sever.",
        },
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
      ],
    },
    {
      id: "202-match-15",
      subtopicId: "202-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Antithesis pairs opposite ideas for contrast.",
          right: "Antitez zıt fikirleri karşıtlık için eşleştirir.",
        },
        {
          left: "Strong rhetoric still needs facts.",
          right: "Güçlü retorik yine de veriye ihtiyaç duyar.",
        },
        {
          left: "It was the best of times, the worst of times—classic antithesis.",
          right: "En iyi zamanlardı, en kötü zamanlardı—klasik antitez.",
        },
        {
          left: "Rhetoric arranges ideas for persuasion.",
          right: "Retorik fikirleri ikna için düzenler.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "202-cw-1",
      subtopicId: "202-1",
      type: "crossword",
      rows: 3,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ pairs opposite ideas for contrast. ("Antitez zıt fikirleri karşıtlık için eşleştirir.")',
          answer: "ANTITHESIS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ arranges ideas for persuasion. ("Retorik fikirleri ikna için düzenler.")',
          answer: "RHETORIC",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The job requires _____ (plan), organising, and leading. ("İş planlama, organize etme ve yönetme gerektirir.")',
          answer: "PLANNING",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "202-listen-1",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Antithesis pairs opposite ideas for contrast.",
      answer: "Antithesis pairs opposite ideas for contrast.",
      acceptedAnswers: [
        "Antithesis pairs opposite ideas for contrast.",
        "Antithesis pairs opposite ideas for contrast",
      ],
      explanation:
        'Duyulan cümle: **Antithesis pairs opposite ideas for contrast.** ("Antitez zıt fikirleri karşıtlık için eşleştirir.")',
    },
    {
      id: "202-listen-2",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Strong rhetoric still needs facts.",
      answer: "Strong rhetoric still needs facts.",
      acceptedAnswers: [
        "Strong rhetoric still needs facts.",
        "Strong rhetoric still needs facts",
      ],
      explanation:
        'Duyulan cümle: **Strong rhetoric still needs facts.** ("Güçlü retorik yine de veriye ihtiyaç duyar.")',
    },
    {
      id: "202-listen-3",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText:
        "It was the best of times, the worst of times—classic antithesis.",
      answer:
        "It was the best of times, the worst of times—classic antithesis.",
      acceptedAnswers: [
        "It was the best of times, the worst of times—classic antithesis.",
        "It was the best of times the worst of times—classic antithesis.",
        "It was the best of times, the worst of times—classic antithesis",
      ],
      explanation:
        'Duyulan cümle: **It was the best of times, the worst of times—classic antithesis.** ("En iyi zamanlardı, en kötü zamanlardı—klasik antitez.")',
    },
    {
      id: "202-listen-4",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The job requires planning, organising, and leading.",
      answer: "The job requires planning, organising, and leading.",
      acceptedAnswers: [
        "The job requires planning, organising, and leading.",
        "The job requires planning organising and leading.",
        "The job requires planning, organising, and leading",
      ],
      explanation:
        'Duyulan cümle: **The job requires planning, organising, and leading.** ("İş planlama, organize etme ve yönetme gerektirir.")',
    },
  ],
  test: [
    {
      id: "test-202-mc-1",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She likes _____.** ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.")',
      options: [
        "reading, swimming, or cycling",
        "reading, swimming, but cycling",
        "reading, swimming, and cycling",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **reading, swimming, and cycling**: She likes reading, swimming, and cycling. (paralel -ing listesi)",
      speakText: "She likes reading, swimming, and cycling.",
    },
    {
      id: "test-202-mc-2",
      subtopicId: "202-1",
      type: "multiple_choice",
      prompt:
        '"Okumayı, yüzmeyi ve bisiklete binmeyi sever." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She likes reading, swimming, and cycling.",
        "She likes reading, swimming, but cycling.",
        "Antithesis pairs opposite ideas for contrast.",
        "She likes reading, swimming, or cycling.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She likes reading, swimming, and cycling.** (paralel -ing listesi)",
    },
    {
      id: "test-202-fb-1",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Strong _____ still needs facts.** ("Güçlü retorik yine de veriye ihtiyaç duyar.")',
      answer: "rhetoric",
      acceptedAnswers: ["rhetoric"],
      explanation:
        "Doğru cevap **rhetoric**: Strong rhetoric still needs facts. (Rhetoric)",
      speakText: "Strong rhetoric still needs facts.",
    },
    {
      id: "test-202-fb-2",
      subtopicId: "202-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ arranges ideas for persuasion.** ("Retorik fikirleri ikna için düzenler.")',
      answer: "Rhetoric",
      acceptedAnswers: ["Rhetoric"],
      explanation:
        "Doğru cevap **Rhetoric**: Rhetoric arranges ideas for persuasion. (Rhetoric)",
      speakText: "Rhetoric arranges ideas for persuasion.",
    },
    {
      id: "test-202-tf-1",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"She likes reading, swimming, but cycling." cümlesi ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **reading, swimming, but cycling** yerine **reading, swimming, and cycling** gelmeli: She likes reading, swimming, and cycling.",
    },
    {
      id: "test-202-tf-2",
      subtopicId: "202-1",
      type: "true_false",
      prompt:
        '"The job requires planning, organising, and leading." cümlesi ("İş planlama, organize etme ve yönetme gerektirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The job requires planning, organising, and leading.** (Parallelism)",
      speakText: "The job requires planning, organising, and leading.",
    },
    {
      id: "test-202-listen-1",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She likes reading, swimming, and cycling.",
      answer: "She likes reading, swimming, and cycling.",
      acceptedAnswers: [
        "She likes reading, swimming, and cycling.",
        "She likes reading swimming and cycling.",
        "She likes reading, swimming, and cycling",
      ],
      explanation:
        'Duyulan cümle: **She likes reading, swimming, and cycling.** ("Okumayı, yüzmeyi ve bisiklete binmeyi sever.")',
    },
    {
      id: "test-202-listen-2",
      subtopicId: "202-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Rhetoric arranges ideas for persuasion.",
      answer: "Rhetoric arranges ideas for persuasion.",
      acceptedAnswers: [
        "Rhetoric arranges ideas for persuasion.",
        "Rhetoric arranges ideas for persuasion",
      ],
      explanation:
        'Duyulan cümle: **Rhetoric arranges ideas for persuasion.** ("Retorik fikirleri ikna için düzenler.")',
    },
  ],
};
