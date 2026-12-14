import type { TopicContent } from "@/data/grammar/types";

export const topicContent25: TopicContent = {
  topicId: "25",
  level: "A1",
  title: "Temel Cümle Yapısı",
  titleEng: "Basic Sentence Structure",
  titleEx: "Subject, Verb, Object, SVO, Word Order",
  intro:
    "Bu bölümde İngilizcede **özne (S) – fiil (V) – nesne (O)** dizilişini ve **kelime sırası** kurallarını; basit olumlu cümleyi nasıl okuyup kuracağını öğreneceksin.",
  viewMinutes: 3,
  testIntro:
    "Bu test, **Temel Cümle Yapısı** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: . Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "25-1",
        title: "Temel Cümle Yapısı",
        titleEn: "Basic Sentence Structure",
        paragraphs: [
          "İngilizce çoğu cümlede **özne → fiil → nesne** (SVO) sırasını izler. **\\The cat (S) eats (V) fish (O).\\** Özne kimdir, fiil ne yapılır, nesne kime/neye yöneliktir — bu üç parçayı ayırt etmeyi öğren.",
          "Özne genelde **isim veya zamir**; fiil **eylemi** taşır; nesne **fiilin aldığı** öğedir. **\\To be\\** cümlelerinde tamamlayıcı nesne gibi davranır: **\\She is a teacher.\\**",
          "Soru cümlelerinde sıra değişir (**\\Do you like\\**…), olumsuzda yardımcı fiil gelir; ancak olumlu bildirim cümlesinin omurgası **SVO** kalır. Türkçede serbest olan kelime sırası İngilizcede daha katıdır.",
          "Basit cümleleri renklere göre işaretle: özne mavi, fiil kırmızı, nesne yeşil (kâğıtta). On cümleyi SVO olarak parçala.",
        ],
        examplesTitle: "SVO",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "S / V / O",
        },
        examples: [
          {
            en: "I love music.",
            tr: "I / love / music",
            note: "özne – fiil – nesne",
          },
          {
            en: "Nisa reads books.",
            tr: "Nisa / reads / books",
            note: "SVO",
          },
          {
            en: "They watch TV.",
            tr: "They / watch / TV",
            note: "SVO",
          },
          {
            en: "We eat lunch.",
            tr: "We / eat / lunch",
            note: "SVO",
          },
          {
            en: "Ömer drives a bus.",
            tr: "Ömer / drives / a bus",
            note: "tanımlık + nesne",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [],
  exercisesFillBlank: [],
  exercisesTrueFalse: [],
  exercisesMatching: [],
  exercisesCrossword: [],
  exercisesListening: [],
  test: [],
};
