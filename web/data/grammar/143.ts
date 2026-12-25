import type { TopicContent } from "@/data/grammar/types";

export const topicContent143: TopicContent = {
  topicId: "143",
  level: "C1",
  title: "İleri Zaman ve Görünüş Yapıları",
  titleEng: "Advanced Tense and Aspect",
  titleEx: "Aspect, Ongoing, Completed, Habitual",
  intro:
    "Zaman (**tense**) olayın ne zaman gerçekleştiğini, görünüş (**aspect**) ise ona nasıl baktığımızı anlatır: süren, tamamlanmış ya da tekrarlanan bir eylem olarak. **\\I read the book\\**, **\\I was reading the book\\** ve **\\I had read the book\\** üçü de geçmiştedir, ama çizdikleri resim farklıdır. **\\She is always complaining\\** örneğinde ise continuous yapı alışkanlığa bir de sitem ekler.",
  testIntro:
    "Bu test, **İleri Zaman ve Görünüş Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "143-1",
        title: "İleri Zaman ve Görünüş Yapıları",
        titleEn: "Advanced Tense and Aspect",
        paragraphs: [
          "**İleri Zaman ve Görünüş Yapıları** **\\Aspect\\**, **\\Ongoing\\**, **\\Completed\\**, **\\Habitual\\** eylemin sürekliliği, tamamlanması ve alışkanlığı arasındaki ince farkları işler.",
          "**\\Aspect\\** biçimle «devam eden / bitmiş» anlamı birleştirir. **\\Ongoing\\** ve **\\Completed\\** anlatıda farklı his verir.",
          "**\\Complex Perfect\\** / **\\Layered Tenses\\** geçmişteki geçmişi katmanlar. **\\Habitual\\** düzenli eylemi gösterir.",
          "Aynı olayı iki cümleyle anlat: biri **\\Aspect\\** sürekliliğinde, diğeri tamamlanmış.",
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
            en: "English \\aspect\\ shows whether an action is ongoing or completed.",
            tr: "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
            note: "Aspect",
          },
          {
            en: "Writers shift \\aspect\\ to change how readers feel time in a story.",
            tr: "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
            note: "narrative",
          },
          {
            en: "The \\ongoing\\ repairs will close the lane until Friday.",
            tr: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
            note: "Ongoing",
          },
          {
            en: "We discussed the \\ongoing\\ negotiations with the union.",
            tr: "Sendika ile süren müzakereleri tartıştık.",
            note: "Ongoing",
          },
          {
            en: "Once the project was \\completed\\, the team celebrated.",
            tr: "Proje tamamlanınca ekip kutladı.",
            note: "Completed",
          },
          {
            en: "She reviewed every \\completed\\ form before submission.",
            tr: "Göndermeden önce tamamlanmış her formu inceledi.",
            note: "Completed",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "143-mc-1",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"She reviewed every completed form before submission." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sendika ile süren müzakereleri tartıştık.",
        "Proje tamamlanınca ekip kutladı.",
        "Göndermeden önce tamamlanmış her formu inceledi.",
        "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Göndermeden önce tamamlanmış her formu inceledi.**",
      speakText: "She reviewed every completed form before submission.",
    },
    {
      id: "143-mc-2",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"We discussed the ongoing negotiations with the union." ifadesinin Türkçesi hangisidir?',
      options: [
        "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        "Sendika ile süren müzakereleri tartıştık.",
        "Proje tamamlanınca ekip kutladı.",
        "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Sendika ile süren müzakereleri tartıştık.**",
      speakText: "We discussed the ongoing negotiations with the union.",
    },
    {
      id: "143-mc-3",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"The ongoing repairs will close the lane until Friday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sendika ile süren müzakereleri tartıştık.",
        "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        "Göndermeden önce tamamlanmış her formu inceledi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.**",
      speakText: "The ongoing repairs will close the lane until Friday.",
    },
    {
      id: "143-mc-4",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"English aspect shows whether an action is ongoing or completed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sendika ile süren müzakereleri tartıştık.",
        "Göndermeden önce tamamlanmış her formu inceledi.",
        "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.**",
      speakText:
        "English aspect shows whether an action is ongoing or completed.",
    },
    {
      id: "143-mc-5",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"Writers shift aspect to change how readers feel time in a story." ifadesinin Türkçesi hangisidir?',
      options: [
        "Göndermeden önce tamamlanmış her formu inceledi.",
        "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        "Sendika ile süren müzakereleri tartıştık.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.**",
      speakText:
        "Writers shift aspect to change how readers feel time in a story.",
    },
    {
      id: "143-mc-6",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"Once the project was completed, the team celebrated." ifadesinin Türkçesi hangisidir?',
      options: [
        "Proje tamamlanınca ekip kutladı.",
        "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        "Göndermeden önce tamamlanmış her formu inceledi.",
        "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Proje tamamlanınca ekip kutladı.**",
      speakText: "Once the project was completed, the team celebrated.",
    },
    {
      id: "143-mc-7",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She reviewed every _____ form before submission.** ("Göndermeden önce tamamlanmış her formu inceledi.")',
      options: ["completing", "complete", "completed"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **completed**: She reviewed every completed form before submission. (Completed)",
      speakText: "She reviewed every completed form before submission.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "143-fb-1",
      subtopicId: "143-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The _____ repairs will close the lane until Friday.** ("Devam eden onarımlar şeridi Cuma\'ya kadar kapatacak.")',
      answer: "ongoing",
      acceptedAnswers: ["ongoing"],
      explanation:
        "Doğru cevap **ongoing**: The ongoing repairs will close the lane until Friday. (Ongoing)",
      speakText: "The ongoing repairs will close the lane until Friday.",
    },
    {
      id: "143-fb-2",
      subtopicId: "143-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We discussed the _____ negotiations with the union.** ("Sendika ile süren müzakereleri tartıştık.")',
      answer: "ongoing",
      acceptedAnswers: ["ongoing"],
      explanation:
        "Doğru cevap **ongoing**: We discussed the ongoing negotiations with the union. (Ongoing)",
      speakText: "We discussed the ongoing negotiations with the union.",
    },
    {
      id: "143-fb-3",
      subtopicId: "143-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **English _____ shows whether an action is ongoing or completed.** ("İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.")',
      answer: "aspect",
      acceptedAnswers: ["aspect"],
      explanation:
        "Doğru cevap **aspect**: English aspect shows whether an action is ongoing or completed. (Aspect)",
      speakText:
        "English aspect shows whether an action is ongoing or completed.",
    },
    {
      id: "143-fb-4",
      subtopicId: "143-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Once the project was _____ (complete), the team celebrated.** ("Proje tamamlanınca ekip kutladı.")',
      answer: "completed",
      acceptedAnswers: ["completed"],
      explanation:
        "Doğru cevap **completed**: Once the project was completed, the team celebrated. (Completed)",
      speakText: "Once the project was completed, the team celebrated.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "143-tf-1",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"She reviewed every completed form before submission." cümlesi ("Göndermeden önce tamamlanmış her formu inceledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She reviewed every completed form before submission.** (Completed)",
      speakText: "She reviewed every completed form before submission.",
    },
    {
      id: "143-tf-2",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"Writers shift aspect to change how readers feel time in a story." cümlesi ("Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Writers shift aspect to change how readers feel time in a story.** (narrative)",
      speakText:
        "Writers shift aspect to change how readers feel time in a story.",
    },
    {
      id: "143-tf-3",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"Once the project was completed, the team celebrated." cümlesi ("Proje tamamlanınca ekip kutladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Once the project was completed, the team celebrated.** (Completed)",
      speakText: "Once the project was completed, the team celebrated.",
    },
    {
      id: "143-tf-4",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"She reviewed every completing form before submission." cümlesi ("Göndermeden önce tamamlanmış her formu inceledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **completing** yerine **completed** gelmeli: She reviewed every completed form before submission.",
    },
    {
      id: "143-tf-5",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"English aspect shows whether an action is ongoing or completed." cümlesi ("İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **English aspect shows whether an action is ongoing or completed.** (Aspect)",
      speakText:
        "English aspect shows whether an action is ongoing or completed.",
    },
    {
      id: "143-tf-6",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"Once the project was complete, the team celebrated." cümlesi ("Proje tamamlanınca ekip kutladı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **complete** yerine **completed** gelmeli: Once the project was completed, the team celebrated.",
    },
  ],
  exercisesMatching: [
    {
      id: "143-match-1",
      subtopicId: "143-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
      ],
    },
    {
      id: "143-match-2",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
      ],
    },
    {
      id: "143-match-3",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
      ],
    },
    {
      id: "143-match-4",
      subtopicId: "143-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
      ],
    },
    {
      id: "143-match-5",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
      ],
    },
    {
      id: "143-match-6",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
      ],
    },
    {
      id: "143-match-7",
      subtopicId: "143-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
      ],
    },
    {
      id: "143-match-8",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
      ],
    },
    {
      id: "143-match-9",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
      ],
    },
    {
      id: "143-match-10",
      subtopicId: "143-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
      ],
    },
    {
      id: "143-match-11",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Once the project was completed, the team celebrated.",
          right: "Proje tamamlanınca ekip kutladı.",
        },
        {
          left: "We discussed the ongoing negotiations with the union.",
          right: "Sendika ile süren müzakereleri tartıştık.",
        },
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
      ],
    },
    {
      id: "143-match-12",
      subtopicId: "143-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Writers shift aspect to change how readers feel time in a story.",
          right:
            "Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.",
        },
        {
          left: "The ongoing repairs will close the lane until Friday.",
          right: "Devam eden onarımlar şeridi Cuma'ya kadar kapatacak.",
        },
        {
          left: "She reviewed every completed form before submission.",
          right: "Göndermeden önce tamamlanmış her formu inceledi.",
        },
        {
          left: "English aspect shows whether an action is ongoing or completed.",
          right:
            "İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "143-cw-1",
      subtopicId: "143-1",
      type: "crossword",
      rows: 3,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'English _____ shows whether an action is ongoing or completed. ("İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.")',
          answer: "ASPECT",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Once the project was _____ (complete), the team celebrated. ("Proje tamamlanınca ekip kutladı.")',
          answer: "COMPLETED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The _____ repairs will close the lane until Friday. ("Devam eden onarımlar şeridi Cuma\'ya kadar kapatacak.")',
          answer: "ONGOING",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "143-listen-1",
      subtopicId: "143-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText:
        "English aspect shows whether an action is ongoing or completed.",
      answer: "English aspect shows whether an action is ongoing or completed.",
      acceptedAnswers: [
        "English aspect shows whether an action is ongoing or completed.",
        "English aspect shows whether an action is ongoing or completed",
      ],
      explanation:
        'Duyulan cümle: **English aspect shows whether an action is ongoing or completed.** ("İngilizcede görünüş eylemin sürüp sürmediğini veya bittiğini gösterir.")',
    },
    {
      id: "143-listen-2",
      subtopicId: "143-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Once the project was completed, the team celebrated.",
      answer: "Once the project was completed, the team celebrated.",
      acceptedAnswers: [
        "Once the project was completed, the team celebrated.",
        "Once the project was completed the team celebrated.",
        "Once the project was completed, the team celebrated",
      ],
      explanation:
        'Duyulan cümle: **Once the project was completed, the team celebrated.** ("Proje tamamlanınca ekip kutladı.")',
    },
    {
      id: "143-listen-3",
      subtopicId: "143-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She reviewed every completed form before submission.",
      answer: "She reviewed every completed form before submission.",
      acceptedAnswers: [
        "She reviewed every completed form before submission.",
        "She reviewed every completed form before submission",
      ],
      explanation:
        'Duyulan cümle: **She reviewed every completed form before submission.** ("Göndermeden önce tamamlanmış her formu inceledi.")',
    },
    {
      id: "143-listen-4",
      subtopicId: "143-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The ongoing repairs will close the lane until Friday.",
      answer: "The ongoing repairs will close the lane until Friday.",
      acceptedAnswers: [
        "The ongoing repairs will close the lane until Friday.",
        "The ongoing repairs will close the lane until Friday",
      ],
      explanation:
        'Duyulan cümle: **The ongoing repairs will close the lane until Friday.** ("Devam eden onarımlar şeridi Cuma\'ya kadar kapatacak.")',
    },
  ],
  test: [
    {
      id: "test-143-mc-1",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"Göndermeden önce tamamlanmış her formu inceledi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "English aspect shows whether an action is ongoing or completed.",
        "She reviewed every completed form before submission.",
        "She reviewed every completing form before submission.",
        "She reviewed every complete form before submission.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She reviewed every completed form before submission.** (Completed)",
    },
    {
      id: "test-143-mc-2",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Once the project was _____, the team celebrated.** ("Proje tamamlanınca ekip kutladı.")',
      options: ["complete", "completed", "completes"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **completed**: Once the project was completed, the team celebrated. (Completed)",
      speakText: "Once the project was completed, the team celebrated.",
    },
    {
      id: "test-143-mc-3",
      subtopicId: "143-1",
      type: "multiple_choice",
      prompt:
        '"Proje tamamlanınca ekip kutladı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Once the project was completed, the team celebrated.",
        "Once the project was complete, the team celebrated.",
        "Writers shift aspect to change how readers feel time in a story.",
        "Once the project was completes, the team celebrated.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Once the project was completed, the team celebrated.** (Completed)",
    },
    {
      id: "test-143-fb-1",
      subtopicId: "143-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She reviewed every _____ (complete) form before submission.** ("Göndermeden önce tamamlanmış her formu inceledi.")',
      answer: "completed",
      acceptedAnswers: ["completed"],
      explanation:
        "Doğru cevap **completed**: She reviewed every completed form before submission. (Completed)",
      speakText: "She reviewed every completed form before submission.",
    },
    {
      id: "test-143-fb-2",
      subtopicId: "143-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Writers shift _____ to change how readers feel time in a story.** ("Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.")',
      answer: "aspect",
      acceptedAnswers: ["aspect"],
      explanation:
        "Doğru cevap **aspect**: Writers shift aspect to change how readers feel time in a story. (narrative)",
      speakText:
        "Writers shift aspect to change how readers feel time in a story.",
    },
    {
      id: "test-143-tf-1",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"We discussed the ongoing negotiations with the union." cümlesi ("Sendika ile süren müzakereleri tartıştık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We discussed the ongoing negotiations with the union.** (Ongoing)",
      speakText: "We discussed the ongoing negotiations with the union.",
    },
    {
      id: "test-143-tf-2",
      subtopicId: "143-1",
      type: "true_false",
      prompt:
        '"The ongoing repairs will close the lane until Friday." cümlesi ("Devam eden onarımlar şeridi Cuma\'ya kadar kapatacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The ongoing repairs will close the lane until Friday.** (Ongoing)",
      speakText: "The ongoing repairs will close the lane until Friday.",
    },
    {
      id: "test-143-listen-1",
      subtopicId: "143-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We discussed the ongoing negotiations with the union.",
      answer: "We discussed the ongoing negotiations with the union.",
      acceptedAnswers: [
        "We discussed the ongoing negotiations with the union.",
        "We discussed the ongoing negotiations with the union",
      ],
      explanation:
        'Duyulan cümle: **We discussed the ongoing negotiations with the union.** ("Sendika ile süren müzakereleri tartıştık.")',
    },
    {
      id: "test-143-listen-2",
      subtopicId: "143-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText:
        "Writers shift aspect to change how readers feel time in a story.",
      answer:
        "Writers shift aspect to change how readers feel time in a story.",
      acceptedAnswers: [
        "Writers shift aspect to change how readers feel time in a story.",
        "Writers shift aspect to change how readers feel time in a story",
      ],
      explanation:
        'Duyulan cümle: **Writers shift aspect to change how readers feel time in a story.** ("Yazarlar görünüşü değiştirerek okuyucunun zamanı hissetme biçimini değiştirir.")',
    },
  ],
};
