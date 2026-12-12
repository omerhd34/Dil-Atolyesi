import type { TopicContent } from "@/data/grammar/types";

export const topicContent121: TopicContent = {
  topicId: "121",
  level: "B2",
  title: "Participle Cümlecikleri",
  titleEng: "Participle Clauses",
  titleEx: "-ing Clause, V3 Clause, While Doing",
  intro:
    "Bu bölümde **Participle Cümlecikleri** bölümünde **\\-ing Clause\\**, **\\V3 Clause\\**, **\\While Doing\\** kullanarak yan cümlecikleri kısaltmayı ve zaman–özne ilişkisini netleştirmeyi öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "121-1",
        title: "Participle Cümlecikleri",
        titleEn: "Participle Clauses",
        paragraphs: [
          "**Participle Cümlecikleri** (Participle Clauses) B2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\-ing Clause\\**, **\\V3 Clause\\**, **\\While Doing\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\While Doing\\** ile eşzamanlı eylem netleşir.",
          "**\\While Doing\\** ile eşzamanlı eylemi **\\-ing\\** biçimiyle yan yana kurarsın. **\\V3\\** cümlecikleri çoğu zaman pasif veya tamamlanmış durum taşır; anlamı ana cümleyle test et.",
          "Önce iki örneği sesli oku; ardından aynı **\\-ing Clause\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Walking\\ down the street, she noticed a familiar face.",
            tr: "Sokakta yürürken tanıdık bir yüz fark etti.",
            note: "present participle (aynı özne)",
          },
          {
            en: "\\Not knowing\\ the answer, he stayed quiet.",
            tr: "Cevabı bilmediği için sessiz kaldı.",
            note: "olumsuz -ing clause",
          },
          {
            en: "\\Built\\ in 1900, the museum attracts tourists.",
            tr: "1900'de inşa edilen müze turist çeker.",
            note: "past participle (pasif anlam)",
          },
          {
            en: "\\Exhausted\\ by the journey, we went straight to bed.",
            tr: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
            note: "durum bildiren V3",
          },
          {
            en: "\\While waiting\\ for the bus, I read the news.",
            tr: "Otobüsü beklerken haberleri okudum.",
            note: "while + -ing",
          },
          {
            en: "She called me \\while cooking\\ dinner.",
            tr: "Akşam yemeği pişirirken beni aradı.",
            note: "eşzamanlı iki eylem",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "121-mc-1",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Sokakta yürürken tanıdık bir yüz fark etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
        "Walking down the street, she noticed a familiar face.",
        "Exhausted by the journey, we went straight to bed.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "121-mc-2",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Cevabı bilmediği için sessiz kaldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Walking down the street, she noticed a familiar face.",
        "Not knowing the answer, he stayed quiet.",
        "Exhausted by the journey, we went straight to bed.",
        "Built in 1900, the museum attracts tourists.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-mc-3",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"1900\'de inşa edilen müze turist çeker." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
        "Exhausted by the journey, we went straight to bed.",
        "Walking down the street, she noticed a familiar face.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "121-mc-4",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Yolculuktan bitkin düştüğümüz için doğruca yattık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Not knowing the answer, he stayed quiet.",
        "Built in 1900, the museum attracts tourists.",
        "Walking down the street, she noticed a familiar face.",
        "Exhausted by the journey, we went straight to bed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-mc-5",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Otobüsü beklerken haberleri okudum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While waiting for the bus, I read the news.",
        "Walking down the street, she noticed a familiar face.",
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: While waiting for the bus, I read the news..",
    },
    {
      id: "121-mc-6",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Akşam yemeği pişirirken beni aradı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Walking down the street, she noticed a familiar face.",
        "She called me while cooking dinner.",
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: She called me while cooking dinner..",
    },
    {
      id: "121-mc-7",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Walking down the street, she noticed a familiar face." ne demektir?',
      options: [
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
    {
      id: "121-mc-8",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"Not knowing the answer, he stayed quiet." ne demektir?',
      options: [
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Cevabı bilmediği için sessiz kaldı..",
    },
    {
      id: "121-mc-9",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"Built in 1900, the museum attracts tourists." ne demektir?',
      options: [
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: 1900'de inşa edilen müze turist çeker..",
    },
    {
      id: "121-mc-10",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ne demektir?',
      options: [
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Cevabı bilmediği için sessiz kaldı.",
        "1900'de inşa edilen müze turist çeker.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Yolculuktan bitkin düştüğümüz için doğruca yattık..",
    },
    {
      id: "121-mc-11",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"While waiting for the bus, I read the news." ne demektir?',
      options: [
        "Otobüsü beklerken haberleri okudum.",
        "1900'de inşa edilen müze turist çeker.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Cevabı bilmediği için sessiz kaldı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Otobüsü beklerken haberleri okudum..",
    },
    {
      id: "121-mc-12",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"She called me while cooking dinner." ne demektir?',
      options: [
        "Cevabı bilmediği için sessiz kaldı.",
        "Akşam yemeği pişirirken beni aradı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "1900'de inşa edilen müze turist çeker.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Akşam yemeği pişirirken beni aradı..",
    },
    {
      id: "121-mc-13",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Sokakta yürürken tanıdık bir yüz fark etti." için doğru İngilizce hangisi?',
      options: [
        "Exhausted by the journey, we went straight to bed.",
        "Not knowing the answer, he stayed quiet.",
        "Built in 1900, the museum attracts tourists.",
        "Walking down the street, she noticed a familiar face.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "121-mc-14",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Cevabı bilmediği için sessiz kaldı." için doğru İngilizce hangisi?',
      options: [
        "Exhausted by the journey, we went straight to bed.",
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
        "Walking down the street, she noticed a familiar face.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-mc-15",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"1900\'de inşa edilen müze turist çeker." için doğru İngilizce hangisi?',
      options: [
        "Exhausted by the journey, we went straight to bed.",
        "Walking down the street, she noticed a familiar face.",
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "121-mc-16",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Yolculuktan bitkin düştüğümüz için doğruca yattık." için doğru İngilizce hangisi?',
      options: [
        "Built in 1900, the museum attracts tourists.",
        "Exhausted by the journey, we went straight to bed.",
        "Walking down the street, she noticed a familiar face.",
        "Not knowing the answer, he stayed quiet.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-mc-17",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Otobüsü beklerken haberleri okudum." için doğru İngilizce hangisi?',
      options: [
        "While waiting for the bus, I read the news.",
        "Not knowing the answer, he stayed quiet.",
        "Walking down the street, she noticed a familiar face.",
        "Built in 1900, the museum attracts tourists.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: While waiting for the bus, I read the news..",
    },
    {
      id: "121-mc-18",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Akşam yemeği pişirirken beni aradı." için doğru İngilizce hangisi?',
      options: [
        "Walking down the street, she noticed a familiar face.",
        "Built in 1900, the museum attracts tourists.",
        "Not knowing the answer, he stayed quiet.",
        "She called me while cooking dinner.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: She called me while cooking dinner..",
    },
    {
      id: "121-mc-19",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Walking down the street, she noticed a familiar face." için Türkçesi hangisidir?',
      options: [
        "1900'de inşa edilen müze turist çeker.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
    {
      id: "121-mc-20",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Not knowing the answer, he stayed quiet." için Türkçesi hangisidir?',
      options: [
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Cevabı bilmediği için sessiz kaldı..",
    },
    {
      id: "121-mc-21",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Built in 1900, the museum attracts tourists." için Türkçesi hangisidir?',
      options: [
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        "1900'de inşa edilen müze turist çeker.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: 1900'de inşa edilen müze turist çeker..",
    },
    {
      id: "121-mc-22",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Exhausted by the journey, we went straight to bed." için Türkçesi hangisidir?',
      options: [
        "1900'de inşa edilen müze turist çeker.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Cevabı bilmediği için sessiz kaldı.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Yolculuktan bitkin düştüğümüz için doğruca yattık..",
    },
    {
      id: "121-mc-23",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"While waiting for the bus, I read the news." için Türkçesi hangisidir?',
      options: [
        "1900'de inşa edilen müze turist çeker.",
        "Otobüsü beklerken haberleri okudum.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Cevabı bilmediği için sessiz kaldı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Otobüsü beklerken haberleri okudum..",
    },
    {
      id: "121-mc-24",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"She called me while cooking dinner." için Türkçesi hangisidir?',
      options: [
        "1900'de inşa edilen müze turist çeker.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Akşam yemeği pişirirken beni aradı.",
        "Cevabı bilmediği için sessiz kaldı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Akşam yemeği pişirirken beni aradı..",
    },
    {
      id: "121-mc-25",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Sokakta yürürken tanıdık bir yüz fark etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Not knowing the answer, he stayed quiet.",
        "Exhausted by the journey, we went straight to bed.",
        "Built in 1900, the museum attracts tourists.",
        "Walking down the street, she noticed a familiar face.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Walking down the street, she noticed a familiar face..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "121-fb-1",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ home, she called her mother.",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation: "Tam cümle: Walking home, she called her mother..",
    },
    {
      id: "121-fb-2",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Not knowing the _____, he stayed quiet.",
      answer: "answer",
      acceptedAnswers: ["answer"],
      explanation: "Tam cümle: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-fb-3",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in 1900, the museum attracts tourists.",
      answer: "Built",
      acceptedAnswers: ["Built", "BUILT"],
      explanation: "Tam cümle: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "121-fb-4",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ by the journey, we went straight to bed.",
      answer: "Exhausted",
      acceptedAnswers: ["Exhausted"],
      explanation:
        "Tam cümle: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-fb-5",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While waiting for the bus, I read the _____.",
      answer: "news",
      acceptedAnswers: ["news"],
      explanation: "Tam cümle: While waiting for the bus, I read the news..",
    },
    {
      id: "121-fb-6",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She called me _____ cooking dinner.",
      answer: "while",
      acceptedAnswers: ["while", "WHILE"],
      explanation: "Tam cümle: She called me while cooking dinner..",
    },
    {
      id: "121-fb-7",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ home, she called her mother.",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation: "Tam cümle: Walking home, she called her mother..",
    },
    {
      id: "121-fb-8",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Not knowing the answer, he stayed _____.",
      answer: "quiet",
      acceptedAnswers: ["quiet", "QUIET"],
      explanation: "Tam cümle: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-fb-9",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in 1900, the museum attracts tourists.",
      answer: "Built",
      acceptedAnswers: ["Built", "BUILT"],
      explanation: "Tam cümle: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "121-fb-10",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ by the journey, we went straight to bed.",
      answer: "Exhausted",
      acceptedAnswers: ["Exhausted"],
      explanation:
        "Tam cümle: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-fb-11",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ waiting for the bus, I read the news.",
      answer: "While",
      acceptedAnswers: ["While", "WHILE"],
      explanation: "Tam cümle: While waiting for the bus, I read the news..",
    },
    {
      id: "121-fb-12",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She called me while cooking _____.",
      answer: "dinner",
      acceptedAnswers: ["dinner", "DINNER"],
      explanation: "Tam cümle: She called me while cooking dinner..",
    },
    {
      id: "121-fb-13",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ home, she called her mother.",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation: "Tam cümle: Walking home, she called her mother..",
    },
    {
      id: "121-fb-14",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Not knowing the _____, he stayed quiet.",
      answer: "answer",
      acceptedAnswers: ["answer"],
      explanation: "Tam cümle: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-fb-15",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in 1900, the museum attracts tourists.",
      answer: "Built",
      acceptedAnswers: ["Built", "BUILT"],
      explanation: "Tam cümle: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "121-fb-16",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ by the journey, we went straight to bed.",
      answer: "Exhausted",
      acceptedAnswers: ["Exhausted"],
      explanation:
        "Tam cümle: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-fb-17",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While _____ for the bus, I read the news.",
      answer: "waiting",
      acceptedAnswers: ["waiting", "WAITING"],
      explanation: "Tam cümle: While waiting for the bus, I read the news..",
    },
    {
      id: "121-fb-18",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She called me _____ cooking dinner.",
      answer: "while",
      acceptedAnswers: ["while", "WHILE"],
      explanation: "Tam cümle: She called me while cooking dinner..",
    },
    {
      id: "121-fb-19",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ home, she called her mother.",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation: "Tam cümle: Walking home, she called her mother..",
    },
    {
      id: "121-fb-20",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Not knowing the answer, he stayed _____.",
      answer: "quiet",
      acceptedAnswers: ["quiet", "QUIET"],
      explanation: "Tam cümle: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-fb-21",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in 1900, the museum attracts tourists.",
      answer: "Built",
      acceptedAnswers: ["Built", "BUILT"],
      explanation: "Tam cümle: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "121-fb-22",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ by the journey, we went straight to bed.",
      answer: "Exhausted",
      acceptedAnswers: ["Exhausted"],
      explanation:
        "Tam cümle: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-fb-23",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While waiting for the _____, I read the news.",
      answer: "bus",
      acceptedAnswers: ["bus"],
      explanation: "Tam cümle: While waiting for the bus, I read the news..",
    },
    {
      id: "121-fb-24",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She called me while cooking _____.",
      answer: "dinner",
      acceptedAnswers: ["dinner", "DINNER"],
      explanation: "Tam cümle: She called me while cooking dinner..",
    },
    {
      id: "121-fb-25",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ home, she called her mother.",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation: "Tam cümle: Walking home, she called her mother..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "121-tf-1",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
    {
      id: "121-tf-2",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Not knowing the answer, he stayed quiet." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cevabı bilmediği için sessiz kaldı.".',
    },
    {
      id: "121-tf-3",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Built in 1900, the museum attracts tourists." ifadesinin Türkçesi "1900\'de inşa edilen müze turist çeker.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: 1900'de inşa edilen müze turist çeker..",
    },
    {
      id: "121-tf-4",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
    },
    {
      id: "121-tf-5",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"While waiting for the bus, I read the news." ifadesinin Türkçesi "Otobüsü beklerken haberleri okudum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Otobüsü beklerken haberleri okudum..",
    },
    {
      id: "121-tf-6",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"She called me while cooking dinner." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Akşam yemeği pişirirken beni aradı.".',
    },
    {
      id: "121-tf-7",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
    {
      id: "121-tf-8",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Not knowing the answer, he stayed quiet." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cevabı bilmediği için sessiz kaldı.".',
    },
    {
      id: "121-tf-9",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Built in 1900, the museum attracts tourists." ifadesinin Türkçesi "1900\'de inşa edilen müze turist çeker.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: 1900'de inşa edilen müze turist çeker..",
    },
    {
      id: "121-tf-10",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
    },
    {
      id: "121-tf-11",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"While waiting for the bus, I read the news." ifadesinin Türkçesi "Otobüsü beklerken haberleri okudum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Otobüsü beklerken haberleri okudum..",
    },
    {
      id: "121-tf-12",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"She called me while cooking dinner." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Akşam yemeği pişirirken beni aradı.".',
    },
    {
      id: "121-tf-13",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
    {
      id: "121-tf-14",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Not knowing the answer, he stayed quiet." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cevabı bilmediği için sessiz kaldı.".',
    },
    {
      id: "121-tf-15",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Built in 1900, the museum attracts tourists." ifadesinin Türkçesi "1900\'de inşa edilen müze turist çeker.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: 1900'de inşa edilen müze turist çeker..",
    },
    {
      id: "121-tf-16",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
    },
    {
      id: "121-tf-17",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"While waiting for the bus, I read the news." ifadesinin Türkçesi "Otobüsü beklerken haberleri okudum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Otobüsü beklerken haberleri okudum..",
    },
    {
      id: "121-tf-18",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"She called me while cooking dinner." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Akşam yemeği pişirirken beni aradı.".',
    },
    {
      id: "121-tf-19",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
    {
      id: "121-tf-20",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Not knowing the answer, he stayed quiet." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cevabı bilmediği için sessiz kaldı.".',
    },
    {
      id: "121-tf-21",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Built in 1900, the museum attracts tourists." ifadesinin Türkçesi "1900\'de inşa edilen müze turist çeker.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: 1900'de inşa edilen müze turist çeker..",
    },
    {
      id: "121-tf-22",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
    },
    {
      id: "121-tf-23",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"While waiting for the bus, I read the news." ifadesinin Türkçesi "Otobüsü beklerken haberleri okudum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Otobüsü beklerken haberleri okudum..",
    },
    {
      id: "121-tf-24",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"She called me while cooking dinner." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Akşam yemeği pişirirken beni aradı.".',
    },
    {
      id: "121-tf-25",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi "Sokakta yürürken tanıdık bir yüz fark etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sokakta yürürken tanıdık bir yüz fark etti..",
    },
  ],
  exercisesMatching: [
    {
      id: "121-match-1",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
      ],
    },
    {
      id: "121-match-2",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting",
          right: "Otobüsü beklerken haberleri okudum.",
        },
      ],
    },
    {
      id: "121-match-3",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "while cooking",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
      ],
    },
    {
      id: "121-match-4",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Walking",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
    {
      id: "121-match-5",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "while cooking",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
      ],
    },
    {
      id: "121-match-6",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Walking",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built",
          right: "1900'de inşa edilen müze turist çeker.",
        },
      ],
    },
    {
      id: "121-match-7",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
      ],
    },
    {
      id: "121-match-8",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting",
          right: "Otobüsü beklerken haberleri okudum.",
        },
      ],
    },
    {
      id: "121-match-9",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "while cooking",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
      ],
    },
    {
      id: "121-match-10",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Walking",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
      ],
    },
    {
      id: "121-match-11",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "while cooking",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
      ],
    },
    {
      id: "121-match-12",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She called me while cooking dinner.",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
        {
          left: "Walking",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built",
          right: "1900'de inşa edilen müze turist çeker.",
        },
      ],
    },
    {
      id: "121-match-13",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Walking down the street, she noticed a familiar face.",
          right: "Sokakta yürürken tanıdık bir yüz fark etti.",
        },
        {
          left: "Not knowing",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
      ],
    },
    {
      id: "121-match-14",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Not knowing the answer, he stayed quiet.",
          right: "Cevabı bilmediği için sessiz kaldı.",
        },
        {
          left: "Built",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted by the journey, we went straight to bed.",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting",
          right: "Otobüsü beklerken haberleri okudum.",
        },
      ],
    },
    {
      id: "121-match-15",
      subtopicId: "121-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Built in 1900, the museum attracts tourists.",
          right: "1900'de inşa edilen müze turist çeker.",
        },
        {
          left: "Exhausted",
          right: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
        },
        {
          left: "While waiting for the bus, I read the news.",
          right: "Otobüsü beklerken haberleri okudum.",
        },
        {
          left: "while cooking",
          right: "Akşam yemeği pişirirken beni aradı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "121-cw-1",
      subtopicId: "121-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Sokakta yürürken tanıdık bir yüz fark etti." karşılığındaki kelime',
          answer: "WALKING",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Sokakta yürürken tanıdık bir yüz fark etti." karşılığındaki kelime',
          answer: "DOWN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Sokakta yürürken tanıdık bir yüz fark etti." karşılığındaki kelime',
          answer: "STREET",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Sokakta yürürken tanıdık bir yüz fark etti." karşılığındaki kelime',
          answer: "NOTICED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Sokakta yürürken tanıdık bir yüz fark etti." karşılığındaki kelime',
          answer: "FAMILIAR",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Sokakta yürürken tanıdık bir yüz fark etti." karşılığındaki kelime',
          answer: "FACE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Cevabı bilmediği için sessiz kaldı." karşılığındaki kelime',
          answer: "KNOWING",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Cevabı bilmediği için sessiz kaldı." karşılığındaki kelime',
          answer: "ANSWER",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Cevabı bilmediği için sessiz kaldı." karşılığındaki kelime',
          answer: "STAYED",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Cevabı bilmediği için sessiz kaldı." karşılığındaki kelime',
          answer: "QUIET",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Cevabı bilmediği için sessiz kaldı." karşılığındaki kelime',
          answer: "NOTKNOWING",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"1900\'de inşa edilen müze turist çeker." karşılığındaki kelime',
          answer: "BUILT",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"1900\'de inşa edilen müze turist çeker." karşılığındaki kelime',
          answer: "MUSEUM",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"1900\'de inşa edilen müze turist çeker." karşılığındaki kelime',
          answer: "ATTRACTS",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"1900\'de inşa edilen müze turist çeker." karşılığındaki kelime',
          answer: "TOURISTS",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "121-listen-1",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        "Duyulan ifade: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "121-listen-2",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Not knowing the answer, he stayed quiet.",
      answer: "Not knowing the answer, he stayed quiet.",
      acceptedAnswers: [
        "Not knowing the answer, he stayed quiet.",
        "Not knowing the answer, he stayed quiet",
      ],
      explanation: "Duyulan ifade: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-listen-3",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Built",
      answer: "Built",
      acceptedAnswers: ["Built"],
      explanation: "Duyulan ifade: Built.",
    },
    {
      id: "121-listen-4",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Exhausted by the journey, we went straight to bed.",
      answer: "Exhausted by the journey, we went straight to bed.",
      acceptedAnswers: [
        "Exhausted by the journey, we went straight to bed.",
        "Exhausted by the journey, we went straight to bed",
      ],
      explanation:
        "Duyulan ifade: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-listen-5",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "While waiting for the bus, I read the news.",
      answer: "While waiting for the bus, I read the news.",
      acceptedAnswers: [
        "While waiting for the bus, I read the news.",
        "while waiting for the bus, i read the news.",
        "While waiting for the bus, I read the news",
      ],
      explanation:
        "Duyulan ifade: While waiting for the bus, I read the news..",
    },
    {
      id: "121-listen-6",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "while cooking",
      answer: "while cooking",
      acceptedAnswers: ["while cooking"],
      explanation: "Duyulan ifade: while cooking.",
    },
    {
      id: "121-listen-7",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        "Duyulan ifade: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "121-listen-8",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Not knowing the answer, he stayed quiet.",
      answer: "Not knowing the answer, he stayed quiet.",
      acceptedAnswers: [
        "Not knowing the answer, he stayed quiet.",
        "Not knowing the answer, he stayed quiet",
      ],
      explanation: "Duyulan ifade: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-listen-9",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Built",
      answer: "Built",
      acceptedAnswers: ["Built"],
      explanation: "Duyulan ifade: Built.",
    },
    {
      id: "121-listen-10",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Exhausted by the journey, we went straight to bed.",
      answer: "Exhausted by the journey, we went straight to bed.",
      acceptedAnswers: [
        "Exhausted by the journey, we went straight to bed.",
        "Exhausted by the journey, we went straight to bed",
      ],
      explanation:
        "Duyulan ifade: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-listen-11",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "While waiting for the bus, I read the news.",
      answer: "While waiting for the bus, I read the news.",
      acceptedAnswers: [
        "While waiting for the bus, I read the news.",
        "while waiting for the bus, i read the news.",
        "While waiting for the bus, I read the news",
      ],
      explanation:
        "Duyulan ifade: While waiting for the bus, I read the news..",
    },
    {
      id: "121-listen-12",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "while cooking",
      answer: "while cooking",
      acceptedAnswers: ["while cooking"],
      explanation: "Duyulan ifade: while cooking.",
    },
    {
      id: "121-listen-13",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        "Duyulan ifade: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "121-listen-14",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Not knowing the answer, he stayed quiet.",
      answer: "Not knowing the answer, he stayed quiet.",
      acceptedAnswers: [
        "Not knowing the answer, he stayed quiet.",
        "Not knowing the answer, he stayed quiet",
      ],
      explanation: "Duyulan ifade: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-listen-15",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Built",
      answer: "Built",
      acceptedAnswers: ["Built"],
      explanation: "Duyulan ifade: Built.",
    },
    {
      id: "121-listen-16",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Exhausted by the journey, we went straight to bed.",
      answer: "Exhausted by the journey, we went straight to bed.",
      acceptedAnswers: [
        "Exhausted by the journey, we went straight to bed.",
        "Exhausted by the journey, we went straight to bed",
      ],
      explanation:
        "Duyulan ifade: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-listen-17",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "While waiting for the bus, I read the news.",
      answer: "While waiting for the bus, I read the news.",
      acceptedAnswers: [
        "While waiting for the bus, I read the news.",
        "while waiting for the bus, i read the news.",
        "While waiting for the bus, I read the news",
      ],
      explanation:
        "Duyulan ifade: While waiting for the bus, I read the news..",
    },
    {
      id: "121-listen-18",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "while cooking",
      answer: "while cooking",
      acceptedAnswers: ["while cooking"],
      explanation: "Duyulan ifade: while cooking.",
    },
    {
      id: "121-listen-19",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        "Duyulan ifade: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "121-listen-20",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Not knowing the answer, he stayed quiet.",
      answer: "Not knowing the answer, he stayed quiet.",
      acceptedAnswers: [
        "Not knowing the answer, he stayed quiet.",
        "Not knowing the answer, he stayed quiet",
      ],
      explanation: "Duyulan ifade: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "121-listen-21",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Built",
      answer: "Built",
      acceptedAnswers: ["Built"],
      explanation: "Duyulan ifade: Built.",
    },
    {
      id: "121-listen-22",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Exhausted by the journey, we went straight to bed.",
      answer: "Exhausted by the journey, we went straight to bed.",
      acceptedAnswers: [
        "Exhausted by the journey, we went straight to bed.",
        "Exhausted by the journey, we went straight to bed",
      ],
      explanation:
        "Duyulan ifade: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "121-listen-23",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "While waiting for the bus, I read the news.",
      answer: "While waiting for the bus, I read the news.",
      acceptedAnswers: [
        "While waiting for the bus, I read the news.",
        "while waiting for the bus, i read the news.",
        "While waiting for the bus, I read the news",
      ],
      explanation:
        "Duyulan ifade: While waiting for the bus, I read the news..",
    },
    {
      id: "121-listen-24",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "while cooking",
      answer: "while cooking",
      acceptedAnswers: ["while cooking"],
      explanation: "Duyulan ifade: while cooking.",
    },
    {
      id: "121-listen-25",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        "Duyulan ifade: Walking down the street, she noticed a familiar face..",
    },
  ],
  quiz: [
    {
      id: "quiz-121-mc-1",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Yolculuktan bitkin düştüğümüz için doğruca yattık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While waiting for the bus, I read the news.",
        "Walking down the street, she noticed a familiar face.",
        "Exhausted by the journey, we went straight to bed.",
        "She called me while cooking dinner.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "quiz-121-mc-2",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Otobüsü beklerken haberleri okudum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Walking down the street, she noticed a familiar face.",
        "While waiting for the bus, I read the news.",
        "She called me while cooking dinner.",
        "Exhausted by the journey, we went straight to bed.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: While waiting for the bus, I read the news..",
    },
    {
      id: "quiz-121-mc-3",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Akşam yemeği pişirirken beni aradı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She called me while cooking dinner.",
        "Walking down the street, she noticed a familiar face.",
        "While waiting for the bus, I read the news.",
        "Exhausted by the journey, we went straight to bed.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: She called me while cooking dinner..",
    },
    {
      id: "quiz-121-mc-4",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Sokakta yürürken tanıdık bir yüz fark etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While waiting for the bus, I read the news.",
        "She called me while cooking dinner.",
        "Exhausted by the journey, we went straight to bed.",
        "Walking down the street, she noticed a familiar face.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "quiz-121-mc-5",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Cevabı bilmediği için sessiz kaldı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Exhausted by the journey, we went straight to bed.",
        "Not knowing the answer, he stayed quiet.",
        "She called me while cooking dinner.",
        "While waiting for the bus, I read the news.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "quiz-121-mc-6",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"1900\'de inşa edilen müze turist çeker." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Built in 1900, the museum attracts tourists.",
        "She called me while cooking dinner.",
        "While waiting for the bus, I read the news.",
        "Exhausted by the journey, we went straight to bed.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "quiz-121-mc-7",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ne demektir?',
      options: [
        "Akşam yemeği pişirirken beni aradı.",
        "Sokakta yürürken tanıdık bir yüz fark etti.",
        "Otobüsü beklerken haberleri okudum.",
        "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Yolculuktan bitkin düştüğümüz için doğruca yattık..",
    },
    {
      id: "quiz-121-fb-1",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ by the journey, we went straight to bed.",
      answer: "Exhausted",
      acceptedAnswers: ["Exhausted"],
      explanation:
        "Tam cümle: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "quiz-121-fb-2",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While _____ for the bus, I read the news.",
      answer: "waiting",
      acceptedAnswers: ["waiting", "WAITING"],
      explanation: "Tam cümle: While waiting for the bus, I read the news..",
    },
    {
      id: "quiz-121-fb-3",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She called me while _____ dinner.",
      answer: "cooking",
      acceptedAnswers: ["cooking", "COOKING"],
      explanation: "Tam cümle: She called me while cooking dinner..",
    },
    {
      id: "quiz-121-fb-4",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ down the street, she noticed a familiar face.",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation:
        "Tam cümle: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "quiz-121-fb-5",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Not _____ the answer, he stayed quiet.",
      answer: "knowing",
      acceptedAnswers: ["knowing", "KNOWING"],
      explanation: "Tam cümle: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "quiz-121-fb-6",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ in 1900, the museum attracts tourists.",
      answer: "Built",
      acceptedAnswers: ["Built", "BUILT"],
      explanation: "Tam cümle: Built in 1900, the museum attracts tourists..",
    },
    {
      id: "quiz-121-tf-1",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Exhausted by the journey, we went straight to bed." ifadesinin Türkçesi "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yolculuktan bitkin düştüğümüz için doğruca yattık..",
    },
    {
      id: "quiz-121-tf-2",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"While waiting for the bus, I read the news." ifadesinin Türkçesi "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Otobüsü beklerken haberleri okudum.".',
    },
    {
      id: "quiz-121-tf-3",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"She called me while cooking dinner." ifadesinin Türkçesi "Akşam yemeği pişirirken beni aradı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Akşam yemeği pişirirken beni aradı..",
    },
    {
      id: "quiz-121-tf-4",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Walking down the street, she noticed a familiar face." ifadesinin Türkçesi "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Sokakta yürürken tanıdık bir yüz fark etti.".',
    },
    {
      id: "quiz-121-tf-5",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Not knowing the answer, he stayed quiet." ifadesinin Türkçesi "Cevabı bilmediği için sessiz kaldı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Cevabı bilmediği için sessiz kaldı..",
    },
    {
      id: "quiz-121-tf-6",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Built in 1900, the museum attracts tourists." ifadesinin Türkçesi "Yolculuktan bitkin düştüğümüz için doğruca yattık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "1900\'de inşa edilen müze turist çeker.".',
    },
    {
      id: "quiz-121-listen-1",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Exhausted by the journey, we went straight to bed.",
      answer: "Exhausted by the journey, we went straight to bed.",
      acceptedAnswers: [
        "Exhausted by the journey, we went straight to bed.",
        "Exhausted by the journey, we went straight to bed",
      ],
      explanation:
        "Duyulan ifade: Exhausted by the journey, we went straight to bed..",
    },
    {
      id: "quiz-121-listen-2",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "While waiting for the bus, I read the news.",
      answer: "While waiting for the bus, I read the news.",
      acceptedAnswers: [
        "While waiting for the bus, I read the news.",
        "while waiting for the bus, i read the news.",
        "While waiting for the bus, I read the news",
      ],
      explanation:
        "Duyulan ifade: While waiting for the bus, I read the news..",
    },
    {
      id: "quiz-121-listen-3",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "while cooking",
      answer: "while cooking",
      acceptedAnswers: ["while cooking"],
      explanation: "Duyulan ifade: while cooking.",
    },
    {
      id: "quiz-121-listen-4",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Walking down the street, she noticed a familiar face.",
      answer: "Walking down the street, she noticed a familiar face.",
      acceptedAnswers: [
        "Walking down the street, she noticed a familiar face.",
        "Walking down the street, she noticed a familiar face",
      ],
      explanation:
        "Duyulan ifade: Walking down the street, she noticed a familiar face..",
    },
    {
      id: "quiz-121-listen-5",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Not knowing the answer, he stayed quiet.",
      answer: "Not knowing the answer, he stayed quiet.",
      acceptedAnswers: [
        "Not knowing the answer, he stayed quiet.",
        "Not knowing the answer, he stayed quiet",
      ],
      explanation: "Duyulan ifade: Not knowing the answer, he stayed quiet..",
    },
    {
      id: "quiz-121-listen-6",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Built",
      answer: "Built",
      acceptedAnswers: ["Built"],
      explanation: "Duyulan ifade: Built.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Participle Cümlecikleri bölümünü pekiştiren quiz. Başarılar.",
};
