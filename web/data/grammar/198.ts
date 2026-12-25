import type { TopicContent } from "@/data/grammar/types";

export const topicContent198: TopicContent = {
  topicId: "198",
  level: "C2",
  title: "İma ve Önvarsayım",
  titleEng: "Implicature and Presupposition",
  titleEx: "Implicature, Presupposition, Grice",
  intro:
    "**İma**, söylenmeyen ama anlaşılması beklenen anlamdır: **\\Some of the students passed.\\** cümlesi, hepsinin geçmediğini düşündürür. **Önvarsayım** ise cümlenin baştan doğru kabul ettiği bilgidir: **\\She stopped smoking\\** demek için önceden içiyor olması gerekir. Dilbilimci **Grice**, konuşanların doğru, yeterli, ilgili ve açık olmaya çalıştığını söyler; ima çoğunlukla bu beklenti bilerek bozulduğunda doğar.",
  testIntro:
    "Bu test, **İma ve Önvarsayım** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "198-1",
        title: "İma ve Önvarsayım",
        titleEn: "Implicature and Presupposition",
        paragraphs: [
          "**İma ve Önvarsayım** **\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Implicature\\**, birinde **\\Grice\\** farkını hissettir.",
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
            en: "Saying 'Some students passed' implicates not all did.",
            tr: "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
            note: "Implicature",
          },
          {
            en: "Conversational \\implicature\\ fills gaps politely.",
            tr: "Söylem içi implicature boşlukları kibarca doldurur.",
            note: "Implicature",
          },
          {
            en: "Again presupposes something happened before.",
            tr: "Again bir şeyin daha önce olduğunu varsayar.",
            note: "Presupposition",
          },
          {
            en: "Questions can smuggle \\presupposition\\ in.",
            tr: "Sorular varsayımı içeri sızdırabilir.",
            note: "Presupposition",
          },
          {
            en: "\\Grice\\'s maxims explain cooperative conversation.",
            tr: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
            note: "Grice",
          },
          {
            en: "Flouting a \\Grice\\ maxim can create humour.",
            tr: "Grice ilkesini ihlal etmek mizah yaratabilir.",
            note: "Grice",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "198-mc-1",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Sorular varsayımı içeri sızdırabilir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Grice ilkeleri işbirlikçi konuşmayı açıklar.**",
      speakText: "Grice's maxims explain cooperative conversation.",
    },
    {
      id: "198-mc-2",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Questions can smuggle presupposition in." ifadesinin Türkçesi hangisidir?',
      options: [
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        "Sorular varsayımı içeri sızdırabilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Sorular varsayımı içeri sızdırabilir.**",
      speakText: "Questions can smuggle presupposition in.",
    },
    {
      id: "198-mc-3",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Conversational implicature fills gaps politely." ifadesinin Türkçesi hangisidir?',
      options: [
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Sorular varsayımı içeri sızdırabilir.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Söylem içi implicature boşlukları kibarca doldurur.**",
      speakText: "Conversational implicature fills gaps politely.",
    },
    {
      id: "198-mc-4",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"Saying 'Some students passed' implicates not all did.\" ifadesinin Türkçesi hangisidir?",
      options: [
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Again bir şeyin daha önce olduğunu varsayar.",
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.**",
      speakText: "Saying 'Some students passed' implicates not all did.",
    },
    {
      id: "198-mc-5",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Flouting a Grice maxim can create humour." ifadesinin Türkçesi hangisidir?',
      options: [
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "Söylem içi implicature boşlukları kibarca doldurur.",
        "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Grice ilkesini ihlal etmek mizah yaratabilir.**",
      speakText: "Flouting a Grice maxim can create humour.",
    },
    {
      id: "198-mc-6",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Again presupposes something happened before." ifadesinin Türkçesi hangisidir?',
      options: [
        "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        "Grice ilkesini ihlal etmek mizah yaratabilir.",
        "Sorular varsayımı içeri sızdırabilir.",
        "Again bir şeyin daha önce olduğunu varsayar.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Again bir şeyin daha önce olduğunu varsayar.**",
      speakText: "Again presupposes something happened before.",
    },
    {
      id: "198-mc-7",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "Boşluğa hangisi gelmelidir? **Saying 'Some students passed' implicates not all _____.** (\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\")",
      options: ["do", "does", "was", "did"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **did**: Saying 'Some students passed' implicates not all did. (Implicature)",
      speakText: "Saying 'Some students passed' implicates not all did.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "198-fb-1",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Questions can smuggle _____ in.** ("Sorular varsayımı içeri sızdırabilir.")',
      answer: "presupposition",
      acceptedAnswers: ["presupposition"],
      explanation:
        "Doğru cevap **presupposition**: Questions can smuggle presupposition in. (Presupposition)",
      speakText: "Questions can smuggle presupposition in.",
    },
    {
      id: "198-fb-2",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____\'s maxims explain cooperative conversation.** ("Grice ilkeleri işbirlikçi konuşmayı açıklar.")',
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation:
        "Doğru cevap **Grice**: Grice's maxims explain cooperative conversation. (Grice)",
      speakText: "Grice's maxims explain cooperative conversation.",
    },
    {
      id: "198-fb-3",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        "Boşluğu doldur: **Saying 'Some students passed' implicates not all _____.** (\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\")",
      answer: "did",
      acceptedAnswers: ["did"],
      explanation:
        "Doğru cevap **did**: Saying 'Some students passed' implicates not all did. (Implicature)",
      speakText: "Saying 'Some students passed' implicates not all did.",
    },
    {
      id: "198-fb-4",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Conversational _____ fills gaps politely.** ("Söylem içi implicature boşlukları kibarca doldurur.")',
      answer: "implicature",
      acceptedAnswers: ["implicature"],
      explanation:
        "Doğru cevap **implicature**: Conversational implicature fills gaps politely. (Implicature)",
      speakText: "Conversational implicature fills gaps politely.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "198-tf-1",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Again presupposes something happened before." cümlesi ("Again bir şeyin daha önce olduğunu varsayar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Again presupposes something happened before.** (Presupposition)",
      speakText: "Again presupposes something happened before.",
    },
    {
      id: "198-tf-2",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Saying 'Some students passed' implicates not all did.\" cümlesi (\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\") dilbilgisi açısından doğrudur.",
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Saying 'Some students passed' implicates not all did.** (Implicature)",
      speakText: "Saying 'Some students passed' implicates not all did.",
    },
    {
      id: "198-tf-3",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        "\"Saying 'Some students passed' implicates not all does.\" cümlesi (\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\") dilbilgisi açısından doğrudur.",
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: Saying 'Some students passed' implicates not all did.",
    },
    {
      id: "198-tf-4",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Conversational implicature fills gaps politely." cümlesi ("Söylem içi implicature boşlukları kibarca doldurur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Conversational implicature fills gaps politely.** (Implicature)",
      speakText: "Conversational implicature fills gaps politely.",
    },
    {
      id: "198-tf-5",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Grice\'s maxims explain cooperative conversation." cümlesi ("Grice ilkeleri işbirlikçi konuşmayı açıklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Grice's maxims explain cooperative conversation.** (Grice)",
      speakText: "Grice's maxims explain cooperative conversation.",
    },
    {
      id: "198-tf-6",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Again presupposes something happening before." cümlesi ("Again bir şeyin daha önce olduğunu varsayar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **happening** yerine **happened** gelmeli: Again presupposes something happened before.",
    },
  ],
  exercisesMatching: [
    {
      id: "198-match-1",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
      ],
    },
    {
      id: "198-match-2",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
      ],
    },
    {
      id: "198-match-3",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
      ],
    },
    {
      id: "198-match-4",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
      ],
    },
    {
      id: "198-match-5",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
      ],
    },
    {
      id: "198-match-6",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
      ],
    },
    {
      id: "198-match-7",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
      ],
    },
    {
      id: "198-match-8",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
      ],
    },
    {
      id: "198-match-9",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
      ],
    },
    {
      id: "198-match-10",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
      ],
    },
    {
      id: "198-match-11",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Flouting a Grice maxim can create humour.",
          right: "Grice ilkesini ihlal etmek mizah yaratabilir.",
        },
      ],
    },
    {
      id: "198-match-12",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
      ],
    },
    {
      id: "198-match-13",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
      ],
    },
    {
      id: "198-match-14",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Conversational implicature fills gaps politely.",
          right: "Söylem içi implicature boşlukları kibarca doldurur.",
        },
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
      ],
    },
    {
      id: "198-match-15",
      subtopicId: "198-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Questions can smuggle presupposition in.",
          right: "Sorular varsayımı içeri sızdırabilir.",
        },
        {
          left: "Saying 'Some students passed' implicates not all did.",
          right:
            "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
        },
        {
          left: "Grice's maxims explain cooperative conversation.",
          right: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
        },
        {
          left: "Again presupposes something happened before.",
          right: "Again bir şeyin daha önce olduğunu varsayar.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "198-cw-1",
      subtopicId: "198-1",
      type: "crossword",
      rows: 5,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Conversational _____ fills gaps politely. ("Söylem içi implicature boşlukları kibarca doldurur.")',
          answer: "IMPLICATURE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Questions can smuggle _____ in. ("Sorular varsayımı içeri sızdırabilir.")',
          answer: "PRESUPPOSITION",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Again presupposes something _____ (happen) before. ("Again bir şeyin daha önce olduğunu varsayar.")',
          answer: "HAPPENED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '_____\'s maxims explain cooperative conversation. ("Grice ilkeleri işbirlikçi konuşmayı açıklar.")',
          answer: "GRICE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: "Saying 'Some students passed' implicates not all _____. (\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\")",
          answer: "DID",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "198-listen-1",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Conversational implicature fills gaps politely.",
      answer: "Conversational implicature fills gaps politely.",
      acceptedAnswers: [
        "Conversational implicature fills gaps politely.",
        "Conversational implicature fills gaps politely",
      ],
      explanation:
        'Duyulan cümle: **Conversational implicature fills gaps politely.** ("Söylem içi implicature boşlukları kibarca doldurur.")',
    },
    {
      id: "198-listen-2",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Saying 'Some students passed' implicates not all did.",
      answer: "Saying 'Some students passed' implicates not all did.",
      acceptedAnswers: [
        "Saying 'Some students passed' implicates not all did.",
        "Saying 'Some students passed' implicates not all did",
      ],
      explanation:
        "Duyulan cümle: **Saying 'Some students passed' implicates not all did.** (\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\")",
    },
    {
      id: "198-listen-3",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Flouting a Grice maxim can create humour.",
      answer: "Flouting a Grice maxim can create humour.",
      acceptedAnswers: [
        "Flouting a Grice maxim can create humour.",
        "Flouting a Grice maxim can create humour",
      ],
      explanation:
        'Duyulan cümle: **Flouting a Grice maxim can create humour.** ("Grice ilkesini ihlal etmek mizah yaratabilir.")',
    },
    {
      id: "198-listen-4",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Grice's maxims explain cooperative conversation.",
      answer: "Grice's maxims explain cooperative conversation.",
      acceptedAnswers: [
        "Grice's maxims explain cooperative conversation.",
        "Grice's maxims explain cooperative conversation",
      ],
      explanation:
        'Duyulan cümle: **Grice\'s maxims explain cooperative conversation.** ("Grice ilkeleri işbirlikçi konuşmayı açıklar.")',
    },
  ],
  test: [
    {
      id: "test-198-mc-1",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        '"Again bir şeyin daha önce olduğunu varsayar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Conversational implicature fills gaps politely.",
        "Again presupposes something happen before.",
        "Again presupposes something happening before.",
        "Again presupposes something happened before.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Again presupposes something happened before.** (Presupposition)",
    },
    {
      id: "test-198-mc-2",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Again presupposes something _____ before.** ("Again bir şeyin daha önce olduğunu varsayar.")',
      options: ["happen", "happened", "happening"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **happened**: Again presupposes something happened before. (Presupposition)",
      speakText: "Again presupposes something happened before.",
    },
    {
      id: "test-198-mc-3",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        "\"'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.\" cümlesinin doğru İngilizcesi hangisidir?",
      options: [
        "Saying 'Some students passed' implicates not all did.",
        "Grice's maxims explain cooperative conversation.",
        "Saying 'Some students passed' implicates not all does.",
        "Saying 'Some students passed' implicates not all do.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Saying 'Some students passed' implicates not all did.** (Implicature)",
    },
    {
      id: "test-198-fb-1",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Flouting a _____ maxim can create humour.** ("Grice ilkesini ihlal etmek mizah yaratabilir.")',
      answer: "Grice",
      acceptedAnswers: ["Grice"],
      explanation:
        "Doğru cevap **Grice**: Flouting a Grice maxim can create humour. (Grice)",
      speakText: "Flouting a Grice maxim can create humour.",
    },
    {
      id: "test-198-fb-2",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Again presupposes something _____ (happen) before.** ("Again bir şeyin daha önce olduğunu varsayar.")',
      answer: "happened",
      acceptedAnswers: ["happened"],
      explanation:
        "Doğru cevap **happened**: Again presupposes something happened before. (Presupposition)",
      speakText: "Again presupposes something happened before.",
    },
    {
      id: "test-198-tf-1",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Flouting a Grice maxim can create humour." cümlesi ("Grice ilkesini ihlal etmek mizah yaratabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Flouting a Grice maxim can create humour.** (Grice)",
      speakText: "Flouting a Grice maxim can create humour.",
    },
    {
      id: "test-198-tf-2",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"Questions can smuggle presupposition in." cümlesi ("Sorular varsayımı içeri sızdırabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Questions can smuggle presupposition in.** (Presupposition)",
      speakText: "Questions can smuggle presupposition in.",
    },
    {
      id: "test-198-listen-1",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Questions can smuggle presupposition in.",
      answer: "Questions can smuggle presupposition in.",
      acceptedAnswers: [
        "Questions can smuggle presupposition in.",
        "Questions can smuggle presupposition in",
      ],
      explanation:
        'Duyulan cümle: **Questions can smuggle presupposition in.** ("Sorular varsayımı içeri sızdırabilir.")',
    },
    {
      id: "test-198-listen-2",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Again presupposes something happened before.",
      answer: "Again presupposes something happened before.",
      acceptedAnswers: [
        "Again presupposes something happened before.",
        "Again presupposes something happened before",
      ],
      explanation:
        'Duyulan cümle: **Again presupposes something happened before.** ("Again bir şeyin daha önce olduğunu varsayar.")',
    },
  ],
};
