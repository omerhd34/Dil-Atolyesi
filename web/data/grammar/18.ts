import type { TopicContent } from "@/data/grammar/types";

export const topicContent18: TopicContent = {
  topicId: "18",
  level: "A1",
  title: "Temel Soru Kelimeleri",
  titleEng: "Basic Question Words",
  titleEx: "What, Who, Where, When, Why, How, Which, Whose",
  intro:
    "Soru kelimeleri, «evet» ya da «hayır» ile cevaplanamayan, bilgi isteyen soruları başlatır. **\\What\\** neyi, **\\who\\** kimi, **\\where\\** yeri, **\\when\\** zamanı, **\\why\\** sebebi, **\\how\\** ise biçimi veya yolu sorar. **\\Which\\** belli seçenekler arasından seçim ister, **\\whose\\** sahibini öğrenmek içindir. Türkçede soru kelimesi cümlenin içinde durabilir; İngilizcede en başa gelir: **\\Where do you live?\\**",
  testIntro:
    "Bu test, **Temel Soru Kelimeleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (2), **Doğru / Yanlış** (5) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "18-1",
        title: "Temel Soru Kelimeleri",
        titleEn: "Basic Question Words",
        paragraphs: [
          "Soru kelimeleri (**wh-** kelimeleri) cevabın **türünü** belirler. Cümle geniş zaman veya **\\to be\\** ile kurulduğunda soru kelimesi başa gelir; gerekirse **\\do\\** / **\\does\\** veya **\\am / is / are\\** yardımcı fiil soru kelimesinden sonra gelir.",
          "**\\What\\** şey veya eylem sorar: **\\What is your name?\\** **\\Who\\** kişi: **\\Who is that man?\\** **\\Where\\** yer, **\\when\\** zaman, **\\why\\** sebep, **\\how\\** yöntem veya durum: **\\How are you?\\**",
          "**\\Which\\** sınırlı seçenek arasında seçim ister: **\\Which colour do you prefer, red or blue?\\** **\\Whose\\** sahiplik sorar ve isimle birlikte düşünülür: **\\Whose bag is this?\\**",
          "Önce hangi bilgiyi istediğini netleştir, sonra doğru **wh-** kelimesini seç. Aynı cevabı **yes/no** soruyla alamazsın; wh-sorulara tam bilgi gerekir. Karttaki örnekleri kendi günlük hayatına uyarla.",
        ],
        examplesTitle: "Soru kelimeleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\What\\ is your job?",
            tr: "Mesleğin ne?",
            note: "what — şey / iş",
          },
          {
            en: "\\Who\\ called you?",
            tr: "Seni kim aradı?",
            note: "who — kişi",
          },
          {
            en: "\\Where\\ do you live?",
            tr: "Nerede yaşıyorsun?",
            note: "where — yer",
          },
          {
            en: "\\When\\ does the lesson start?",
            tr: "Ders ne zaman başlıyor?",
            note: "when — zaman",
          },
          {
            en: "\\Why\\ are you late?",
            tr: "Neden geç kaldın?",
            note: "why — sebep",
          },
          {
            en: "\\How\\ do you spell that?",
            tr: "Bunu nasıl hecelersin?",
            note: "how — yöntem",
          },
          {
            en: "\\Which\\ bus goes to the centre?",
            tr: "Merkeze hangi otobüs gider?",
            note: "which — seçenek",
          },
          {
            en: "\\Whose\\ phone is this?",
            tr: "Bu kimin telefonu?",
            note: "whose — sahip",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "18-mc-1",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Why are you late?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Ders ne zaman başlıyor?",
        "Seni kim aradı?",
        "Nerede yaşıyorsun?",
        "Neden geç kaldın?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Neden geç kaldın?**",
      speakText: "Why are you late?",
    },
    {
      id: "18-mc-2",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Who called you?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Seni kim aradı?",
        "Mesleğin ne?",
        "Bu kimin telefonu?",
        "Nerede yaşıyorsun?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Seni kim aradı?**",
      speakText: "Who called you?",
    },
    {
      id: "18-mc-3",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"How do you spell that?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bunu nasıl hecelersin?",
        "Mesleğin ne?",
        "Bu kimin telefonu?",
        "Seni kim aradı?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bunu nasıl hecelersin?**",
      speakText: "How do you spell that?",
    },
    {
      id: "18-mc-4",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        '"Merkeze hangi otobüs gider?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Who bus goes to the centre?",
        "Where do you live?",
        "Where bus goes to the centre?",
        "Which bus goes to the centre?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Which bus goes to the centre?** (which — seçenek)",
    },
    {
      id: "18-mc-5",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ called you?** ("Seni kim aradı?")',
      options: ["Where", "When", "What", "Who"],
      correctIndex: 3,
      explanation: "Doğru cevap **Who**: Who called you? (who — kişi)",
      speakText: "Who called you?",
    },
    {
      id: "18-mc-6",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ do you spell that?** ("Bunu nasıl hecelersin?")',
      options: ["Who", "What", "How", "Where"],
      correctIndex: 2,
      explanation: "Doğru cevap **How**: How do you spell that? (how — yöntem)",
      speakText: "How do you spell that?",
    },
    {
      id: "18-mc-7",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ is your job?** ("Mesleğin ne?")',
      options: ["Who", "Where", "What", "When"],
      correctIndex: 2,
      explanation: "Doğru cevap **What**: What is your job? (what — şey / iş)",
      speakText: "What is your job?",
    },
    {
      id: "18-mc-8",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Whose phone is this?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Neden geç kaldın?",
        "Mesleğin ne?",
        "Bunu nasıl hecelersin?",
        "Bu kimin telefonu?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bu kimin telefonu?**",
      speakText: "Whose phone is this?",
    },
    {
      id: "18-mc-9",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Where do you live?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Mesleğin ne?",
        "Bunu nasıl hecelersin?",
        "Nerede yaşıyorsun?",
        "Ders ne zaman başlıyor?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Nerede yaşıyorsun?**",
      speakText: "Where do you live?",
    },
    {
      id: "18-mc-10",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"What is your job?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Ders ne zaman başlıyor?",
        "Mesleğin ne?",
        "Merkeze hangi otobüs gider?",
        "Neden geç kaldın?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Mesleğin ne?**",
      speakText: "What is your job?",
    },
    {
      id: "18-mc-11",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        '"Ders ne zaman başlıyor?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "When does the lesson start?",
        "What does the lesson start?",
        "How do you spell that?",
        "Who does the lesson start?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **When does the lesson start?** (when — zaman)",
    },
    {
      id: "18-mc-12",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ does the lesson start?** ("Ders ne zaman başlıyor?")',
      options: ["What", "When", "Who", "Where"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **When**: When does the lesson start? (when — zaman)",
      speakText: "When does the lesson start?",
    },
    {
      id: "18-mc-13",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"When does the lesson start?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bunu nasıl hecelersin?",
        "Nerede yaşıyorsun?",
        "Merkeze hangi otobüs gider?",
        "Ders ne zaman başlıyor?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Ders ne zaman başlıyor?**",
      speakText: "When does the lesson start?",
    },
    {
      id: "18-mc-14",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Nerede yaşıyorsun?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What do you live?",
        "Where do you live?",
        "Who called you?",
        "Who do you live?",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Where do you live?** (where — yer)",
    },
    {
      id: "18-mc-15",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ are you late?** ("Neden geç kaldın?")',
      options: ["Where", "Why", "Who", "What"],
      correctIndex: 1,
      explanation: "Doğru cevap **Why**: Why are you late? (why — sebep)",
      speakText: "Why are you late?",
    },
    {
      id: "18-mc-16",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Seni kim aradı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Why are you late?",
        "What called you?",
        "Where called you?",
        "Who called you?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Who called you?** (who — kişi)",
    },
    {
      id: "18-mc-17",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Which bus goes to the centre?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Neden geç kaldın?",
        "Merkeze hangi otobüs gider?",
        "Bu kimin telefonu?",
        "Bunu nasıl hecelersin?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Merkeze hangi otobüs gider?**",
      speakText: "Which bus goes to the centre?",
    },
  ],
  exercisesFillBlank: [
    {
      id: "18-fb-1",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ do you live?** ("Nerede yaşıyorsun?")',
      answer: "Where",
      acceptedAnswers: ["Where"],
      explanation: "Doğru cevap **Where**: Where do you live? (where — yer)",
      speakText: "Where do you live?",
    },
    {
      id: "18-fb-2",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ are you late?** ("Neden geç kaldın?")',
      answer: "Why",
      acceptedAnswers: ["Why"],
      explanation: "Doğru cevap **Why**: Why are you late? (why — sebep)",
      speakText: "Why are you late?",
    },
    {
      id: "18-fb-3",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ called you?** ("Seni kim aradı?")',
      answer: "Who",
      acceptedAnswers: ["Who"],
      explanation: "Doğru cevap **Who**: Who called you? (who — kişi)",
      speakText: "Who called you?",
    },
    {
      id: "18-fb-4",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ phone is this?** ("Bu kimin telefonu?")',
      answer: "Whose",
      acceptedAnswers: ["Whose"],
      explanation:
        "Doğru cevap **Whose**: Whose phone is this? (whose — sahip)",
      speakText: "Whose phone is this?",
    },
    {
      id: "18-fb-5",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ do you spell that?** ("Bunu nasıl hecelersin?")',
      answer: "How",
      acceptedAnswers: ["How"],
      explanation: "Doğru cevap **How**: How do you spell that? (how — yöntem)",
      speakText: "How do you spell that?",
    },
    {
      id: "18-fb-6",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ is your job?** ("Mesleğin ne?")',
      answer: "What",
      acceptedAnswers: ["What"],
      explanation: "Doğru cevap **What**: What is your job? (what — şey / iş)",
      speakText: "What is your job?",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "18-tf-1",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"What called you?" cümlesi ("Seni kim aradı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **What** yerine **Who** gelmeli: Who called you?",
    },
    {
      id: "18-tf-2",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"What do you spell that?" cümlesi ("Bunu nasıl hecelersin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What** yerine **How** gelmeli: How do you spell that?",
    },
    {
      id: "18-tf-3",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Whose phone is this?" cümlesi ("Bu kimin telefonu?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Whose phone is this?** (whose — sahip)",
      speakText: "Whose phone is this?",
    },
    {
      id: "18-tf-4",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Who bus goes to the centre?" cümlesi ("Merkeze hangi otobüs gider?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Who** yerine **Which** gelmeli: Which bus goes to the centre?",
    },
    {
      id: "18-tf-5",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"What are you late?" cümlesi ("Neden geç kaldın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **What** yerine **Why** gelmeli: Why are you late?",
    },
    {
      id: "18-tf-6",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Who is your job?" cümlesi ("Mesleğin ne?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Who** yerine **What** gelmeli: What is your job?",
    },
    {
      id: "18-tf-7",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"What does the lesson start?" cümlesi ("Ders ne zaman başlıyor?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What** yerine **When** gelmeli: When does the lesson start?",
    },
    {
      id: "18-tf-8",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Where do you live?" cümlesi ("Nerede yaşıyorsun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Where do you live?** (where — yer)",
      speakText: "Where do you live?",
    },
    {
      id: "18-tf-9",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Which bus goes to the centre?" cümlesi ("Merkeze hangi otobüs gider?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Which bus goes to the centre?** (which — seçenek)",
      speakText: "Which bus goes to the centre?",
    },
    {
      id: "18-tf-10",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Who called you?" cümlesi ("Seni kim aradı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Who called you?** (who — kişi)",
      speakText: "Who called you?",
    },
    {
      id: "18-tf-11",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Who phone is this?" cümlesi ("Bu kimin telefonu?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Who** yerine **Whose** gelmeli: Whose phone is this?",
    },
  ],
  exercisesMatching: [
    {
      id: "18-match-1",
      subtopicId: "18-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
        {
          left: "Which bus goes to the centre?",
          right: "Merkeze hangi otobüs gider?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
      ],
    },
    {
      id: "18-match-2",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "Where do you live?",
          right: "Nerede yaşıyorsun?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
      ],
    },
    {
      id: "18-match-3",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "Which bus goes to the centre?",
          right: "Merkeze hangi otobüs gider?",
        },
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
      ],
    },
    {
      id: "18-match-4",
      subtopicId: "18-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "Where do you live?",
          right: "Nerede yaşıyorsun?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "Why are you late?",
          right: "Neden geç kaldın?",
        },
      ],
    },
    {
      id: "18-match-5",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
      ],
    },
    {
      id: "18-match-6",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
        {
          left: "Which bus goes to the centre?",
          right: "Merkeze hangi otobüs gider?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
      ],
    },
    {
      id: "18-match-7",
      subtopicId: "18-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Where do you live?",
          right: "Nerede yaşıyorsun?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
      ],
    },
    {
      id: "18-match-8",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Why are you late?",
          right: "Neden geç kaldın?",
        },
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
      ],
    },
    {
      id: "18-match-9",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "Why are you late?",
          right: "Neden geç kaldın?",
        },
        {
          left: "Where do you live?",
          right: "Nerede yaşıyorsun?",
        },
      ],
    },
    {
      id: "18-match-10",
      subtopicId: "18-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
      ],
    },
    {
      id: "18-match-11",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
        {
          left: "Why are you late?",
          right: "Neden geç kaldın?",
        },
        {
          left: "Where do you live?",
          right: "Nerede yaşıyorsun?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
      ],
    },
    {
      id: "18-match-12",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Whose phone is this?",
          right: "Bu kimin telefonu?",
        },
        {
          left: "How do you spell that?",
          right: "Bunu nasıl hecelersin?",
        },
        {
          left: "Which bus goes to the centre?",
          right: "Merkeze hangi otobüs gider?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
      ],
    },
    {
      id: "18-match-13",
      subtopicId: "18-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
        {
          left: "Why are you late?",
          right: "Neden geç kaldın?",
        },
        {
          left: "Which bus goes to the centre?",
          right: "Merkeze hangi otobüs gider?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
      ],
    },
    {
      id: "18-match-14",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Which bus goes to the centre?",
          right: "Merkeze hangi otobüs gider?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
      ],
    },
    {
      id: "18-match-15",
      subtopicId: "18-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Why are you late?",
          right: "Neden geç kaldın?",
        },
        {
          left: "What is your job?",
          right: "Mesleğin ne?",
        },
        {
          left: "Who called you?",
          right: "Seni kim aradı?",
        },
        {
          left: "When does the lesson start?",
          right: "Ders ne zaman başlıyor?",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "18-cw-1",
      subtopicId: "18-1",
      type: "crossword",
      rows: 8,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ do you spell that? ("Bunu nasıl hecelersin?")',
          answer: "HOW",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ phone is this? ("Bu kimin telefonu?")',
          answer: "WHOSE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ are you late? ("Neden geç kaldın?")',
          answer: "WHY",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '_____ is your job? ("Mesleğin ne?")',
          answer: "WHAT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '_____ do you live? ("Nerede yaşıyorsun?")',
          answer: "WHERE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '_____ bus goes to the centre? ("Merkeze hangi otobüs gider?")',
          answer: "WHICH",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '_____ does the lesson start? ("Ders ne zaman başlıyor?")',
          answer: "WHEN",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '_____ called you? ("Seni kim aradı?")',
          answer: "WHO",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "18-listen-1",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "What is your job?",
      answer: "What is your job?",
      acceptedAnswers: ["What is your job?", "What is your job"],
      explanation: 'Duyulan cümle: **What is your job?** ("Mesleğin ne?")',
    },
    {
      id: "18-listen-2",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Where do you live?",
      answer: "Where do you live?",
      acceptedAnswers: ["Where do you live?", "Where do you live"],
      explanation:
        'Duyulan cümle: **Where do you live?** ("Nerede yaşıyorsun?")',
    },
    {
      id: "18-listen-3",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Who called you?",
      answer: "Who called you?",
      acceptedAnswers: ["Who called you?", "Who called you"],
      explanation: 'Duyulan cümle: **Who called you?** ("Seni kim aradı?")',
    },
    {
      id: "18-listen-4",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Which bus goes to the centre?",
      answer: "Which bus goes to the centre?",
      acceptedAnswers: [
        "Which bus goes to the centre?",
        "Which bus goes to the centre",
      ],
      explanation:
        'Duyulan cümle: **Which bus goes to the centre?** ("Merkeze hangi otobüs gider?")',
    },
    {
      id: "18-listen-5",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "When does the lesson start?",
      answer: "When does the lesson start?",
      acceptedAnswers: [
        "When does the lesson start?",
        "When does the lesson start",
      ],
      explanation:
        'Duyulan cümle: **When does the lesson start?** ("Ders ne zaman başlıyor?")',
    },
    {
      id: "18-listen-6",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "How do you spell that?",
      answer: "How do you spell that?",
      acceptedAnswers: ["How do you spell that?", "How do you spell that"],
      explanation:
        'Duyulan cümle: **How do you spell that?** ("Bunu nasıl hecelersin?")',
    },
  ],
  test: [
    {
      id: "test-18-mc-1",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ phone is this?** ("Bu kimin telefonu?")',
      options: ["Whose", "Who's", "Who"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Whose**: Whose phone is this? (whose — sahip)",
      speakText: "Whose phone is this?",
    },
    {
      id: "test-18-mc-2",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Bu kimin telefonu?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Whose phone is this?",
        "Where do you live?",
        "Who phone is this?",
        "Who's phone is this?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Whose phone is this?** (whose — sahip)",
    },
    {
      id: "test-18-mc-3",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Neden geç kaldın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "What are you late?",
        "Who are you late?",
        "Why are you late?",
        "When does the lesson start?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Why are you late?** (why — sebep)",
    },
    {
      id: "test-18-mc-4",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Mesleğin ne?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Who is your job?",
        "Where is your job?",
        "What is your job?",
        "Who called you?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **What is your job?** (what — şey / iş)",
    },
    {
      id: "test-18-mc-5",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ bus goes to the centre?** ("Merkeze hangi otobüs gider?")',
      options: ["Where", "Which", "Who"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Which**: Which bus goes to the centre? (which — seçenek)",
      speakText: "Which bus goes to the centre?",
    },
    {
      id: "test-18-mc-6",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ do you live?** ("Nerede yaşıyorsun?")',
      options: ["Who", "Where", "What", "When"],
      correctIndex: 1,
      explanation: "Doğru cevap **Where**: Where do you live? (where — yer)",
      speakText: "Where do you live?",
    },
    {
      id: "test-18-mc-7",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        '"Bunu nasıl hecelersin?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Who do you spell that?",
        "What do you spell that?",
        "How do you spell that?",
        "Where do you live?",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **How do you spell that?** (how — yöntem)",
    },
    {
      id: "test-18-fb-1",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ does the lesson start?** ("Ders ne zaman başlıyor?")',
      answer: "When",
      acceptedAnswers: ["When"],
      explanation:
        "Doğru cevap **When**: When does the lesson start? (when — zaman)",
      speakText: "When does the lesson start?",
    },
    {
      id: "test-18-fb-2",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ bus goes to the centre?** ("Merkeze hangi otobüs gider?")',
      answer: "Which",
      acceptedAnswers: ["Which"],
      explanation:
        "Doğru cevap **Which**: Which bus goes to the centre? (which — seçenek)",
      speakText: "Which bus goes to the centre?",
    },
    {
      id: "test-18-tf-1",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"When does the lesson start?" cümlesi ("Ders ne zaman başlıyor?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **When does the lesson start?** (when — zaman)",
      speakText: "When does the lesson start?",
    },
    {
      id: "test-18-tf-2",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"What is your job?" cümlesi ("Mesleğin ne?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **What is your job?** (what — şey / iş)",
      speakText: "What is your job?",
    },
    {
      id: "test-18-tf-3",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Why are you late?" cümlesi ("Neden geç kaldın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Why are you late?** (why — sebep)",
      speakText: "Why are you late?",
    },
    {
      id: "test-18-tf-4",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"What do you live?" cümlesi ("Nerede yaşıyorsun?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What** yerine **Where** gelmeli: Where do you live?",
    },
    {
      id: "test-18-tf-5",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"How do you spell that?" cümlesi ("Bunu nasıl hecelersin?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **How do you spell that?** (how — yöntem)",
      speakText: "How do you spell that?",
    },
    {
      id: "test-18-listen-1",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Why are you late?",
      answer: "Why are you late?",
      acceptedAnswers: ["Why are you late?", "Why are you late"],
      explanation: 'Duyulan cümle: **Why are you late?** ("Neden geç kaldın?")',
    },
    {
      id: "test-18-listen-2",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Whose phone is this?",
      answer: "Whose phone is this?",
      acceptedAnswers: ["Whose phone is this?", "Whose phone is this"],
      explanation:
        'Duyulan cümle: **Whose phone is this?** ("Bu kimin telefonu?")',
    },
  ],
};
