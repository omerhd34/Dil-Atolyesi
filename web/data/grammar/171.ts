import type { TopicContent } from "@/data/grammar/types";

export const topicContent171: TopicContent = {
  topicId: "171",
  level: "C1",
  title: "İsim Cümlecikleri",
  titleEng: "Noun Clause Structures",
  titleEx: "That-Clause, Wh-Clause, Whether",
  intro:
    "İsim cümlecikleri, bütün bir cümlenin isim gibi davranmasını sağlar; özne, nesne ya da tamamlayıcı olabilir. **\\That\\** bir bilgiyi, **\\whether\\** bir belirsizliği, **\\what / how / why\\** gibi kelimeler ise sorunun konusunu cümleye taşır: **\\What she said surprised me.\\**, **\\Whether he comes is unclear.\\** İçeride soru düzeni değil, düz cümle sırası kullanılır. Edattan sonra **\\if\\** değil **\\whether\\** gelir.",
  testIntro:
    "Bu test, **İsim Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "171-1",
        title: "İsim Cümlecikleri",
        titleEn: "Noun Clause Structures",
        paragraphs: [
          "**İsim Cümlecikleri** **\\That-Clause\\**, **\\Wh-Clause\\**, **\\Whether\\** ile isim öbeğini ön ve arka eklerle genişletir; C1 metinlerde yoğun bilgi taşır.",
          "**\\Pre-Modifiers\\** sıfat ve belirteç sırasını sabitler (opinion–size–age–shape…). **\\Post-Modifiers\\** participle veya relative clause ile ismi genişletir.",
          "**\\Noun Phrase\\** tek başına özne veya nesne olabilir; çekirdek ismi bulmak için önce post-modifier'ı ayır.",
          "Uzun bir **\\Whether\\** öznesi seç; Türkçeye çevirirken parçalara bölerek anlamı koru.",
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
            en: "The fact that she resigned surprised everyone.",
            tr: "İstifa ettiği gerçeği herkesi şaşırttı.",
            note: "That-Clause",
          },
          {
            en: "I hope that you will reconsider.",
            tr: "Yeniden düşünmeni umuyorum.",
            note: "That-Clause",
          },
          {
            en: "I wonder what she meant.",
            tr: "Ne demek istediğini merak ediyorum.",
            note: "Wh-Clause",
          },
          {
            en: "Tell me where they hid the key.",
            tr: "Anahtarı nereye sakladıklarını söyle.",
            note: "Wh-Clause",
          },
          {
            en: "I doubt \\whether\\ he will agree.",
            tr: "Kabul edip etmeyeceğinden şüpheliyim.",
            note: "Whether",
          },
          {
            en: "She asked \\whether\\ the fee includes tax.",
            tr: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
            note: "Whether",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "171-mc-1",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"I wonder what she meant." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne demek istediğini merak ediyorum.",
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ne demek istediğini merak ediyorum.**",
      speakText: "I wonder what she meant.",
    },
    {
      id: "171-mc-2",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"I doubt whether he will agree." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne demek istediğini merak ediyorum.",
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kabul edip etmeyeceğinden şüpheliyim.**",
      speakText: "I doubt whether he will agree.",
    },
    {
      id: "171-mc-3",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Tell me where they _____ the key.** ("Anahtarı nereye sakladıklarını söyle.")',
      options: ["hid", "hidden", "hiding", "hided"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **hid**: Tell me where they hid the key. (Wh-Clause)",
      speakText: "Tell me where they hid the key.",
    },
    {
      id: "171-mc-4",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Tell me where they hid the key." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne demek istediğini merak ediyorum.",
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "Anahtarı nereye sakladıklarını söyle.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Anahtarı nereye sakladıklarını söyle.**",
      speakText: "Tell me where they hid the key.",
    },
    {
      id: "171-mc-5",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"I hope that you will reconsider." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ne demek istediğini merak ediyorum.",
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "Yeniden düşünmeni umuyorum.",
        "Anahtarı nereye sakladıklarını söyle.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yeniden düşünmeni umuyorum.**",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "171-mc-6",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"The fact that she resigned surprised everyone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Anahtarı nereye sakladıklarını söyle.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İstifa ettiği gerçeği herkesi şaşırttı.**",
      speakText: "The fact that she resigned surprised everyone.",
    },
    {
      id: "171-mc-7",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ what she meant.** ("Ne demek istediğini merak ediyorum.")',
      options: ["wonder", "wondering", "to wonder", "wonders"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **wonder**: I wonder what she meant. (Wh-Clause)",
      speakText: "I wonder what she meant.",
    },
    {
      id: "171-mc-8",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"She asked whether the fee includes tax." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeniden düşünmeni umuyorum.",
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Ücretin vergiyi kapsayıp kapsamadığını sordu.**",
      speakText: "She asked whether the fee includes tax.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "171-fb-1",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I doubt _____ he will agree.** ("Kabul edip etmeyeceğinden şüpheliyim.")',
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation:
        "Doğru cevap **whether**: I doubt whether he will agree. (Whether)",
      speakText: "I doubt whether he will agree.",
    },
    {
      id: "171-fb-2",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ that you will reconsider.** ("Yeniden düşünmeni umuyorum.")',
      answer: "hope",
      acceptedAnswers: ["hope"],
      explanation:
        "Doğru cevap **hope**: I hope that you will reconsider. (That-Clause)",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "171-fb-3",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Tell me where they _____ (hide) the key.** ("Anahtarı nereye sakladıklarını söyle.")',
      answer: "hid",
      acceptedAnswers: ["hid"],
      explanation:
        "Doğru cevap **hid**: Tell me where they hid the key. (Wh-Clause)",
      speakText: "Tell me where they hid the key.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "171-tf-1",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Tell me where they hided the key." cümlesi ("Anahtarı nereye sakladıklarını söyle.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hided** yerine **hid** gelmeli: Tell me where they hid the key.",
    },
    {
      id: "171-tf-2",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I hopes that you will reconsider." cümlesi ("Yeniden düşünmeni umuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hopes** yerine **hope** gelmeli: I hope that you will reconsider.",
    },
    {
      id: "171-tf-3",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I wonders what she meant." cümlesi ("Ne demek istediğini merak ediyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wonders** yerine **wonder** gelmeli: I wonder what she meant.",
    },
    {
      id: "171-tf-4",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Tell me where they hid the key." cümlesi ("Anahtarı nereye sakladıklarını söyle.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Tell me where they hid the key.** (Wh-Clause)",
      speakText: "Tell me where they hid the key.",
    },
    {
      id: "171-tf-5",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"She asked whether the fee includes tax." cümlesi ("Ücretin vergiyi kapsayıp kapsamadığını sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She asked whether the fee includes tax.** (Whether)",
      speakText: "She asked whether the fee includes tax.",
    },
    {
      id: "171-tf-6",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I hope that you will reconsider." cümlesi ("Yeniden düşünmeni umuyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I hope that you will reconsider.** (That-Clause)",
      speakText: "I hope that you will reconsider.",
    },
  ],
  exercisesMatching: [
    {
      id: "171-match-1",
      subtopicId: "171-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "171-match-2",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
      ],
    },
    {
      id: "171-match-3",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "171-match-4",
      subtopicId: "171-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
      ],
    },
    {
      id: "171-match-5",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "171-match-6",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "171-match-7",
      subtopicId: "171-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
      ],
    },
    {
      id: "171-match-8",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
    {
      id: "171-match-9",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
      ],
    },
    {
      id: "171-match-10",
      subtopicId: "171-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
      ],
    },
    {
      id: "171-match-11",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
      ],
    },
    {
      id: "171-match-12",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
      ],
    },
    {
      id: "171-match-13",
      subtopicId: "171-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
      ],
    },
    {
      id: "171-match-14",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
      ],
    },
    {
      id: "171-match-15",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "171-cw-1",
      subtopicId: "171-1",
      type: "crossword",
      rows: 4,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Tell me where they _____ (hide) the key. ("Anahtarı nereye sakladıklarını söyle.")',
          answer: "HID",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I doubt _____ he will agree. ("Kabul edip etmeyeceğinden şüpheliyim.")',
          answer: "WHETHER",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'I _____ that you will reconsider. ("Yeniden düşünmeni umuyorum.")',
          answer: "HOPE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I _____ what she meant. ("Ne demek istediğini merak ediyorum.")',
          answer: "WONDER",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "171-listen-1",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She asked whether the fee includes tax.",
      answer: "She asked whether the fee includes tax.",
      acceptedAnswers: [
        "She asked whether the fee includes tax.",
        "She asked whether the fee includes tax",
      ],
      explanation:
        'Duyulan cümle: **She asked whether the fee includes tax.** ("Ücretin vergiyi kapsayıp kapsamadığını sordu.")',
    },
    {
      id: "171-listen-2",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I doubt whether he will agree.",
      answer: "I doubt whether he will agree.",
      acceptedAnswers: [
        "I doubt whether he will agree.",
        "I doubt whether he will agree",
        "I doubt whether he'll agree.",
        "I doubt whether he'll agree",
      ],
      explanation:
        'Duyulan cümle: **I doubt whether he will agree.** ("Kabul edip etmeyeceğinden şüpheliyim.")',
    },
    {
      id: "171-listen-3",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I wonder what she meant.",
      answer: "I wonder what she meant.",
      acceptedAnswers: ["I wonder what she meant.", "I wonder what she meant"],
      explanation:
        'Duyulan cümle: **I wonder what she meant.** ("Ne demek istediğini merak ediyorum.")',
    },
    {
      id: "171-listen-4",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I hope that you will reconsider.",
      answer: "I hope that you will reconsider.",
      acceptedAnswers: [
        "I hope that you will reconsider.",
        "I hope that you will reconsider",
        "I hope that you'll reconsider.",
        "I hope that you'll reconsider",
      ],
      explanation:
        'Duyulan cümle: **I hope that you will reconsider.** ("Yeniden düşünmeni umuyorum.")',
    },
  ],
  test: [
    {
      id: "test-171-mc-1",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Yeniden düşünmeni umuyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I hope that you will reconsider.",
        "I hopes that you will reconsider.",
        "I hoping that you will reconsider.",
        "Tell me where they hid the key.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I hope that you will reconsider.** (That-Clause)",
    },
    {
      id: "test-171-mc-2",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ that you will reconsider.** ("Yeniden düşünmeni umuyorum.")',
      options: ["to hope", "hope", "hopes", "hoping"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **hope**: I hope that you will reconsider. (That-Clause)",
      speakText: "I hope that you will reconsider.",
    },
    {
      id: "test-171-mc-3",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Anahtarı nereye sakladıklarını söyle." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Tell me where they hided the key.",
        "I hope that you will reconsider.",
        "Tell me where they hid the key.",
        "Tell me where they hidden the key.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Tell me where they hid the key.** (Wh-Clause)",
    },
    {
      id: "test-171-mc-4",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ne demek istediğini merak ediyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wondering what she meant.",
        "I wonders what she meant.",
        "I doubt whether he will agree.",
        "I wonder what she meant.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I wonder what she meant.** (Wh-Clause)",
    },
    {
      id: "test-171-fb-1",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She asked _____ the fee includes tax.** ("Ücretin vergiyi kapsayıp kapsamadığını sordu.")',
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation:
        "Doğru cevap **whether**: She asked whether the fee includes tax. (Whether)",
      speakText: "She asked whether the fee includes tax.",
    },
    {
      id: "test-171-fb-2",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ what she meant.** ("Ne demek istediğini merak ediyorum.")',
      answer: "wonder",
      acceptedAnswers: ["wonder"],
      explanation:
        "Doğru cevap **wonder**: I wonder what she meant. (Wh-Clause)",
      speakText: "I wonder what she meant.",
    },
    {
      id: "test-171-tf-1",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I doubt whether he will agree." cümlesi ("Kabul edip etmeyeceğinden şüpheliyim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I doubt whether he will agree.** (Whether)",
      speakText: "I doubt whether he will agree.",
    },
    {
      id: "test-171-tf-2",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"The fact that she resigned surprised everyone." cümlesi ("İstifa ettiği gerçeği herkesi şaşırttı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The fact that she resigned surprised everyone.** (That-Clause)",
      speakText: "The fact that she resigned surprised everyone.",
    },
    {
      id: "test-171-tf-3",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I wonder what she meant." cümlesi ("Ne demek istediğini merak ediyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I wonder what she meant.** (Wh-Clause)",
      speakText: "I wonder what she meant.",
    },
    {
      id: "test-171-listen-1",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Tell me where they hid the key.",
      answer: "Tell me where they hid the key.",
      acceptedAnswers: [
        "Tell me where they hid the key.",
        "Tell me where they hid the key",
      ],
      explanation:
        'Duyulan cümle: **Tell me where they hid the key.** ("Anahtarı nereye sakladıklarını söyle.")',
    },
    {
      id: "test-171-listen-2",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The fact that she resigned surprised everyone.",
      answer: "The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "The fact that she resigned surprised everyone.",
        "The fact that she resigned surprised everyone",
      ],
      explanation:
        'Duyulan cümle: **The fact that she resigned surprised everyone.** ("İstifa ettiği gerçeği herkesi şaşırttı.")',
    },
  ],
};
