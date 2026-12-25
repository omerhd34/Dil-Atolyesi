import type { TopicContent } from "@/data/grammar/types";

export const topicContent14: TopicContent = {
  topicId: "14",
  level: "A1",
  title: "Emir Cümleleri",
  titleEng: "Imperatives",
  titleEx: "Open The Door, Don't Run, Let's Go, Please",
  intro:
    "Emir cümleleri yönerge vermek, uyarmak ve rica etmek için kullanılır. Özne söylenmez, cümle doğrudan fiilin yalın hâliyle başlar: **\\Open the door.\\** Olumsuzunda başa **\\don't\\** gelir: **\\Don't run.\\** **\\Please\\** eklemek emri kibar bir ricaya dönüştürür; **\\let's\\** ise konuşanı da işin içine katarak «hadi yapalım» anlamı verir: **\\Let's go.\\**",
  testIntro:
    "Bu test, **Emir Cümleleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "14-1",
        title: "Emir Cümleleri",
        titleEn: "Imperatives",
        paragraphs: [
          "Emir cümlelerinde **özne yazılmaz**; dinleyiciye doğrudan **yap** veya **yapma** denir. Fiil **mastar (V1)** biçiminde başlar: **\\Open the door.\\** **\\Sit down.\\** Bu yapı talimat, uyarı veya kibar rica için kullanılır.",
          "Olumsuz emirde **\\Don't\\** (veya **\\Do not\\**) fiilden önce gelir: **\\Don't run.\\** **\\Don't be late.\\** **\\Be\\** ile kurulan emirlerde de aynı kural geçerlidir: **\\Don't be sad.\\**",
          "**\\Let's\\** (+ mastar) konuşanı da kapsayan öneri verir: **\\Let's go.\\** = Hadi gidelim. **\\Let's not argue.\\** ile olumsuz öneri kurulur. **\\Please\\** cümlenin başına veya sonuna eklenerek tonu yumuşatır: **\\Please help me.\\** / **\\Help me, please.\\**",
          "Emir tonu sert duyulabilir; günlük dilde **\\please\\**, **\\could you\\** (ileri seviye) veya gülümsemeyle yumuşatılır. Sınıf veya mutfak talimatlarını İngilizce emirlerle prova etmek bu kalıbı hızlı oturtur.",
        ],
        examplesTitle: "Emir kalıpları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Open\\ the door.",
            tr: "Kapıyı aç.",
            note: "Olumlu emir",
          },
          {
            en: "\\Don't\\ run!",
            tr: "Koşma!",
            note: "Olumsuz emir",
          },
          {
            en: "\\Let's\\ go home.",
            tr: "Hadi eve gidelim.",
            note: "Let's — öneri",
          },
          {
            en: "\\Please\\ be quiet.",
            tr: "Lütfen sessiz ol.",
            note: "Please",
          },
          {
            en: "\\Listen\\ carefully.",
            tr: "Dikkatle dinle.",
            note: "V1 başta",
          },
          {
            en: "\\Don't\\ forget your keys.",
            tr: "Anahtarlarını unutma.",
            note: "Don't + V1",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "14-mc-1",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Please be quiet." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hadi eve gidelim.",
        "Anahtarlarını unutma.",
        "Koşma!",
        "Lütfen sessiz ol.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Lütfen sessiz ol.**",
      speakText: "Please be quiet.",
    },
    {
      id: "14-mc-2",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Don\'t forget your keys." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anahtarlarını unutma.",
        "Dikkatle dinle.",
        "Kapıyı aç.",
        "Lütfen sessiz ol.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Anahtarlarını unutma.**",
      speakText: "Don't forget your keys.",
    },
    {
      id: "14-mc-3",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Koşma!" cümlesinin doğru İngilizcesi hangisidir?',
      options: ["Don't run!", "Not run!", "No run!", "Don't forget your keys."],
      correctIndex: 0,
      explanation: "Doğru cümle: **Don't run!** (Olumsuz emir)",
    },
    {
      id: "14-mc-4",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Let\'s go home." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dikkatle dinle.",
        "Lütfen sessiz ol.",
        "Hadi eve gidelim.",
        "Anahtarlarını unutma.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hadi eve gidelim.**",
      speakText: "Let's go home.",
    },
    {
      id: "14-mc-5",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ carefully.** ("Dikkatle dinle.")',
      options: ["To listen", "Listens", "Listen", "Listening"],
      correctIndex: 2,
      explanation: "Doğru cevap **Listen**: Listen carefully. (V1 başta)",
      speakText: "Listen carefully.",
    },
    {
      id: "14-mc-6",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Listen carefully." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kapıyı aç.",
        "Dikkatle dinle.",
        "Koşma!",
        "Anahtarlarını unutma.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Dikkatle dinle.**",
      speakText: "Listen carefully.",
    },
    {
      id: "14-mc-7",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Open the door." ifadesinin Türkçesi hangisidir?',
      options: ["Hadi eve gidelim.", "Kapıyı aç.", "Dikkatle dinle.", "Koşma!"],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Kapıyı aç.**",
      speakText: "Open the door.",
    },
    {
      id: "14-mc-8",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Hadi eve gidelim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Let go home.",
        "Lets go home.",
        "Don't forget your keys.",
        "Let's go home.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Let's go home.** (Let's — öneri)",
    },
    {
      id: "14-mc-9",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **_____ the door.** ("Kapıyı aç.")',
      options: ["Opening", "Open", "To open", "Opens"],
      correctIndex: 1,
      explanation: "Doğru cevap **Open**: Open the door. (Olumlu emir)",
      speakText: "Open the door.",
    },
    {
      id: "14-mc-10",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Kapıyı aç." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Open the door.",
        "Don't forget your keys.",
        "Opening the door.",
        "Opens the door.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Open the door.** (Olumlu emir)",
    },
    {
      id: "14-mc-11",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Don\'t run!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Koşma!",
        "Anahtarlarını unutma.",
        "Kapıyı aç.",
        "Hadi eve gidelim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Koşma!**",
      speakText: "Don't run!",
    },
  ],
  exercisesFillBlank: [
    {
      id: "14-fb-1",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ go home.** ("Hadi eve gidelim.")',
      answer: "Let's",
      acceptedAnswers: ["Let's", "Let us"],
      explanation: "Doğru cevap **Let's**: Let's go home. (Let's — öneri)",
      speakText: "Let's go home.",
    },
    {
      id: "14-fb-2",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ carefully.** ("Dikkatle dinle.")',
      answer: "Listen",
      acceptedAnswers: ["Listen"],
      explanation: "Doğru cevap **Listen**: Listen carefully. (V1 başta)",
      speakText: "Listen carefully.",
    },
    {
      id: "14-fb-3",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ forget your keys.** ("Anahtarlarını unutma.")',
      answer: "Don't",
      acceptedAnswers: ["Don't", "Do not"],
      explanation:
        "Doğru cevap **Don't**: Don't forget your keys. (Don't + V1)",
      speakText: "Don't forget your keys.",
    },
    {
      id: "14-fb-4",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ run!** ("Koşma!")',
      answer: "Don't",
      acceptedAnswers: ["Don't", "Do not"],
      explanation: "Doğru cevap **Don't**: Don't run! (Olumsuz emir)",
      speakText: "Don't run!",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "14-tf-1",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Lets go home." cümlesi ("Hadi eve gidelim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Lets** yerine **Let's** gelmeli: Let's go home.",
    },
    {
      id: "14-tf-2",
      subtopicId: "14-1",
      type: "true_false",
      prompt: '"Don\'t run!" cümlesi ("Koşma!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Don't run!** (Olumsuz emir)",
      speakText: "Don't run!",
    },
    {
      id: "14-tf-3",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Listening carefully." cümlesi ("Dikkatle dinle.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Listening** yerine **Listen** gelmeli: Listen carefully.",
    },
    {
      id: "14-tf-4",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Listen carefully." cümlesi ("Dikkatle dinle.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Listen carefully.** (V1 başta)",
      speakText: "Listen carefully.",
    },
    {
      id: "14-tf-5",
      subtopicId: "14-1",
      type: "true_false",
      prompt: '"Not run!" cümlesi ("Koşma!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **Not** yerine **Don't** gelmeli: Don't run!",
    },
    {
      id: "14-tf-6",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Don\'t forget your keys." cümlesi ("Anahtarlarını unutma.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Don't forget your keys.** (Don't + V1)",
      speakText: "Don't forget your keys.",
    },
    {
      id: "14-tf-7",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Please be quiet." cümlesi ("Lütfen sessiz ol.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Please be quiet.** (Please)",
      speakText: "Please be quiet.",
    },
    {
      id: "14-tf-8",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Not forget your keys." cümlesi ("Anahtarlarını unutma.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Not** yerine **Don't** gelmeli: Don't forget your keys.",
    },
  ],
  exercisesMatching: [
    {
      id: "14-match-1",
      subtopicId: "14-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Don't run!",
          right: "Koşma!",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
      ],
    },
    {
      id: "14-match-2",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
      ],
    },
    {
      id: "14-match-3",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
      ],
    },
    {
      id: "14-match-4",
      subtopicId: "14-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
      ],
    },
    {
      id: "14-match-5",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
      ],
    },
    {
      id: "14-match-6",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
      ],
    },
    {
      id: "14-match-7",
      subtopicId: "14-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
      ],
    },
    {
      id: "14-match-8",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
      ],
    },
    {
      id: "14-match-9",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
      ],
    },
    {
      id: "14-match-10",
      subtopicId: "14-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
      ],
    },
    {
      id: "14-match-11",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Don't run!",
          right: "Koşma!",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
      ],
    },
    {
      id: "14-match-12",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
      ],
    },
    {
      id: "14-match-13",
      subtopicId: "14-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
      ],
    },
    {
      id: "14-match-14",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Please be quiet.",
          right: "Lütfen sessiz ol.",
        },
        {
          left: "Open the door.",
          right: "Kapıyı aç.",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
      ],
    },
    {
      id: "14-match-15",
      subtopicId: "14-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Let's go home.",
          right: "Hadi eve gidelim.",
        },
        {
          left: "Don't forget your keys.",
          right: "Anahtarlarını unutma.",
        },
        {
          left: "Don't run!",
          right: "Koşma!",
        },
        {
          left: "Listen carefully.",
          right: "Dikkatle dinle.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "14-cw-1",
      subtopicId: "14-1",
      type: "crossword",
      rows: 3,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ carefully. ("Dikkatle dinle.")',
          answer: "LISTEN",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ the door. ("Kapıyı aç.")',
          answer: "OPEN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ be quiet. ("Lütfen sessiz ol.")',
          answer: "PLEASE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "14-listen-1",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Let's go home.",
      answer: "Let's go home.",
      acceptedAnswers: [
        "Let's go home.",
        "Let's go home",
        "Let us go home.",
        "Let us go home",
      ],
      explanation: 'Duyulan cümle: **Let\'s go home.** ("Hadi eve gidelim.")',
    },
    {
      id: "14-listen-2",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Don't run!",
      answer: "Don't run!",
      acceptedAnswers: ["Don't run!", "Don't run", "Do not run!", "Do not run"],
      explanation: 'Duyulan cümle: **Don\'t run!** ("Koşma!")',
    },
    {
      id: "14-listen-3",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Please be quiet.",
      answer: "Please be quiet.",
      acceptedAnswers: ["Please be quiet.", "Please be quiet"],
      explanation: 'Duyulan cümle: **Please be quiet.** ("Lütfen sessiz ol.")',
    },
    {
      id: "14-listen-4",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Don't forget your keys.",
      answer: "Don't forget your keys.",
      acceptedAnswers: [
        "Don't forget your keys.",
        "Don't forget your keys",
        "Do not forget your keys.",
        "Do not forget your keys",
      ],
      explanation:
        'Duyulan cümle: **Don\'t forget your keys.** ("Anahtarlarını unutma.")',
    },
  ],
  test: [
    {
      id: "test-14-mc-1",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **_____ run!** ("Koşma!")',
      options: ["Not", "No", "Don't", "Doesn't"],
      correctIndex: 2,
      explanation: "Doğru cevap **Don't**: Don't run! (Olumsuz emir)",
      speakText: "Don't run!",
    },
    {
      id: "test-14-mc-2",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt: '"Dikkatle dinle." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Listen carefully.",
        "Listening carefully.",
        "Listens carefully.",
        "Don't run!",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Listen carefully.** (V1 başta)",
    },
    {
      id: "test-14-mc-3",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ forget your keys.** ("Anahtarlarını unutma.")',
      options: ["Not", "Doesn't", "Don't", "No"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **Don't**: Don't forget your keys. (Don't + V1)",
      speakText: "Don't forget your keys.",
    },
    {
      id: "test-14-mc-4",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ go home.** ("Hadi eve gidelim.")',
      options: ["Let", "Let's", "Lets"],
      correctIndex: 1,
      explanation: "Doğru cevap **Let's**: Let's go home. (Let's — öneri)",
      speakText: "Let's go home.",
    },
    {
      id: "test-14-mc-5",
      subtopicId: "14-1",
      type: "multiple_choice",
      prompt:
        '"Anahtarlarını unutma." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "No forget your keys.",
        "Let's go home.",
        "Not forget your keys.",
        "Don't forget your keys.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Don't forget your keys.** (Don't + V1)",
    },
    {
      id: "test-14-fb-1",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ be quiet.** ("Lütfen sessiz ol.")',
      answer: "Please",
      acceptedAnswers: ["Please"],
      explanation: "Doğru cevap **Please**: Please be quiet. (Please)",
      speakText: "Please be quiet.",
    },
    {
      id: "test-14-fb-2",
      subtopicId: "14-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ the door.** ("Kapıyı aç.")',
      answer: "Open",
      acceptedAnswers: ["Open"],
      explanation: "Doğru cevap **Open**: Open the door. (Olumlu emir)",
      speakText: "Open the door.",
    },
    {
      id: "test-14-tf-1",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Open the door." cümlesi ("Kapıyı aç.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Open the door.** (Olumlu emir)",
      speakText: "Open the door.",
    },
    {
      id: "test-14-tf-2",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Let\'s go home." cümlesi ("Hadi eve gidelim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Let's go home.** (Let's — öneri)",
      speakText: "Let's go home.",
    },
    {
      id: "test-14-tf-3",
      subtopicId: "14-1",
      type: "true_false",
      prompt:
        '"Opening the door." cümlesi ("Kapıyı aç.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Opening** yerine **Open** gelmeli: Open the door.",
    },
    {
      id: "test-14-listen-1",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Listen carefully.",
      answer: "Listen carefully.",
      acceptedAnswers: ["Listen carefully.", "Listen carefully"],
      explanation: 'Duyulan cümle: **Listen carefully.** ("Dikkatle dinle.")',
    },
    {
      id: "test-14-listen-2",
      subtopicId: "14-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Open the door.",
      answer: "Open the door.",
      acceptedAnswers: ["Open the door.", "Open the door"],
      explanation: 'Duyulan cümle: **Open the door.** ("Kapıyı aç.")',
    },
  ],
};
