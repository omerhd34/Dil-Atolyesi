import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory3: VocabularyCategory = {
  id: "3",
  title: "İnsanlar ve İlişkiler",
  words: [
    {
      id: "3-1",
      en: "Adult",
      tr: "Yetişkin",
      partOfSpeech: ["isim", "sıfat"],
      meanings: [
        { partOfSpeech: "isim", tr: "yetişkin, erişkin" },
        {
          partOfSpeech: "sıfat",
          tr: "yetişkin, erişkin; yetişkinlere yönelik",
        },
      ],
      examples: [
        {
          en: "Tickets cost ten euros for adults and five for children.",
          tr: "Biletler yetişkinler için on, çocuklar için beş avro.",
        },
      ],
    },
    {
      id: "3-2",
      en: "Boyfriend",
      tr: "Erkek arkadaş, sevgili",
      partOfSpeech: ["isim"],
      examples: [
        {
          en: "Her boyfriend is from Germany.",
          tr: "Erkek arkadaşı Almanyalı.",
        },
      ],
    },
    {
      id: "3-3",
      en: "Girlfriend",
      tr: "Kız arkadaş, sevgili",
      partOfSpeech: ["isim"],
      examples: [
        {
          en: "His girlfriend is a nurse.",
          tr: "Kız arkadaşı hemşire.",
        },
      ],
    },
    {
      id: "3-4",
      en: "Kid",
      tr: "Çocuk",
      partOfSpeech: ["isim", "fiil"],
      meanings: [
        { partOfSpeech: "isim", tr: "çocuk, genç; oğlak" },
        { partOfSpeech: "fiil", tr: "şaka yapmak, takılmak; kandırmak" },
      ],
      examples: [
        {
          en: "The kids are playing in the park.",
          tr: "Çocuklar parkta oynuyor.",
        },
      ],
    },
    {
      id: "3-5",
      en: "Teenager",
      tr: "Ergen, genç",
      partOfSpeech: ["isim"],
      meanings: [{ partOfSpeech: "isim", tr: "ergen, genç, yeniyetme" }],
      examples: [
        {
          en: "My cousin is a teenager; he is fifteen.",
          tr: "Kuzenim bir ergen; on beş yaşında.",
        },
      ],
    },
    {
      id: "3-6",
      en: "Grown",
      tr: "Büyümüş, yetişkin",
      partOfSpeech: ["sıfat", "fiil"],
      meanings: [
        { partOfSpeech: "sıfat", tr: "yetişkin, büyümüş; yetiştirilmiş" },
        {
          partOfSpeech: "fiil",
          tr: "büyümek, yetiştirmek (grow fiilinin üçüncü hâli)",
        },
      ],
      examples: [
        {
          en: "She has two grown children.",
          tr: "İki yetişkin çocuğu var.",
        },
      ],
    },
    {
      id: "3-7",
      en: "Guy",
      tr: "Adam, çocuk",
      partOfSpeech: ["isim"],
      meanings: [
        { partOfSpeech: "isim", tr: "adam, tip; (guys) arkadaşlar, millet" },
      ],
      examples: [
        {
          en: "The guy at the desk gave us the keys.",
          tr: "Masadaki adam bize anahtarları verdi.",
        },
      ],
    },
    {
      id: "3-8",
      en: "Human",
      tr: "İnsan",
      partOfSpeech: ["sıfat", "isim"],
      meanings: [
        { partOfSpeech: "sıfat", tr: "insan, insani, beşerî; insana ait" },
        { partOfSpeech: "isim", tr: "insan, insanoğlu" },
      ],
      examples: [
        {
          en: "The human body needs water.",
          tr: "İnsan vücudunun suya ihtiyacı vardır.",
        },
      ],
    },
    {
      id: "3-9",
      en: "Gentleman",
      tr: "Beyefendi",
      partOfSpeech: ["isim"],
      meanings: [{ partOfSpeech: "isim", tr: "beyefendi, centilmen, bey" }],
      examples: [
        {
          en: "He was a true gentleman, always polite and kind.",
          tr: "Her zaman kibar ve nazik, gerçek bir beyefendiydi.",
        },
      ],
    },
    {
      id: "3-10",
      en: "Friendship",
      tr: "Arkadaşlık, dostluk",
      partOfSpeech: ["isim"],
      examples: [
        {
          en: "Their friendship started at primary school.",
          tr: "Arkadaşlıkları ilkokulda başladı.",
        },
      ],
    },
    {
      id: "3-11",
      en: "Neighbour",
      tr: "Komşu",
      partOfSpeech: ["isim", "fiil"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "komşu; komşu ülke; yanındaki kişi ya da şey",
        },
        {
          partOfSpeech: "fiil",
          tr: "komşu olmak, bitişik olmak, sınırdaş olmak",
        },
      ],
      examples: [
        {
          en: "Our neighbours helped us move the furniture.",
          tr: "Komşularımız mobilyaları taşımamıza yardım etti.",
        },
      ],
    },
    {
      id: "3-12",
      en: "Neighbourhood",
      tr: "Mahalle, semt",
      partOfSpeech: ["isim"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "mahalle, semt; çevre, civar; (in the neighbourhood of) yaklaşık",
        },
      ],
      examples: [
        {
          en: "There is a nice park in our neighbourhood.",
          tr: "Mahallemizde güzel bir park var.",
        },
      ],
    },
    {
      id: "3-13",
      en: "Guest",
      tr: "Konuk, misafir",
      partOfSpeech: ["isim"],
      meanings: [
        { partOfSpeech: "isim", tr: "konuk, misafir; (otel) müşteri" },
      ],
      examples: [
        {
          en: "We have guests for dinner tonight.",
          tr: "Bu akşam yemeğe misafirlerimiz var.",
        },
      ],
    },
    {
      id: "3-14",
      en: "Visitor",
      tr: "Ziyaretçi, misafir",
      partOfSpeech: ["isim"],
      meanings: [{ partOfSpeech: "isim", tr: "ziyaretçi, misafir; turist" }],
      examples: [
        {
          en: "The museum has many visitors in summer.",
          tr: "Müzenin yazın çok ziyaretçisi oluyor.",
        },
      ],
    },
    {
      id: "3-15",
      en: "Member",
      tr: "Üye",
      partOfSpeech: ["isim"],
      meanings: [{ partOfSpeech: "isim", tr: "üye; (vücut) organ, uzuv" }],
      examples: [
        {
          en: "She is a member of the school choir.",
          tr: "Okul korosunun üyesi.",
        },
      ],
    },
    {
      id: "3-16",
      en: "Partner",
      tr: "Ortak",
      partOfSpeech: ["isim", "fiil"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "ortak; eş, partner, hayat arkadaşı; (dans, oyun) eş",
        },
        { partOfSpeech: "fiil", tr: "ortaklık kurmak, eşlik etmek" },
      ],
      examples: [
        {
          en: "My father and his partner have a small shop.",
          tr: "Babamla ortağının küçük bir dükkânı var.",
        },
      ],
    },
    {
      id: "3-17",
      en: "Crowd",
      tr: "Kalabalık",
      partOfSpeech: ["isim", "fiil"],
      meanings: [
        { partOfSpeech: "isim", tr: "kalabalık; topluluk; grup, çevre" },
        {
          partOfSpeech: "fiil",
          tr: "doluşmak, toplanmak; (bir yeri) doldurmak; sıkıştırmak",
        },
      ],
      examples: [
        {
          en: "There was a big crowd at the concert.",
          tr: "Konserde büyük bir kalabalık vardı.",
        },
      ],
    },
    {
      id: "3-18",
      en: "Hero",
      tr: "Kahraman",
      partOfSpeech: ["isim"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "kahraman; (roman, film) baş kahraman, baş kişi; örnek alınan kişi",
        },
      ],
      examples: [
        {
          en: "My father is my hero.",
          tr: "Babam benim kahramanım.",
        },
      ],
    },
    {
      id: "3-19",
      en: "Leader",
      tr: "Lider",
      partOfSpeech: ["isim"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "lider, önder, başkan; (pazarda) lider firma",
        },
      ],
      examples: [
        {
          en: "She is the leader of our team.",
          tr: "O bizim takımımızın lideri.",
        },
      ],
    },
    {
      id: "3-20",
      en: "Speaker",
      tr: "Konuşmacı",
      partOfSpeech: ["isim"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "konuşmacı; hoparlör; (bir dili) konuşan kişi; (meclis) başkan",
        },
      ],
      examples: [
        {
          en: "The speaker talked about healthy food.",
          tr: "Konuşmacı sağlıklı yiyecekler hakkında konuştu.",
        },
      ],
    },
    {
      id: "3-21",
      en: "Fan",
      tr: "Hayran, taraftar",
      partOfSpeech: ["isim", "fiil"],
      meanings: [
        { partOfSpeech: "isim", tr: "hayran, taraftar; vantilatör; yelpaze" },
        {
          partOfSpeech: "fiil",
          tr: "yelpazelemek; (duyguyu) körüklemek; (fan out) yelpaze gibi yayılmak",
        },
      ],
      examples: [
        {
          en: "I am a big fan of this singer.",
          tr: "Bu şarkıcının büyük bir hayranıyım.",
        },
      ],
    },
  ],
};
