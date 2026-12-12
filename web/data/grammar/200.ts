import type { TopicContent } from "@/data/grammar/types";

export const topicContent200: TopicContent = {
  topicId: "200",
  level: "C2",
  title: "İleri Söylem Yapıları",
  titleEng: "Advanced Discourse Structures",
  titleEx: "Discourse, Cohesion, Turn-Taking",
  intro:
    "Bu bölümde **İleri Söylem Yapıları** bölümünde **\\Discourse\\**, **\\Cohesion\\**, **\\Turn-Taking\\** kullanarak paragraf ve konuşma akışında bağlayıcı ifadeleri öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "200-1",
        title: "İleri Söylem Yapıları",
        titleEn: "Advanced Discourse Structures",
        paragraphs: [
          "**İleri Söylem Yapıları** ****\\Discourse\\**, **\\Cohesion\\**, **\\Turn-Taking\\**** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Discourse\\**, sonuçta **\\Turn-Taking\\** kullan.",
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
            en: "\\Discourse\\ markers guide turns in conversation.",
            tr: "Söylem belirteçleri konuşmada sırayı yönetir.",
            note: "Discourse",
          },
          {
            en: "Academic \\discourse\\ prefers explicit links.",
            tr: "Akademik söylem açık bağlantıları tercih eder.",
            note: "Discourse",
          },
          {
            en: "\\Cohesion\\ links sentences with pronouns and connectors.",
            tr: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
            note: "Cohesion",
          },
          {
            en: "Without \\cohesion\\, paragraphs feel like lists.",
            tr: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
            note: "Cohesion",
          },
          {
            en: "\\Turn-taking\\ rules differ in formal debates.",
            tr: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
            note: "Turn-Taking",
          },
          {
            en: "Overlap signals enthusiasm or rudeness in \\turn-taking\\.",
            tr: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
            note: "Turn-Taking",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "200-mc-1",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söylem belirteçleri konuşmada sırayı yönetir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
        "Academic discourse prefers explicit links.",
        "Discourse markers guide turns in conversation.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-mc-2",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Akademik söylem açık bağlantıları tercih eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Discourse markers guide turns in conversation.",
        "Cohesion links sentences with pronouns and connectors.",
        "Academic discourse prefers explicit links.",
        "Without cohesion, paragraphs feel like lists.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Academic discourse prefers explicit links..",
    },
    {
      id: "200-mc-3",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Discourse markers guide turns in conversation.",
        "Without cohesion, paragraphs feel like lists.",
        "Academic discourse prefers explicit links.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "200-mc-4",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık olmadan paragraflar liste gibi durur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Without cohesion, paragraphs feel like lists.",
        "Academic discourse prefers explicit links.",
        "Discourse markers guide turns in conversation.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-mc-5",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söz hakkı kuralları resmî tartışmalarda farklıdır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Academic discourse prefers explicit links.",
        "Discourse markers guide turns in conversation.",
        "Turn-taking rules differ in formal debates.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-mc-6",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Üst üste binme söz hakkında heves veya kabalık gösterebilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Discourse markers guide turns in conversation.",
        "Academic discourse prefers explicit links.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "200-mc-7",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt: '"Discourse markers guide turns in conversation." ne demektir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Akademik söylem açık bağlantıları tercih eder.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
    {
      id: "200-mc-8",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt: '"Academic discourse prefers explicit links." ne demektir?',
      options: [
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Akademik söylem açık bağlantıları tercih eder.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Akademik söylem açık bağlantıları tercih eder..",
    },
    {
      id: "200-mc-9",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ne demektir?',
      options: [
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "200-mc-10",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt: '"Without cohesion, paragraphs feel like lists." ne demektir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Akademik söylem açık bağlantıları tercih eder.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "200-mc-11",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt: '"Turn-taking rules differ in formal debates." ne demektir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        "Akademik söylem açık bağlantıları tercih eder.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Söz hakkı kuralları resmî tartışmalarda farklıdır..",
    },
    {
      id: "200-mc-12",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ne demektir?',
      options: [
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Üst üste binme söz hakkında heves veya kabalık gösterebilir..",
    },
    {
      id: "200-mc-13",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söylem belirteçleri konuşmada sırayı yönetir." için doğru İngilizce hangisi?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Without cohesion, paragraphs feel like lists.",
        "Academic discourse prefers explicit links.",
        "Discourse markers guide turns in conversation.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-mc-14",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Akademik söylem açık bağlantıları tercih eder." için doğru İngilizce hangisi?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Discourse markers guide turns in conversation.",
        "Cohesion links sentences with pronouns and connectors.",
        "Academic discourse prefers explicit links.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Academic discourse prefers explicit links..",
    },
    {
      id: "200-mc-15",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." için doğru İngilizce hangisi?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Academic discourse prefers explicit links.",
        "Cohesion links sentences with pronouns and connectors.",
        "Discourse markers guide turns in conversation.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "200-mc-16",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık olmadan paragraflar liste gibi durur." için doğru İngilizce hangisi?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Discourse markers guide turns in conversation.",
        "Without cohesion, paragraphs feel like lists.",
        "Academic discourse prefers explicit links.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-mc-17",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söz hakkı kuralları resmî tartışmalarda farklıdır." için doğru İngilizce hangisi?',
      options: [
        "Academic discourse prefers explicit links.",
        "Turn-taking rules differ in formal debates.",
        "Discourse markers guide turns in conversation.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-mc-18",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Üst üste binme söz hakkında heves veya kabalık gösterebilir." için doğru İngilizce hangisi?',
      options: [
        "Discourse markers guide turns in conversation.",
        "Cohesion links sentences with pronouns and connectors.",
        "Academic discourse prefers explicit links.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "200-mc-19",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Discourse markers guide turns in conversation." için Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
    {
      id: "200-mc-20",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Academic discourse prefers explicit links." için Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Akademik söylem açık bağlantıları tercih eder..",
    },
    {
      id: "200-mc-21",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." için Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "200-mc-22",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Without cohesion, paragraphs feel like lists." için Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Akademik söylem açık bağlantıları tercih eder.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "200-mc-23",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Turn-taking rules differ in formal debates." için Türkçesi hangisidir?',
      options: [
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Söz hakkı kuralları resmî tartışmalarda farklıdır..",
    },
    {
      id: "200-mc-24",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." için Türkçesi hangisidir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Üst üste binme söz hakkında heves veya kabalık gösterebilir..",
    },
    {
      id: "200-mc-25",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söylem belirteçleri konuşmada sırayı yönetir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Discourse markers guide turns in conversation.",
        "Without cohesion, paragraphs feel like lists.",
        "Academic discourse prefers explicit links.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Discourse markers guide turns in conversation..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "200-fb-1",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ markers guide turns in conversation.",
      answer: "Discourse",
      acceptedAnswers: ["Discourse", "DISCOURSE"],
      explanation: "Tam cümle: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-fb-2",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Academic _____ prefers explicit links.",
      answer: "discourse",
      acceptedAnswers: ["discourse", "DISCOURSE"],
      explanation: "Tam cümle: Academic discourse prefers explicit links..",
    },
    {
      id: "200-fb-3",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "200-fb-4",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-fb-5",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rules differ in formal debates.",
      answer: "Turn-taking",
      acceptedAnswers: ["Turn-taking", "TURN-TAKING"],
      explanation: "Tam cümle: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-fb-6",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Overlap signals enthusiasm or rudeness in _____.",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking", "TURN-TAKING"],
      explanation:
        "Tam cümle: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "200-fb-7",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ markers guide turns in conversation.",
      answer: "Discourse",
      acceptedAnswers: ["Discourse", "DISCOURSE"],
      explanation: "Tam cümle: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-fb-8",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Academic _____ prefers explicit links.",
      answer: "discourse",
      acceptedAnswers: ["discourse", "DISCOURSE"],
      explanation: "Tam cümle: Academic discourse prefers explicit links..",
    },
    {
      id: "200-fb-9",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "200-fb-10",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-fb-11",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rules differ in formal debates.",
      answer: "Turn-taking",
      acceptedAnswers: ["Turn-taking", "TURN-TAKING"],
      explanation: "Tam cümle: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-fb-12",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Overlap signals enthusiasm or rudeness in _____.",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking", "TURN-TAKING"],
      explanation:
        "Tam cümle: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "200-fb-13",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ markers guide turns in conversation.",
      answer: "Discourse",
      acceptedAnswers: ["Discourse", "DISCOURSE"],
      explanation: "Tam cümle: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-fb-14",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Academic _____ prefers explicit links.",
      answer: "discourse",
      acceptedAnswers: ["discourse", "DISCOURSE"],
      explanation: "Tam cümle: Academic discourse prefers explicit links..",
    },
    {
      id: "200-fb-15",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "200-fb-16",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-fb-17",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rules differ in formal debates.",
      answer: "Turn-taking",
      acceptedAnswers: ["Turn-taking", "TURN-TAKING"],
      explanation: "Tam cümle: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-fb-18",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Overlap signals enthusiasm or rudeness in _____.",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking", "TURN-TAKING"],
      explanation:
        "Tam cümle: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "200-fb-19",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ markers guide turns in conversation.",
      answer: "Discourse",
      acceptedAnswers: ["Discourse", "DISCOURSE"],
      explanation: "Tam cümle: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-fb-20",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Academic _____ prefers explicit links.",
      answer: "discourse",
      acceptedAnswers: ["discourse", "DISCOURSE"],
      explanation: "Tam cümle: Academic discourse prefers explicit links..",
    },
    {
      id: "200-fb-21",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "200-fb-22",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-fb-23",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rules differ in formal debates.",
      answer: "Turn-taking",
      acceptedAnswers: ["Turn-taking", "TURN-TAKING"],
      explanation: "Tam cümle: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-fb-24",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Overlap signals enthusiasm or rudeness in _____.",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking", "TURN-TAKING"],
      explanation:
        "Tam cümle: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "200-fb-25",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ markers guide turns in conversation.",
      answer: "Discourse",
      acceptedAnswers: ["Discourse", "DISCOURSE"],
      explanation: "Tam cümle: Discourse markers guide turns in conversation..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "200-tf-1",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
    {
      id: "200-tf-2",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Academic discourse prefers explicit links." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Akademik söylem açık bağlantıları tercih eder.".',
    },
    {
      id: "200-tf-3",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "200-tf-4",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "200-tf-5",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Turn-taking rules differ in formal debates." ifadesinin Türkçesi "Söz hakkı kuralları resmî tartışmalarda farklıdır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söz hakkı kuralları resmî tartışmalarda farklıdır..",
    },
    {
      id: "200-tf-6",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Üst üste binme söz hakkında heves veya kabalık gösterebilir.".',
    },
    {
      id: "200-tf-7",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
    {
      id: "200-tf-8",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Academic discourse prefers explicit links." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Akademik söylem açık bağlantıları tercih eder.".',
    },
    {
      id: "200-tf-9",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "200-tf-10",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "200-tf-11",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Turn-taking rules differ in formal debates." ifadesinin Türkçesi "Söz hakkı kuralları resmî tartışmalarda farklıdır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söz hakkı kuralları resmî tartışmalarda farklıdır..",
    },
    {
      id: "200-tf-12",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Üst üste binme söz hakkında heves veya kabalık gösterebilir.".',
    },
    {
      id: "200-tf-13",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
    {
      id: "200-tf-14",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Academic discourse prefers explicit links." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Akademik söylem açık bağlantıları tercih eder.".',
    },
    {
      id: "200-tf-15",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "200-tf-16",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "200-tf-17",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Turn-taking rules differ in formal debates." ifadesinin Türkçesi "Söz hakkı kuralları resmî tartışmalarda farklıdır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söz hakkı kuralları resmî tartışmalarda farklıdır..",
    },
    {
      id: "200-tf-18",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Üst üste binme söz hakkında heves veya kabalık gösterebilir.".',
    },
    {
      id: "200-tf-19",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
    {
      id: "200-tf-20",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Academic discourse prefers explicit links." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Akademik söylem açık bağlantıları tercih eder.".',
    },
    {
      id: "200-tf-21",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "200-tf-22",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "200-tf-23",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Turn-taking rules differ in formal debates." ifadesinin Türkçesi "Söz hakkı kuralları resmî tartışmalarda farklıdır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söz hakkı kuralları resmî tartışmalarda farklıdır..",
    },
    {
      id: "200-tf-24",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Üst üste binme söz hakkında heves veya kabalık gösterebilir.".',
    },
    {
      id: "200-tf-25",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi "Söylem belirteçleri konuşmada sırayı yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylem belirteçleri konuşmada sırayı yönetir..",
    },
  ],
  exercisesMatching: [
    {
      id: "200-match-1",
      subtopicId: "200-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "discourse",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "200-match-2",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
      ],
    },
    {
      id: "200-match-3",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "turn-taking",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
      ],
    },
    {
      id: "200-match-4",
      subtopicId: "200-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
      ],
    },
    {
      id: "200-match-5",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "turn-taking",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "discourse",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
      ],
    },
    {
      id: "200-match-6",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "200-match-7",
      subtopicId: "200-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "discourse",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "200-match-8",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
      ],
    },
    {
      id: "200-match-9",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "turn-taking",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
      ],
    },
    {
      id: "200-match-10",
      subtopicId: "200-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
      ],
    },
    {
      id: "200-match-11",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "turn-taking",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "discourse",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
      ],
    },
    {
      id: "200-match-12",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "200-match-13",
      subtopicId: "200-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "discourse",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "200-match-14",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
      ],
    },
    {
      id: "200-match-15",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "turn-taking",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "200-cw-1",
      subtopicId: "200-1",
      type: "crossword",
      rows: 15,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Söylem belirteçleri konuşmada sırayı yönetir." karşılığındaki kelime',
          answer: "DISCOURSE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Söylem belirteçleri konuşmada sırayı yönetir." karşılığındaki kelime',
          answer: "MARKERS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Söylem belirteçleri konuşmada sırayı yönetir." karşılığındaki kelime',
          answer: "GUIDE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Söylem belirteçleri konuşmada sırayı yönetir." karşılığındaki kelime',
          answer: "TURNS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Söylem belirteçleri konuşmada sırayı yönetir." karşılığındaki kelime',
          answer: "CONVERSATION",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Akademik söylem açık bağlantıları tercih eder." karşılığındaki kelime',
          answer: "ACADEMIC",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Akademik söylem açık bağlantıları tercih eder." karşılığındaki kelime',
          answer: "PREFERS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Akademik söylem açık bağlantıları tercih eder." karşılığındaki kelime',
          answer: "EXPLICIT",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Akademik söylem açık bağlantıları tercih eder." karşılığındaki kelime',
          answer: "LINKS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "COHESION",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "SENTENCES",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "PRONOUNS",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "CONNECTORS",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "WITHOUT",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "PARAGRAPHS",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "200-listen-1",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        "Duyulan ifade: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-listen-2",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Academic discourse prefers explicit links.",
      answer: "Academic discourse prefers explicit links.",
      acceptedAnswers: [
        "Academic discourse prefers explicit links.",
        "Academic discourse prefers explicit links",
      ],
      explanation: "Duyulan ifade: Academic discourse prefers explicit links..",
    },
    {
      id: "200-listen-3",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Cohesion",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation: "Duyulan ifade: Cohesion.",
    },
    {
      id: "200-listen-4",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-listen-5",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Turn-taking rules differ in formal debates.",
      answer: "Turn-taking rules differ in formal debates.",
      acceptedAnswers: [
        "Turn-taking rules differ in formal debates.",
        "Turn-taking rules differ in formal debates",
      ],
      explanation:
        "Duyulan ifade: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-listen-6",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "turn-taking",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking"],
      explanation: "Duyulan ifade: turn-taking.",
    },
    {
      id: "200-listen-7",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        "Duyulan ifade: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-listen-8",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Academic discourse prefers explicit links.",
      answer: "Academic discourse prefers explicit links.",
      acceptedAnswers: [
        "Academic discourse prefers explicit links.",
        "Academic discourse prefers explicit links",
      ],
      explanation: "Duyulan ifade: Academic discourse prefers explicit links..",
    },
    {
      id: "200-listen-9",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Cohesion",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation: "Duyulan ifade: Cohesion.",
    },
    {
      id: "200-listen-10",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-listen-11",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Turn-taking rules differ in formal debates.",
      answer: "Turn-taking rules differ in formal debates.",
      acceptedAnswers: [
        "Turn-taking rules differ in formal debates.",
        "Turn-taking rules differ in formal debates",
      ],
      explanation:
        "Duyulan ifade: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-listen-12",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "turn-taking",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking"],
      explanation: "Duyulan ifade: turn-taking.",
    },
    {
      id: "200-listen-13",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        "Duyulan ifade: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-listen-14",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Academic discourse prefers explicit links.",
      answer: "Academic discourse prefers explicit links.",
      acceptedAnswers: [
        "Academic discourse prefers explicit links.",
        "Academic discourse prefers explicit links",
      ],
      explanation: "Duyulan ifade: Academic discourse prefers explicit links..",
    },
    {
      id: "200-listen-15",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Cohesion",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation: "Duyulan ifade: Cohesion.",
    },
    {
      id: "200-listen-16",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-listen-17",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Turn-taking rules differ in formal debates.",
      answer: "Turn-taking rules differ in formal debates.",
      acceptedAnswers: [
        "Turn-taking rules differ in formal debates.",
        "Turn-taking rules differ in formal debates",
      ],
      explanation:
        "Duyulan ifade: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-listen-18",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "turn-taking",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking"],
      explanation: "Duyulan ifade: turn-taking.",
    },
    {
      id: "200-listen-19",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        "Duyulan ifade: Discourse markers guide turns in conversation..",
    },
    {
      id: "200-listen-20",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Academic discourse prefers explicit links.",
      answer: "Academic discourse prefers explicit links.",
      acceptedAnswers: [
        "Academic discourse prefers explicit links.",
        "Academic discourse prefers explicit links",
      ],
      explanation: "Duyulan ifade: Academic discourse prefers explicit links..",
    },
    {
      id: "200-listen-21",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Cohesion",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation: "Duyulan ifade: Cohesion.",
    },
    {
      id: "200-listen-22",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "200-listen-23",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Turn-taking rules differ in formal debates.",
      answer: "Turn-taking rules differ in formal debates.",
      acceptedAnswers: [
        "Turn-taking rules differ in formal debates.",
        "Turn-taking rules differ in formal debates",
      ],
      explanation:
        "Duyulan ifade: Turn-taking rules differ in formal debates..",
    },
    {
      id: "200-listen-24",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "turn-taking",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking"],
      explanation: "Duyulan ifade: turn-taking.",
    },
    {
      id: "200-listen-25",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        "Duyulan ifade: Discourse markers guide turns in conversation..",
    },
  ],
  quiz: [
    {
      id: "quiz-200-mc-1",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık olmadan paragraflar liste gibi durur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Turn-taking rules differ in formal debates.",
        "Discourse markers guide turns in conversation.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Without cohesion, paragraphs feel like lists.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "quiz-200-mc-2",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söz hakkı kuralları resmî tartışmalarda farklıdır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Turn-taking rules differ in formal debates.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Without cohesion, paragraphs feel like lists.",
        "Discourse markers guide turns in conversation.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Turn-taking rules differ in formal debates..",
    },
    {
      id: "quiz-200-mc-3",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Üst üste binme söz hakkında heves veya kabalık gösterebilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Discourse markers guide turns in conversation.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Turn-taking rules differ in formal debates.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "quiz-200-mc-4",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Söylem belirteçleri konuşmada sırayı yönetir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Turn-taking rules differ in formal debates.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Discourse markers guide turns in conversation.",
        "Without cohesion, paragraphs feel like lists.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Discourse markers guide turns in conversation..",
    },
    {
      id: "quiz-200-mc-5",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Akademik söylem açık bağlantıları tercih eder." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Turn-taking rules differ in formal debates.",
        "Academic discourse prefers explicit links.",
        "Without cohesion, paragraphs feel like lists.",
        "Overlap signals enthusiasm or rudeness in turn-taking.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Academic discourse prefers explicit links..",
    },
    {
      id: "quiz-200-mc-6",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
        "Turn-taking rules differ in formal debates.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "quiz-200-mc-7",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt: '"Without cohesion, paragraphs feel like lists." ne demektir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "quiz-200-fb-1",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "quiz-200-fb-2",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Overlap signals enthusiasm or rudeness in _____.",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking", "TURN-TAKING"],
      explanation:
        "Tam cümle: Overlap signals enthusiasm or rudeness in turn-taking..",
    },
    {
      id: "quiz-200-fb-3",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rules differ in formal debates.",
      answer: "Turn-taking",
      acceptedAnswers: ["Turn-taking", "TURN-TAKING"],
      explanation: "Tam cümle: Turn-taking rules differ in formal debates..",
    },
    {
      id: "quiz-200-fb-4",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Academic _____ prefers explicit links.",
      answer: "discourse",
      acceptedAnswers: ["discourse", "DISCOURSE"],
      explanation: "Tam cümle: Academic discourse prefers explicit links..",
    },
    {
      id: "quiz-200-fb-5",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ markers guide turns in conversation.",
      answer: "Discourse",
      acceptedAnswers: ["Discourse", "DISCOURSE"],
      explanation: "Tam cümle: Discourse markers guide turns in conversation..",
    },
    {
      id: "quiz-200-fb-6",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "quiz-200-tf-1",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "quiz-200-tf-2",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Turn-taking rules differ in formal debates." ifadesinin Türkçesi "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Söz hakkı kuralları resmî tartışmalarda farklıdır.".',
    },
    {
      id: "quiz-200-tf-3",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ifadesinin Türkçesi "Üst üste binme söz hakkında heves veya kabalık gösterebilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Üst üste binme söz hakkında heves veya kabalık gösterebilir..",
    },
    {
      id: "quiz-200-tf-4",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Söylem belirteçleri konuşmada sırayı yönetir.".',
    },
    {
      id: "quiz-200-tf-5",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Academic discourse prefers explicit links." ifadesinin Türkçesi "Akademik söylem açık bağlantıları tercih eder.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Akademik söylem açık bağlantıları tercih eder..",
    },
    {
      id: "quiz-200-tf-6",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
    },
    {
      id: "quiz-200-listen-1",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "quiz-200-listen-2",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Turn-taking rules differ in formal debates.",
      answer: "Turn-taking rules differ in formal debates.",
      acceptedAnswers: [
        "Turn-taking rules differ in formal debates.",
        "Turn-taking rules differ in formal debates",
      ],
      explanation:
        "Duyulan ifade: Turn-taking rules differ in formal debates..",
    },
    {
      id: "quiz-200-listen-3",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "turn-taking",
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking"],
      explanation: "Duyulan ifade: turn-taking.",
    },
    {
      id: "quiz-200-listen-4",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        "Duyulan ifade: Discourse markers guide turns in conversation..",
    },
    {
      id: "quiz-200-listen-5",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Academic discourse prefers explicit links.",
      answer: "Academic discourse prefers explicit links.",
      acceptedAnswers: [
        "Academic discourse prefers explicit links.",
        "Academic discourse prefers explicit links",
      ],
      explanation: "Duyulan ifade: Academic discourse prefers explicit links..",
    },
    {
      id: "quiz-200-listen-6",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Cohesion",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation: "Duyulan ifade: Cohesion.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Söylem Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
