import type { TopicContent } from "@/data/grammar/types";

export const topicContent200: TopicContent = {
  topicId: "200",
  level: "C2",
  title: "İleri Söylem Yapıları",
  titleEng: "Advanced Discourse Structures",
  titleEx: "Discourse, Cohesion, Turn-Taking",
  intro:
    "Söylem, tek tek cümlelerin ötesinde konuşmanın ve metnin bütününü anlatır. Konuşmada söz sırası küçük işaretlerle yönetilir: **\\Well\\**, **\\Actually\\** ve **\\Can I just add…\\** söz almayı, **\\Anyway\\** kapanışı haber verir. Yazıda aynı işi paragraf düzeni, göndermeler ve bağlayıcılar yapar. Akıcılık hızlı konuşmak değil, dinleyenin nerede olduğunu her an bilmesini sağlamaktır.",
  testIntro:
    "Bu test, **İleri Söylem Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "200-1",
        title: "İleri Söylem Yapıları",
        titleEn: "Advanced Discourse Structures",
        paragraphs: [
          "**İleri Söylem Yapıları** **\\Discourse\\**, **\\Cohesion\\**, **\\Turn-Taking\\** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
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
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi hangisidir?',
      options: [
        "Akademik söylem açık bağlantıları tercih eder.",
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Bağdaşıklık olmadan paragraflar liste gibi durur.**",
      speakText: "Without cohesion, paragraphs feel like lists.",
    },
    {
      id: "200-mc-2",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Turn-taking rules differ in formal debates." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Söz hakkı kuralları resmî tartışmalarda farklıdır.**",
      speakText: "Turn-taking rules differ in formal debates.",
    },
    {
      id: "200-mc-3",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Academic discourse prefers explicit links." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Akademik söylem açık bağlantıları tercih eder.**",
      speakText: "Academic discourse prefers explicit links.",
    },
    {
      id: "200-mc-4",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi hangisidir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.**",
      speakText: "Cohesion links sentences with pronouns and connectors.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "200-fb-1",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ rules differ in formal debates.** ("Söz hakkı kuralları resmî tartışmalarda farklıdır.")',
      answer: "Turn-taking",
      acceptedAnswers: ["Turn-taking"],
      explanation:
        "Doğru cevap **Turn-taking**: Turn-taking rules differ in formal debates. (Turn-Taking)",
      speakText: "Turn-taking rules differ in formal debates.",
    },
    {
      id: "200-fb-2",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Overlap signals enthusiasm or rudeness in _____.** ("Üst üste binme söz hakkında heves veya kabalık gösterebilir.")',
      answer: "turn-taking",
      acceptedAnswers: ["turn-taking"],
      explanation:
        "Doğru cevap **turn-taking**: Overlap signals enthusiasm or rudeness in turn-taking. (Turn-Taking)",
      speakText: "Overlap signals enthusiasm or rudeness in turn-taking.",
    },
    {
      id: "200-fb-3",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ links sentences with pronouns and connectors.** ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.")',
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion"],
      explanation:
        "Doğru cevap **Cohesion**: Cohesion links sentences with pronouns and connectors. (Cohesion)",
      speakText: "Cohesion links sentences with pronouns and connectors.",
    },
    {
      id: "200-fb-4",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ markers guide turns in conversation.** ("Söylem belirteçleri konuşmada sırayı yönetir.")',
      answer: "Discourse",
      acceptedAnswers: ["Discourse"],
      explanation:
        "Doğru cevap **Discourse**: Discourse markers guide turns in conversation. (Discourse)",
      speakText: "Discourse markers guide turns in conversation.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "200-tf-1",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Turn-taking rules differ in formal debates." cümlesi ("Söz hakkı kuralları resmî tartışmalarda farklıdır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Turn-taking rules differ in formal debates.** (Turn-Taking)",
      speakText: "Turn-taking rules differ in formal debates.",
    },
    {
      id: "200-tf-2",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Academic discourse prefers explicit links." cümlesi ("Akademik söylem açık bağlantıları tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Academic discourse prefers explicit links.** (Discourse)",
      speakText: "Academic discourse prefers explicit links.",
    },
    {
      id: "200-tf-3",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." cümlesi ("Üst üste binme söz hakkında heves veya kabalık gösterebilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Overlap signals enthusiasm or rudeness in turn-taking.** (Turn-Taking)",
      speakText: "Overlap signals enthusiasm or rudeness in turn-taking.",
    },
    {
      id: "200-tf-4",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." cümlesi ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Cohesion links sentences with pronouns and connectors.** (Cohesion)",
      speakText: "Cohesion links sentences with pronouns and connectors.",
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
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
      ],
    },
    {
      id: "200-match-2",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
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
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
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
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
      ],
    },
    {
      id: "200-match-5",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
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
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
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
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "200-match-8",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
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
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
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
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
      ],
    },
    {
      id: "200-match-11",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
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
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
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
          left: "Overlap signals enthusiasm or rudeness in turn-taking.",
          right: "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
      ],
    },
    {
      id: "200-match-14",
      subtopicId: "200-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Discourse markers guide turns in conversation.",
          right: "Söylem belirteçleri konuşmada sırayı yönetir.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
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
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Turn-taking rules differ in formal debates.",
          right: "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        },
        {
          left: "Academic discourse prefers explicit links.",
          right: "Akademik söylem açık bağlantıları tercih eder.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "200-listen-1",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Discourse markers guide turns in conversation.",
      answer: "Discourse markers guide turns in conversation.",
      acceptedAnswers: [
        "Discourse markers guide turns in conversation.",
        "Discourse markers guide turns in conversation",
      ],
      explanation:
        'Duyulan cümle: **Discourse markers guide turns in conversation.** ("Söylem belirteçleri konuşmada sırayı yönetir.")',
    },
    {
      id: "200-listen-2",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Overlap signals enthusiasm or rudeness in turn-taking.",
      answer: "Overlap signals enthusiasm or rudeness in turn-taking.",
      acceptedAnswers: [
        "Overlap signals enthusiasm or rudeness in turn-taking.",
        "Overlap signals enthusiasm or rudeness in turn-taking",
      ],
      explanation:
        'Duyulan cümle: **Overlap signals enthusiasm or rudeness in turn-taking.** ("Üst üste binme söz hakkında heves veya kabalık gösterebilir.")',
    },
    {
      id: "200-listen-3",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Turn-taking rules differ in formal debates.",
      answer: "Turn-taking rules differ in formal debates.",
      acceptedAnswers: [
        "Turn-taking rules differ in formal debates.",
        "Turn-taking rules differ in formal debates",
      ],
      explanation:
        'Duyulan cümle: **Turn-taking rules differ in formal debates.** ("Söz hakkı kuralları resmî tartışmalarda farklıdır.")',
    },
    {
      id: "200-listen-4",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        'Duyulan cümle: **Without cohesion, paragraphs feel like lists.** ("Bağdaşıklık olmadan paragraflar liste gibi durur.")',
    },
  ],
  test: [
    {
      id: "test-200-mc-1",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Overlap signals enthusiasm or rudeness in turn-taking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Üst üste binme söz hakkında heves veya kabalık gösterebilir.**",
      speakText: "Overlap signals enthusiasm or rudeness in turn-taking.",
    },
    {
      id: "test-200-mc-2",
      subtopicId: "200-1",
      type: "multiple_choice",
      prompt:
        '"Discourse markers guide turns in conversation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Söylem belirteçleri konuşmada sırayı yönetir.",
        "Üst üste binme söz hakkında heves veya kabalık gösterebilir.",
        "Akademik söylem açık bağlantıları tercih eder.",
        "Söz hakkı kuralları resmî tartışmalarda farklıdır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Söylem belirteçleri konuşmada sırayı yönetir.**",
      speakText: "Discourse markers guide turns in conversation.",
    },
    {
      id: "test-200-fb-1",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Academic _____ prefers explicit links.** ("Akademik söylem açık bağlantıları tercih eder.")',
      answer: "discourse",
      acceptedAnswers: ["discourse"],
      explanation:
        "Doğru cevap **discourse**: Academic discourse prefers explicit links. (Discourse)",
      speakText: "Academic discourse prefers explicit links.",
    },
    {
      id: "test-200-fb-2",
      subtopicId: "200-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Without _____, paragraphs feel like lists.** ("Bağdaşıklık olmadan paragraflar liste gibi durur.")',
      answer: "cohesion",
      acceptedAnswers: ["cohesion"],
      explanation:
        "Doğru cevap **cohesion**: Without cohesion, paragraphs feel like lists. (Cohesion)",
      speakText: "Without cohesion, paragraphs feel like lists.",
    },
    {
      id: "test-200-tf-1",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Discourse markers guide turns in conversation." cümlesi ("Söylem belirteçleri konuşmada sırayı yönetir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Discourse markers guide turns in conversation.** (Discourse)",
      speakText: "Discourse markers guide turns in conversation.",
    },
    {
      id: "test-200-tf-2",
      subtopicId: "200-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." cümlesi ("Bağdaşıklık olmadan paragraflar liste gibi durur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Without cohesion, paragraphs feel like lists.** (Cohesion)",
      speakText: "Without cohesion, paragraphs feel like lists.",
    },
    {
      id: "test-200-listen-1",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        'Duyulan cümle: **Cohesion links sentences with pronouns and connectors.** ("Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.")',
    },
    {
      id: "test-200-listen-2",
      subtopicId: "200-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Academic discourse prefers explicit links.",
      answer: "Academic discourse prefers explicit links.",
      acceptedAnswers: [
        "Academic discourse prefers explicit links.",
        "Academic discourse prefers explicit links",
      ],
      explanation:
        'Duyulan cümle: **Academic discourse prefers explicit links.** ("Akademik söylem açık bağlantıları tercih eder.")',
    },
  ],
};
