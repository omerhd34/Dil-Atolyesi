import type { TopicContent } from "@/data/grammar/types";

export const topicContent131: TopicContent = {
  topicId: "131",
  level: "B2",
  title: "İkame Yapıları",
  titleEng: "Substitution",
  titleEx: "Do So, One / Ones, Such, Substitution",
  intro:
    "İkame, daha önce söylenmiş bir kelimeyi tekrar etmek yerine onun yerine kısa bir kelime koymaktır. İsmin yerini **\\one / ones\\**, fiil öbeğinin yerini **\\do so\\**, bütün bir cümlenin yerini **\\so\\** tutar: **\\I'd like the red one.\\**, **\\He asked me to leave, and I did so.\\**, **\\I think so.\\** **\\Such\\** ise sözü edilen türden bir şeye gönderme yapar. Metin hem kısalır hem akıcılaşır.",
  testIntro:
    "Bu test, **İkame Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "131-1",
        title: "İkame Yapıları",
        titleEn: "Substitution",
        paragraphs: [
          "**İkame Yapıları** B2 düzeyinde **\\Do So\\**, **\\One / Ones\\**, **\\Such\\**, **\\Substitution\\** ile isim ve fiil tekrarını ikame eder.",
          "**\\Do So\\** önceki eylemi yerine koyar; **\\One / Ones\\** tekil/çoğul isimleri ikame eder. **\\Such\\** güçlü vurgu taşır.",
          "**\\Substitution\\** yardımcı fiille kısa yanıt verir: **\\He passed and she did too.\\** Türkçede fiil tekrarı sık olduğu için İngilizce kısalığı özellikle fark et.",
          "Bir olumlu, bir olumsuz cümle kur; ikincide **\\Substitution\\** ile ilkini tekrar etmeden anlat.",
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
            en: "I'll call her, and you should \\do so\\ too.",
            tr: "Onu arayacağım; sen de öyle yapmalısın.",
            note: "do so = önceki fiili yerine koyar",
          },
          {
            en: "I need a pen. Do you have \\one\\?",
            tr: "Kaleme ihtiyacım var. Sende var mı?",
            note: "one = tekil isim yerine",
          },
          {
            en: "These shoes are nicer than the \\ones\\ I bought.",
            tr: "Bu ayakkabılar aldıklarımdan daha güzel.",
            note: "ones = çoğul isim yerine",
          },
          {
            en: "I've never seen \\such\\ a beautiful sunset.",
            tr: "Hiç bu kadar güzel bir gün batımı görmedim.",
            note: "such + a + sıfat + isim",
          },
          {
            en: "He didn't pass, but she \\did\\.",
            tr: "O geçemedi ama o (geçti).",
            note: "did = passed yerine",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "131-mc-1",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"These shoes are nicer than the ones I bought." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kaleme ihtiyacım var. Sende var mı?",
        "Onu arayacağım; sen de öyle yapmalısın.",
        "Bu ayakkabılar aldıklarımdan daha güzel.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Bu ayakkabılar aldıklarımdan daha güzel.**",
      speakText: "These shoes are nicer than the ones I bought.",
    },
    {
      id: "131-mc-2",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"I\'ve never seen such a beautiful sunset." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kaleme ihtiyacım var. Sende var mı?",
        "Onu arayacağım; sen de öyle yapmalısın.",
        "Hiç bu kadar güzel bir gün batımı görmedim.",
        "O geçemedi ama o (geçti).",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Hiç bu kadar güzel bir gün batımı görmedim.**",
      speakText: "I've never seen such a beautiful sunset.",
    },
    {
      id: "131-mc-3",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'ll call her, and you should _____ too.** ("Onu arayacağım; sen de öyle yapmalısın.")',
      options: ["do so", "are so", "does so", "do such"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **do so**: I'll call her, and you should do so too. (do so = önceki fiili yerine koyar)",
      speakText: "I'll call her, and you should do so too.",
    },
    {
      id: "131-mc-4",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"I\'ll call her, and you should do so too." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onu arayacağım; sen de öyle yapmalısın.",
        "Hiç bu kadar güzel bir gün batımı görmedim.",
        "O geçemedi ama o (geçti).",
        "Kaleme ihtiyacım var. Sende var mı?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Onu arayacağım; sen de öyle yapmalısın.**",
      speakText: "I'll call her, and you should do so too.",
    },
    {
      id: "131-mc-5",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'ve never seen _____ a beautiful sunset.** ("Hiç bu kadar güzel bir gün batımı görmedim.")',
      options: ["so", "such"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **such**: I've never seen such a beautiful sunset. (such + a + sıfat + isim)",
      speakText: "I've never seen such a beautiful sunset.",
    },
    {
      id: "131-mc-6",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt: '"He didn\'t pass, but she did." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hiç bu kadar güzel bir gün batımı görmedim.",
        "Onu arayacağım; sen de öyle yapmalısın.",
        "O geçemedi ama o (geçti).",
        "Bu ayakkabılar aldıklarımdan daha güzel.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **O geçemedi ama o (geçti).**",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "131-mc-7",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He didn\'t pass, but she _____.** ("O geçemedi ama o (geçti).")',
      options: ["did", "does", "was", "do"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **did**: He didn't pass, but she did. (did = passed yerine)",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "131-mc-8",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"I need a pen. Do you have one?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu ayakkabılar aldıklarımdan daha güzel.",
        "Hiç bu kadar güzel bir gün batımı görmedim.",
        "O geçemedi ama o (geçti).",
        "Kaleme ihtiyacım var. Sende var mı?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Kaleme ihtiyacım var. Sende var mı?**",
      speakText: "I need a pen. Do you have one?",
    },
  ],
  exercisesFillBlank: [
    {
      id: "131-fb-1",
      subtopicId: "131-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'ll call her, and you should _____ too.** ("Onu arayacağım; sen de öyle yapmalısın.")',
      answer: "do so",
      acceptedAnswers: ["do so"],
      explanation:
        "Doğru cevap **do so**: I'll call her, and you should do so too. (do so = önceki fiili yerine koyar)",
      speakText: "I'll call her, and you should do so too.",
    },
    {
      id: "131-fb-2",
      subtopicId: "131-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I need a pen. Do you have _____?** ("Kaleme ihtiyacım var. Sende var mı?")',
      answer: "one",
      acceptedAnswers: ["one"],
      explanation:
        "Doğru cevap **one**: I need a pen. Do you have one? (one = tekil isim yerine)",
      speakText: "I need a pen. Do you have one?",
    },
    {
      id: "131-fb-3",
      subtopicId: "131-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'ve never seen _____ a beautiful sunset.** ("Hiç bu kadar güzel bir gün batımı görmedim.")',
      answer: "such",
      acceptedAnswers: ["such"],
      explanation:
        "Doğru cevap **such**: I've never seen such a beautiful sunset. (such + a + sıfat + isim)",
      speakText: "I've never seen such a beautiful sunset.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "131-tf-1",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"These shoes are nicer than the ones I bought." cümlesi ("Bu ayakkabılar aldıklarımdan daha güzel.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **These shoes are nicer than the ones I bought.** (ones = çoğul isim yerine)",
      speakText: "These shoes are nicer than the ones I bought.",
    },
    {
      id: "131-tf-2",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she did." cümlesi ("O geçemedi ama o (geçti).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He didn't pass, but she did.** (did = passed yerine)",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "131-tf-3",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"I need a pen. Do you have one?" cümlesi ("Kaleme ihtiyacım var. Sende var mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I need a pen. Do you have one?** (one = tekil isim yerine)",
      speakText: "I need a pen. Do you have one?",
    },
    {
      id: "131-tf-4",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"I\'ve never seen so a beautiful sunset." cümlesi ("Hiç bu kadar güzel bir gün batımı görmedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **so** yerine **such** gelmeli: I've never seen such a beautiful sunset.",
    },
    {
      id: "131-tf-5",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"I\'ve never seen such a beautiful sunset." cümlesi ("Hiç bu kadar güzel bir gün batımı görmedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I've never seen such a beautiful sunset.** (such + a + sıfat + isim)",
      speakText: "I've never seen such a beautiful sunset.",
    },
    {
      id: "131-tf-6",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"I\'ll call her, and you should do so too." cümlesi ("Onu arayacağım; sen de öyle yapmalısın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I'll call her, and you should do so too.** (do so = önceki fiili yerine koyar)",
      speakText: "I'll call her, and you should do so too.",
    },
  ],
  exercisesMatching: [
    {
      id: "131-match-1",
      subtopicId: "131-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I need a pen. Do you have one?",
          right: "Kaleme ihtiyacım var. Sende var mı?",
        },
        {
          left: "I'll call her, and you should do so too.",
          right: "Onu arayacağım; sen de öyle yapmalısın.",
        },
        {
          left: "I've never seen such a beautiful sunset.",
          right: "Hiç bu kadar güzel bir gün batımı görmedim.",
        },
        {
          left: "These shoes are nicer than the ones I bought.",
          right: "Bu ayakkabılar aldıklarımdan daha güzel.",
        },
      ],
    },
    {
      id: "131-match-2",
      subtopicId: "131-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "These shoes are nicer than the ones I bought.",
          right: "Bu ayakkabılar aldıklarımdan daha güzel.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "I'll call her, and you should do so too.",
          right: "Onu arayacağım; sen de öyle yapmalısın.",
        },
        {
          left: "I need a pen. Do you have one?",
          right: "Kaleme ihtiyacım var. Sende var mı?",
        },
      ],
    },
    {
      id: "131-match-3",
      subtopicId: "131-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I need a pen. Do you have one?",
          right: "Kaleme ihtiyacım var. Sende var mı?",
        },
        {
          left: "I've never seen such a beautiful sunset.",
          right: "Hiç bu kadar güzel bir gün batımı görmedim.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "I'll call her, and you should do so too.",
          right: "Onu arayacağım; sen de öyle yapmalısın.",
        },
      ],
    },
    {
      id: "131-match-4",
      subtopicId: "131-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "These shoes are nicer than the ones I bought.",
          right: "Bu ayakkabılar aldıklarımdan daha güzel.",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "I'll call her, and you should do so too.",
          right: "Onu arayacağım; sen de öyle yapmalısın.",
        },
        {
          left: "I've never seen such a beautiful sunset.",
          right: "Hiç bu kadar güzel bir gün batımı görmedim.",
        },
      ],
    },
    {
      id: "131-match-5",
      subtopicId: "131-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "These shoes are nicer than the ones I bought.",
          right: "Bu ayakkabılar aldıklarımdan daha güzel.",
        },
        {
          left: "I need a pen. Do you have one?",
          right: "Kaleme ihtiyacım var. Sende var mı?",
        },
        {
          left: "He didn't pass, but she did.",
          right: "O geçemedi ama o (geçti).",
        },
        {
          left: "I've never seen such a beautiful sunset.",
          right: "Hiç bu kadar güzel bir gün batımı görmedim.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "131-cw-1",
      subtopicId: "131-1",
      type: "crossword",
      rows: 4,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I need a pen. Do you have _____? ("Kaleme ihtiyacım var. Sende var mı?")',
          answer: "ONE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He didn\'t pass, but she _____. ("O geçemedi ama o (geçti).")',
          answer: "DID",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'These shoes are nicer than the _____ I bought. ("Bu ayakkabılar aldıklarımdan daha güzel.")',
          answer: "ONES",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I\'ve never seen _____ a beautiful sunset. ("Hiç bu kadar güzel bir gün batımı görmedim.")',
          answer: "SUCH",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "131-listen-1",
      subtopicId: "131-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I need a pen. Do you have one?",
      answer: "I need a pen. Do you have one?",
      acceptedAnswers: [
        "I need a pen. Do you have one?",
        "I need a pen. Do you have one",
        "I need a pen. Do you've one?",
        "I need a pen. Do you've one",
      ],
      explanation:
        'Duyulan cümle: **I need a pen. Do you have one?** ("Kaleme ihtiyacım var. Sende var mı?")',
    },
    {
      id: "131-listen-2",
      subtopicId: "131-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He didn't pass, but she did.",
      answer: "He didn't pass, but she did.",
      acceptedAnswers: [
        "He didn't pass, but she did.",
        "He didn't pass but she did.",
        "He didn't pass, but she did",
        "He did not pass, but she did.",
        "He did not pass but she did.",
        "He did not pass, but she did",
      ],
      explanation:
        'Duyulan cümle: **He didn\'t pass, but she did.** ("O geçemedi ama o (geçti).")',
    },
    {
      id: "131-listen-3",
      subtopicId: "131-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I'll call her, and you should do so too.",
      answer: "I'll call her, and you should do so too.",
      acceptedAnswers: [
        "I'll call her, and you should do so too.",
        "I'll call her and you should do so too.",
        "I'll call her, and you should do so too",
        "I will call her, and you should do so too.",
        "I will call her and you should do so too.",
        "I will call her, and you should do so too",
      ],
      explanation:
        'Duyulan cümle: **I\'ll call her, and you should do so too.** ("Onu arayacağım; sen de öyle yapmalısın.")',
    },
  ],
  test: [
    {
      id: "test-131-mc-1",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"Hiç bu kadar güzel bir gün batımı görmedim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "These shoes are nicer than the ones I bought.",
        "I've never seen so a beautiful sunset.",
        "He didn't pass, but she did.",
        "I've never seen such a beautiful sunset.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I've never seen such a beautiful sunset.** (such + a + sıfat + isim)",
    },
    {
      id: "test-131-mc-2",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"O geçemedi ama o (geçti)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I need a pen. Do you have one?",
        "He didn't pass, but she does.",
        "He didn't pass, but she did.",
        "He didn't pass, but she do.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He didn't pass, but she did.** (did = passed yerine)",
    },
    {
      id: "test-131-mc-3",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        '"Onu arayacağım; sen de öyle yapmalısın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'll call her, and you should do such too.",
        "I'll call her, and you should do so too.",
        "These shoes are nicer than the ones I bought.",
        "I'll call her, and you should does so too.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I'll call her, and you should do so too.** (do so = önceki fiili yerine koyar)",
    },
    {
      id: "test-131-fb-1",
      subtopicId: "131-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **These shoes are nicer than the _____ I bought.** ("Bu ayakkabılar aldıklarımdan daha güzel.")',
      answer: "ones",
      acceptedAnswers: ["ones"],
      explanation:
        "Doğru cevap **ones**: These shoes are nicer than the ones I bought. (ones = çoğul isim yerine)",
      speakText: "These shoes are nicer than the ones I bought.",
    },
    {
      id: "test-131-fb-2",
      subtopicId: "131-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He didn\'t pass, but she _____.** ("O geçemedi ama o (geçti).")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation:
        "Doğru cevap **did**: He didn't pass, but she did. (did = passed yerine)",
      speakText: "He didn't pass, but she did.",
    },
    {
      id: "test-131-tf-1",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"He didn\'t pass, but she does." cümlesi ("O geçemedi ama o (geçti).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: He didn't pass, but she did.",
    },
    {
      id: "test-131-tf-2",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"I\'ll call her, and you should do such too." cümlesi ("Onu arayacağım; sen de öyle yapmalısın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **do such** yerine **do so** gelmeli: I'll call her, and you should do so too.",
    },
    {
      id: "test-131-listen-1",
      subtopicId: "131-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I've never seen such a beautiful sunset.",
      answer: "I've never seen such a beautiful sunset.",
      acceptedAnswers: [
        "I've never seen such a beautiful sunset.",
        "I've never seen such a beautiful sunset",
        "I have never seen such a beautiful sunset.",
        "I have never seen such a beautiful sunset",
      ],
      explanation:
        'Duyulan cümle: **I\'ve never seen such a beautiful sunset.** ("Hiç bu kadar güzel bir gün batımı görmedim.")',
    },
    {
      id: "test-131-listen-2",
      subtopicId: "131-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "These shoes are nicer than the ones I bought.",
      answer: "These shoes are nicer than the ones I bought.",
      acceptedAnswers: [
        "These shoes are nicer than the ones I bought.",
        "These shoes are nicer than the ones I bought",
      ],
      explanation:
        'Duyulan cümle: **These shoes are nicer than the ones I bought.** ("Bu ayakkabılar aldıklarımdan daha güzel.")',
    },
  ],
};
