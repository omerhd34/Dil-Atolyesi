import type { TopicContent } from "@/data/grammar/types";

export const topicContent203: TopicContent = {
  topicId: "203",
  level: "C2",
  title: "İroni, Alay ve Hiciv",
  titleEng: "Irony, Sarcasm and Satire",
  titleEx: "Irony, Sarcasm, Satire, Tone",
  intro:
    "**İroni**, söylenenle kastedilenin ya da beklenenle olanın birbirine ters düşmesidir. **Alay** (sarcasm) bunu bir kişiye yönelterek iğneler: **\\Oh, great. Another meeting.\\** **Hiciv** (satire) ise mizahı toplumu ve kurumları eleştirmek için kullanır. İpucu genellikle ses tonunda, abartıda ya da durumla sözün uyuşmazlığındadır. Yazıda ton duyulmadığı için yanlış anlaşılması çok kolaydır.",
  testIntro:
    "Bu test, **İroni, Alay ve Hiciv** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "203-1",
        title: "İroni, Alay ve Hiciv",
        titleEn: "Irony, Sarcasm and Satire",
        paragraphs: [
          "**İroni, Alay ve Hiciv** **\\Irony\\**, **\\Sarcasm\\**, **\\Satire\\**, **\\Tone\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Irony\\**, birinde **\\Tone\\** farkını hissettir.",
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
            en: "\\Irony\\ says one thing but means another.",
            tr: "İroni bir şey söyler ama başkasını kasteder.",
            note: "Irony",
          },
          {
            en: "Tone of voice often signals \\irony\\.",
            tr: "Ses tonu çoğu zaman ironiyi işaret eder.",
            note: "Irony",
          },
          {
            en: "\\Sarcasm\\ can wound even when it sounds funny.",
            tr: "Alaycılık komik duysa bile yaralayabilir.",
            note: "Sarcasm",
          },
          {
            en: "Avoid \\sarcasm\\ in sensitive feedback.",
            tr: "Hassas geri bildirimde alaycılıktan kaçın.",
            note: "Sarcasm",
          },
          {
            en: "\\Satire\\ criticises society through exaggeration.",
            tr: "Hiciv toplumu abartıyla eleştirir.",
            note: "Satire",
          },
          {
            en: "Readers must recognise \\satire\\ to get the joke.",
            tr: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
            note: "Satire",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "203-mc-1",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Avoid sarcasm in sensitive feedback." ifadesinin Türkçesi hangisidir?',
      options: [
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Hiciv toplumu abartıyla eleştirir.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Hassas geri bildirimde alaycılıktan kaçın.**",
      speakText: "Avoid sarcasm in sensitive feedback.",
    },
    {
      id: "203-mc-2",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Tone of voice often signals irony." ifadesinin Türkçesi hangisidir?',
      options: [
        "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "İroni bir şey söyler ama başkasını kasteder.",
        "Alaycılık komik duysa bile yaralayabilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ses tonu çoğu zaman ironiyi işaret eder.**",
      speakText: "Tone of voice often signals irony.",
    },
    {
      id: "203-mc-3",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Irony says one thing but means another." ifadesinin Türkçesi hangisidir?',
      options: [
        "İroni bir şey söyler ama başkasını kasteder.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **İroni bir şey söyler ama başkasını kasteder.**",
      speakText: "Irony says one thing but means another.",
    },
    {
      id: "203-mc-4",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Sarcasm can wound even when it sounds funny." ifadesinin Türkçesi hangisidir?',
      options: [
        "İroni bir şey söyler ama başkasını kasteder.",
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Hiciv toplumu abartıyla eleştirir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Alaycılık komik duysa bile yaralayabilir.**",
      speakText: "Sarcasm can wound even when it sounds funny.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "203-fb-1",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Readers must recognise _____ to get the joke.** ("Şakayı anlamak için okuyucu hicivi tanımalıdır.")',
      answer: "satire",
      acceptedAnswers: ["satire"],
      explanation:
        "Doğru cevap **satire**: Readers must recognise satire to get the joke. (Satire)",
      speakText: "Readers must recognise satire to get the joke.",
    },
    {
      id: "203-fb-2",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ says one thing but means another.** ("İroni bir şey söyler ama başkasını kasteder.")',
      answer: "Irony",
      acceptedAnswers: ["Irony"],
      explanation:
        "Doğru cevap **Irony**: Irony says one thing but means another. (Irony)",
      speakText: "Irony says one thing but means another.",
    },
    {
      id: "203-fb-3",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ can wound even when it sounds funny.** ("Alaycılık komik duysa bile yaralayabilir.")',
      answer: "Sarcasm",
      acceptedAnswers: ["Sarcasm"],
      explanation:
        "Doğru cevap **Sarcasm**: Sarcasm can wound even when it sounds funny. (Sarcasm)",
      speakText: "Sarcasm can wound even when it sounds funny.",
    },
    {
      id: "203-fb-4",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Avoid _____ in sensitive feedback.** ("Hassas geri bildirimde alaycılıktan kaçın.")',
      answer: "sarcasm",
      acceptedAnswers: ["sarcasm"],
      explanation:
        "Doğru cevap **sarcasm**: Avoid sarcasm in sensitive feedback. (Sarcasm)",
      speakText: "Avoid sarcasm in sensitive feedback.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "203-tf-1",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Satire criticises society through exaggeration." cümlesi ("Hiciv toplumu abartıyla eleştirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Satire criticises society through exaggeration.** (Satire)",
      speakText: "Satire criticises society through exaggeration.",
    },
    {
      id: "203-tf-2",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Sarcasm can wound even when it sounds funny." cümlesi ("Alaycılık komik duysa bile yaralayabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Sarcasm can wound even when it sounds funny.** (Sarcasm)",
      speakText: "Sarcasm can wound even when it sounds funny.",
    },
    {
      id: "203-tf-3",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Tone of voice often signals irony." cümlesi ("Ses tonu çoğu zaman ironiyi işaret eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Tone of voice often signals irony.** (Irony)",
      speakText: "Tone of voice often signals irony.",
    },
    {
      id: "203-tf-4",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Avoid sarcasm in sensitive feedback." cümlesi ("Hassas geri bildirimde alaycılıktan kaçın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Avoid sarcasm in sensitive feedback.** (Sarcasm)",
      speakText: "Avoid sarcasm in sensitive feedback.",
    },
  ],
  exercisesMatching: [
    {
      id: "203-match-1",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
      ],
    },
    {
      id: "203-match-2",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
      ],
    },
    {
      id: "203-match-3",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
      ],
    },
    {
      id: "203-match-4",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
    {
      id: "203-match-5",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
      ],
    },
    {
      id: "203-match-6",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
      ],
    },
    {
      id: "203-match-7",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
      ],
    },
    {
      id: "203-match-8",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
      ],
    },
    {
      id: "203-match-9",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
      ],
    },
    {
      id: "203-match-10",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
      ],
    },
    {
      id: "203-match-11",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
      ],
    },
    {
      id: "203-match-12",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
    {
      id: "203-match-13",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
    {
      id: "203-match-14",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Satire criticises society through exaggeration.",
          right: "Hiciv toplumu abartıyla eleştirir.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
        {
          left: "Tone of voice often signals irony.",
          right: "Ses tonu çoğu zaman ironiyi işaret eder.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
      ],
    },
    {
      id: "203-match-15",
      subtopicId: "203-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Avoid sarcasm in sensitive feedback.",
          right: "Hassas geri bildirimde alaycılıktan kaçın.",
        },
        {
          left: "Irony says one thing but means another.",
          right: "İroni bir şey söyler ama başkasını kasteder.",
        },
        {
          left: "Readers must recognise satire to get the joke.",
          right: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        },
        {
          left: "Sarcasm can wound even when it sounds funny.",
          right: "Alaycılık komik duysa bile yaralayabilir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "203-cw-1",
      subtopicId: "203-1",
      type: "crossword",
      rows: 3,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ says one thing but means another. ("İroni bir şey söyler ama başkasını kasteder.")',
          answer: "IRONY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ can wound even when it sounds funny. ("Alaycılık komik duysa bile yaralayabilir.")',
          answer: "SARCASM",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ criticises society through exaggeration. ("Hiciv toplumu abartıyla eleştirir.")',
          answer: "SATIRE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "203-listen-1",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Irony says one thing but means another.",
      answer: "Irony says one thing but means another.",
      acceptedAnswers: [
        "Irony says one thing but means another.",
        "Irony says one thing but means another",
      ],
      explanation:
        'Duyulan cümle: **Irony says one thing but means another.** ("İroni bir şey söyler ama başkasını kasteder.")',
    },
    {
      id: "203-listen-2",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Readers must recognise satire to get the joke.",
      answer: "Readers must recognise satire to get the joke.",
      acceptedAnswers: [
        "Readers must recognise satire to get the joke.",
        "Readers must recognise satire to get the joke",
      ],
      explanation:
        'Duyulan cümle: **Readers must recognise satire to get the joke.** ("Şakayı anlamak için okuyucu hicivi tanımalıdır.")',
    },
    {
      id: "203-listen-3",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Satire criticises society through exaggeration.",
      answer: "Satire criticises society through exaggeration.",
      acceptedAnswers: [
        "Satire criticises society through exaggeration.",
        "Satire criticises society through exaggeration",
      ],
      explanation:
        'Duyulan cümle: **Satire criticises society through exaggeration.** ("Hiciv toplumu abartıyla eleştirir.")',
    },
    {
      id: "203-listen-4",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Tone of voice often signals irony.",
      answer: "Tone of voice often signals irony.",
      acceptedAnswers: [
        "Tone of voice often signals irony.",
        "Tone of voice often signals irony",
      ],
      explanation:
        'Duyulan cümle: **Tone of voice often signals irony.** ("Ses tonu çoğu zaman ironiyi işaret eder.")',
    },
  ],
  test: [
    {
      id: "test-203-mc-1",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Satire criticises society through exaggeration." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hassas geri bildirimde alaycılıktan kaçın.",
        "Alaycılık komik duysa bile yaralayabilir.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "Hiciv toplumu abartıyla eleştirir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Hiciv toplumu abartıyla eleştirir.**",
      speakText: "Satire criticises society through exaggeration.",
    },
    {
      id: "test-203-mc-2",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        '"Readers must recognise satire to get the joke." ifadesinin Türkçesi hangisidir?',
      options: [
        "Alaycılık komik duysa bile yaralayabilir.",
        "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
        "Ses tonu çoğu zaman ironiyi işaret eder.",
        "İroni bir şey söyler ama başkasını kasteder.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Şakayı anlamak için okuyucu hicivi tanımalıdır.**",
      speakText: "Readers must recognise satire to get the joke.",
    },
    {
      id: "test-203-fb-1",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Tone of voice often signals _____.** ("Ses tonu çoğu zaman ironiyi işaret eder.")',
      answer: "irony",
      acceptedAnswers: ["irony"],
      explanation:
        "Doğru cevap **irony**: Tone of voice often signals irony. (Irony)",
      speakText: "Tone of voice often signals irony.",
    },
    {
      id: "test-203-fb-2",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ criticises society through exaggeration.** ("Hiciv toplumu abartıyla eleştirir.")',
      answer: "Satire",
      acceptedAnswers: ["Satire"],
      explanation:
        "Doğru cevap **Satire**: Satire criticises society through exaggeration. (Satire)",
      speakText: "Satire criticises society through exaggeration.",
    },
    {
      id: "test-203-tf-1",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Irony says one thing but means another." cümlesi ("İroni bir şey söyler ama başkasını kasteder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Irony says one thing but means another.** (Irony)",
      speakText: "Irony says one thing but means another.",
    },
    {
      id: "test-203-tf-2",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"Readers must recognise satire to get the joke." cümlesi ("Şakayı anlamak için okuyucu hicivi tanımalıdır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Readers must recognise satire to get the joke.** (Satire)",
      speakText: "Readers must recognise satire to get the joke.",
    },
    {
      id: "test-203-listen-1",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Sarcasm can wound even when it sounds funny.",
      answer: "Sarcasm can wound even when it sounds funny.",
      acceptedAnswers: [
        "Sarcasm can wound even when it sounds funny.",
        "Sarcasm can wound even when it sounds funny",
      ],
      explanation:
        'Duyulan cümle: **Sarcasm can wound even when it sounds funny.** ("Alaycılık komik duysa bile yaralayabilir.")',
    },
    {
      id: "test-203-listen-2",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Avoid sarcasm in sensitive feedback.",
      answer: "Avoid sarcasm in sensitive feedback.",
      acceptedAnswers: [
        "Avoid sarcasm in sensitive feedback.",
        "Avoid sarcasm in sensitive feedback",
      ],
      explanation:
        'Duyulan cümle: **Avoid sarcasm in sensitive feedback.** ("Hassas geri bildirimde alaycılıktan kaçın.")',
    },
  ],
};
