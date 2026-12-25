import type { TopicContent } from "@/data/grammar/types";

export const topicContent78: TopicContent = {
  topicId: "78",
  level: "B1",
  title: "Modal Perfect Yapıları",
  titleEng: "Modal Perfect Structures",
  titleEx: "Must Have, Can't Have, Could Have, May Have, Might Have",
  intro:
    "**Modal perfect**, geçmişte olmuş olabilecek şeyler hakkında bugünden tahmin yürütür. Kalıbı modal + **\\have\\** + **V3** şeklindedir: **\\She must have forgotten.\\** (Unutmuş olmalı.), **\\He can't have seen us.\\** (Bizi görmüş olamaz.) **\\May have\\** ve **\\might have\\** açık bir ihtimali, **\\could have\\** ise hem ihtimali hem de mümkünken gerçekleşmemiş olanı anlatabilir. **\\Have\\** hiçbir öznede **\\has\\** olmaz.",
  testIntro:
    "Bu test, **Modal Perfect Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "78-1",
        title: "Modal Perfect Yapıları",
        titleEn: "Modal Perfect Structures",
        paragraphs: [
          "Geçmiş çıkarım: **\\modal + have + V3\\**. **\\must have\\** güçlü kanıt: **\\He must have left early.\\** **\\can't have\\** imkânsızlık: **\\She can't have forgotten; she's very careful.\\**",
          "**\\Could have\\** / **\\may have\\** / **\\might have\\** zayıf geçmiş olasılık: **\\They might have missed the bus.\\**",
          "Zorunluluk anlamındaki **\\must\\** ile çıkarım **\\must have\\** karıştırılmamalı; ikincisinde **\\have + V3\\** zorunludur.",
          "Dünkü bir gizemi çöz: üç cümle **\\must have\\**, **\\can't have\\**, **\\might have\\** içersin.",
        ],
        examplesTitle: "Modal perfect",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\must have forgotten\\ the meeting.",
            tr: "Toplantıyı unutmuş olmalı.",
            note: "must have",
          },
          {
            en: "She \\can't have said\\ that — it isn't like her.",
            tr: "Onu söylemiş olamaz — ona benzemez.",
            note: "can't have",
          },
          {
            en: "They \\might have taken\\ the wrong road.",
            tr: "Yanlış yola girmiş olabilirler.",
            note: "might have",
          },
          {
            en: "You \\could have warned\\ me!",
            tr: "Beni uyarmış olabilirdin!",
            note: "could have",
          },
          {
            en: "He \\may have left\\ his phone at home.",
            tr: "Telefonunu evde unutmuş olabilir.",
            note: "may have",
          },
          {
            en: "The package \\must have arrived\\ by now.",
            tr: "Paket şimdiye gelmiş olmalı.",
            note: "kanıt",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "78-mc-1",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"They might have taken the wrong road." ifadesinin Türkçesi hangisidir?',
      options: [
        "Telefonunu evde unutmuş olabilir.",
        "Paket şimdiye gelmiş olmalı.",
        "Yanlış yola girmiş olabilirler.",
        "Beni uyarmış olabilirdin!",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yanlış yola girmiş olabilirler.**",
      speakText: "They might have taken the wrong road.",
    },
    {
      id: "78-mc-2",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ that — it isn\'t like her.** ("Onu söylemiş olamaz — ona benzemez.")',
      options: [
        "can't have said",
        "can't have say",
        "can't have saying",
        "can't have sayed",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **can't have said**: She can't have said that — it isn't like her. (can't have)",
      speakText: "She can't have said that — it isn't like her.",
    },
    {
      id: "78-mc-3",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"He may have left his phone at home." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantıyı unutmuş olmalı.",
        "Telefonunu evde unutmuş olabilir.",
        "Yanlış yola girmiş olabilirler.",
        "Paket şimdiye gelmiş olmalı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Telefonunu evde unutmuş olabilir.**",
      speakText: "He may have left his phone at home.",
    },
    {
      id: "78-mc-4",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"He must have forgotten the meeting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yanlış yola girmiş olabilirler.",
        "Toplantıyı unutmuş olmalı.",
        "Telefonunu evde unutmuş olabilir.",
        "Onu söylemiş olamaz — ona benzemez.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Toplantıyı unutmuş olmalı.**",
      speakText: "He must have forgotten the meeting.",
    },
    {
      id: "78-mc-5",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ the meeting.** ("Toplantıyı unutmuş olmalı.")',
      options: [
        "must have forgotten",
        "must have forgeting",
        "must have forgot",
        "must have forget",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must have forgotten**: He must have forgotten the meeting. (must have)",
      speakText: "He must have forgotten the meeting.",
    },
    {
      id: "78-mc-6",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"Paket şimdiye gelmiş olmalı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The package must have arrive by now.",
        "You could have warned me!",
        "The package must have arriving by now.",
        "The package must have arrived by now.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **The package must have arrived by now.** (kanıt)",
    },
    {
      id: "78-mc-7",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt: '"You could have warned me!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Onu söylemiş olamaz — ona benzemez.",
        "Yanlış yola girmiş olabilirler.",
        "Paket şimdiye gelmiş olmalı.",
        "Beni uyarmış olabilirdin!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Beni uyarmış olabilirdin!**",
      speakText: "You could have warned me!",
    },
    {
      id: "78-mc-8",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The package _____ by now.** ("Paket şimdiye gelmiş olmalı.")',
      options: [
        "must have arrived",
        "must have arrive",
        "musts have arrived",
        "must have arriving",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **must have arrived**: The package must have arrived by now. (kanıt)",
      speakText: "The package must have arrived by now.",
    },
    {
      id: "78-mc-9",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"The package must have arrived by now." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantıyı unutmuş olmalı.",
        "Telefonunu evde unutmuş olabilir.",
        "Paket şimdiye gelmiş olmalı.",
        "Beni uyarmış olabilirdin!",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Paket şimdiye gelmiş olmalı.**",
      speakText: "The package must have arrived by now.",
    },
    {
      id: "78-mc-10",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        "\"She can't have said that — it isn't like her.\" ifadesinin Türkçesi hangisidir?",
      options: [
        "Onu söylemiş olamaz — ona benzemez.",
        "Paket şimdiye gelmiş olmalı.",
        "Beni uyarmış olabilirdin!",
        "Toplantıyı unutmuş olmalı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Onu söylemiş olamaz — ona benzemez.**",
      speakText: "She can't have said that — it isn't like her.",
    },
    {
      id: "78-mc-11",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"Toplantıyı unutmuş olmalı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He must have forgotten the meeting.",
        "He must have forgot the meeting.",
        "They might have taken the wrong road.",
        "He must have forget the meeting.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He must have forgotten the meeting.** (must have)",
    },
    {
      id: "78-mc-12",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"Yanlış yola girmiş olabilirler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They might have taken the wrong road.",
        "They might have took the wrong road.",
        "She can't have said that — it isn't like her.",
        "They might have take the wrong road.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **They might have taken the wrong road.** (might have)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "78-fb-1",
      subtopicId: "78-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (say) that — it isn\'t like her.** ("Onu söylemiş olamaz — ona benzemez.")',
      answer: "can't have said",
      acceptedAnswers: ["can't have said", "cannot have said"],
      explanation:
        "Doğru cevap **can't have said**: She can't have said that — it isn't like her. (can't have)",
      speakText: "She can't have said that — it isn't like her.",
    },
    {
      id: "78-fb-2",
      subtopicId: "78-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The package _____ (arrive) by now.** ("Paket şimdiye gelmiş olmalı.")',
      answer: "must have arrived",
      acceptedAnswers: ["must have arrived"],
      explanation:
        "Doğru cevap **must have arrived**: The package must have arrived by now. (kanıt)",
      speakText: "The package must have arrived by now.",
    },
    {
      id: "78-fb-3",
      subtopicId: "78-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (leave) his phone at home.** ("Telefonunu evde unutmuş olabilir.")',
      answer: "may have left",
      acceptedAnswers: ["may have left"],
      explanation:
        "Doğru cevap **may have left**: He may have left his phone at home. (may have)",
      speakText: "He may have left his phone at home.",
    },
    {
      id: "78-fb-4",
      subtopicId: "78-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ (take) the wrong road.** ("Yanlış yola girmiş olabilirler.")',
      answer: "might have taken",
      acceptedAnswers: ["might have taken"],
      explanation:
        "Doğru cevap **might have taken**: They might have taken the wrong road. (might have)",
      speakText: "They might have taken the wrong road.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "78-tf-1",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"They might have taken the wrong road." cümlesi ("Yanlış yola girmiş olabilirler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They might have taken the wrong road.** (might have)",
      speakText: "They might have taken the wrong road.",
    },
    {
      id: "78-tf-2",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"He must have forgotten the meeting." cümlesi ("Toplantıyı unutmuş olmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He must have forgotten the meeting.** (must have)",
      speakText: "He must have forgotten the meeting.",
    },
    {
      id: "78-tf-3",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"He may have leave his phone at home." cümlesi ("Telefonunu evde unutmuş olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **may have leave** yerine **may have left** gelmeli: He may have left his phone at home.",
    },
    {
      id: "78-tf-4",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"You could have warn me!" cümlesi ("Beni uyarmış olabilirdin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **could have warn** yerine **could have warned** gelmeli: You could have warned me!",
    },
    {
      id: "78-tf-5",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"They might have took the wrong road." cümlesi ("Yanlış yola girmiş olabilirler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **might have took** yerine **might have taken** gelmeli: They might have taken the wrong road.",
    },
    {
      id: "78-tf-6",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"She can\'t have say that — it isn\'t like her." cümlesi ("Onu söylemiş olamaz — ona benzemez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can't have say** yerine **can't have said** gelmeli: She can't have said that — it isn't like her.",
    },
    {
      id: "78-tf-7",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"He must have forgot the meeting." cümlesi ("Toplantıyı unutmuş olmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **must have forgot** yerine **must have forgotten** gelmeli: He must have forgotten the meeting.",
    },
    {
      id: "78-tf-8",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"You could have warned me!" cümlesi ("Beni uyarmış olabilirdin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You could have warned me!** (could have)",
      speakText: "You could have warned me!",
    },
  ],
  exercisesMatching: [
    {
      id: "78-match-1",
      subtopicId: "78-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
      ],
    },
    {
      id: "78-match-2",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
      ],
    },
    {
      id: "78-match-3",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
      ],
    },
    {
      id: "78-match-4",
      subtopicId: "78-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
      ],
    },
    {
      id: "78-match-5",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
      ],
    },
    {
      id: "78-match-6",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
      ],
    },
    {
      id: "78-match-7",
      subtopicId: "78-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
      ],
    },
    {
      id: "78-match-8",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
      ],
    },
    {
      id: "78-match-9",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
      ],
    },
    {
      id: "78-match-10",
      subtopicId: "78-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
      ],
    },
    {
      id: "78-match-11",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
      ],
    },
    {
      id: "78-match-12",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
      ],
    },
    {
      id: "78-match-13",
      subtopicId: "78-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
      ],
    },
    {
      id: "78-match-14",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She can't have said that — it isn't like her.",
          right: "Onu söylemiş olamaz — ona benzemez.",
        },
        {
          left: "He may have left his phone at home.",
          right: "Telefonunu evde unutmuş olabilir.",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
      ],
    },
    {
      id: "78-match-15",
      subtopicId: "78-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They might have taken the wrong road.",
          right: "Yanlış yola girmiş olabilirler.",
        },
        {
          left: "You could have warned me!",
          right: "Beni uyarmış olabilirdin!",
        },
        {
          left: "The package must have arrived by now.",
          right: "Paket şimdiye gelmiş olmalı.",
        },
        {
          left: "He must have forgotten the meeting.",
          right: "Toplantıyı unutmuş olmalı.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "78-listen-1",
      subtopicId: "78-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He must have forgotten the meeting.",
      answer: "He must have forgotten the meeting.",
      acceptedAnswers: [
        "He must have forgotten the meeting.",
        "He must have forgotten the meeting",
      ],
      explanation:
        'Duyulan cümle: **He must have forgotten the meeting.** ("Toplantıyı unutmuş olmalı.")',
    },
    {
      id: "78-listen-2",
      subtopicId: "78-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They might have taken the wrong road.",
      answer: "They might have taken the wrong road.",
      acceptedAnswers: [
        "They might have taken the wrong road.",
        "They might have taken the wrong road",
      ],
      explanation:
        'Duyulan cümle: **They might have taken the wrong road.** ("Yanlış yola girmiş olabilirler.")',
    },
    {
      id: "78-listen-3",
      subtopicId: "78-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He may have left his phone at home.",
      answer: "He may have left his phone at home.",
      acceptedAnswers: [
        "He may have left his phone at home.",
        "He may have left his phone at home",
      ],
      explanation:
        'Duyulan cümle: **He may have left his phone at home.** ("Telefonunu evde unutmuş olabilir.")',
    },
    {
      id: "78-listen-4",
      subtopicId: "78-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The package must have arrived by now.",
      answer: "The package must have arrived by now.",
      acceptedAnswers: [
        "The package must have arrived by now.",
        "The package must have arrived by now",
      ],
      explanation:
        'Duyulan cümle: **The package must have arrived by now.** ("Paket şimdiye gelmiş olmalı.")',
    },
  ],
  test: [
    {
      id: "test-78-mc-1",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"Telefonunu evde unutmuş olabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He may have leaving his phone at home.",
        "He may have leave his phone at home.",
        "He may have left his phone at home.",
        "They might have taken the wrong road.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He may have left his phone at home.** (may have)",
    },
    {
      id: "test-78-mc-2",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"Beni uyarmış olabilirdin!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The package must have arrived by now.",
        "You could have warned me!",
        "You could have warn me!",
        "You could have warning me!",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **You could have warned me!** (could have)",
    },
    {
      id: "test-78-mc-3",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        '"Onu söylemiş olamaz — ona benzemez." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She can't have say that — it isn't like her.",
        "She can't have saying that — it isn't like her.",
        "She can't have said that — it isn't like her.",
        "You could have warned me!",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She can't have said that — it isn't like her.** (can't have)",
    },
    {
      id: "test-78-mc-4",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ his phone at home.** ("Telefonunu evde unutmuş olabilir.")',
      options: [
        "may have leave",
        "may have leaved",
        "may have leaving",
        "may have left",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **may have left**: He may have left his phone at home. (may have)",
      speakText: "He may have left his phone at home.",
    },
    {
      id: "test-78-mc-5",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ me!** ("Beni uyarmış olabilirdin!")',
      options: [
        "could have warning",
        "coulds have warned",
        "could have warn",
        "could have warned",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **could have warned**: You could have warned me! (could have)",
      speakText: "You could have warned me!",
    },
    {
      id: "test-78-mc-6",
      subtopicId: "78-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They _____ the wrong road.** ("Yanlış yola girmiş olabilirler.")',
      options: [
        "might have take",
        "might have taking",
        "might have took",
        "might have taken",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **might have taken**: They might have taken the wrong road. (might have)",
      speakText: "They might have taken the wrong road.",
    },
    {
      id: "test-78-fb-1",
      subtopicId: "78-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (forget) the meeting.** ("Toplantıyı unutmuş olmalı.")',
      answer: "must have forgotten",
      acceptedAnswers: ["must have forgotten"],
      explanation:
        "Doğru cevap **must have forgotten**: He must have forgotten the meeting. (must have)",
      speakText: "He must have forgotten the meeting.",
    },
    {
      id: "test-78-fb-2",
      subtopicId: "78-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ (warn) me!** ("Beni uyarmış olabilirdin!")',
      answer: "could have warned",
      acceptedAnswers: ["could have warned"],
      explanation:
        "Doğru cevap **could have warned**: You could have warned me! (could have)",
      speakText: "You could have warned me!",
    },
    {
      id: "test-78-tf-1",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"He may have left his phone at home." cümlesi ("Telefonunu evde unutmuş olabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He may have left his phone at home.** (may have)",
      speakText: "He may have left his phone at home.",
    },
    {
      id: "test-78-tf-2",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"The package must have arrive by now." cümlesi ("Paket şimdiye gelmiş olmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **must have arrive** yerine **must have arrived** gelmeli: The package must have arrived by now.",
    },
    {
      id: "test-78-tf-3",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"She can\'t have said that — it isn\'t like her." cümlesi ("Onu söylemiş olamaz — ona benzemez.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She can't have said that — it isn't like her.** (can't have)",
      speakText: "She can't have said that — it isn't like her.",
    },
    {
      id: "test-78-tf-4",
      subtopicId: "78-1",
      type: "true_false",
      prompt:
        '"The package must have arrived by now." cümlesi ("Paket şimdiye gelmiş olmalı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The package must have arrived by now.** (kanıt)",
      speakText: "The package must have arrived by now.",
    },
    {
      id: "test-78-listen-1",
      subtopicId: "78-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You could have warned me!",
      answer: "You could have warned me!",
      acceptedAnswers: [
        "You could have warned me!",
        "You could have warned me",
      ],
      explanation:
        'Duyulan cümle: **You could have warned me!** ("Beni uyarmış olabilirdin!")',
    },
    {
      id: "test-78-listen-2",
      subtopicId: "78-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She can't have said that — it isn't like her.",
      answer: "She can't have said that — it isn't like her.",
      acceptedAnswers: [
        "She can't have said that — it isn't like her.",
        "She can't have said that — it isn't like her",
        "She can't have said that — it is not like her.",
        "She can't have said that — it is not like her",
        "She cannot have said that — it isn't like her.",
        "She cannot have said that — it isn't like her",
        "She cannot have said that — it is not like her.",
        "She cannot have said that — it is not like her",
        "She can't have said that — it's not like her.",
        "She can't have said that — it's not like her",
        "She cannot have said that — it's not like her.",
        "She cannot have said that — it's not like her",
      ],
      explanation:
        "Duyulan cümle: **She can't have said that — it isn't like her.** (\"Onu söylemiş olamaz — ona benzemez.\")",
    },
  ],
};
