import type { TopicContent } from "@/data/grammar/types";

export const topicContent171: TopicContent = {
  topicId: "171",
  level: "C1",
  title: "İsim Cümlecikleri",
  titleEng: "Noun Clause Structures",
  titleEx: "That-Clause, Wh-Clause, Whether",
  intro:
    "Bu bölümde **İsim Cümlecikleri** bölümünde **\\That-Clause\\**, **\\Wh-Clause\\**, **\\Whether\\** kullanarak uzun isim öbeklerini doğru sırayla kurmayı öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "171-1",
        title: "İsim Cümlecikleri",
        titleEn: "Noun Clause Structures",
        paragraphs: [
          "**İsim Cümlecikleri** ****\\That-Clause\\**, **\\Wh-Clause\\**, **\\Whether\\**** ile isim öbeğini ön ve arka eklerle genişletir; C1 metinlerde yoğun bilgi taşır.",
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
            en: "\\That-Clause\\ — The fact that she resigned surprised everyone.",
            tr: "İstifa ettiği gerçeği herkesi şaşırttı.",
            note: "That-Clause",
          },
          {
            en: "\\That-Clause\\ — I hope that you will reconsider.",
            tr: "Yeniden düşünmeni umuyorum.",
            note: "That-Clause",
          },
          {
            en: "\\Wh-Clause\\ — I wonder what she meant.",
            tr: "Ne demek istediğini merak ediyorum.",
            note: "Wh-Clause",
          },
          {
            en: "\\Wh-Clause\\ — Tell me where they hid the key.",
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
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "Wh-Clause — I wonder what she meant.",
        "Wh-Clause — Tell me where they hid the key.",
        "That-Clause — I hope that you will reconsider.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-mc-2",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Yeniden düşünmeni umuyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — I hope that you will reconsider.",
        "That-Clause — The fact that she resigned surprised everyone.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-mc-3",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ne demek istediğini merak ediyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — Tell me where they hid the key.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "171-mc-4",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Anahtarı nereye sakladıklarını söyle." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — I hope that you will reconsider.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-mc-5",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Kabul edip etmeyeceğinden şüpheliyim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I doubt whether he will agree.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — The fact that she resigned surprised everyone.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: I doubt whether he will agree..",
    },
    {
      id: "171-mc-6",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ücretin vergiyi kapsayıp kapsamadığını sordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — I wonder what she meant.",
        "She asked whether the fee includes tax.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: She asked whether the fee includes tax..",
    },
    {
      id: "171-mc-7",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ne demektir?',
      options: [
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Yeniden düşünmeni umuyorum.",
        "Anahtarı nereye sakladıklarını söyle.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "171-mc-8",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"That-Clause — I hope that you will reconsider." ne demektir?',
      options: [
        "Anahtarı nereye sakladıklarını söyle.",
        "Yeniden düşünmeni umuyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Yeniden düşünmeni umuyorum..",
    },
    {
      id: "171-mc-9",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"Wh-Clause — I wonder what she meant." ne demektir?',
      options: [
        "Yeniden düşünmeni umuyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Anahtarı nereye sakladıklarını söyle.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Ne demek istediğini merak ediyorum..",
    },
    {
      id: "171-mc-10",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"Wh-Clause — Tell me where they hid the key." ne demektir?',
      options: [
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Anahtarı nereye sakladıklarını söyle.",
        "Yeniden düşünmeni umuyorum.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Anahtarı nereye sakladıklarını söyle..",
    },
    {
      id: "171-mc-11",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"I doubt whether he will agree." ne demektir?',
      options: [
        "Yeniden düşünmeni umuyorum.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "Ne demek istediğini merak ediyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Kabul edip etmeyeceğinden şüpheliyim..",
    },
    {
      id: "171-mc-12",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"She asked whether the fee includes tax." ne demektir?',
      options: [
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Ne demek istediğini merak ediyorum.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Ücretin vergiyi kapsayıp kapsamadığını sordu..",
    },
    {
      id: "171-mc-13",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." için doğru İngilizce hangisi?',
      options: [
        "That-Clause — I hope that you will reconsider.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — I wonder what she meant.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-mc-14",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"Yeniden düşünmeni umuyorum." için doğru İngilizce hangisi?',
      options: [
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — Tell me where they hid the key.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-mc-15",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ne demek istediğini merak ediyorum." için doğru İngilizce hangisi?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — I wonder what she meant.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "171-mc-16",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Anahtarı nereye sakladıklarını söyle." için doğru İngilizce hangisi?',
      options: [
        "Wh-Clause — Tell me where they hid the key.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — The fact that she resigned surprised everyone.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-mc-17",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Kabul edip etmeyeceğinden şüpheliyim." için doğru İngilizce hangisi?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "I doubt whether he will agree.",
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — I hope that you will reconsider.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: I doubt whether he will agree..",
    },
    {
      id: "171-mc-18",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ücretin vergiyi kapsayıp kapsamadığını sordu." için doğru İngilizce hangisi?',
      options: [
        "She asked whether the fee includes tax.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — I wonder what she meant.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: She asked whether the fee includes tax..",
    },
    {
      id: "171-mc-19",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." için Türkçesi hangisidir?',
      options: [
        "Yeniden düşünmeni umuyorum.",
        "Ne demek istediğini merak ediyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Anahtarı nereye sakladıklarını söyle.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "171-mc-20",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"That-Clause — I hope that you will reconsider." için Türkçesi hangisidir?',
      options: [
        "Anahtarı nereye sakladıklarını söyle.",
        "Ne demek istediğini merak ediyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Yeniden düşünmeni umuyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yeniden düşünmeni umuyorum..",
    },
    {
      id: "171-mc-21",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Wh-Clause — I wonder what she meant." için Türkçesi hangisidir?',
      options: [
        "Yeniden düşünmeni umuyorum.",
        "Anahtarı nereye sakladıklarını söyle.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Ne demek istediğini merak ediyorum..",
    },
    {
      id: "171-mc-22",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Wh-Clause — Tell me where they hid the key." için Türkçesi hangisidir?',
      options: [
        "Yeniden düşünmeni umuyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Anahtarı nereye sakladıklarını söyle.",
        "Ne demek istediğini merak ediyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Anahtarı nereye sakladıklarını söyle..",
    },
    {
      id: "171-mc-23",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"I doubt whether he will agree." için Türkçesi hangisidir?',
      options: [
        "Ne demek istediğini merak ediyorum.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "Yeniden düşünmeni umuyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Kabul edip etmeyeceğinden şüpheliyim..",
    },
    {
      id: "171-mc-24",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"She asked whether the fee includes tax." için Türkçesi hangisidir?',
      options: [
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "Ne demek istediğini merak ediyorum.",
        "Yeniden düşünmeni umuyorum.",
        "İstifa ettiği gerçeği herkesi şaşırttı.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Ücretin vergiyi kapsayıp kapsamadığını sordu..",
    },
    {
      id: "171-mc-25",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Clause — I wonder what she meant.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — I hope that you will reconsider.",
        "Wh-Clause — Tell me where they hid the key.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "171-fb-1",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-fb-2",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-fb-3",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — I wonder what she meant.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "171-fb-4",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Tell me where they hid the key.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-fb-5",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I doubt _____ he will agree.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: I doubt whether he will agree..",
    },
    {
      id: "171-fb-6",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She asked _____ the fee includes tax.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: She asked whether the fee includes tax..",
    },
    {
      id: "171-fb-7",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-fb-8",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-fb-9",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — I wonder what she meant.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "171-fb-10",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Tell me where they hid the key.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-fb-11",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I doubt _____ he will agree.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: I doubt whether he will agree..",
    },
    {
      id: "171-fb-12",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She asked _____ the fee includes tax.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: She asked whether the fee includes tax..",
    },
    {
      id: "171-fb-13",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-fb-14",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-fb-15",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — I wonder what she meant.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "171-fb-16",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Tell me where they hid the key.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-fb-17",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I doubt _____ he will agree.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: I doubt whether he will agree..",
    },
    {
      id: "171-fb-18",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She asked _____ the fee includes tax.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: She asked whether the fee includes tax..",
    },
    {
      id: "171-fb-19",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-fb-20",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-fb-21",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — I wonder what she meant.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "171-fb-22",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Tell me where they hid the key.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-fb-23",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I doubt _____ he will agree.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: I doubt whether he will agree..",
    },
    {
      id: "171-fb-24",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She asked _____ the fee includes tax.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: She asked whether the fee includes tax..",
    },
    {
      id: "171-fb-25",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "171-tf-1",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "171-tf-2",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "171-tf-3",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — I wonder what she meant." ifadesinin Türkçesi "Ne demek istediğini merak ediyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne demek istediğini merak ediyorum..",
    },
    {
      id: "171-tf-4",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — Tell me where they hid the key." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Anahtarı nereye sakladıklarını söyle.".',
    },
    {
      id: "171-tf-5",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I doubt whether he will agree." ifadesinin Türkçesi "Kabul edip etmeyeceğinden şüpheliyim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kabul edip etmeyeceğinden şüpheliyim..",
    },
    {
      id: "171-tf-6",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"She asked whether the fee includes tax." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Ücretin vergiyi kapsayıp kapsamadığını sordu.".',
    },
    {
      id: "171-tf-7",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "171-tf-8",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "171-tf-9",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — I wonder what she meant." ifadesinin Türkçesi "Ne demek istediğini merak ediyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne demek istediğini merak ediyorum..",
    },
    {
      id: "171-tf-10",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — Tell me where they hid the key." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Anahtarı nereye sakladıklarını söyle.".',
    },
    {
      id: "171-tf-11",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I doubt whether he will agree." ifadesinin Türkçesi "Kabul edip etmeyeceğinden şüpheliyim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kabul edip etmeyeceğinden şüpheliyim..",
    },
    {
      id: "171-tf-12",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"She asked whether the fee includes tax." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Ücretin vergiyi kapsayıp kapsamadığını sordu.".',
    },
    {
      id: "171-tf-13",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "171-tf-14",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "171-tf-15",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — I wonder what she meant." ifadesinin Türkçesi "Ne demek istediğini merak ediyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne demek istediğini merak ediyorum..",
    },
    {
      id: "171-tf-16",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — Tell me where they hid the key." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Anahtarı nereye sakladıklarını söyle.".',
    },
    {
      id: "171-tf-17",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I doubt whether he will agree." ifadesinin Türkçesi "Kabul edip etmeyeceğinden şüpheliyim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kabul edip etmeyeceğinden şüpheliyim..",
    },
    {
      id: "171-tf-18",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"She asked whether the fee includes tax." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Ücretin vergiyi kapsayıp kapsamadığını sordu.".',
    },
    {
      id: "171-tf-19",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
    },
    {
      id: "171-tf-20",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeniden düşünmeni umuyorum.".',
    },
    {
      id: "171-tf-21",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — I wonder what she meant." ifadesinin Türkçesi "Ne demek istediğini merak ediyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ne demek istediğini merak ediyorum..",
    },
    {
      id: "171-tf-22",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — Tell me where they hid the key." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Anahtarı nereye sakladıklarını söyle.".',
    },
    {
      id: "171-tf-23",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I doubt whether he will agree." ifadesinin Türkçesi "Kabul edip etmeyeceğinden şüpheliyim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Kabul edip etmeyeceğinden şüpheliyim..",
    },
    {
      id: "171-tf-24",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"She asked whether the fee includes tax." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Ücretin vergiyi kapsayıp kapsamadığını sordu.".',
    },
    {
      id: "171-tf-25",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "İstifa ettiği gerçeği herkesi şaşırttı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İstifa ettiği gerçeği herkesi şaşırttı..",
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
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause — I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
      ],
    },
    {
      id: "171-match-2",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause — Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "whether",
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
          left: "Wh-Clause — I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "whether",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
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
          left: "Wh-Clause — Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "whether",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "171-match-5",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "whether",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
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
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Ne demek istediğini merak ediyorum.",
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
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause — I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
      ],
    },
    {
      id: "171-match-8",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause — Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "whether",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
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
          left: "Wh-Clause — I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "whether",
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
          left: "Wh-Clause — Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "whether",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
      ],
    },
    {
      id: "171-match-11",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "whether",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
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
          left: "She asked whether the fee includes tax.",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
        {
          left: "That-Clause",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause",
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
          left: "That-Clause — The fact that she resigned surprised everyone.",
          right: "İstifa ettiği gerçeği herkesi şaşırttı.",
        },
        {
          left: "That-Clause",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause — I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
      ],
    },
    {
      id: "171-match-14",
      subtopicId: "171-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "That-Clause — I hope that you will reconsider.",
          right: "Yeniden düşünmeni umuyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause — Tell me where they hid the key.",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "whether",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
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
          left: "Wh-Clause — I wonder what she meant.",
          right: "Ne demek istediğini merak ediyorum.",
        },
        {
          left: "Wh-Clause",
          right: "Anahtarı nereye sakladıklarını söyle.",
        },
        {
          left: "I doubt whether he will agree.",
          right: "Kabul edip etmeyeceğinden şüpheliyim.",
        },
        {
          left: "whether",
          right: "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "171-cw-1",
      subtopicId: "171-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"İstifa ettiği gerçeği herkesi şaşırttı." karşılığındaki kelime',
          answer: "THATCLAUSE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"İstifa ettiği gerçeği herkesi şaşırttı." karşılığındaki kelime',
          answer: "FACT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"İstifa ettiği gerçeği herkesi şaşırttı." karşılığındaki kelime',
          answer: "RESIGNED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"İstifa ettiği gerçeği herkesi şaşırttı." karşılığındaki kelime',
          answer: "SURPRISED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"İstifa ettiği gerçeği herkesi şaşırttı." karşılığındaki kelime',
          answer: "EVERYONE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yeniden düşünmeni umuyorum." karşılığındaki kelime',
          answer: "HOPE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yeniden düşünmeni umuyorum." karşılığındaki kelime',
          answer: "RECONSIDER",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Ne demek istediğini merak ediyorum." karşılığındaki kelime',
          answer: "WHCLAUSE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Ne demek istediğini merak ediyorum." karşılığındaki kelime',
          answer: "WONDER",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Ne demek istediğini merak ediyorum." karşılığındaki kelime',
          answer: "MEANT",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Anahtarı nereye sakladıklarını söyle." karşılığındaki kelime',
          answer: "TELL",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Anahtarı nereye sakladıklarını söyle." karşılığındaki kelime',
          answer: "HID",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Anahtarı nereye sakladıklarını söyle." karşılığındaki kelime',
          answer: "KEY",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Kabul edip etmeyeceğinden şüpheliyim." karşılığındaki kelime',
          answer: "DOUBT",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Kabul edip etmeyeceğinden şüpheliyim." karşılığındaki kelime',
          answer: "WHETHER",
          row: 14,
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
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-listen-2",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — I hope that you will reconsider.",
      answer: "That-Clause — I hope that you will reconsider.",
      acceptedAnswers: [
        "That-Clause — I hope that you will reconsider.",
        "that-clause — i hope that you will reconsider.",
        "That-Clause — I hope that you will reconsider",
      ],
      explanation:
        "Duyulan ifade: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-listen-3",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Clause",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Duyulan ifade: Wh-Clause.",
    },
    {
      id: "171-listen-4",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Clause — Tell me where they hid the key.",
      answer: "Wh-Clause — Tell me where they hid the key.",
      acceptedAnswers: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — Tell me where they hid the key",
      ],
      explanation:
        "Duyulan ifade: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-listen-5",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I doubt whether he will agree.",
      answer: "I doubt whether he will agree.",
      acceptedAnswers: [
        "I doubt whether he will agree.",
        "i doubt whether he will agree.",
        "I doubt whether he will agree",
      ],
      explanation: "Duyulan ifade: I doubt whether he will agree..",
    },
    {
      id: "171-listen-6",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "whether",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Duyulan ifade: whether.",
    },
    {
      id: "171-listen-7",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-listen-8",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — I hope that you will reconsider.",
      answer: "That-Clause — I hope that you will reconsider.",
      acceptedAnswers: [
        "That-Clause — I hope that you will reconsider.",
        "that-clause — i hope that you will reconsider.",
        "That-Clause — I hope that you will reconsider",
      ],
      explanation:
        "Duyulan ifade: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-listen-9",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Clause",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Duyulan ifade: Wh-Clause.",
    },
    {
      id: "171-listen-10",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Clause — Tell me where they hid the key.",
      answer: "Wh-Clause — Tell me where they hid the key.",
      acceptedAnswers: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — Tell me where they hid the key",
      ],
      explanation:
        "Duyulan ifade: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-listen-11",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I doubt whether he will agree.",
      answer: "I doubt whether he will agree.",
      acceptedAnswers: [
        "I doubt whether he will agree.",
        "i doubt whether he will agree.",
        "I doubt whether he will agree",
      ],
      explanation: "Duyulan ifade: I doubt whether he will agree..",
    },
    {
      id: "171-listen-12",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "whether",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Duyulan ifade: whether.",
    },
    {
      id: "171-listen-13",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-listen-14",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — I hope that you will reconsider.",
      answer: "That-Clause — I hope that you will reconsider.",
      acceptedAnswers: [
        "That-Clause — I hope that you will reconsider.",
        "that-clause — i hope that you will reconsider.",
        "That-Clause — I hope that you will reconsider",
      ],
      explanation:
        "Duyulan ifade: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-listen-15",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Clause",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Duyulan ifade: Wh-Clause.",
    },
    {
      id: "171-listen-16",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Clause — Tell me where they hid the key.",
      answer: "Wh-Clause — Tell me where they hid the key.",
      acceptedAnswers: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — Tell me where they hid the key",
      ],
      explanation:
        "Duyulan ifade: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-listen-17",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I doubt whether he will agree.",
      answer: "I doubt whether he will agree.",
      acceptedAnswers: [
        "I doubt whether he will agree.",
        "i doubt whether he will agree.",
        "I doubt whether he will agree",
      ],
      explanation: "Duyulan ifade: I doubt whether he will agree..",
    },
    {
      id: "171-listen-18",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "whether",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Duyulan ifade: whether.",
    },
    {
      id: "171-listen-19",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "171-listen-20",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — I hope that you will reconsider.",
      answer: "That-Clause — I hope that you will reconsider.",
      acceptedAnswers: [
        "That-Clause — I hope that you will reconsider.",
        "that-clause — i hope that you will reconsider.",
        "That-Clause — I hope that you will reconsider",
      ],
      explanation:
        "Duyulan ifade: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "171-listen-21",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Clause",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Duyulan ifade: Wh-Clause.",
    },
    {
      id: "171-listen-22",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Clause — Tell me where they hid the key.",
      answer: "Wh-Clause — Tell me where they hid the key.",
      acceptedAnswers: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — Tell me where they hid the key",
      ],
      explanation:
        "Duyulan ifade: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "171-listen-23",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I doubt whether he will agree.",
      answer: "I doubt whether he will agree.",
      acceptedAnswers: [
        "I doubt whether he will agree.",
        "i doubt whether he will agree.",
        "I doubt whether he will agree",
      ],
      explanation: "Duyulan ifade: I doubt whether he will agree..",
    },
    {
      id: "171-listen-24",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "whether",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Duyulan ifade: whether.",
    },
    {
      id: "171-listen-25",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
  ],
  quiz: [
    {
      id: "quiz-171-mc-1",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Anahtarı nereye sakladıklarını söyle." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Clause — Tell me where they hid the key.",
        "I doubt whether he will agree.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "She asked whether the fee includes tax.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "quiz-171-mc-2",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Kabul edip etmeyeceğinden şüpheliyim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "I doubt whether he will agree.",
        "She asked whether the fee includes tax.",
        "Wh-Clause — Tell me where they hid the key.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: I doubt whether he will agree..",
    },
    {
      id: "quiz-171-mc-3",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ücretin vergiyi kapsayıp kapsamadığını sordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She asked whether the fee includes tax.",
        "I doubt whether he will agree.",
        "Wh-Clause — Tell me where they hid the key.",
        "That-Clause — The fact that she resigned surprised everyone.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: She asked whether the fee includes tax..",
    },
    {
      id: "quiz-171-mc-4",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"İstifa ettiği gerçeği herkesi şaşırttı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Clause — Tell me where they hid the key.",
        "I doubt whether he will agree.",
        "That-Clause — The fact that she resigned surprised everyone.",
        "She asked whether the fee includes tax.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "quiz-171-mc-5",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Yeniden düşünmeni umuyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She asked whether the fee includes tax.",
        "Wh-Clause — Tell me where they hid the key.",
        "That-Clause — I hope that you will reconsider.",
        "I doubt whether he will agree.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "quiz-171-mc-6",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt:
        '"Ne demek istediğini merak ediyorum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — I wonder what she meant.",
        "She asked whether the fee includes tax.",
        "I doubt whether he will agree.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "quiz-171-mc-7",
      subtopicId: "171-1",
      type: "multiple_choice",
      prompt: '"Wh-Clause — Tell me where they hid the key." ne demektir?',
      options: [
        "İstifa ettiği gerçeği herkesi şaşırttı.",
        "Ücretin vergiyi kapsayıp kapsamadığını sordu.",
        "Kabul edip etmeyeceğinden şüpheliyim.",
        "Anahtarı nereye sakladıklarını söyle.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Anahtarı nereye sakladıklarını söyle..",
    },
    {
      id: "quiz-171-fb-1",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ — I wonder what she meant.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — I wonder what she meant..",
    },
    {
      id: "quiz-171-fb-2",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She asked _____ the fee includes tax.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: She asked whether the fee includes tax..",
    },
    {
      id: "quiz-171-fb-3",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I doubt _____ he will agree.",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Tam cümle: I doubt whether he will agree..",
    },
    {
      id: "quiz-171-fb-4",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — I hope that you will reconsider.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation: "Tam cümle: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "quiz-171-fb-5",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — The fact that she resigned surprised everyone.",
      answer: "That-Clause",
      acceptedAnswers: ["That-Clause"],
      explanation:
        "Tam cümle: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "quiz-171-fb-6",
      subtopicId: "171-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — Tell me where they hid the key.",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Tam cümle: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "quiz-171-tf-1",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — Tell me where they hid the key." ifadesinin Türkçesi "Anahtarı nereye sakladıklarını söyle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Anahtarı nereye sakladıklarını söyle..",
    },
    {
      id: "quiz-171-tf-2",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"I doubt whether he will agree." ifadesinin Türkçesi "Anahtarı nereye sakladıklarını söyle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Kabul edip etmeyeceğinden şüpheliyim.".',
    },
    {
      id: "quiz-171-tf-3",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"She asked whether the fee includes tax." ifadesinin Türkçesi "Ücretin vergiyi kapsayıp kapsamadığını sordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ücretin vergiyi kapsayıp kapsamadığını sordu..",
    },
    {
      id: "quiz-171-tf-4",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — The fact that she resigned surprised everyone." ifadesinin Türkçesi "Anahtarı nereye sakladıklarını söyle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İstifa ettiği gerçeği herkesi şaşırttı.".',
    },
    {
      id: "quiz-171-tf-5",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"That-Clause — I hope that you will reconsider." ifadesinin Türkçesi "Yeniden düşünmeni umuyorum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yeniden düşünmeni umuyorum..",
    },
    {
      id: "quiz-171-tf-6",
      subtopicId: "171-1",
      type: "true_false",
      prompt:
        '"Wh-Clause — I wonder what she meant." ifadesinin Türkçesi "Anahtarı nereye sakladıklarını söyle.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ne demek istediğini merak ediyorum.".',
    },
    {
      id: "quiz-171-listen-1",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Clause — Tell me where they hid the key.",
      answer: "Wh-Clause — Tell me where they hid the key.",
      acceptedAnswers: [
        "Wh-Clause — Tell me where they hid the key.",
        "Wh-Clause — Tell me where they hid the key",
      ],
      explanation:
        "Duyulan ifade: Wh-Clause — Tell me where they hid the key..",
    },
    {
      id: "quiz-171-listen-2",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I doubt whether he will agree.",
      answer: "I doubt whether he will agree.",
      acceptedAnswers: [
        "I doubt whether he will agree.",
        "i doubt whether he will agree.",
        "I doubt whether he will agree",
      ],
      explanation: "Duyulan ifade: I doubt whether he will agree..",
    },
    {
      id: "quiz-171-listen-3",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "whether",
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation: "Duyulan ifade: whether.",
    },
    {
      id: "quiz-171-listen-4",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "That-Clause — The fact that she resigned surprised everyone.",
      answer: "That-Clause — The fact that she resigned surprised everyone.",
      acceptedAnswers: [
        "That-Clause — The fact that she resigned surprised everyone.",
        "That-Clause — The fact that she resigned surprised everyone",
      ],
      explanation:
        "Duyulan ifade: That-Clause — The fact that she resigned surprised everyone..",
    },
    {
      id: "quiz-171-listen-5",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "That-Clause — I hope that you will reconsider.",
      answer: "That-Clause — I hope that you will reconsider.",
      acceptedAnswers: [
        "That-Clause — I hope that you will reconsider.",
        "that-clause — i hope that you will reconsider.",
        "That-Clause — I hope that you will reconsider",
      ],
      explanation:
        "Duyulan ifade: That-Clause — I hope that you will reconsider..",
    },
    {
      id: "quiz-171-listen-6",
      subtopicId: "171-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Clause",
      answer: "Wh-Clause",
      acceptedAnswers: ["Wh-Clause"],
      explanation: "Duyulan ifade: Wh-Clause.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İsim Cümlecikleri bölümünü pekiştiren quiz. Başarılar.",
};
