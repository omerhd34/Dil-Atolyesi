import type { TopicContent } from "@/data/grammar/types";

export const topicContent199: TopicContent = {
  topicId: "199",
  level: "C2",
  title: "Anlam Belirsizliği ve Giderilmesi",
  titleEng: "Ambiguity and Disambiguation",
  titleEx: "Ambiguity, Disambiguation, Scope",
  intro:
    "Bir cümle birden fazla şekilde anlaşılabiliyorsa ortada belirsizlik vardır. Bazen kaynağı kelimedir: **\\bank\\** hem banka hem nehir kıyısıdır. Bazen de yapıdır: **\\I saw the man with the telescope\\** cümlesinde teleskobun kimde olduğu belli değildir. **\\Every student read a book\\** ise kapsam sorunu taşır. Kelime sırası, noktalama, ek bilgi ya da yeniden yazım belirsizliği giderir; mizah ise ondan bilerek yararlanır.",
  testIntro:
    "Bu test, **Anlam Belirsizliği ve Giderilmesi** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "199-1",
        title: "Anlam Belirsizliği ve Giderilmesi",
        titleEn: "Ambiguity and Disambiguation",
        paragraphs: [
          "**Anlam Belirsizliği ve Giderilmesi** **\\Ambiguity\\**, **\\Disambiguation\\**, **\\Scope\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Ambiguity\\**, birinde **\\Scope\\** farkını hissettir.",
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
            en: "\\Ambiguity\\ in headlines causes funny mistakes.",
            tr: "Başlıklardaki belirsizlik komik hatalara yol açar.",
            note: "Ambiguity",
          },
          {
            en: "Remove \\ambiguity\\ with one clear referent.",
            tr: "Belirsizliği tek net referansla gider.",
            note: "Ambiguity",
          },
          {
            en: "\\Disambiguation\\ often needs extra context.",
            tr: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
            note: "Disambiguation",
          },
          {
            en: "A comma can aid \\disambiguation\\.",
            tr: "Virgül anlamı netleştirmeye yardım eder.",
            note: "Disambiguation",
          },
          {
            en: "\\Scope\\ of negation changes the whole meaning.",
            tr: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
            note: "Scope",
          },
          {
            en: "Only sometimes has narrow \\scope\\.",
            tr: "Only bazen dar kapsama sahiptir.",
            note: "Scope",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "199-mc-1",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Remove ambiguity with one clear referent." ifadesinin Türkçesi hangisidir?',
      options: [
        "Belirsizliği tek net referansla gider.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Only bazen dar kapsama sahiptir.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Belirsizliği tek net referansla gider.**",
      speakText: "Remove ambiguity with one clear referent.",
    },
    {
      id: "199-mc-2",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Scope of negation changes the whole meaning." ifadesinin Türkçesi hangisidir?',
      options: [
        "Only bazen dar kapsama sahiptir.",
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Belirsizliği tek net referansla gider.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Olumsuzluğun kapsamı tüm anlamı değiştirir.**",
      speakText: "Scope of negation changes the whole meaning.",
    },
    {
      id: "199-mc-3",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Disambiguation often needs extra context." ifadesinin Türkçesi hangisidir?',
      options: [
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Only bazen dar kapsama sahiptir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Anlamı netleştirmek çoğu zaman ek bağlam ister.**",
      speakText: "Disambiguation often needs extra context.",
    },
    {
      id: "199-mc-4",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Only sometimes has narrow scope." ifadesinin Türkçesi hangisidir?',
      options: [
        "Only bazen dar kapsama sahiptir.",
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Virgül anlamı netleştirmeye yardım eder.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Only bazen dar kapsama sahiptir.**",
      speakText: "Only sometimes has narrow scope.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "199-fb-1",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ of negation changes the whole meaning.** ("Olumsuzluğun kapsamı tüm anlamı değiştirir.")',
      answer: "Scope",
      acceptedAnswers: ["Scope"],
      explanation:
        "Doğru cevap **Scope**: Scope of negation changes the whole meaning. (Scope)",
      speakText: "Scope of negation changes the whole meaning.",
    },
    {
      id: "199-fb-2",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Only sometimes has narrow _____.** ("Only bazen dar kapsama sahiptir.")',
      answer: "scope",
      acceptedAnswers: ["scope"],
      explanation:
        "Doğru cevap **scope**: Only sometimes has narrow scope. (Scope)",
      speakText: "Only sometimes has narrow scope.",
    },
    {
      id: "199-fb-3",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ in headlines causes funny mistakes.** ("Başlıklardaki belirsizlik komik hatalara yol açar.")',
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity"],
      explanation:
        "Doğru cevap **Ambiguity**: Ambiguity in headlines causes funny mistakes. (Ambiguity)",
      speakText: "Ambiguity in headlines causes funny mistakes.",
    },
    {
      id: "199-fb-4",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Remove _____ with one clear referent.** ("Belirsizliği tek net referansla gider.")',
      answer: "ambiguity",
      acceptedAnswers: ["ambiguity"],
      explanation:
        "Doğru cevap **ambiguity**: Remove ambiguity with one clear referent. (Ambiguity)",
      speakText: "Remove ambiguity with one clear referent.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "199-tf-1",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"A comma can aid disambiguation." cümlesi ("Virgül anlamı netleştirmeye yardım eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **A comma can aid disambiguation.** (Disambiguation)",
      speakText: "A comma can aid disambiguation.",
    },
    {
      id: "199-tf-2",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Scope of negation changes the whole meaning." cümlesi ("Olumsuzluğun kapsamı tüm anlamı değiştirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Scope of negation changes the whole meaning.** (Scope)",
      speakText: "Scope of negation changes the whole meaning.",
    },
    {
      id: "199-tf-3",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Disambiguation often needs extra context." cümlesi ("Anlamı netleştirmek çoğu zaman ek bağlam ister.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Disambiguation often needs extra context.** (Disambiguation)",
      speakText: "Disambiguation often needs extra context.",
    },
    {
      id: "199-tf-4",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Remove ambiguity with one clear referent." cümlesi ("Belirsizliği tek net referansla gider.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Remove ambiguity with one clear referent.** (Ambiguity)",
      speakText: "Remove ambiguity with one clear referent.",
    },
  ],
  exercisesMatching: [
    {
      id: "199-match-1",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
    {
      id: "199-match-2",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
      ],
    },
    {
      id: "199-match-3",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
      ],
    },
    {
      id: "199-match-4",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
    {
      id: "199-match-5",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
      ],
    },
    {
      id: "199-match-6",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
      ],
    },
    {
      id: "199-match-7",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
      ],
    },
    {
      id: "199-match-8",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
      ],
    },
    {
      id: "199-match-9",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
    {
      id: "199-match-10",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
      ],
    },
    {
      id: "199-match-11",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
    {
      id: "199-match-12",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
    {
      id: "199-match-13",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
    {
      id: "199-match-14",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "Remove ambiguity with one clear referent.",
          right: "Belirsizliği tek net referansla gider.",
        },
        {
          left: "Scope of negation changes the whole meaning.",
          right: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
      ],
    },
    {
      id: "199-match-15",
      subtopicId: "199-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Ambiguity in headlines causes funny mistakes.",
          right: "Başlıklardaki belirsizlik komik hatalara yol açar.",
        },
        {
          left: "Only sometimes has narrow scope.",
          right: "Only bazen dar kapsama sahiptir.",
        },
        {
          left: "Disambiguation often needs extra context.",
          right: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        },
        {
          left: "A comma can aid disambiguation.",
          right: "Virgül anlamı netleştirmeye yardım eder.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "199-cw-1",
      subtopicId: "199-1",
      type: "crossword",
      rows: 3,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ of negation changes the whole meaning. ("Olumsuzluğun kapsamı tüm anlamı değiştirir.")',
          answer: "SCOPE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ often needs extra context. ("Anlamı netleştirmek çoğu zaman ek bağlam ister.")',
          answer: "DISAMBIGUATION",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ in headlines causes funny mistakes. ("Başlıklardaki belirsizlik komik hatalara yol açar.")',
          answer: "AMBIGUITY",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "199-listen-1",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Only sometimes has narrow scope.",
      answer: "Only sometimes has narrow scope.",
      acceptedAnswers: [
        "Only sometimes has narrow scope.",
        "Only sometimes has narrow scope",
      ],
      explanation:
        'Duyulan cümle: **Only sometimes has narrow scope.** ("Only bazen dar kapsama sahiptir.")',
    },
    {
      id: "199-listen-2",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Disambiguation often needs extra context.",
      answer: "Disambiguation often needs extra context.",
      acceptedAnswers: [
        "Disambiguation often needs extra context.",
        "Disambiguation often needs extra context",
      ],
      explanation:
        'Duyulan cümle: **Disambiguation often needs extra context.** ("Anlamı netleştirmek çoğu zaman ek bağlam ister.")',
    },
    {
      id: "199-listen-3",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Remove ambiguity with one clear referent.",
      answer: "Remove ambiguity with one clear referent.",
      acceptedAnswers: [
        "Remove ambiguity with one clear referent.",
        "Remove ambiguity with one clear referent",
      ],
      explanation:
        'Duyulan cümle: **Remove ambiguity with one clear referent.** ("Belirsizliği tek net referansla gider.")',
    },
    {
      id: "199-listen-4",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "A comma can aid disambiguation.",
      answer: "A comma can aid disambiguation.",
      acceptedAnswers: [
        "A comma can aid disambiguation.",
        "A comma can aid disambiguation",
      ],
      explanation:
        'Duyulan cümle: **A comma can aid disambiguation.** ("Virgül anlamı netleştirmeye yardım eder.")',
    },
  ],
  test: [
    {
      id: "test-199-mc-1",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." ifadesinin Türkçesi hangisidir?',
      options: [
        "Virgül anlamı netleştirmeye yardım eder.",
        "Başlıklardaki belirsizlik komik hatalara yol açar.",
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Belirsizliği tek net referansla gider.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Başlıklardaki belirsizlik komik hatalara yol açar.**",
      speakText: "Ambiguity in headlines causes funny mistakes.",
    },
    {
      id: "test-199-mc-2",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"A comma can aid disambiguation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
        "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
        "Only bazen dar kapsama sahiptir.",
        "Virgül anlamı netleştirmeye yardım eder.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Virgül anlamı netleştirmeye yardım eder.**",
      speakText: "A comma can aid disambiguation.",
    },
    {
      id: "test-199-fb-1",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **A comma can aid _____.** ("Virgül anlamı netleştirmeye yardım eder.")',
      answer: "disambiguation",
      acceptedAnswers: ["disambiguation"],
      explanation:
        "Doğru cevap **disambiguation**: A comma can aid disambiguation. (Disambiguation)",
      speakText: "A comma can aid disambiguation.",
    },
    {
      id: "test-199-fb-2",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ often needs extra context.** ("Anlamı netleştirmek çoğu zaman ek bağlam ister.")',
      answer: "Disambiguation",
      acceptedAnswers: ["Disambiguation"],
      explanation:
        "Doğru cevap **Disambiguation**: Disambiguation often needs extra context. (Disambiguation)",
      speakText: "Disambiguation often needs extra context.",
    },
    {
      id: "test-199-tf-1",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Only sometimes has narrow scope." cümlesi ("Only bazen dar kapsama sahiptir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Only sometimes has narrow scope.** (Scope)",
      speakText: "Only sometimes has narrow scope.",
    },
    {
      id: "test-199-tf-2",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Ambiguity in headlines causes funny mistakes." cümlesi ("Başlıklardaki belirsizlik komik hatalara yol açar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Ambiguity in headlines causes funny mistakes.** (Ambiguity)",
      speakText: "Ambiguity in headlines causes funny mistakes.",
    },
    {
      id: "test-199-listen-1",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Ambiguity in headlines causes funny mistakes.",
      answer: "Ambiguity in headlines causes funny mistakes.",
      acceptedAnswers: [
        "Ambiguity in headlines causes funny mistakes.",
        "Ambiguity in headlines causes funny mistakes",
      ],
      explanation:
        'Duyulan cümle: **Ambiguity in headlines causes funny mistakes.** ("Başlıklardaki belirsizlik komik hatalara yol açar.")',
    },
    {
      id: "test-199-listen-2",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Scope of negation changes the whole meaning.",
      answer: "Scope of negation changes the whole meaning.",
      acceptedAnswers: [
        "Scope of negation changes the whole meaning.",
        "Scope of negation changes the whole meaning",
      ],
      explanation:
        'Duyulan cümle: **Scope of negation changes the whole meaning.** ("Olumsuzluğun kapsamı tüm anlamı değiştirir.")',
    },
  ],
};
