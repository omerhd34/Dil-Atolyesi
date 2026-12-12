import type { TopicContent } from "@/data/grammar/types";

export const topicContent160: TopicContent = {
  topicId: "160",
  level: "C1",
  title: "Kısaltılmış Zarf Cümlecikleri",
  titleEng: "Reduced Adverbial Clauses",
  titleEx: "While Walking, If Asked, Reduced Adverbials",
  intro:
    "Bu bölümde **Kısaltılmış Zarf Cümlecikleri** bölümünde **\\While Walking\\**, **\\If Asked\\**, **\\Reduced Adverbials\\** kullanarak zarf cümlecikleriyle neden–sonuç ve zamanı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "160-1",
        title: "Kısaltılmış Zarf Cümlecikleri",
        titleEn: "Reduced Adverbial Clauses",
        paragraphs: [
          "**Kısaltılmış Zarf Cümlecikleri** ****\\While Walking\\**, **\\If Asked\\**, **\\Reduced Adverbials\\**** zaman, neden, sonuç ve taviz ilişkisini yan cümlede gösterir.",
          "**\\While Walking\\** / **\\If Asked\\** kısaltılmış zarf cümlecikleridir. **\\Reduced Adverbials\\** bağlaç düşürür.",
          "**\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** farklı bağlaçlarla gelir; anlam kayması için biçime dikkat et.",
          "Ana cümleye iki zarf cümleciği ekle: biri **\\While Walking\\**, biri **\\Purpose\\**.",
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
            en: "\\While walking\\ home, I noticed the streetlights were out.",
            tr: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
            note: "While Walking",
          },
          {
            en: "She tripped \\while walking\\ on the icy pavement.",
            tr: "Buzlu kaldırımda yürürken tökezledi.",
            note: "While Walking",
          },
          {
            en: "\\If asked\\, I would support the new policy.",
            tr: "Sorulursa yeni politikayı desteklerdim.",
            note: "If Asked",
          },
          {
            en: "\\If asked\\ directly, most staff prefer flexible hours.",
            tr: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
            note: "If Asked",
          },
          {
            en: "\\Reduced Adverbials\\ — When finished, the report must be filed.",
            tr: "Bitince rapor arşivlenmeli.",
            note: "reduced when-clause",
          },
          {
            en: "\\Reduced Adverbials\\ — Though tired, she kept working.",
            tr: "Yorgun olmasına rağmen çalışmaya devam etti.",
            note: "Reduced Adverbials",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "160-mc-1",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Eve yürürken sokak lambalarının söndüğünü fark ettim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "If asked, I would support the new policy.",
        "If asked directly, most staff prefer flexible hours.",
        "She tripped while walking on the icy pavement.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-mc-2",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Buzlu kaldırımda yürürken tökezledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "If asked, I would support the new policy.",
        "If asked directly, most staff prefer flexible hours.",
        "She tripped while walking on the icy pavement.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She tripped while walking on the icy pavement..",
    },
    {
      id: "160-mc-3",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Sorulursa yeni politikayı desteklerdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If asked, I would support the new policy.",
        "While walking home, I noticed the streetlights were out.",
        "If asked directly, most staff prefer flexible hours.",
        "She tripped while walking on the icy pavement.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If asked, I would support the new policy..",
    },
    {
      id: "160-mc-4",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Doğrudan sorulursa çoğu personel esnek saatleri tercih eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She tripped while walking on the icy pavement.",
        "If asked directly, most staff prefer flexible hours.",
        "If asked, I would support the new policy.",
        "While walking home, I noticed the streetlights were out.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-mc-5",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Bitince rapor arşivlenmeli." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She tripped while walking on the icy pavement.",
        "While walking home, I noticed the streetlights were out.",
        "If asked, I would support the new policy.",
        "Reduced Adverbials — When finished, the report must be filed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-mc-6",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen çalışmaya devam etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "She tripped while walking on the icy pavement.",
        "Reduced Adverbials — Though tired, she kept working.",
        "If asked, I would support the new policy.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "160-mc-7",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"While walking home, I noticed the streetlights were out." ne demektir?',
      options: [
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Buzlu kaldırımda yürürken tökezledi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
    {
      id: "160-mc-8",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt: '"She tripped while walking on the icy pavement." ne demektir?',
      options: [
        "Sorulursa yeni politikayı desteklerdim.",
        "Buzlu kaldırımda yürürken tökezledi.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Buzlu kaldırımda yürürken tökezledi..",
    },
    {
      id: "160-mc-9",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt: '"If asked, I would support the new policy." ne demektir?',
      options: [
        "Buzlu kaldırımda yürürken tökezledi.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sorulursa yeni politikayı desteklerdim..",
    },
    {
      id: "160-mc-10",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ne demektir?',
      options: [
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Buzlu kaldırımda yürürken tökezledi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Doğrudan sorulursa çoğu personel esnek saatleri tercih eder..",
    },
    {
      id: "160-mc-11",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." ne demektir?',
      options: [
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Bitince rapor arşivlenmeli.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Buzlu kaldırımda yürürken tökezledi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Bitince rapor arşivlenmeli..",
    },
    {
      id: "160-mc-12",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." ne demektir?',
      options: [
        "Buzlu kaldırımda yürürken tökezledi.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
        "Sorulursa yeni politikayı desteklerdim.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Yorgun olmasına rağmen çalışmaya devam etti..",
    },
    {
      id: "160-mc-13",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Eve yürürken sokak lambalarının söndüğünü fark ettim." için doğru İngilizce hangisi?',
      options: [
        "She tripped while walking on the icy pavement.",
        "If asked, I would support the new policy.",
        "If asked directly, most staff prefer flexible hours.",
        "While walking home, I noticed the streetlights were out.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-mc-14",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Buzlu kaldırımda yürürken tökezledi." için doğru İngilizce hangisi?',
      options: [
        "She tripped while walking on the icy pavement.",
        "If asked, I would support the new policy.",
        "If asked directly, most staff prefer flexible hours.",
        "While walking home, I noticed the streetlights were out.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She tripped while walking on the icy pavement..",
    },
    {
      id: "160-mc-15",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Sorulursa yeni politikayı desteklerdim." için doğru İngilizce hangisi?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "If asked, I would support the new policy.",
        "If asked directly, most staff prefer flexible hours.",
        "She tripped while walking on the icy pavement.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If asked, I would support the new policy..",
    },
    {
      id: "160-mc-16",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Doğrudan sorulursa çoğu personel esnek saatleri tercih eder." için doğru İngilizce hangisi?',
      options: [
        "If asked directly, most staff prefer flexible hours.",
        "While walking home, I noticed the streetlights were out.",
        "If asked, I would support the new policy.",
        "She tripped while walking on the icy pavement.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-mc-17",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt: '"Bitince rapor arşivlenmeli." için doğru İngilizce hangisi?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "She tripped while walking on the icy pavement.",
        "Reduced Adverbials — When finished, the report must be filed.",
        "If asked, I would support the new policy.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-mc-18",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen çalışmaya devam etti." için doğru İngilizce hangisi?',
      options: [
        "If asked, I would support the new policy.",
        "She tripped while walking on the icy pavement.",
        "While walking home, I noticed the streetlights were out.",
        "Reduced Adverbials — Though tired, she kept working.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "160-mc-19",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"While walking home, I noticed the streetlights were out." için Türkçesi hangisidir?',
      options: [
        "Sorulursa yeni politikayı desteklerdim.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Buzlu kaldırımda yürürken tökezledi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
    {
      id: "160-mc-20",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"She tripped while walking on the icy pavement." için Türkçesi hangisidir?',
      options: [
        "Buzlu kaldırımda yürürken tökezledi.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Sorulursa yeni politikayı desteklerdim.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Buzlu kaldırımda yürürken tökezledi..",
    },
    {
      id: "160-mc-21",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"If asked, I would support the new policy." için Türkçesi hangisidir?',
      options: [
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Buzlu kaldırımda yürürken tökezledi.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sorulursa yeni politikayı desteklerdim..",
    },
    {
      id: "160-mc-22",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"If asked directly, most staff prefer flexible hours." için Türkçesi hangisidir?',
      options: [
        "Sorulursa yeni politikayı desteklerdim.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Buzlu kaldırımda yürürken tökezledi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Doğrudan sorulursa çoğu personel esnek saatleri tercih eder..",
    },
    {
      id: "160-mc-23",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." için Türkçesi hangisidir?',
      options: [
        "Sorulursa yeni politikayı desteklerdim.",
        "Bitince rapor arşivlenmeli.",
        "Buzlu kaldırımda yürürken tökezledi.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Bitince rapor arşivlenmeli..",
    },
    {
      id: "160-mc-24",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." için Türkçesi hangisidir?',
      options: [
        "Sorulursa yeni politikayı desteklerdim.",
        "Buzlu kaldırımda yürürken tökezledi.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Yorgun olmasına rağmen çalışmaya devam etti..",
    },
    {
      id: "160-mc-25",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Eve yürürken sokak lambalarının söndüğünü fark ettim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If asked, I would support the new policy.",
        "She tripped while walking on the icy pavement.",
        "While walking home, I noticed the streetlights were out.",
        "If asked directly, most staff prefer flexible hours.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: While walking home, I noticed the streetlights were out..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "160-fb-1",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Walking",
      answer: "While",
      acceptedAnswers: ["While", "WHILE"],
      explanation: "Tam cümle: While Walking.",
    },
    {
      id: "160-fb-2",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While _____ home, I noticed the streetlights were out.",
      answer: "walking",
      acceptedAnswers: ["walking", "WALKING"],
      explanation:
        "Tam cümle: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-fb-3",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If asked _____, most staff prefer flexible hours.",
      answer: "directly",
      acceptedAnswers: ["directly", "DIRECTLY"],
      explanation:
        "Tam cümle: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-fb-4",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If _____",
      answer: "Asked",
      acceptedAnswers: ["Asked"],
      explanation: "Tam cümle: If Asked.",
    },
    {
      id: "160-fb-5",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — When finished, the report _____ be filed.",
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Tam cümle: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-fb-6",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — Though tired, she kept _____.",
      answer: "working",
      acceptedAnswers: ["working", "WORKING"],
      explanation:
        "Tam cümle: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "160-fb-7",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Walking",
      answer: "While",
      acceptedAnswers: ["While", "WHILE"],
      explanation: "Tam cümle: While Walking.",
    },
    {
      id: "160-fb-8",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While _____ home, I noticed the streetlights were out.",
      answer: "walking",
      acceptedAnswers: ["walking", "WALKING"],
      explanation:
        "Tam cümle: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-fb-9",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ asked directly, most staff prefer flexible hours.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation:
        "Tam cümle: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-fb-10",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If _____",
      answer: "Asked",
      acceptedAnswers: ["Asked"],
      explanation: "Tam cümle: If Asked.",
    },
    {
      id: "160-fb-11",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — When finished, the report _____ be filed.",
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Tam cümle: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-fb-12",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — Though tired, she kept _____.",
      answer: "working",
      acceptedAnswers: ["working", "WORKING"],
      explanation:
        "Tam cümle: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "160-fb-13",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Walking",
      answer: "While",
      acceptedAnswers: ["While", "WHILE"],
      explanation: "Tam cümle: While Walking.",
    },
    {
      id: "160-fb-14",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While _____ home, I noticed the streetlights were out.",
      answer: "walking",
      acceptedAnswers: ["walking", "WALKING"],
      explanation:
        "Tam cümle: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-fb-15",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If asked directly, most staff prefer _____ hours.",
      answer: "flexible",
      acceptedAnswers: ["flexible", "FLEXIBLE"],
      explanation:
        "Tam cümle: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-fb-16",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If _____",
      answer: "Asked",
      acceptedAnswers: ["Asked"],
      explanation: "Tam cümle: If Asked.",
    },
    {
      id: "160-fb-17",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — When finished, the report _____ be filed.",
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Tam cümle: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-fb-18",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — Though tired, she kept _____.",
      answer: "working",
      acceptedAnswers: ["working", "WORKING"],
      explanation:
        "Tam cümle: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "160-fb-19",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Walking",
      answer: "While",
      acceptedAnswers: ["While", "WHILE"],
      explanation: "Tam cümle: While Walking.",
    },
    {
      id: "160-fb-20",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While _____ home, I noticed the streetlights were out.",
      answer: "walking",
      acceptedAnswers: ["walking", "WALKING"],
      explanation:
        "Tam cümle: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-fb-21",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If asked directly, most _____ prefer flexible hours.",
      answer: "staff",
      acceptedAnswers: ["staff"],
      explanation:
        "Tam cümle: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-fb-22",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If _____",
      answer: "Asked",
      acceptedAnswers: ["Asked"],
      explanation: "Tam cümle: If Asked.",
    },
    {
      id: "160-fb-23",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — When finished, the report _____ be filed.",
      answer: "must",
      acceptedAnswers: ["must"],
      explanation:
        "Tam cümle: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-fb-24",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — Though tired, she kept _____.",
      answer: "working",
      acceptedAnswers: ["working", "WORKING"],
      explanation:
        "Tam cümle: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "160-fb-25",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Walking",
      answer: "While",
      acceptedAnswers: ["While", "WHILE"],
      explanation: "Tam cümle: While Walking.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "160-tf-1",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
    {
      id: "160-tf-2",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"She tripped while walking on the icy pavement." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Buzlu kaldırımda yürürken tökezledi.".',
    },
    {
      id: "160-tf-3",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked, I would support the new policy." ifadesinin Türkçesi "Sorulursa yeni politikayı desteklerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorulursa yeni politikayı desteklerdim..",
    },
    {
      id: "160-tf-4",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
    },
    {
      id: "160-tf-5",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." ifadesinin Türkçesi "Bitince rapor arşivlenmeli.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitince rapor arşivlenmeli..",
    },
    {
      id: "160-tf-6",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olmasına rağmen çalışmaya devam etti.".',
    },
    {
      id: "160-tf-7",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
    {
      id: "160-tf-8",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"She tripped while walking on the icy pavement." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Buzlu kaldırımda yürürken tökezledi.".',
    },
    {
      id: "160-tf-9",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked, I would support the new policy." ifadesinin Türkçesi "Sorulursa yeni politikayı desteklerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorulursa yeni politikayı desteklerdim..",
    },
    {
      id: "160-tf-10",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
    },
    {
      id: "160-tf-11",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." ifadesinin Türkçesi "Bitince rapor arşivlenmeli.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitince rapor arşivlenmeli..",
    },
    {
      id: "160-tf-12",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olmasına rağmen çalışmaya devam etti.".',
    },
    {
      id: "160-tf-13",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
    {
      id: "160-tf-14",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"She tripped while walking on the icy pavement." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Buzlu kaldırımda yürürken tökezledi.".',
    },
    {
      id: "160-tf-15",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked, I would support the new policy." ifadesinin Türkçesi "Sorulursa yeni politikayı desteklerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorulursa yeni politikayı desteklerdim..",
    },
    {
      id: "160-tf-16",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
    },
    {
      id: "160-tf-17",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." ifadesinin Türkçesi "Bitince rapor arşivlenmeli.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitince rapor arşivlenmeli..",
    },
    {
      id: "160-tf-18",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olmasına rağmen çalışmaya devam etti.".',
    },
    {
      id: "160-tf-19",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
    {
      id: "160-tf-20",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"She tripped while walking on the icy pavement." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Buzlu kaldırımda yürürken tökezledi.".',
    },
    {
      id: "160-tf-21",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked, I would support the new policy." ifadesinin Türkçesi "Sorulursa yeni politikayı desteklerdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorulursa yeni politikayı desteklerdim..",
    },
    {
      id: "160-tf-22",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
    },
    {
      id: "160-tf-23",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." ifadesinin Türkçesi "Bitince rapor arşivlenmeli.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitince rapor arşivlenmeli..",
    },
    {
      id: "160-tf-24",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yorgun olmasına rağmen çalışmaya devam etti.".',
    },
    {
      id: "160-tf-25",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Eve yürürken sokak lambalarının söndüğünü fark ettim..",
    },
  ],
  exercisesMatching: [
    {
      id: "160-match-1",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "while walking",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
      ],
    },
    {
      id: "160-match-2",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials",
          right: "Bitince rapor arşivlenmeli.",
        },
      ],
    },
    {
      id: "160-match-3",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials — When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
      ],
    },
    {
      id: "160-match-4",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials — Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
      ],
    },
    {
      id: "160-match-5",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Reduced Adverbials — When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "while walking",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
      ],
    },
    {
      id: "160-match-6",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Reduced Adverbials — Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
      ],
    },
    {
      id: "160-match-7",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "while walking",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
      ],
    },
    {
      id: "160-match-8",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials",
          right: "Bitince rapor arşivlenmeli.",
        },
      ],
    },
    {
      id: "160-match-9",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials — When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
      ],
    },
    {
      id: "160-match-10",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials — Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
      ],
    },
    {
      id: "160-match-11",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Reduced Adverbials — When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "while walking",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
      ],
    },
    {
      id: "160-match-12",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Reduced Adverbials — Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
      ],
    },
    {
      id: "160-match-13",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "while walking",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
      ],
    },
    {
      id: "160-match-14",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials",
          right: "Bitince rapor arşivlenmeli.",
        },
      ],
    },
    {
      id: "160-match-15",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Reduced Adverbials — When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Reduced Adverbials",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "160-cw-1",
      subtopicId: "160-1",
      type: "crossword",
      rows: 15,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "WHILE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "WALKING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "HOME",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "NOTICED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "STREETLIGHTS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "OUT",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Eve yürürken sokak lambalarının söndüğünü fark ettim." karşılığındaki kelime',
          answer: "WHILEWALKING",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Buzlu kaldırımda yürürken tökezledi." karşılığındaki kelime',
          answer: "TRIPPED",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Buzlu kaldırımda yürürken tökezledi." karşılığındaki kelime',
          answer: "ICY",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Buzlu kaldırımda yürürken tökezledi." karşılığındaki kelime',
          answer: "PAVEMENT",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Sorulursa yeni politikayı desteklerdim." karşılığındaki kelime',
          answer: "IF",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Sorulursa yeni politikayı desteklerdim." karşılığındaki kelime',
          answer: "ASKED",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Sorulursa yeni politikayı desteklerdim." karşılığındaki kelime',
          answer: "WOULD",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Sorulursa yeni politikayı desteklerdim." karşılığındaki kelime',
          answer: "SUPPORT",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Sorulursa yeni politikayı desteklerdim." karşılığındaki kelime',
          answer: "NEW",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "160-listen-1",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "while walking home, i noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        "Duyulan ifade: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-listen-2",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She tripped while walking on the icy pavement.",
      answer: "She tripped while walking on the icy pavement.",
      acceptedAnswers: [
        "She tripped while walking on the icy pavement.",
        "She tripped while walking on the icy pavement",
      ],
      explanation:
        "Duyulan ifade: She tripped while walking on the icy pavement..",
    },
    {
      id: "160-listen-3",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If asked",
      answer: "If asked",
      acceptedAnswers: ["If asked", "if asked"],
      explanation: "Duyulan ifade: If asked.",
    },
    {
      id: "160-listen-4",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If asked directly, most staff prefer flexible hours.",
      answer: "If asked directly, most staff prefer flexible hours.",
      acceptedAnswers: [
        "If asked directly, most staff prefer flexible hours.",
        "if asked directly, most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours",
      ],
      explanation:
        "Duyulan ifade: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-listen-5",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reduced Adverbials — When finished, the report must be filed.",
      answer: "Reduced Adverbials — When finished, the report must be filed.",
      acceptedAnswers: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — When finished, the report must be filed",
      ],
      explanation:
        "Duyulan ifade: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-listen-6",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Reduced Adverbials",
      answer: "Reduced Adverbials",
      acceptedAnswers: ["Reduced Adverbials"],
      explanation: "Duyulan ifade: Reduced Adverbials.",
    },
    {
      id: "160-listen-7",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "while walking home, i noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        "Duyulan ifade: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-listen-8",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She tripped while walking on the icy pavement.",
      answer: "She tripped while walking on the icy pavement.",
      acceptedAnswers: [
        "She tripped while walking on the icy pavement.",
        "She tripped while walking on the icy pavement",
      ],
      explanation:
        "Duyulan ifade: She tripped while walking on the icy pavement..",
    },
    {
      id: "160-listen-9",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If asked",
      answer: "If asked",
      acceptedAnswers: ["If asked", "if asked"],
      explanation: "Duyulan ifade: If asked.",
    },
    {
      id: "160-listen-10",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If asked directly, most staff prefer flexible hours.",
      answer: "If asked directly, most staff prefer flexible hours.",
      acceptedAnswers: [
        "If asked directly, most staff prefer flexible hours.",
        "if asked directly, most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours",
      ],
      explanation:
        "Duyulan ifade: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-listen-11",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reduced Adverbials — When finished, the report must be filed.",
      answer: "Reduced Adverbials — When finished, the report must be filed.",
      acceptedAnswers: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — When finished, the report must be filed",
      ],
      explanation:
        "Duyulan ifade: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-listen-12",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Reduced Adverbials",
      answer: "Reduced Adverbials",
      acceptedAnswers: ["Reduced Adverbials"],
      explanation: "Duyulan ifade: Reduced Adverbials.",
    },
    {
      id: "160-listen-13",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "while walking home, i noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        "Duyulan ifade: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-listen-14",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She tripped while walking on the icy pavement.",
      answer: "She tripped while walking on the icy pavement.",
      acceptedAnswers: [
        "She tripped while walking on the icy pavement.",
        "She tripped while walking on the icy pavement",
      ],
      explanation:
        "Duyulan ifade: She tripped while walking on the icy pavement..",
    },
    {
      id: "160-listen-15",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If asked",
      answer: "If asked",
      acceptedAnswers: ["If asked", "if asked"],
      explanation: "Duyulan ifade: If asked.",
    },
    {
      id: "160-listen-16",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If asked directly, most staff prefer flexible hours.",
      answer: "If asked directly, most staff prefer flexible hours.",
      acceptedAnswers: [
        "If asked directly, most staff prefer flexible hours.",
        "if asked directly, most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours",
      ],
      explanation:
        "Duyulan ifade: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-listen-17",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reduced Adverbials — When finished, the report must be filed.",
      answer: "Reduced Adverbials — When finished, the report must be filed.",
      acceptedAnswers: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — When finished, the report must be filed",
      ],
      explanation:
        "Duyulan ifade: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-listen-18",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Reduced Adverbials",
      answer: "Reduced Adverbials",
      acceptedAnswers: ["Reduced Adverbials"],
      explanation: "Duyulan ifade: Reduced Adverbials.",
    },
    {
      id: "160-listen-19",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "while walking home, i noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        "Duyulan ifade: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "160-listen-20",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She tripped while walking on the icy pavement.",
      answer: "She tripped while walking on the icy pavement.",
      acceptedAnswers: [
        "She tripped while walking on the icy pavement.",
        "She tripped while walking on the icy pavement",
      ],
      explanation:
        "Duyulan ifade: She tripped while walking on the icy pavement..",
    },
    {
      id: "160-listen-21",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If asked",
      answer: "If asked",
      acceptedAnswers: ["If asked", "if asked"],
      explanation: "Duyulan ifade: If asked.",
    },
    {
      id: "160-listen-22",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If asked directly, most staff prefer flexible hours.",
      answer: "If asked directly, most staff prefer flexible hours.",
      acceptedAnswers: [
        "If asked directly, most staff prefer flexible hours.",
        "if asked directly, most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours",
      ],
      explanation:
        "Duyulan ifade: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "160-listen-23",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reduced Adverbials — When finished, the report must be filed.",
      answer: "Reduced Adverbials — When finished, the report must be filed.",
      acceptedAnswers: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — When finished, the report must be filed",
      ],
      explanation:
        "Duyulan ifade: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "160-listen-24",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Reduced Adverbials",
      answer: "Reduced Adverbials",
      acceptedAnswers: ["Reduced Adverbials"],
      explanation: "Duyulan ifade: Reduced Adverbials.",
    },
    {
      id: "160-listen-25",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "while walking home, i noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        "Duyulan ifade: While walking home, I noticed the streetlights were out..",
    },
  ],
  quiz: [
    {
      id: "quiz-160-mc-1",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Doğrudan sorulursa çoğu personel esnek saatleri tercih eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — Though tired, she kept working.",
        "While walking home, I noticed the streetlights were out.",
        "If asked directly, most staff prefer flexible hours.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "quiz-160-mc-2",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Bitince rapor arşivlenmeli." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reduced Adverbials — Though tired, she kept working.",
        "If asked directly, most staff prefer flexible hours.",
        "Reduced Adverbials — When finished, the report must be filed.",
        "While walking home, I noticed the streetlights were out.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "quiz-160-mc-3",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen çalışmaya devam etti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "Reduced Adverbials — Though tired, she kept working.",
        "Reduced Adverbials — When finished, the report must be filed.",
        "If asked directly, most staff prefer flexible hours.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "quiz-160-mc-4",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Eve yürürken sokak lambalarının söndüğünü fark ettim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "While walking home, I noticed the streetlights were out.",
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — Though tired, she kept working.",
        "If asked directly, most staff prefer flexible hours.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "quiz-160-mc-5",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Buzlu kaldırımda yürürken tökezledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — Though tired, she kept working.",
        "If asked directly, most staff prefer flexible hours.",
        "She tripped while walking on the icy pavement.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She tripped while walking on the icy pavement..",
    },
    {
      id: "quiz-160-mc-6",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Sorulursa yeni politikayı desteklerdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "If asked directly, most staff prefer flexible hours.",
        "Reduced Adverbials — Though tired, she kept working.",
        "If asked, I would support the new policy.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If asked, I would support the new policy..",
    },
    {
      id: "quiz-160-mc-7",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ne demektir?',
      options: [
        "Bitince rapor arşivlenmeli.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Doğrudan sorulursa çoğu personel esnek saatleri tercih eder..",
    },
    {
      id: "quiz-160-fb-1",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Asked",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If Asked.",
    },
    {
      id: "quiz-160-fb-2",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced _____ — When finished, the report must be filed.",
      answer: "Adverbials",
      acceptedAnswers: ["Adverbials", "ADVERBIALS"],
      explanation:
        "Tam cümle: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "quiz-160-fb-3",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Reduced Adverbials — _____ tired, she kept working.",
      answer: "Though",
      acceptedAnswers: ["Though"],
      explanation:
        "Tam cümle: Reduced Adverbials — Though tired, she kept working..",
    },
    {
      id: "quiz-160-fb-4",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: While _____",
      answer: "Walking",
      acceptedAnswers: ["Walking", "WALKING"],
      explanation: "Tam cümle: While Walking.",
    },
    {
      id: "quiz-160-fb-5",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: While walking home, I noticed the _____ were out.",
      answer: "streetlights",
      acceptedAnswers: ["streetlights", "STREETLIGHTS"],
      explanation:
        "Tam cümle: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "quiz-160-fb-6",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If asked directly, most staff _____ flexible hours.",
      answer: "prefer",
      acceptedAnswers: ["prefer"],
      explanation:
        "Tam cümle: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "quiz-160-tf-1",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ifadesinin Türkçesi "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Doğrudan sorulursa çoğu personel esnek saatleri tercih eder..",
    },
    {
      id: "quiz-160-tf-2",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — When finished, the report must be filed." ifadesinin Türkçesi "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bitince rapor arşivlenmeli.".',
    },
    {
      id: "quiz-160-tf-3",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Reduced Adverbials — Though tired, she kept working." ifadesinin Türkçesi "Yorgun olmasına rağmen çalışmaya devam etti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yorgun olmasına rağmen çalışmaya devam etti..",
    },
    {
      id: "quiz-160-tf-4",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Eve yürürken sokak lambalarının söndüğünü fark ettim.".',
    },
    {
      id: "quiz-160-tf-5",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"She tripped while walking on the icy pavement." ifadesinin Türkçesi "Buzlu kaldırımda yürürken tökezledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Buzlu kaldırımda yürürken tökezledi..",
    },
    {
      id: "quiz-160-tf-6",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked, I would support the new policy." ifadesinin Türkçesi "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorulursa yeni politikayı desteklerdim.".',
    },
    {
      id: "quiz-160-listen-1",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If asked directly, most staff prefer flexible hours.",
      answer: "If asked directly, most staff prefer flexible hours.",
      acceptedAnswers: [
        "If asked directly, most staff prefer flexible hours.",
        "if asked directly, most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours",
      ],
      explanation:
        "Duyulan ifade: If asked directly, most staff prefer flexible hours..",
    },
    {
      id: "quiz-160-listen-2",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Reduced Adverbials — When finished, the report must be filed.",
      answer: "Reduced Adverbials — When finished, the report must be filed.",
      acceptedAnswers: [
        "Reduced Adverbials — When finished, the report must be filed.",
        "Reduced Adverbials — When finished, the report must be filed",
      ],
      explanation:
        "Duyulan ifade: Reduced Adverbials — When finished, the report must be filed..",
    },
    {
      id: "quiz-160-listen-3",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Reduced Adverbials",
      answer: "Reduced Adverbials",
      acceptedAnswers: ["Reduced Adverbials"],
      explanation: "Duyulan ifade: Reduced Adverbials.",
    },
    {
      id: "quiz-160-listen-4",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "while walking home, i noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        "Duyulan ifade: While walking home, I noticed the streetlights were out..",
    },
    {
      id: "quiz-160-listen-5",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She tripped while walking on the icy pavement.",
      answer: "She tripped while walking on the icy pavement.",
      acceptedAnswers: [
        "She tripped while walking on the icy pavement.",
        "She tripped while walking on the icy pavement",
      ],
      explanation:
        "Duyulan ifade: She tripped while walking on the icy pavement..",
    },
    {
      id: "quiz-160-listen-6",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If asked",
      answer: "If asked",
      acceptedAnswers: ["If asked", "if asked"],
      explanation: "Duyulan ifade: If asked.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Kısaltılmış Zarf Cümlecikleri bölümünü pekiştiren quiz. Başarılar.",
};
