import type { TopicContent } from "@/data/grammar/types";

export const topicContent88: TopicContent = {
  topicId: "88",
  level: "B1",
  title: "İlgi Zamirleri",
  titleEng: "Relative Pronouns",
  titleEx: "Who, Whom, Whose, Which, That",
  intro:
    "İlgi zamirleri, cümleciği anlattığı isme bağlar ve her biri farklı bir görev üstlenir. **\\Who\\** kişiyi özne olarak, **\\whom\\** daha resmî dilde nesne olarak gösterir; **\\whose\\** sahiplik bildirir: **\\the woman whose car was stolen\\** (arabası çalınan kadın). **\\Which\\** nesne ve hayvanlar için, **\\that\\** ise tanımlayıcı cümleciklerde her ikisi için kullanılır. Doğru seçim, zamirin kimi anlattığına ve cümlecikteki rolüne bağlıdır.",
  testIntro:
    "Bu test, **İlgi Zamirleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "88-1",
        title: "İlgi Zamirleri",
        titleEn: "Relative Pronouns",
        paragraphs: [
          "**\\Who\\** özne; **\\whom\\** nesne (resmi); **\\whose\\** sahiplik: **\\The student whose project won…\\**",
          "**\\Which\\** nesneler ve hayvanlar; **\\that\\** tanımlayıcıda her ikisi için.",
          "Edilgen veya nesne konumunda **\\whom\\** nadiren konuşmada **\\who\\** ile değiştirilir; yazıda nesne için **\\whom\\** doğru seçenektir.",
          "Her zamir türü için birer örnek cümle topla.",
        ],
        examplesTitle: "İlgi zamirleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The woman \\who\\ \\answered\\ is the manager.",
            tr: "Cevap veren kadın müdür.",
            note: "who (özne)",
          },
          {
            en: "The person \\whom\\ I \\met\\ was friendly.",
            tr: "Tanıştığım kişi samimiydi.",
            note: "whom (nesne)",
          },
          {
            en: "The boy \\whose\\ bike \\was stolen\\ cried.",
            tr: "Bisikleti çalınan çocuk ağladı.",
            note: "whose",
          },
          {
            en: "The dog \\which\\ \\barked\\ all night annoyed us.",
            tr: "Bütün gece havlayan köpek bizi rahatsız etti.",
            note: "which",
          },
          {
            en: "That's the reason \\that\\ \\matters\\ most.",
            tr: "En çok önem taşıyan sebep bu.",
            note: "that",
          },
          {
            en: "The company \\whose\\ logo is blue is hiring.",
            tr: "Logosu mavi olan şirket işe alıyor.",
            note: "whose + şirket",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "88-mc-1",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"Bütün gece havlayan köpek bizi rahatsız etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The dog who barked all night annoyed us.",
        "The dog which barked all night annoyed us.",
        "The boy whose bike was stolen cried.",
        "The dog what barked all night annoyed us.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The dog which barked all night annoyed us.** (which)",
    },
    {
      id: "88-mc-2",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"The company whose logo is blue is hiring." ifadesinin Türkçesi hangisidir?',
      options: [
        "En çok önem taşıyan sebep bu.",
        "Bütün gece havlayan köpek bizi rahatsız etti.",
        "Logosu mavi olan şirket işe alıyor.",
        "Tanıştığım kişi samimiydi.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Logosu mavi olan şirket işe alıyor.**",
      speakText: "The company whose logo is blue is hiring.",
    },
    {
      id: "88-mc-3",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"Cevap veren kadın müdür." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The woman what answered is the manager.",
        "The woman who answering is the manager.",
        "The woman who answer is the manager.",
        "The woman who answered is the manager.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The woman who answered is the manager.** (who (özne))",
    },
    {
      id: "88-mc-4",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The dog _____ barked all night annoyed us.** ("Bütün gece havlayan köpek bizi rahatsız etti.")',
      options: ["who", "what", "which"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **which**: The dog which barked all night annoyed us. (which)",
      speakText: "The dog which barked all night annoyed us.",
    },
    {
      id: "88-mc-5",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"Logosu mavi olan şirket işe alıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The company whom logo is blue is hiring.",
        "The company who's logo is blue is hiring.",
        "The boy whose bike was stolen cried.",
        "The company whose logo is blue is hiring.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The company whose logo is blue is hiring.** (whose + şirket)",
    },
    {
      id: "88-mc-6",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"The dog which barked all night annoyed us." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bütün gece havlayan köpek bizi rahatsız etti.",
        "Logosu mavi olan şirket işe alıyor.",
        "Bisikleti çalınan çocuk ağladı.",
        "Cevap veren kadın müdür.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bütün gece havlayan köpek bizi rahatsız etti.**",
      speakText: "The dog which barked all night annoyed us.",
    },
    {
      id: "88-mc-7",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"The boy whose bike was stolen cried." ifadesinin Türkçesi hangisidir?',
      options: [
        "En çok önem taşıyan sebep bu.",
        "Logosu mavi olan şirket işe alıyor.",
        "Tanıştığım kişi samimiydi.",
        "Bisikleti çalınan çocuk ağladı.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bisikleti çalınan çocuk ağladı.**",
      speakText: "The boy whose bike was stolen cried.",
    },
    {
      id: "88-mc-8",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"That\'s the reason that matters most." ifadesinin Türkçesi hangisidir?',
      options: [
        "Cevap veren kadın müdür.",
        "En çok önem taşıyan sebep bu.",
        "Bisikleti çalınan çocuk ağladı.",
        "Logosu mavi olan şirket işe alıyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **En çok önem taşıyan sebep bu.**",
      speakText: "That's the reason that matters most.",
    },
    {
      id: "88-mc-9",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"En çok önem taşıyan sebep bu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "That's the reason that matters most.",
        "The boy whose bike was stolen cried.",
        "The person whom I met was friendly.",
        "That's the reason what matters most.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **That's the reason that matters most.** (that)",
    },
    {
      id: "88-mc-10",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"The person whom I met was friendly." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bisikleti çalınan çocuk ağladı.",
        "Logosu mavi olan şirket işe alıyor.",
        "Tanıştığım kişi samimiydi.",
        "Bütün gece havlayan köpek bizi rahatsız etti.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Tanıştığım kişi samimiydi.**",
      speakText: "The person whom I met was friendly.",
    },
    {
      id: "88-mc-11",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The person _____ I met was friendly.** ("Tanıştığım kişi samimiydi.")',
      options: ["which", "whose", "whom"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **whom**: The person whom I met was friendly. (whom (nesne))",
      speakText: "The person whom I met was friendly.",
    },
    {
      id: "88-mc-12",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"The woman who answered is the manager." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tanıştığım kişi samimiydi.",
        "Cevap veren kadın müdür.",
        "Logosu mavi olan şirket işe alıyor.",
        "Bisikleti çalınan çocuk ağladı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Cevap veren kadın müdür.**",
      speakText: "The woman who answered is the manager.",
    },
    {
      id: "88-mc-13",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The boy _____ bike was stolen cried.** ("Bisikleti çalınan çocuk ağladı.")',
      options: ["whose", "who's", "whom"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **whose**: The boy whose bike was stolen cried. (whose)",
      speakText: "The boy whose bike was stolen cried.",
    },
    {
      id: "88-mc-14",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"Bisikleti çalınan çocuk ağladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The boy whom bike was stolen cried.",
        "The boy whose bike was stolen cried.",
        "The boy whose bike was steal cried.",
        "The boy who's bike was stolen cried.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The boy whose bike was stolen cried.** (whose)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "88-fb-1",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The company _____ logo is blue is hiring.** ("Logosu mavi olan şirket işe alıyor.")',
      answer: "whose",
      acceptedAnswers: ["whose"],
      explanation:
        "Doğru cevap **whose**: The company whose logo is blue is hiring. (whose + şirket)",
      speakText: "The company whose logo is blue is hiring.",
    },
    {
      id: "88-fb-2",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The boy whose bike _____ (steal) cried.** ("Bisikleti çalınan çocuk ağladı.")',
      answer: "was stolen",
      acceptedAnswers: ["was stolen"],
      explanation:
        "Doğru cevap **was stolen**: The boy whose bike was stolen cried. (whose)",
      speakText: "The boy whose bike was stolen cried.",
    },
    {
      id: "88-fb-3",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The dog which _____ all night annoyed us.** ("Bütün gece havlayan köpek bizi rahatsız etti.")',
      answer: "barked",
      acceptedAnswers: ["barked"],
      explanation:
        "Doğru cevap **barked**: The dog which barked all night annoyed us. (which)",
      speakText: "The dog which barked all night annoyed us.",
    },
    {
      id: "88-fb-4",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **That\'s the reason _____ matters most.** ("En çok önem taşıyan sebep bu.")',
      answer: "that",
      acceptedAnswers: ["that"],
      explanation:
        "Doğru cevap **that**: That's the reason that matters most. (that)",
      speakText: "That's the reason that matters most.",
    },
    {
      id: "88-fb-5",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The person whom I _____ (meet) was friendly.** ("Tanıştığım kişi samimiydi.")',
      answer: "met",
      acceptedAnswers: ["met"],
      explanation:
        "Doğru cevap **met**: The person whom I met was friendly. (whom (nesne))",
      speakText: "The person whom I met was friendly.",
    },
    {
      id: "88-fb-6",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The dog _____ barked all night annoyed us.** ("Bütün gece havlayan köpek bizi rahatsız etti.")',
      answer: "which",
      acceptedAnswers: ["which"],
      explanation:
        "Doğru cevap **which**: The dog which barked all night annoyed us. (which)",
      speakText: "The dog which barked all night annoyed us.",
    },
    {
      id: "88-fb-7",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **That\'s the reason that _____ most.** ("En çok önem taşıyan sebep bu.")',
      answer: "matters",
      acceptedAnswers: ["matters"],
      explanation:
        "Doğru cevap **matters**: That's the reason that matters most. (that)",
      speakText: "That's the reason that matters most.",
    },
    {
      id: "88-fb-8",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The woman who _____ (answer) is the manager.** ("Cevap veren kadın müdür.")',
      answer: "answered",
      acceptedAnswers: ["answered"],
      explanation:
        "Doğru cevap **answered**: The woman who answered is the manager. (who (özne))",
      speakText: "The woman who answered is the manager.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "88-tf-1",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The boy whose bike was stolen cried." cümlesi ("Bisikleti çalınan çocuk ağladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The boy whose bike was stolen cried.** (whose)",
      speakText: "The boy whose bike was stolen cried.",
    },
    {
      id: "88-tf-2",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"That\'s the reason that matters most." cümlesi ("En çok önem taşıyan sebep bu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **That's the reason that matters most.** (that)",
      speakText: "That's the reason that matters most.",
    },
    {
      id: "88-tf-3",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The company whose logo is blue is hiring." cümlesi ("Logosu mavi olan şirket işe alıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The company whose logo is blue is hiring.** (whose + şirket)",
      speakText: "The company whose logo is blue is hiring.",
    },
    {
      id: "88-tf-4",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The person whom I met was friendly." cümlesi ("Tanıştığım kişi samimiydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The person whom I met was friendly.** (whom (nesne))",
      speakText: "The person whom I met was friendly.",
    },
    {
      id: "88-tf-5",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The dog who barked all night annoyed us." cümlesi ("Bütün gece havlayan köpek bizi rahatsız etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who** yerine **which** gelmeli: The dog which barked all night annoyed us.",
    },
    {
      id: "88-tf-6",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The boy whose bike was stole cried." cümlesi ("Bisikleti çalınan çocuk ağladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **was stole** yerine **was stolen** gelmeli: The boy whose bike was stolen cried.",
    },
    {
      id: "88-tf-7",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The company who\'s logo is blue is hiring." cümlesi ("Logosu mavi olan şirket işe alıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **who's** yerine **whose** gelmeli: The company whose logo is blue is hiring.",
    },
    {
      id: "88-tf-8",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"That\'s the reason what matters most." cümlesi ("En çok önem taşıyan sebep bu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **what** yerine **that** gelmeli: That's the reason that matters most.",
    },
  ],
  exercisesMatching: [
    {
      id: "88-match-1",
      subtopicId: "88-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
      ],
    },
    {
      id: "88-match-2",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
      ],
    },
    {
      id: "88-match-3",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
      ],
    },
    {
      id: "88-match-4",
      subtopicId: "88-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
      ],
    },
    {
      id: "88-match-5",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
      ],
    },
    {
      id: "88-match-6",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
      ],
    },
    {
      id: "88-match-7",
      subtopicId: "88-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
      ],
    },
    {
      id: "88-match-8",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
      ],
    },
    {
      id: "88-match-9",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
      ],
    },
    {
      id: "88-match-10",
      subtopicId: "88-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
      ],
    },
    {
      id: "88-match-11",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
      ],
    },
    {
      id: "88-match-12",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The company whose logo is blue is hiring.",
          right: "Logosu mavi olan şirket işe alıyor.",
        },
      ],
    },
    {
      id: "88-match-13",
      subtopicId: "88-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "The woman who answered is the manager.",
          right: "Cevap veren kadın müdür.",
        },
      ],
    },
    {
      id: "88-match-14",
      subtopicId: "88-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The dog which barked all night annoyed us.",
          right: "Bütün gece havlayan köpek bizi rahatsız etti.",
        },
        {
          left: "The person whom I met was friendly.",
          right: "Tanıştığım kişi samimiydi.",
        },
        {
          left: "The boy whose bike was stolen cried.",
          right: "Bisikleti çalınan çocuk ağladı.",
        },
        {
          left: "That's the reason that matters most.",
          right: "En çok önem taşıyan sebep bu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "88-cw-1",
      subtopicId: "88-1",
      type: "crossword",
      rows: 9,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'The dog _____ barked all night annoyed us. ("Bütün gece havlayan köpek bizi rahatsız etti.")',
          answer: "WHICH",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'That\'s the reason _____ matters most. ("En çok önem taşıyan sebep bu.")',
          answer: "THAT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The dog which _____ all night annoyed us. ("Bütün gece havlayan köpek bizi rahatsız etti.")',
          answer: "BARKED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The person _____ I met was friendly. ("Tanıştığım kişi samimiydi.")',
          answer: "WHOM",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'The boy _____ bike was stolen cried. ("Bisikleti çalınan çocuk ağladı.")',
          answer: "WHOSE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'The person whom I _____ (meet) was friendly. ("Tanıştığım kişi samimiydi.")',
          answer: "MET",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'That\'s the reason that _____ most. ("En çok önem taşıyan sebep bu.")',
          answer: "MATTERS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'The woman _____ answered is the manager. ("Cevap veren kadın müdür.")',
          answer: "WHO",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: 'The woman who _____ (answer) is the manager. ("Cevap veren kadın müdür.")',
          answer: "ANSWERED",
          row: 8,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "88-listen-1",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The woman who answered is the manager.",
      answer: "The woman who answered is the manager.",
      acceptedAnswers: [
        "The woman who answered is the manager.",
        "The woman who answered is the manager",
      ],
      explanation:
        'Duyulan cümle: **The woman who answered is the manager.** ("Cevap veren kadın müdür.")',
    },
    {
      id: "88-listen-2",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The dog which barked all night annoyed us.",
      answer: "The dog which barked all night annoyed us.",
      acceptedAnswers: [
        "The dog which barked all night annoyed us.",
        "The dog which barked all night annoyed us",
      ],
      explanation:
        'Duyulan cümle: **The dog which barked all night annoyed us.** ("Bütün gece havlayan köpek bizi rahatsız etti.")',
    },
    {
      id: "88-listen-3",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The boy whose bike was stolen cried.",
      answer: "The boy whose bike was stolen cried.",
      acceptedAnswers: [
        "The boy whose bike was stolen cried.",
        "The boy whose bike was stolen cried",
      ],
      explanation:
        'Duyulan cümle: **The boy whose bike was stolen cried.** ("Bisikleti çalınan çocuk ağladı.")',
    },
    {
      id: "88-listen-4",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The company whose logo is blue is hiring.",
      answer: "The company whose logo is blue is hiring.",
      acceptedAnswers: [
        "The company whose logo is blue is hiring.",
        "The company whose logo is blue is hiring",
      ],
      explanation:
        'Duyulan cümle: **The company whose logo is blue is hiring.** ("Logosu mavi olan şirket işe alıyor.")',
    },
  ],
  test: [
    {
      id: "test-88-mc-1",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        '"Tanıştığım kişi samimiydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The person which I met was friendly.",
        "The person whom I meeted was friendly.",
        "The person whom I met was friendly.",
        "The person whose I met was friendly.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The person whom I met was friendly.** (whom (nesne))",
    },
    {
      id: "test-88-mc-2",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The woman who _____ is the manager.** ("Cevap veren kadın müdür.")',
      options: ["answering", "answered", "answer"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **answered**: The woman who answered is the manager. (who (özne))",
      speakText: "The woman who answered is the manager.",
    },
    {
      id: "test-88-mc-3",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The person whom I _____ was friendly.** ("Tanıştığım kişi samimiydi.")',
      options: ["met", "meeted", "meeting", "meet"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **met**: The person whom I met was friendly. (whom (nesne))",
      speakText: "The person whom I met was friendly.",
    },
    {
      id: "test-88-mc-4",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **That\'s the reason _____ matters most.** ("En çok önem taşıyan sebep bu.")',
      options: ["that", "what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **that**: That's the reason that matters most. (that)",
      speakText: "That's the reason that matters most.",
    },
    {
      id: "test-88-mc-5",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The boy whose bike _____ cried.** ("Bisikleti çalınan çocuk ağladı.")',
      options: ["was stolen", "was stole", "was steal", "was steals"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **was stolen**: The boy whose bike was stolen cried. (whose)",
      speakText: "The boy whose bike was stolen cried.",
    },
    {
      id: "test-88-mc-6",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The woman _____ answered is the manager.** ("Cevap veren kadın müdür.")',
      options: ["which", "who", "what"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **who**: The woman who answered is the manager. (who (özne))",
      speakText: "The woman who answered is the manager.",
    },
    {
      id: "test-88-mc-7",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The company _____ logo is blue is hiring.** ("Logosu mavi olan şirket işe alıyor.")',
      options: ["who's", "whom", "whose"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **whose**: The company whose logo is blue is hiring. (whose + şirket)",
      speakText: "The company whose logo is blue is hiring.",
    },
    {
      id: "test-88-fb-1",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The boy _____ bike was stolen cried.** ("Bisikleti çalınan çocuk ağladı.")',
      answer: "whose",
      acceptedAnswers: ["whose"],
      explanation:
        "Doğru cevap **whose**: The boy whose bike was stolen cried. (whose)",
      speakText: "The boy whose bike was stolen cried.",
    },
    {
      id: "test-88-fb-2",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The woman _____ answered is the manager.** ("Cevap veren kadın müdür.")',
      answer: "who",
      acceptedAnswers: ["who"],
      explanation:
        "Doğru cevap **who**: The woman who answered is the manager. (who (özne))",
      speakText: "The woman who answered is the manager.",
    },
    {
      id: "test-88-fb-3",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The person _____ I met was friendly.** ("Tanıştığım kişi samimiydi.")',
      answer: "whom",
      acceptedAnswers: ["whom"],
      explanation:
        "Doğru cevap **whom**: The person whom I met was friendly. (whom (nesne))",
      speakText: "The person whom I met was friendly.",
    },
    {
      id: "test-88-tf-1",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The woman who answered is the manager." cümlesi ("Cevap veren kadın müdür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The woman who answered is the manager.** (who (özne))",
      speakText: "The woman who answered is the manager.",
    },
    {
      id: "test-88-tf-2",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The person whose I met was friendly." cümlesi ("Tanıştığım kişi samimiydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **whose** yerine **whom** gelmeli: The person whom I met was friendly.",
    },
    {
      id: "test-88-tf-3",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The dog which barked all night annoyed us." cümlesi ("Bütün gece havlayan köpek bizi rahatsız etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The dog which barked all night annoyed us.** (which)",
      speakText: "The dog which barked all night annoyed us.",
    },
    {
      id: "test-88-tf-4",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"The woman which answered is the manager." cümlesi ("Cevap veren kadın müdür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which** yerine **who** gelmeli: The woman who answered is the manager.",
    },
    {
      id: "test-88-listen-1",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "That's the reason that matters most.",
      answer: "That's the reason that matters most.",
      acceptedAnswers: [
        "That's the reason that matters most.",
        "That's the reason that matters most",
      ],
      explanation:
        'Duyulan cümle: **That\'s the reason that matters most.** ("En çok önem taşıyan sebep bu.")',
    },
    {
      id: "test-88-listen-2",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The person whom I met was friendly.",
      answer: "The person whom I met was friendly.",
      acceptedAnswers: [
        "The person whom I met was friendly.",
        "The person whom I met was friendly",
      ],
      explanation:
        'Duyulan cümle: **The person whom I met was friendly.** ("Tanıştığım kişi samimiydi.")',
    },
  ],
};
