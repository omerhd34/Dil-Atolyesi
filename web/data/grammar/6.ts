import type { TopicContent } from "@/data/grammar/types";

export const topicContent6: TopicContent = {
  topicId: "6",
  level: "A1",
  title: "Tanımlıklar",
  titleEng: "Articles",
  titleEx: "A, An, The",
  intro:
    "Bu bölümde **\\A\\**, **\\An\\**, **\\The\\** tanımlıklarının kullanımını, aralarındaki farkları ve isimlerden önce hangi durumlarda kullanılmaları gerektiğini öğreneceksin.",
  viewMinutes: 4,
  testIntro:
    "Bu test, **Tanımlıklar** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: . Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "6-1",
        title: "Tanımlıklar",
        titleEn: "Articles",
        paragraphs: [
          "Tanımlıklar isimden **hemen önce** gelir ve dinleyiciye ismin **belirli mi belirsiz mi** olduğunu gösterir. İngilizcede her sayılabilir tekil isimde (veya bağlama göre isim öbeğinde) bu seçim önemlidir; Türkçede çoğu zaman yalnızca **bir** veya hiçbir şey eklenmez.",
          "**\\A\\** ve **\\an\\** belirsiz tekil anlatır: karşı taraf henüz hangi nesneden bahsettiğini bilmiyordur veya önemli değildir. **\\I have a dog.\\** — hangi köpek olduğu henüz net değil. **\\An\\** yazımı **ünlü sesle** başlayan kelimelerde kullanılır (**\\an apple\\**, **\\an hour\\**); burada önemli olan harf değil, **ilk hecenin sesi**dır.",
          "**\\The\\** belirli isimlerde kullanılır: daha önce bahsedilmiş, her iki tarafın bildiği veya tek olan şeyler. **\\I have a dog. The dog is small.\\** — ikinci cümlede köpek artık bellidir. Sokak, güneş, dünya gibi tekil kavramlarda da sık görülür: **\\the sun\\**, **\\the internet\\**.",
          "Çoğul ve sayılamayan isimlerde **\\a\\** / **\\an\\** kullanılmaz; belirsizlik bazen hiç tanımlık olmadan veya **\\some\\** ile kurulur (ileri bölümler). Bu derste önce **\\a\\**, **\\an\\**, **\\the\\** üçlüsünü örnek cümlelerde yan yana karşılaştır. Karttaki açıklamaları okurken her tanımlığı **ilk kez mi, ikinci kez mi** diye sor.",
        ],
        examplesTitle: "İşlenecek kalıplar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Açıklama",
        },
        examples: [
          {
            en: "A",
            tr: "Bir",
            note: "Ünsüz ses öncesi",
          },
          {
            en: "An",
            tr: "Bir",
            note: "Ünlü ses öncesi",
          },
          {
            en: "The",
            tr: "Belirli (Bilinen varlık)",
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
