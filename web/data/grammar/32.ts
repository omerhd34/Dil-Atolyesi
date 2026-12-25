import type { TopicContent } from "@/data/grammar/types";

export const topicContent32: TopicContent = {
  topicId: "32",
  level: "A2",
  title: "Düzenli & Düzensiz Fiiller",
  titleEng: "Regular and Irregular Verbs",
  titleEx: "Regular Verbs, Irregular Verbs, -ed, V2",
  intro:
    "Geçmiş zaman kurarken fiiller ikiye ayrılır. Düzenli fiiller **\\-ed\\** alır: **\\play – played\\**, **\\study – studied\\**, **\\stop – stopped\\**. Düzensiz fiillerde ek yoktur, kelimenin kendisi değişir: **\\go – went\\**, **\\buy – bought\\**; bazıları ise hiç değişmez: **\\cut – cut\\**. En sık kullanılan fiillerin birçoğu düzensizdir, bu yüzden onları çiftler hâlinde ezberlemek en pratik yoldur.",
  testIntro:
    "Bu test, **Düzenli & Düzensiz Fiiller** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: . Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "32-1",
        title: "Düzenli & Düzensiz Fiiller",
        titleEn: "Regular and Irregular Verbs",
        paragraphs: [
          "**Düzenli fiiller** geçmişte çoğunlukla **\\-ed\\** alır: **\\work → worked\\**, **\\play → played\\**. Yazımda sessiz **\\-e\\** ile bitenlere yalnızca **\\-d\\** eklenir (**\\live → lived\\**). **\\-y\\** sonrası **\\-ied\\** olabilir (**\\study → studied\\**).",
          "**Düzensiz fiillerde** kök değişir; kural ezberlenmez, liste çalışılır. **\\go → went\\**, **\\see → saw\\**, **\\buy → bought\\** gibi çiftler günlük metinlerde sık geçer.",
          "Olumlu cümlede asıl fiil **V2** olur; **\\did\\** gelince fiil tekrar **V1**e döner (**\\I didn't go.\\**). Bu yüzden **V2** biçimini tek başına iyi tanımak gerekir.",
          "Beş fiil seç: üçü düzenli (**\\-ed\\**), ikisi düzensiz; her biri için **V1 → V2** satırı yaz ve kısa bir Türkçe anlam ekle.",
        ],
        examplesTitle: "V1 → V2",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "V1",
          tr: "V2",
        },
        examples: [
          {
            en: "walk",
            tr: "walked",
            note: "düzenli (-ed)",
            note2: "Yürüdü",
            note3: "Yürümek",
          },
          {
            en: "watch",
            tr: "watched",
            note: "düzenli (-ed)",
            note2: "İzledi",
            note3: "İzlemek",
          },
          {
            en: "study",
            tr: "studied",
            note: "düzenli (-ied)",
            note2: "Çalıştı",
            note3: "Çalışmak",
          },
          {
            en: "go",
            tr: "went",
            note: "düzensiz",
            note2: "Gitti",
            note3: "Gitmek",
          },
          {
            en: "eat",
            tr: "ate",
            note: "düzensiz",
            note2: "Yedi",
            note3: "Yemek",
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
