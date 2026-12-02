import { buildMcByLevel } from "@/data/games/content/shared";

export const sentenceRepairByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "sr-a1-1",
      "She are a teacher.",
      ["She is a teacher.", "She am a teacher.", "She be a teacher."],
      0,
      {
        speakText: "She is a teacher.",
        hint: "Tekil öznenin yanında **is** kullanılır.",
      },
    ),
    mc(
      "sr-a1-2",
      "They is students.",
      ["They are students.", "They am students.", "They be students."],
      0,
      {
        speakText: "They are students.",
        hint: "**We/They** ile **are** kullanılır.",
      },
    ),
    mc(
      "sr-a1-3",
      "I drinks coffee every morning.",
      [
        "I drink coffee every morning.",
        "I drinking coffee every morning.",
        "I drank coffee every morning.",
      ],
      0,
      {
        speakText: "I drink coffee every morning.",
        hint: "**I** ile geniş zamanda fiile **-s** eklenmez.",
      },
    ),
    mc(
      "sr-a1-4",
      "He go to school by bus.",
      [
        "He goes to school by bus.",
        "He going to school by bus.",
        "He gone to school by bus.",
      ],
      0,
      {
        speakText: "He goes to school by bus.",
        hint: "Geniş zamanda üçüncü tekil öznede fiile **-s** eklenir.",
      },
    ),
    mc(
      "sr-a1-5",
      "The sun rise in the east.",
      [
        "The sun rises in the east.",
        "The sun is rise in the east.",
        "The sun rising in the east.",
      ],
      0,
      {
        speakText: "The sun rises in the east.",
        hint: "Genel doğrularda üçüncü tekil öznede fiile **-s** eklenir.",
      },
    ),
    mc(
      "sr-a1-6",
      "I am from Turkey?",
      ["Am I from Turkey?", "I from Turkey am?", "Do I am from Turkey?"],
      0,
      {
        speakText: "Am I from Turkey?",
        hint: "Soru cümlesinde yardımcı fiil cümlenin **başına** gelir.",
      },
    ),
    mc(
      "sr-a1-7",
      "She don't like milk.",
      ["She doesn't like milk.", "She isn't like milk.", "She not likes milk."],
      0,
      {
        speakText: "She doesn't like milk.",
        hint: "**He/She/It** ile olumsuzda **doesn't** kullanılır.",
      },
    ),
    mc(
      "sr-a1-8",
      "Does he plays football?",
      [
        "Does he play football?",
        "Do he plays football?",
        "Does he playing football?",
      ],
      0,
      {
        speakText: "Does he play football.",
        hint: "**Does** ile soruda yüklem yalın (–s eklenmez) gelir.",
      },
    ),
    mc(
      "sr-a1-9",
      "I have a apple.",
      ["I have an apple.", "I have the apple.", "I have apples."],
      0,
      {
        speakText: "I have an apple.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-10",
      "She is an doctor.",
      ["She is a doctor.", "She is doctor a.", "She is the doctor a."],
      0,
      {
        speakText: "She is a doctor.",
        hint: "Ünsüzle başlayan kelimelerden önce **a** kullanılır.",
      },
    ),
    mc(
      "sr-a1-11",
      "There is three books on the table.",
      [
        "There are three books on the table.",
        "There be three books on the table.",
        "There am three books on the table.",
      ],
      0,
      {
        speakText: "There are three books on the table.",
        hint: "Çoğul öznelerle **There are** kullanılır.",
      },
    ),
    mc(
      "sr-a1-12",
      "There are a cat in the garden.",
      [
        "There is a cat in the garden.",
        "There am a cat in the garden.",
        "There be a cat in the garden.",
      ],
      0,
      {
        speakText: "There is a cat in the garden.",
        hint: "Tekil yapılarda **There is** kullanılır.",
      },
    ),
    mc(
      "sr-a1-13",
      "This are my keys.",
      ["These are my keys.", "This is my keys.", "Those is my keys."],
      0,
      {
        speakText: "These are my keys.",
        hint: "Çoğul **keys** ile **These are** kullanılır; **This** yalnızca tekil isimlerle (**This is**) gelir.",
      },
    ),
    mc(
      "sr-a1-14",
      "Those is my friends.",
      ["Those are my friends.", "That are my friends.", "Those am my friends."],
      0,
      {
        speakText: "Those are my friends.",
        hint: "Çoğul **friends** için **Those are** gerekir; **Those is** öznenin sayısıyla uyuşmaz.",
      },
    ),
    mc(
      "sr-a1-15",
      "My brother have a car.",
      [
        "My brother has a car.",
        "My brother having a car.",
        "My brother haves a car.",
      ],
      0,
      {
        speakText: "My brother has a car.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-16",
      "We is happy.",
      ["We are happy.", "We am happy.", "We be happy."],
      0,
      {
        speakText: "We are happy.",
        hint: "**We/They** ile **are** kullanılır.",
      },
    ),
    mc(
      "sr-a1-17",
      "She can to swim.",
      ["She can swim.", "She cans swim.", "She can swimming."],
      0,
      {
        speakText: "She can swim.",
        hint: "Doğru biçim: **She can swim.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a1-18",
      "He must goes home.",
      ["He must go home.", "He must going home.", "He must to go home."],
      0,
      {
        speakText: "He must go home.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-19",
      "I am play football.",
      ["I play football.", "I playing football.", "I does play football."],
      0,
      {
        speakText: "I play football.",
        hint: "Doğru biçim: **I play football.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a1-20",
      "They are study English.",
      [
        "They are studying English.",
        "They studying English.",
        "They is studying English.",
      ],
      0,
      {
        speakText: "They are studying English.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-21",
      "She cooking dinner now.",
      [
        "She is cooking dinner now.",
        "She cooks dinner now.",
        "She are cooking dinner now.",
      ],
      0,
      {
        speakText: "She is cooking dinner now.",
        hint: "Şimdiki zaman için **be + V-ing** yapısı gerekir.",
      },
    ),
    mc(
      "sr-a1-22",
      "I am knowing the answer.",
      ["I know the answer.", "I knows the answer.", "I knowing the answer."],
      0,
      {
        speakText: "I know the answer.",
        hint: "Doğru biçim: **I know the answer.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a1-23",
      "He is having two sisters.",
      ["He has two sisters.", "He have two sisters.", "He having two sisters."],
      0,
      {
        speakText: "He has two sisters.",
        hint: "Doğru biçim: **He has two sisters.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a1-24",
      "We doesn't live here.",
      ["We don't live here.", "We aren't live here.", "We not live here."],
      0,
      {
        speakText: "We don't live here.",
        hint: "**I/You/We/They** ile **don't**; **he/she/it** ile **doesn't** kullanılır.",
      },
    ),
    mc(
      "sr-a1-25",
      "Do she speak English?",
      [
        "Does she speak English?",
        "Is she speak English?",
        "Does she speaks English?",
      ],
      0,
      {
        speakText: "Does she speak English?",
        hint: "Soru cümlesinde yardımcı fiil cümlenin **başına** gelir.",
      },
    ),
    mc(
      "sr-a1-26",
      "Where you live?",
      ["Where do you live?", "Where are you live?", "Where does you live?"],
      0,
      {
        speakText: "Where do you live?",
        hint: "Doğru biçim: **Where do you live?** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a1-27",
      "What does he wants?",
      ["What does he want?", "What do he want?", "What is he want?"],
      0,
      {
        speakText: "What does he want?",
        hint: "**Does** ile soruda yüklem yalın (–s eklenmez) gelir.",
      },
    ),
    mc(
      "sr-a1-28",
      "I have 25 years old.",
      ["I am 25 years old.", "I has 25 years old.", "I have 25 year old."],
      0,
      {
        speakText: "I am 25 years old.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-29",
      "My mother name is Ayşe.",
      [
        "My mother's name is Ayşe.",
        "My mothers name is Ayşe.",
        "My mother is name Ayşe.",
      ],
      0,
      {
        speakText: "My mother's name is Ayşe.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-30",
      "This is mine book.",
      ["This is my book.", "This is me book.", "This is I book."],
      0,
      {
        speakText: "This is my book.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-31",
      "That bag is her.",
      ["That bag is hers.", "That bag is she.", "That bag is herself."],
      0,
      {
        speakText: "That bag is hers.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-32",
      "Me and Ali are friends.",
      [
        "Ali and I are friends.",
        "Ali and me is friends.",
        "I and Ali am friends.",
      ],
      0,
      {
        speakText: "Ali and I are friends.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-33",
      "He gave I a present.",
      [
        "He gave me a present.",
        "He gave my a present.",
        "He gave mine a present.",
      ],
      0,
      {
        speakText: "He gave me a present.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-34",
      "There aren't some apples.",
      [
        "There aren't any apples.",
        "There isn't any apples.",
        "There aren't no apples.",
      ],
      0,
      {
        speakText: "There aren't any apples.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-35",
      "I have some informations.",
      [
        "I have some information.",
        "I have an information.",
        "I have many information.",
      ],
      0,
      {
        speakText: "I have some information.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-36",
      "How much books do you have?",
      [
        "How many books do you have?",
        "How many book do you have?",
        "How much book do you have?",
      ],
      0,
      {
        speakText: "How many books do you have?",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-37",
      "How many water do you drink?",
      [
        "How much water do you drink?",
        "How many waters do you drink?",
        "How much waters do you drink?",
      ],
      0,
      {
        speakText: "How much water do you drink?",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-38",
      "There is much people here.",
      [
        "There are many people here.",
        "There is many people here.",
        "There are much people here.",
      ],
      0,
      {
        speakText: "There are many people here.",
        hint: "Çoğul öznelerle **There are** kullanılır.",
      },
    ),
    mc(
      "sr-a1-39",
      "I have a few money.",
      ["I have a little money.", "I have few money.", "I have many money."],
      0,
      {
        speakText: "I have a little money.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-40",
      "She is at home in Monday.",
      [
        "She is at home on Monday.",
        "She is at home in the Monday.",
        "She is at home by Monday.",
      ],
      0,
      {
        speakText: "She is at home on Monday.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-41",
      "My birthday is in May 5th.",
      [
        "My birthday is on May 5th.",
        "My birthday is at May 5th.",
        "My birthday is by May 5th.",
      ],
      0,
      {
        speakText: "My birthday is on May fifth.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-42",
      "The book is in the table.",
      [
        "The book is on the table.",
        "The book is at the table.",
        "The book is under the table.",
      ],
      0,
      {
        speakText: "The book is on the table.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-43",
      "I go to work by foot.",
      [
        "I go to work on foot.",
        "I go to work with foot.",
        "I go to work in foot.",
      ],
      0,
      {
        speakText: "I go to work on foot.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-44",
      "She goes to the school every day.",
      [
        "She goes to school every day.",
        "She goes school every day.",
        "She goes at school every day.",
      ],
      0,
      {
        speakText: "She goes to school every day.",
        hint: "Doğru biçim: **She goes to school every day.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a1-45",
      "I usually am tired.",
      [
        "I am usually tired.",
        "I usually tired am.",
        "I am tired usually always.",
      ],
      0,
      {
        speakText: "I am usually tired.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-46",
      "He never is late.",
      ["He is never late.", "He never late is.", "He doesn't never late."],
      0,
      {
        speakText: "He is never late.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-47",
      "I like very much pizza.",
      [
        "I like pizza very much.",
        "I very much like pizza very much.",
        "I like very pizza much.",
      ],
      0,
      {
        speakText: "I like pizza very much.",
        hint: "Bu öznede geniş zamanda fiile **-s** eklenmez.",
      },
    ),
    mc(
      "sr-a1-48",
      "She has two childs.",
      [
        "She has two children.",
        "She has two childes.",
        "She has two childrens.",
      ],
      0,
      {
        speakText: "She has two children.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a1-49",
      "There are a lot of milk.",
      [
        "There is a lot of milk.",
        "There are many milk.",
        "There is many milk.",
      ],
      0,
      {
        speakText: "There is a lot of milk.",
        hint: "Sayılamayan isimlerle genelde **There is** kullanılır.",
      },
    ),
    mc(
      "sr-a1-50",
      "I want buy a new phone.",
      [
        "I want to buy a new phone.",
        "I want buying a new phone.",
        "I wants to buy a new phone.",
      ],
      0,
      {
        speakText: "I want to buy a new phone.",
        hint: "**want** sonrasında fiil **to** ile gelir.",
      },
    ),
  ],

  A2: (mc) => [
    mc(
      "sr-a2-1",
      "We go to Paris last summer.",
      [
        "We went to Paris last summer.",
        "We goes to Paris last summer.",
        "We have go to Paris last summer.",
      ],
      0,
      {
        speakText: "We went to Paris last summer.",
        hint: "Geçmiş zaman işaretleri varsa fiili **geçmiş zamana** (V2) çevir.",
      },
    ),
    mc(
      "sr-a2-2",
      "She watches TV when I called.",
      [
        "She was watching TV when I called.",
        "She is watching TV when I called.",
        "She watch TV when I called.",
      ],
      0,
      {
        speakText: "She was watching TV when I called.",
        hint: "Doğru biçim: **She was watching TV when I called.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-3",
      "They have yet finished the homework.",
      [
        "They have already finished the homework.",
        "They has already finished the homework.",
        "They finished already the homework.",
      ],
      0,
      {
        speakText: "They have already finished the homework.",
        hint: "Olumlu cümlede **already**, olumsuzda **yet** sık kullanılır.",
      },
    ),
    mc(
      "sr-a2-4",
      "You must smoke here. It is forbidden.",
      [
        "You must not smoke here. It is forbidden.",
        "You must to smoke here. It is forbidden.",
        "You must smoking here. It is forbidden.",
      ],
      0,
      {
        speakText: "You must not smoke here. It is forbidden.",
        hint: "Yasak için **must not** kullanılır.",
      },
    ),
    mc(
      "sr-a2-5",
      "I didn't went to work yesterday.",
      [
        "I didn't go to work yesterday.",
        "I don't went to work yesterday.",
        "I wasn't go to work yesterday.",
      ],
      0,
      {
        speakText: "I didn't go to work yesterday.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-6",
      "Did she saw the movie?",
      [
        "Did she see the movie?",
        "Does she saw the movie?",
        "Did she seen the movie?",
      ],
      0,
      {
        speakText: "Did she see the movie?",
        hint: "Soru cümlesinde yardımcı fiil cümlenin **başına** gelir.",
      },
    ),
    mc(
      "sr-a2-7",
      "He buyed a new car.",
      [
        "He bought a new car.",
        "He buys a new car yesterday.",
        "He buying a new car.",
      ],
      0,
      {
        speakText: "He bought a new car.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-8",
      "They was at the party.",
      [
        "They were at the party.",
        "They are at the party yesterday.",
        "They be at the party.",
      ],
      0,
      {
        speakText: "They were at the party.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-9",
      "I were sleeping at midnight.",
      [
        "I was sleeping at midnight.",
        "I am sleeping at midnight yesterday.",
        "I slept sleeping at midnight.",
      ],
      0,
      {
        speakText: "I was sleeping at midnight.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-10",
      "While I cooked, the phone rang.",
      [
        "While I was cooking, the phone rang.",
        "While I cook, the phone rang.",
        "While I cooking, the phone rang.",
      ],
      0,
      {
        speakText: "While I was cooking, the phone rang.",
        hint: "Doğru biçim: **While I was cooking, the phone rang.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-11",
      "When I arrived, they left already.",
      [
        "When I arrived, they had already left.",
        "When I arrived, they have already left.",
        "When I arrive, they had left.",
      ],
      0,
      {
        speakText: "When I arrived, they had already left.",
        hint: "Doğru biçim: **When I arrived, they had already left.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-12",
      "I have seen him yesterday.",
      [
        "I saw him yesterday.",
        "I had seen him yesterday.",
        "I see him yesterday.",
      ],
      0,
      {
        speakText: "I saw him yesterday.",
        hint: "Geçmiş zaman işaretleri varsa fiili **geçmiş zamana** (V2) çevir.",
      },
    ),
    mc(
      "sr-a2-13",
      "She has lived here since five years.",
      [
        "She has lived here for five years.",
        "She lived here since five years.",
        "She has living here for five years.",
      ],
      0,
      {
        speakText: "She has lived here for five years.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-14",
      "I know him since 2020.",
      [
        "I have known him since 2020.",
        "I am knowing him since 2020.",
        "I knew him since 2020.",
      ],
      0,
      {
        speakText: "I have known him since 2020.",
        hint: "Doğru biçim: **I have known him since 2020.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-15",
      "Have you ever went abroad?",
      [
        "Have you ever been abroad?",
        "Did you ever been abroad?",
        "Have you ever go abroad?",
      ],
      0,
      {
        speakText: "Have you ever been abroad?",
        hint: "Soru cümlesinde yardımcı fiil cümlenin **başına** gelir.",
      },
    ),
    mc(
      "sr-a2-16",
      "She has never ate sushi.",
      [
        "She has never eaten sushi.",
        "She never has eat sushi.",
        "She has never eating sushi.",
      ],
      0,
      {
        speakText: "She has never eaten sushi.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-17",
      "I just have finished my work.",
      [
        "I have just finished my work.",
        "I just finished have my work.",
        "I has just finished my work.",
      ],
      0,
      {
        speakText: "I have just finished my work.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-18",
      "He hasn't called me already.",
      [
        "He hasn't called me yet.",
        "He hasn't called me still.",
        "He doesn't called me yet.",
      ],
      0,
      {
        speakText: "He hasn't called me yet.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-19",
      "I am going visit my aunt.",
      [
        "I am going to visit my aunt.",
        "I going to visit my aunt.",
        "I am go to visit my aunt.",
      ],
      0,
      {
        speakText: "I am going to visit my aunt.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-a2-20",
      "Look at those clouds! It will rain.",
      [
        "Look at those clouds! It is going to rain.",
        "Look at those clouds! It rains.",
        "Look at those clouds! It raining.",
      ],
      0,
      {
        speakText: "Look at those clouds! It is going to rain.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-a2-21",
      "I think she is going to win.",
      [
        "I think she will win.",
        "I think she wins tomorrow.",
        "I think she winning.",
      ],
      0,
      {
        speakText: "I think she will win.",
        hint: "Doğru biçim: **I think she will win.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-22",
      "We will meeting them tomorrow.",
      [
        "We will meet them tomorrow.",
        "We will to meet them tomorrow.",
        "We are will meet them tomorrow.",
      ],
      0,
      {
        speakText: "We will meet them tomorrow.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-23",
      "This bag is more cheaper.",
      [
        "This bag is cheaper.",
        "This bag is most cheaper.",
        "This bag is more cheap.",
      ],
      0,
      {
        speakText: "This bag is cheaper.",
        hint: "Doğru biçim: **This bag is cheaper.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-24",
      "She is the most tall student.",
      [
        "She is the tallest student.",
        "She is more tall student.",
        "She is tallest than student.",
      ],
      0,
      {
        speakText: "She is the tallest student.",
        hint: "Doğru biçim: **She is the tallest student.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-25",
      "My car is as faster as yours.",
      [
        "My car is as fast as yours.",
        "My car is so fast than yours.",
        "My car is as fastest as yours.",
      ],
      0,
      {
        speakText: "My car is as fast as yours.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-26",
      "This is the better restaurant in town.",
      [
        "This is the best restaurant in town.",
        "This is the goodest restaurant in town.",
        "This is the most better restaurant in town.",
      ],
      0,
      {
        speakText: "This is the best restaurant in town.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-27",
      "There is too many sugar in my tea.",
      [
        "There is too much sugar in my tea.",
        "There are too much sugar in my tea.",
        "There is too few sugar in my tea.",
      ],
      0,
      {
        speakText: "There is too much sugar in my tea.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-28",
      "I don't have enough of money.",
      [
        "I don't have enough money.",
        "I don't have money enough.",
        "I don't have many enough money.",
      ],
      0,
      {
        speakText: "I don't have enough money.",
        hint: "Doğru biçim: **I don't have enough money.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-29",
      "You should to see a doctor.",
      [
        "You should see a doctor.",
        "You should seeing a doctor.",
        "You should sees a doctor.",
      ],
      0,
      {
        speakText: "You should see a doctor.",
        hint: "Doğru biçim: **You should see a doctor.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-30",
      "You mustn't to park here.",
      [
        "You mustn't park here.",
        "You don't must park here.",
        "You mustn't parking here.",
      ],
      0,
      {
        speakText: "You mustn't park here.",
        hint: "Doğru biçim: **You mustn't park here.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-31",
      "You don't have wear a uniform.",
      [
        "You don't have to wear a uniform.",
        "You haven't to wear a uniform.",
        "You don't have wearing a uniform.",
      ],
      0,
      {
        speakText: "You don't have to wear a uniform.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-a2-32",
      "Could you to help me?",
      ["Could you help me?", "Could you helping me?", "Could you helped me?"],
      0,
      {
        speakText: "Could you help me?",
        hint: "Yardımcı fiili cümlenin başına alarak soru yap.",
      },
    ),
    mc(
      "sr-a2-33",
      "I used to playing football.",
      [
        "I used to play football.",
        "I use to playing football.",
        "I used play football.",
      ],
      0,
      {
        speakText: "I used to play football.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-34",
      "She is used to wake up early.",
      [
        "She is used to waking up early.",
        "She used to waking up early.",
        "She is use to wake up early.",
      ],
      0,
      {
        speakText: "She is used to waking up early.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-35",
      "I enjoy to read books.",
      [
        "I enjoy reading books.",
        "I enjoy read books.",
        "I enjoying to read books.",
      ],
      0,
      {
        speakText: "I enjoy reading books.",
        hint: "Doğru biçim: **I enjoy reading books.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-36",
      "He decided going home.",
      [
        "He decided to go home.",
        "He decided go home.",
        "He deciding to go home.",
      ],
      0,
      {
        speakText: "He decided to go home.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-a2-37",
      "I want that you come.",
      ["I want you to come.", "I want you coming.", "I want to you come."],
      0,
      {
        speakText: "I want you to come.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-38",
      "She told me that don't worry.",
      [
        "She told me not to worry.",
        "She told me to not worrying.",
        "She said me not worry.",
      ],
      0,
      {
        speakText: "She told me not to worry.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-39",
      "He said me the truth.",
      [
        "He told me the truth.",
        "He told the truth me.",
        "He said the truth to I.",
      ],
      0,
      {
        speakText: "He told me the truth.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-40",
      "The window broke by the boy.",
      [
        "The window was broken by the boy.",
        "The window is broke by the boy.",
        "The window broken by the boy.",
      ],
      0,
      {
        speakText: "The window was broken by the boy.",
        hint: "Doğru biçim: **The window was broken by the boy.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-41",
      "English speaks in many countries.",
      [
        "English is spoken in many countries.",
        "English is speaking in many countries.",
        "English spoken in many countries.",
      ],
      0,
      {
        speakText: "English is spoken in many countries.",
        hint: "Doğru biçim: **English is spoken in many countries.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-42",
      "The letter was write yesterday.",
      [
        "The letter was written yesterday.",
        "The letter is wrote yesterday.",
        "The letter written yesterday.",
      ],
      0,
      {
        speakText: "The letter was written yesterday.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-43",
      "I am interested on music.",
      [
        "I am interested in music.",
        "I am interested at music.",
        "I am interested for music.",
      ],
      0,
      {
        speakText: "I am interested in music.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-44",
      "She is good in mathematics.",
      [
        "She is good at mathematics.",
        "She is good on mathematics.",
        "She is good for mathematics.",
      ],
      0,
      {
        speakText: "She is good at mathematics.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-45",
      "I am looking forward to see you.",
      [
        "I am looking forward to seeing you.",
        "I look forward seeing you.",
        "I am looking forward see you.",
      ],
      0,
      {
        speakText: "I am looking forward to seeing you.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-46",
      "He arrived to the airport late.",
      [
        "He arrived at the airport late.",
        "He arrived in the airport late.",
        "He arrived on the airport late.",
      ],
      0,
      {
        speakText: "He arrived at the airport late.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-47",
      "I have been to London last year.",
      [
        "I went to London last year.",
        "I have gone to London last year.",
        "I was been to London last year.",
      ],
      0,
      {
        speakText: "I went to London last year.",
        hint: "Geçmiş zaman işaretleri varsa fiili **geçmiş zamana** (V2) çevir.",
      },
    ),
    mc(
      "sr-a2-48",
      "Neither of the answers are correct.",
      [
        "Neither of the answers is correct.",
        "Neither answers is correct.",
        "Neither of answers are correct.",
      ],
      0,
      {
        speakText: "Neither of the answers is correct.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-a2-49",
      "If it will rain, we will stay home.",
      [
        "If it rains, we will stay home.",
        "If it raining, we will stay home.",
        "If it rain, we stay home.",
      ],
      0,
      {
        speakText: "If it rains, we will stay home.",
        hint: "Doğru biçim: **If it rains, we will stay home.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-a2-50",
      "Unless you don't hurry, you'll be late.",
      [
        "Unless you hurry, you'll be late.",
        "Unless you won't hurry, you'll be late.",
        "Unless you aren't hurry, you'll be late.",
      ],
      0,
      {
        speakText: "Unless you hurry, you'll be late.",
        hint: "Doğru biçim: **Unless you hurry, you'll be late.** — hatalı bölümü buna göre düzelt.",
      },
    ),
  ],

  B1: (mc) => [
    mc(
      "sr-b1-1",
      "If I have more time, I would travel.",
      [
        "If I had more time, I would travel.",
        "If I will have more time, I would travel.",
        "If I have had more time, I would travel.",
      ],
      0,
      {
        speakText: "If I had more time, I would travel.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-2",
      "The report will finish by noon tomorrow.",
      [
        "The report will be finished by noon tomorrow.",
        "The report is finishing by noon tomorrow.",
        "The report finished by noon tomorrow.",
      ],
      0,
      {
        speakText: "The report will be finished by noon tomorrow.",
        hint: "Özne eylemi yapmıyorsa **passive (be + V3)** düşün.",
      },
    ),
    mc(
      "sr-b1-3",
      "She suggested to leave earlier.",
      [
        "She suggested leaving earlier.",
        "She suggested leave earlier.",
        "She suggested to leaving earlier.",
      ],
      0,
      {
        speakText: "She suggested leaving earlier.",
        hint: "**suggest** sonrasında **-ing** veya **that** tercih edilir; **to** gelmez.",
      },
    ),
    mc(
      "sr-b1-4",
      "If I was you, I would apologize.",
      [
        "If I were you, I would apologize.",
        "If I am you, I would apologize.",
        "If I be you, I would apologize.",
      ],
      0,
      {
        speakText: "If I were you, I would apologize.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-5",
      "If he studied harder, he will pass.",
      [
        "If he studies harder, he will pass.",
        "If he would study harder, he passes.",
        "If he studied harder, he passes.",
      ],
      0,
      {
        speakText: "If he studies harder, he will pass.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-6",
      "I wish I can speak French.",
      [
        "I wish I could speak French.",
        "I wish I will speak French.",
        "I wish I am speaking French.",
      ],
      0,
      {
        speakText: "I wish I could speak French.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-7",
      "I wish I didn't say that yesterday.",
      [
        "I wish I hadn't said that yesterday.",
        "I wish I wouldn't say that yesterday.",
        "I wish I haven't said that yesterday.",
      ],
      0,
      {
        speakText: "I wish I hadn't said that yesterday.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-8",
      "If she had left earlier, she wouldn't miss the train.",
      [
        "If she had left earlier, she wouldn't have missed the train.",
        "If she left earlier, she wouldn't missed the train.",
        "If she would have left earlier, she didn't miss the train.",
      ],
      0,
      {
        speakText:
          "If she had left earlier, she wouldn't have missed the train.",
        hint: "Doğru biçim: **If she had left earlier, she wouldn't have missed the train.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-9",
      "I have been working here since three years.",
      [
        "I have been working here for three years.",
        "I am working here since three years.",
        "I worked here since three years.",
      ],
      0,
      {
        speakText: "I have been working here for three years.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-10",
      "By the time we arrived, the film already started.",
      [
        "By the time we arrived, the film had already started.",
        "By the time we arrive, the film has started.",
        "By the time we arrived, the film has already started.",
      ],
      0,
      {
        speakText: "By the time we arrived, the film had already started.",
        hint: "Doğru biçim: **By the time we arrived, the film had already started.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-11",
      "She has been knowing him for years.",
      [
        "She has known him for years.",
        "She is knowing him for years.",
        "She had knowing him for years.",
      ],
      0,
      {
        speakText: "She has known him for years.",
        hint: "Doğru biçim: **She has known him for years.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-12",
      "I have finished my homework before he arrived.",
      [
        "I had finished my homework before he arrived.",
        "I have been finished my homework before he arrived.",
        "I finished my homework before he has arrived.",
      ],
      0,
      {
        speakText: "I had finished my homework before he arrived.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-13",
      "He has gone to London and he is back now.",
      [
        "He has been to London and he is back now.",
        "He has went to London and he is back now.",
        "He had gone to London and he is back now.",
      ],
      0,
      {
        speakText: "He has been to London and he is back now.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-14",
      "I didn't use to liking vegetables.",
      [
        "I didn't use to like vegetables.",
        "I wasn't use to like vegetables.",
        "I didn't used to liking vegetables.",
      ],
      0,
      {
        speakText: "I didn't use to like vegetables.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-15",
      "She is accustomed to work at night.",
      [
        "She is accustomed to working at night.",
        "She accustomed to work at night.",
        "She is accustomed working at night.",
      ],
      0,
      {
        speakText: "She is accustomed to working at night.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-16",
      "Despite of the rain, we went out.",
      [
        "Despite the rain, we went out.",
        "Despite it was raining, we went out.",
        "Despite of raining, we went out.",
      ],
      0,
      {
        speakText: "Despite the rain, we went out.",
        hint: "Doğru biçim: **Despite the rain, we went out.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-17",
      "Although he was tired, but he continued.",
      [
        "Although he was tired, he continued.",
        "Despite he was tired, but he continued.",
        "Although of being tired, he continued.",
      ],
      0,
      {
        speakText: "Although he was tired, he continued.",
        hint: "Doğru biçim: **Although he was tired, he continued.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-18",
      "Because the traffic, I was late.",
      [
        "Because of the traffic, I was late.",
        "Because of the traffic was heavy, I was late.",
        "Because traffic, I was late.",
      ],
      0,
      {
        speakText: "Because of the traffic, I was late.",
        hint: "Doğru biçim: **Because of the traffic, I was late.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-19",
      "I went to the shop for buying milk.",
      [
        "I went to the shop to buy milk.",
        "I went to the shop for buy milk.",
        "I went to the shop buying milk.",
      ],
      0,
      {
        speakText: "I went to the shop to buy milk.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-20",
      "He denied to steal the money.",
      [
        "He denied stealing the money.",
        "He denied steal the money.",
        "He denied to stealing the money.",
      ],
      0,
      {
        speakText: "He denied stealing the money.",
        hint: "Doğru biçim: **He denied stealing the money.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-21",
      "She promised helping me.",
      [
        "She promised to help me.",
        "She promised help me.",
        "She promised to helping me.",
      ],
      0,
      {
        speakText: "She promised to help me.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b1-22",
      "I remember to meet him when I was young.",
      [
        "I remember meeting him when I was young.",
        "I remember meet him when I was young.",
        "I remembered to meeting him when I was young.",
      ],
      0,
      {
        speakText: "I remember meeting him when I was young.",
        hint: "Doğru biçim: **I remember meeting him when I was young.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-23",
      "Please remember locking the door tonight.",
      [
        "Please remember to lock the door tonight.",
        "Please remember lock the door tonight.",
        "Please remember to locking the door tonight.",
      ],
      0,
      {
        speakText: "Please remember to lock the door tonight.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b1-24",
      "He stopped to smoke last year.",
      [
        "He stopped smoking last year.",
        "He stopped smoke last year.",
        "He stopped smoking to last year.",
      ],
      0,
      {
        speakText: "He stopped smoking last year.",
        hint: "Doğru biçim: **He stopped smoking last year.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-25",
      "The man which lives next door is a doctor.",
      [
        "The man who lives next door is a doctor.",
        "The man whose lives next door is a doctor.",
        "The man whom lives next door is a doctor.",
      ],
      0,
      {
        speakText: "The man who lives next door is a doctor.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-26",
      "This is the book who I bought.",
      [
        "This is the book that I bought.",
        "This is the book whose I bought.",
        "This is the book where I bought.",
      ],
      0,
      {
        speakText: "This is the book that I bought.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-27",
      "The woman which car was stolen called the police.",
      [
        "The woman whose car was stolen called the police.",
        "The woman who's car was stolen called the police.",
        "The woman whom car was stolen called the police.",
      ],
      0,
      {
        speakText: "The woman whose car was stolen called the police.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-28",
      "That's the restaurant where we met there.",
      [
        "That's the restaurant where we met.",
        "That's the restaurant which we met there.",
        "That's the restaurant when we met there.",
      ],
      0,
      {
        speakText: "That's the restaurant where we met.",
        hint: "Doğru biçim: **That's the restaurant where we met.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-29",
      "The house is built in 1990.",
      [
        "The house was built in 1990.",
        "The house has built in 1990.",
        "The house built in 1990.",
      ],
      0,
      {
        speakText: "The house was built in 1990.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-30",
      "The documents must signed today.",
      [
        "The documents must be signed today.",
        "The documents must been signed today.",
        "The documents must signing today.",
      ],
      0,
      {
        speakText: "The documents must be signed today.",
        hint: "Doğru biçim: **The documents must be signed today.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-31",
      "The new bridge is building now.",
      [
        "The new bridge is being built now.",
        "The new bridge has being built now.",
        "The new bridge is built now.",
      ],
      0,
      {
        speakText: "The new bridge is being built now.",
        hint: "Doğru biçim: **The new bridge is being built now.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-32",
      "Someone has stolen my wallet.",
      [
        "My wallet has been stolen.",
        "My wallet has stolen.",
        "My wallet was been stolen.",
      ],
      0,
      {
        speakText: "My wallet has been stolen.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-33",
      "He told that he was busy.",
      [
        "He said that he was busy.",
        "He said me that he was busy.",
        "He told to me that he was busy.",
      ],
      0,
      {
        speakText: "He said that he was busy.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-34",
      "She said me she would call.",
      [
        "She told me she would call.",
        "She told that she would call me.",
        "She said to me she will call.",
      ],
      0,
      {
        speakText: "She told me she would call.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-35",
      "He asked me where did I live.",
      [
        "He asked me where I lived.",
        "He asked me where do I live.",
        "He asked me where was I live.",
      ],
      0,
      {
        speakText: "He asked me where I lived.",
        hint: "Doğru biçim: **He asked me where I lived.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-36",
      "She asked if was I ready.",
      [
        "She asked if I was ready.",
        "She asked if am I ready.",
        "She asked if I am ready yesterday.",
      ],
      0,
      {
        speakText: "She asked if I was ready.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-37",
      "He told me don't be late.",
      [
        "He told me not to be late.",
        "He told me to not being late.",
        "He said me not be late.",
      ],
      0,
      {
        speakText: "He told me not to be late.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b1-38",
      "I am looking forward to hear from you.",
      [
        "I am looking forward to hearing from you.",
        "I look forward seeing you.",
        "I am looking forward hearing from you.",
      ],
      0,
      {
        speakText: "I am looking forward to hearing from you.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-39",
      "The more you practice, better you become.",
      [
        "The more you practice, the better you become.",
        "More you practice, the better you become.",
        "The more you practice, the more better you become.",
      ],
      0,
      {
        speakText: "The more you practice, the better you become.",
        hint: "Doğru biçim: **The more you practice, the better you become.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-40",
      "He is not as intelligent than his sister.",
      [
        "He is not as intelligent as his sister.",
        "He is not more intelligent as his sister.",
        "He is not so intelligent than his sister.",
      ],
      0,
      {
        speakText: "He is not as intelligent as his sister.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-41",
      "I would rather to stay home.",
      [
        "I would rather stay home.",
        "I would rather staying home.",
        "I would rather stayed home.",
      ],
      0,
      {
        speakText: "I would rather stay home.",
        hint: "Doğru biçim: **I would rather stay home.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-42",
      "You had better to leave now.",
      [
        "You had better leave now.",
        "You had better leaving now.",
        "You have better to leave now.",
      ],
      0,
      {
        speakText: "You had better leave now.",
        hint: "Doğru biçim: **You had better leave now.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-43",
      "Neither Tom nor his friends is coming.",
      [
        "Neither Tom nor his friends are coming.",
        "Neither Tom or his friends are coming.",
        "Neither Tom nor his friends comes.",
      ],
      0,
      {
        speakText: "Neither Tom nor his friends are coming.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b1-44",
      "Both my brother and my sister likes music.",
      [
        "Both my brother and my sister like music.",
        "Both my brother or my sister like music.",
        "Both my brother and my sister liking music.",
      ],
      0,
      {
        speakText: "Both my brother and my sister like music.",
        hint: "**Both A and B** çoğul sayılır; fiil çoğul öznede yalın gelir.",
      },
    ),
    mc(
      "sr-b1-45",
      "Each of the students have a book.",
      [
        "Each of the students has a book.",
        "Each students have a book.",
        "Each of students has a book.",
      ],
      0,
      {
        speakText: "Each of the students has a book.",
        hint: "**Each of** ile tekil yüklem (**has/have** değil **has**) kullanılır.",
      },
    ),
    mc(
      "sr-b1-46",
      "The news are very surprising.",
      [
        "The news is very surprising.",
        "The news were very surprising.",
        "The news have very surprising.",
      ],
      0,
      {
        speakText: "The news is very surprising.",
        hint: "**News** tekil kabul edilir; **is** kullanılır.",
      },
    ),
    mc(
      "sr-b1-47",
      "I am used to get up early.",
      [
        "I am used to getting up early.",
        "I used to getting up early.",
        "I am use to get up early.",
      ],
      0,
      {
        speakText: "I am used to getting up early.",
        hint: "**be used to** sonrasında **-ing** gelir (alışkanlık).",
      },
    ),
    mc(
      "sr-b1-48",
      "He works hard in order he can succeed.",
      [
        "He works hard in order to succeed.",
        "He works hard in order succeeding.",
        "He works hard for to succeed.",
      ],
      0,
      {
        speakText: "He works hard in order to succeed.",
        hint: "Amaç için **in order to + yalın fiil** kullanılır.",
      },
    ),
    mc(
      "sr-b1-49",
      "Unless you don't study, you won't pass.",
      [
        "Unless you study, you won't pass.",
        "Unless you won't study, you won't pass.",
        "Unless you aren't study, you won't pass.",
      ],
      0,
      {
        speakText: "Unless you study, you won't pass.",
        hint: "Doğru biçim: **Unless you study, you won't pass.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b1-50",
      "I would like that you help me.",
      [
        "I would like you to help me.",
        "I would like you helping me.",
        "I would like you help me.",
      ],
      0,
      {
        speakText: "I would like you to help me.",
        hint: "Bu öznede geniş zamanda fiile **-s** eklenmez.",
      },
    ),
  ],

  B2: (mc) => [
    mc(
      "sr-b2-1",
      "Hardly I closed the door when the phone rang.",
      [
        "Hardly had I closed the door when the phone rang.",
        "Hardly I had closed the door when the phone rang.",
        "Hardly did I closed the door when the phone rang.",
      ],
      0,
      {
        speakText: "Hardly had I closed the door when the phone rang.",
        hint: "**Hardly** ile devrik yapı: **Hardly had + özne + V3…**",
      },
    ),
    mc(
      "sr-b2-2",
      "Not only he arrived late, but he also forgot the files.",
      [
        "Not only did he arrive late, but he also forgot the files.",
        "Not only he did arrive late, but he also forgot the files.",
        "Not only arrives he late, but he also forgot the files.",
      ],
      0,
      {
        speakText: "Not only did he arrive late, but he also forgot the files.",
        hint: "**Not only** ile devrik soru yapısı: **did + özne + V1…**",
      },
    ),
    mc(
      "sr-b2-3",
      "If I would have known, I would have helped.",
      [
        "If I had known, I would have helped.",
        "If I knew, I would have helped.",
        "If I have known, I would help.",
      ],
      0,
      {
        speakText: "If I had known, I would have helped.",
        hint: "Doğru biçim: **If I had known, I would have helped.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-4",
      "I would have called you if I would have had your number.",
      [
        "I would have called you if I had had your number.",
        "I would call you if I had had your number.",
        "I would have called you if I have your number.",
      ],
      0,
      {
        speakText: "I would have called you if I had had your number.",
        hint: "Doğru biçim: **I would have called you if I had had your number.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-5",
      "If she had taken the job, she would live abroad now.",
      [
        "If she had taken the job, she would be living abroad now.",
        "If she would take the job, she would live abroad now.",
        "If she took the job, she would have lived abroad now.",
      ],
      0,
      {
        speakText: "If she had taken the job, she would be living abroad now.",
        hint: "Doğru biçim: **If she had taken the job, she would be living abroad now.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-6",
      "I wish I would know the answer.",
      [
        "I wish I knew the answer.",
        "I wish I will know the answer.",
        "I wish I had know the answer.",
      ],
      0,
      {
        speakText: "I wish I knew the answer.",
        hint: "Doğru biçim: **I wish I knew the answer.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-7",
      "It's high time you go home.",
      [
        "It's high time you went home.",
        "It's high time you will go home.",
        "It's high time you have gone home.",
      ],
      0,
      {
        speakText: "It's high time you went home.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-8",
      "I'd rather you don't tell anyone.",
      [
        "I'd rather you didn't tell anyone.",
        "I'd rather you won't tell anyone.",
        "I'd rather you not told anyone.",
      ],
      0,
      {
        speakText: "I'd rather you didn't tell anyone.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-9",
      "Supposing you will lose your job, what would you do?",
      [
        "Supposing you lost your job, what would you do?",
        "Supposing you would lose your job, what would you do?",
        "Supposing you lose your job, what would you have done?",
      ],
      0,
      {
        speakText: "Supposing you lost your job, what would you do?",
        hint: "Yardımcı fiili cümlenin başına alarak soru yap.",
      },
    ),
    mc(
      "sr-b2-10",
      "Were I know the truth, I would tell you.",
      [
        "Were I to know the truth, I would tell you.",
        "If were I to know the truth, I would tell you.",
        "Were I knowing the truth, I would tell you.",
      ],
      0,
      {
        speakText: "Were I to know the truth, I would tell you.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b2-11",
      "The project is expected completing next week.",
      [
        "The project is expected to be completed next week.",
        "The project is expected to completing next week.",
        "The project expects to be completed next week.",
      ],
      0,
      {
        speakText: "The project is expected to be completed next week.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b2-12",
      "He is believed to have stole the painting.",
      [
        "He is believed to have stolen the painting.",
        "He is believed to steal the painting yesterday.",
        "He is believed having stolen the painting.",
      ],
      0,
      {
        speakText: "He is believed to have stolen the painting.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-13",
      "The suspect is thought being abroad.",
      [
        "The suspect is thought to be abroad.",
        "The suspect is thought be abroad.",
        "The suspect is thought to being abroad.",
      ],
      0,
      {
        speakText: "The suspect is thought to be abroad.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b2-14",
      "The manager made us to work late.",
      [
        "The manager made us work late.",
        "The manager made us working late.",
        "The manager made us worked late.",
      ],
      0,
      {
        speakText: "The manager made us work late.",
        hint: "Doğru biçim: **The manager made us work late.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-15",
      "I was made apologize for my mistake.",
      [
        "I was made to apologize for my mistake.",
        "I was made apologizing for my mistake.",
        "I made to apologize for my mistake.",
      ],
      0,
      {
        speakText: "I was made to apologize for my mistake.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b2-16",
      "She had her hair cutted yesterday.",
      [
        "She had her hair cut yesterday.",
        "She had her hair cutting yesterday.",
        "She had cutted her hair yesterday.",
      ],
      0,
      {
        speakText: "She had her hair cut yesterday.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-17",
      "I got my car repair yesterday.",
      [
        "I got my car repaired yesterday.",
        "I got my car repairing yesterday.",
        "I got repaired my car yesterday.",
      ],
      0,
      {
        speakText: "I got my car repaired yesterday.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-18",
      "He is having his house paint.",
      [
        "He is having his house painted.",
        "He is having painted his house.",
        "He has his house painting.",
      ],
      0,
      {
        speakText: "He is having his house painted.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-19",
      "The report needs to be revise.",
      [
        "The report needs to be revised.",
        "The report needs revising to be.",
        "The report needs revised.",
      ],
      0,
      {
        speakText: "The report needs to be revised.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-20",
      "This problem is worth to discuss.",
      [
        "This problem is worth discussing.",
        "This problem is worth discuss.",
        "This problem is worth to discussing.",
      ],
      0,
      {
        speakText: "This problem is worth discussing.",
        hint: "Doğru biçim: **This problem is worth discussing.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-21",
      "Despite of being tired, she continued working.",
      [
        "Despite being tired, she continued working.",
        "Despite she was tired, she continued working.",
        "Despite of she was tired, she continued working.",
      ],
      0,
      {
        speakText: "Despite being tired, she continued working.",
        hint: "Doğru biçim: **Despite being tired, she continued working.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-22",
      "No sooner had we arrived when it started raining.",
      [
        "No sooner had we arrived than it started raining.",
        "No sooner we had arrived than it started raining.",
        "No sooner had we arrived then it started raining.",
      ],
      0,
      {
        speakText: "No sooner had we arrived than it started raining.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-23",
      "Scarcely had I sat down than the doorbell rang.",
      [
        "Scarcely had I sat down when the doorbell rang.",
        "Scarcely I had sat down when the doorbell rang.",
        "Scarcely had I sat down then the doorbell rang.",
      ],
      0,
      {
        speakText: "Scarcely had I sat down when the doorbell rang.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-24",
      "Under no circumstances you should open this door.",
      [
        "Under no circumstances should you open this door.",
        "Under no circumstances you open this door.",
        "Under no circumstances do you should open this door.",
      ],
      0,
      {
        speakText: "Under no circumstances should you open this door.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-25",
      "Little did I knew about the problem.",
      [
        "Little did I know about the problem.",
        "Little I knew about the problem.",
        "Little did I known about the problem.",
      ],
      0,
      {
        speakText: "Little did I know about the problem.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-26",
      "Only after the meeting I understood the issue.",
      [
        "Only after the meeting did I understand the issue.",
        "Only after the meeting I did understood the issue.",
        "Only after the meeting understood I the issue.",
      ],
      0,
      {
        speakText: "Only after the meeting did I understand the issue.",
        hint: "Doğru biçim: **Only after the meeting did I understand the issue.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-27",
      "Rarely we see such a beautiful sunset.",
      [
        "Rarely do we see such a beautiful sunset.",
        "Rarely we do see such a beautiful sunset.",
        "Rarely are we see such a beautiful sunset.",
      ],
      0,
      {
        speakText: "Rarely do we see such a beautiful sunset.",
        hint: "Doğru biçim: **Rarely do we see such a beautiful sunset.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-28",
      "Not until midnight he came home.",
      [
        "Not until midnight did he come home.",
        "Not until midnight he did came home.",
        "Not until midnight came he home.",
      ],
      0,
      {
        speakText: "Not until midnight did he come home.",
        hint: "Doğru biçim: **Not until midnight did he come home.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-29",
      "The more harder you work, the more successful you become.",
      [
        "The harder you work, the more successful you become.",
        "The more hard you work, the more successful you become.",
        "The hardest you work, the more successful you become.",
      ],
      0,
      {
        speakText: "The harder you work, the more successful you become.",
        hint: "Doğru biçim: **The harder you work, the more successful you become.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-30",
      "So tired I was that I fell asleep immediately.",
      [
        "So tired was I that I fell asleep immediately.",
        "So tired did I was that I fell asleep immediately.",
        "So tired I did that I fell asleep immediately.",
      ],
      0,
      {
        speakText: "So tired was I that I fell asleep immediately.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-31",
      "The man denied to have taken the money.",
      [
        "The man denied having taken the money.",
        "The man denied have taken the money.",
        "The man denied to taking the money.",
      ],
      0,
      {
        speakText: "The man denied having taken the money.",
        hint: "Doğru biçim: **The man denied having taken the money.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-32",
      "She accused him for lying.",
      [
        "She accused him of lying.",
        "She accused him to lying.",
        "She accused him about lie.",
      ],
      0,
      {
        speakText: "She accused him of lying.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-33",
      "He insisted to pay the bill.",
      [
        "He insisted on paying the bill.",
        "He insisted paying the bill.",
        "He insisted for paying the bill.",
      ],
      0,
      {
        speakText: "He insisted on paying the bill.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-34",
      "They prevented us to enter the building.",
      [
        "They prevented us from entering the building.",
        "They prevented us entering the building.",
        "They prevented us for entering the building.",
      ],
      0,
      {
        speakText: "They prevented us from entering the building.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-35",
      "She congratulated me for passing the exam.",
      [
        "She congratulated me on passing the exam.",
        "She congratulated me to passing the exam.",
        "She congratulated me about pass the exam.",
      ],
      0,
      {
        speakText: "She congratulated me on passing the exam.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-36",
      "He apologized me for being late.",
      [
        "He apologized to me for being late.",
        "He apologized me about being late.",
        "He apologized for me being late.",
      ],
      0,
      {
        speakText: "He apologized to me for being late.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b2-37",
      "I prefer walking than driving.",
      [
        "I prefer walking to driving.",
        "I prefer walking over than driving.",
        "I prefer to walking than driving.",
      ],
      0,
      {
        speakText: "I prefer walking to driving.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-38",
      "She is responsible to managing the team.",
      [
        "She is responsible for managing the team.",
        "She is responsible of managing the team.",
        "She is responsible in manage the team.",
      ],
      0,
      {
        speakText: "She is responsible for managing the team.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-39",
      "The plan consists from three stages.",
      [
        "The plan consists of three stages.",
        "The plan consists with three stages.",
        "The plan consists in three stages.",
      ],
      0,
      {
        speakText: "The plan consists of three stages.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-40",
      "He succeeded to solve the problem.",
      [
        "He succeeded in solving the problem.",
        "He succeeded solving the problem.",
        "He succeeded at solve the problem.",
      ],
      0,
      {
        speakText: "He succeeded in solving the problem.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-41",
      "The company aims at reduce costs.",
      [
        "The company aims to reduce costs.",
        "The company aims reducing costs.",
        "The company aims for reduce costs.",
      ],
      0,
      {
        speakText: "The company aims to reduce costs.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-42",
      "The evidence suggests him to be innocent.",
      [
        "The evidence suggests that he is innocent.",
        "The evidence suggests him being innocent.",
        "The evidence suggests he to be innocent.",
      ],
      0,
      {
        speakText: "The evidence suggests that he is innocent.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-43",
      "I would sooner stay than to go.",
      [
        "I would sooner stay than go.",
        "I would sooner staying than go.",
        "I would sooner to stay than going.",
      ],
      0,
      {
        speakText: "I would sooner stay than go.",
        hint: "Doğru biçim: **I would sooner stay than go.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-44",
      "He is unlikely that he will come.",
      [
        "It is unlikely that he will come.",
        "He is unlikely to that he will come.",
        "It is unlikely him to come.",
      ],
      0,
      {
        speakText: "It is unlikely that he will come.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-45",
      "The book is said that it was written in 1900.",
      [
        "The book is said to have been written in 1900.",
        "The book is said to write in 1900.",
        "The book said to have written in 1900.",
      ],
      0,
      {
        speakText: "The book is said to have been written in nineteen hundred.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-46",
      "Having finished the report, the computer was turned off.",
      [
        "Having finished the report, she turned off the computer.",
        "Having finished the report, the computer turned off.",
        "The report having finished, she turned off the computer.",
      ],
      0,
      {
        speakText: "Having finished the report, she turned off the computer.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-b2-47",
      "Being a rainy day, we stayed at home.",
      [
        "As it was a rainy day, we stayed at home.",
        "Being it a rainy day, we stayed at home.",
        "It being rainy day, we stayed at home.",
      ],
      0,
      {
        speakText: "As it was a rainy day, we stayed at home.",
        hint: "Doğru biçim: **As it was a rainy day, we stayed at home.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-48",
      "The car, which its engine was damaged, was sold.",
      [
        "The car, whose engine was damaged, was sold.",
        "The car, which engine was damaged, was sold.",
        "The car, that its engine was damaged, was sold.",
      ],
      0,
      {
        speakText: "The car, whose engine was damaged, was sold.",
        hint: "Doğru biçim: **The car, whose engine was damaged, was sold.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-b2-49",
      "I regret informing you that your application was rejected.",
      [
        "I regret to inform you that your application was rejected.",
        "I regret inform you that your application was rejected.",
        "I regret to informing you that your application was rejected.",
      ],
      0,
      {
        speakText: "I regret to inform you that your application was rejected.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-b2-50",
      "Had I knew about the meeting, I would have attended.",
      [
        "Had I known about the meeting, I would have attended.",
        "Had I know about the meeting, I would have attended.",
        "Had I knowing about the meeting, I would have attended.",
      ],
      0,
      {
        speakText: "Had I known about the meeting, I would have attended.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
  ],

  C1: (mc) => [
    mc(
      "sr-c1-1",
      "The proposal, has been vigorously debated, was finally approved.",
      [
        "The proposal, having been vigorously debated, was finally approved.",
        "The proposal, being vigorously debated, was finally approved.",
        "The proposal, was vigorously debated, was finally approved.",
      ],
      0,
      {
        speakText:
          "The proposal, having been vigorously debated, was finally approved.",
        hint: "İsim tamlayıcısında sıfat-fiil için **having been + V3** kullanılabilir.",
      },
    ),
    mc(
      "sr-c1-2",
      "Were it not for your support, we will fail.",
      [
        "Were it not for your support, we would fail.",
        "Were it not for your support, we fail.",
        "Were it not for your support, we failed.",
      ],
      0,
      {
        speakText: "Were it not for your support, we would fail.",
        hint: "Hayali geçmiş koşulda sonuçta **would** kullanılır.",
      },
    ),
    mc(
      "sr-c1-3",
      "It is essential that he is present at the meeting.",
      [
        "It is essential that he be present at the meeting.",
        "It is essential that he was present at the meeting.",
        "It is essential that he being present at the meeting.",
      ],
      0,
      {
        speakText: "It is essential that he be present at the meeting.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-4",
      "The committee recommended that the proposal is revised.",
      [
        "The committee recommended that the proposal be revised.",
        "The committee recommended that the proposal was revised.",
        "The committee recommended the proposal to be revise.",
      ],
      0,
      {
        speakText: "The committee recommended that the proposal be revised.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-5",
      "I suggest that she goes immediately.",
      [
        "I suggest that she go immediately.",
        "I suggest that she went immediately.",
        "I suggest that she going immediately.",
      ],
      0,
      {
        speakText: "I suggest that she go immediately.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-6",
      "If only I would have more time.",
      [
        "If only I had more time.",
        "If only I will have more time.",
        "If only I have had more time.",
      ],
      0,
      {
        speakText: "If only I had more time.",
        hint: "Doğru biçim: **If only I had more time.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-7",
      "Had I have known, I would have acted differently.",
      [
        "Had I known, I would have acted differently.",
        "Had I had knew, I would have acted differently.",
        "Had I know, I would have acted differently.",
      ],
      0,
      {
        speakText: "Had I known, I would have acted differently.",
        hint: "Doğru biçim: **Had I known, I would have acted differently.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-8",
      "But for your advice, I would have made a mistake.",
      [
        "But for your advice, I would have made a mistake.",
        "But for your advice, I will have made a mistake.",
        "But your advice, I would made a mistake.",
      ],
      0,
      {
        speakText: "But for your advice, I would have made a mistake.",
        hint: "Doğru biçim: **But for your advice, I would have made a mistake.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-9",
      "Were he to resign, the company would face difficulties.",
      [
        "Were he to resign, the company would face difficulties.",
        "If were he to resign, the company would face difficulties.",
        "Were he resign, the company would face difficulties.",
      ],
      0,
      {
        speakText: "Were he to resign, the company would face difficulties.",
        hint: "Doğru biçim: **Were he to resign, the company would face difficulties.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-10",
      "Should you will need assistance, contact us.",
      [
        "Should you need assistance, contact us.",
        "Should you needed assistance, contact us.",
        "Should you needing assistance, contact us.",
      ],
      0,
      {
        speakText: "Should you need assistance, contact us.",
        hint: "Doğru biçim: **Should you need assistance, contact us.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-11",
      "Notwithstanding of the difficulties, they succeeded.",
      [
        "Notwithstanding the difficulties, they succeeded.",
        "Notwithstanding of difficulties, they succeeded.",
        "Notwithstanding they were difficult, they succeeded.",
      ],
      0,
      {
        speakText: "Notwithstanding the difficulties, they succeeded.",
        hint: "Doğru biçim: **Notwithstanding the difficulties, they succeeded.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-12",
      "Much as I admire him, but I disagree with him.",
      [
        "Much as I admire him, I disagree with him.",
        "Much although I admire him, I disagree with him.",
        "Much as I admire him, but disagree with him.",
      ],
      0,
      {
        speakText: "Much as I admire him, I disagree with him.",
        hint: "Doğru biçim: **Much as I admire him, I disagree with him.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-13",
      "Try as he might, but he couldn't succeed.",
      [
        "Try as he might, he couldn't succeed.",
        "Try as might he, he couldn't succeed.",
        "Although try as he might, he couldn't succeed.",
      ],
      0,
      {
        speakText: "Try as he might, he couldn't succeed.",
        hint: "Doğru biçim: **Try as he might, he couldn't succeed.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-14",
      "However hard he tried, but he failed.",
      [
        "However hard he tried, he failed.",
        "However he tried hard, but he failed.",
        "However hard did he try, he failed.",
      ],
      0,
      {
        speakText: "However hard he tried, he failed.",
        hint: "Doğru biçim: **However hard he tried, he failed.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-15",
      "No matter how carefully you will drive, accidents can happen.",
      [
        "No matter how carefully you drive, accidents can happen.",
        "No matter how carefully you drove, accidents can happen.",
        "No matter how carefully do you drive, accidents can happen.",
      ],
      0,
      {
        speakText: "No matter how carefully you drive, accidents can happen.",
        hint: "Doğru biçim: **No matter how carefully you drive, accidents can happen.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-16",
      "The more I think about it, less I understand.",
      [
        "The more I think about it, the less I understand.",
        "The more I think about it, the least I understand.",
        "More I think about it, less I understand.",
      ],
      0,
      {
        speakText: "The more I think about it, the less I understand.",
        hint: "Doğru biçim: **The more I think about it, the less I understand.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-17",
      "Such was his anger that he could barely speak.",
      [
        "Such was his anger that he could barely speak.",
        "Such his anger was that he could barely speak.",
        "Such did his anger that he could barely speak.",
      ],
      0,
      {
        speakText: "Such was his anger that he could barely speak.",
        hint: "Doğru biçim: **Such was his anger that he could barely speak.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-18",
      "So serious the situation was that everyone panicked.",
      [
        "So serious was the situation that everyone panicked.",
        "So serious did the situation that everyone panicked.",
        "So serious the situation did that everyone panicked.",
      ],
      0,
      {
        speakText: "So serious was the situation that everyone panicked.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-19",
      "Only by working together we can succeed.",
      [
        "Only by working together can we succeed.",
        "Only by working together we can to succeed.",
        "Only by working together do we can succeed.",
      ],
      0,
      {
        speakText: "Only by working together can we succeed.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-20",
      "At no point he admitted his mistake.",
      [
        "At no point did he admit his mistake.",
        "At no point he did admit his mistake.",
        "At no point admitted he his mistake.",
      ],
      0,
      {
        speakText: "At no point did he admit his mistake.",
        hint: "Doğru biçim: **At no point did he admit his mistake.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-21",
      "Little I realized how serious the problem was.",
      [
        "Little did I realize how serious the problem was.",
        "Little I did realize how serious the problem was.",
        "Little realized I how serious the problem was.",
      ],
      0,
      {
        speakText: "Little did I realize how serious the problem was.",
        hint: "Doğru biçim: **Little did I realize how serious the problem was.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-22",
      "Nowhere else you will find such quality.",
      [
        "Nowhere else will you find such quality.",
        "Nowhere else you find such quality.",
        "Nowhere else do you will find such quality.",
      ],
      0,
      {
        speakText: "Nowhere else will you find such quality.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-23",
      "The proposal, which was submitted yesterday, it was rejected.",
      [
        "The proposal, which was submitted yesterday, was rejected.",
        "The proposal, which submitted yesterday, it was rejected.",
        "The proposal which was submitted yesterday was it rejected.",
      ],
      0,
      {
        speakText: "The proposal, which was submitted yesterday, was rejected.",
        hint: "Doğru biçim: **The proposal, which was submitted yesterday, was rejected.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-24",
      "The reason why he left was because he was tired.",
      [
        "The reason he left was that he was tired.",
        "The reason why he left was due to he was tired.",
        "The reason he left because he was tired.",
      ],
      0,
      {
        speakText: "The reason he left was that he was tired.",
        hint: "Doğru biçim: **The reason he left was that he was tired.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-25",
      "Being that he was ill, he stayed home.",
      [
        "Since he was ill, he stayed home.",
        "Being he was ill, he stayed home.",
        "Being that ill, he stayed home.",
      ],
      0,
      {
        speakText: "Since he was ill, he stayed home.",
        hint: "Doğru biçim: **Since he was ill, he stayed home.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-26",
      "Having been warned several times, but he ignored the advice.",
      [
        "Having been warned several times, he ignored the advice.",
        "Having warned several times, he ignored the advice.",
        "Having been warning several times, he ignored the advice.",
      ],
      0,
      {
        speakText: "Having been warned several times, he ignored the advice.",
        hint: "Doğru biçim: **Having been warned several times, he ignored the advice.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-27",
      "The data having analyzed, we reached a conclusion.",
      [
        "Having analyzed the data, we reached a conclusion.",
        "Having been analyze the data, we reached a conclusion.",
        "The data having been analyze, we reached a conclusion.",
      ],
      0,
      {
        speakText: "Having analyzed the data, we reached a conclusion.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-28",
      "Giving the circumstances, the decision was understandable.",
      [
        "Given the circumstances, the decision was understandable.",
        "Giving to the circumstances, the decision was understandable.",
        "Given to the circumstances, the decision was understandable.",
      ],
      0,
      {
        speakText: "Given the circumstances, the decision was understandable.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-29",
      "The documents are believed to have been destroy.",
      [
        "The documents are believed to have been destroyed.",
        "The documents are believed to have destroyed.",
        "The documents are believed being destroyed.",
      ],
      0,
      {
        speakText: "The documents are believed to have been destroyed.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-30",
      "He is thought to have been working here since 2010.",
      [
        "He is thought to have been working here since 2010.",
        "He is thought to be working here since 2010.",
        "He is thought having worked here since 2010.",
      ],
      0,
      {
        speakText: "He is thought to have been working here since 2010.",
        hint: "Doğru biçim: **He is thought to have been working here since 2010.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-31",
      "The company is alleged to have commit fraud.",
      [
        "The company is alleged to have committed fraud.",
        "The company is alleged to commit fraud yesterday.",
        "The company is alleged committing fraud.",
      ],
      0,
      {
        speakText: "The company is alleged to have committed fraud.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-32",
      "The issue requires to be address immediately.",
      [
        "The issue requires addressing immediately.",
        "The issue requires address immediately.",
        "The issue requires to addressing immediately.",
      ],
      0,
      {
        speakText: "The issue requires addressing immediately.",
        hint: "Doğru biçim: **The issue requires addressing immediately.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-33",
      "It is no use to argue with him.",
      [
        "It is no use arguing with him.",
        "It is no use argue with him.",
        "It is no use to arguing with him.",
      ],
      0,
      {
        speakText: "It is no use arguing with him.",
        hint: "Doğru biçim: **It is no use arguing with him.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-34",
      "I would sooner you don't mention it.",
      [
        "I would sooner you didn't mention it.",
        "I would sooner you won't mention it.",
        "I would sooner you not mentioned it.",
      ],
      0,
      {
        speakText: "I would sooner you didn't mention it.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-35",
      "She resented him to interfere in her work.",
      [
        "She resented his interfering in her work.",
        "She resented him interfere in her work.",
        "She resented him interfering in her work.",
      ],
      0,
      {
        speakText: "She resented his interfering in her work.",
        hint: "Doğru biçim: **She resented his interfering in her work.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-36",
      "There is no point to discuss the matter.",
      [
        "There is no point discussing the matter.",
        "There is no point discuss the matter.",
        "There is no point to discussing the matter.",
      ],
      0,
      {
        speakText: "There is no point discussing the matter.",
        hint: "Doğru biçim: **There is no point discussing the matter.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-37",
      "He denied that he had never met her.",
      [
        "He denied that he had ever met her.",
        "He denied that he never had met her.",
        "He denied to have never met her.",
      ],
      0,
      {
        speakText: "He denied that he had ever met her.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-38",
      "Scarcely had the announcement been made than protests began.",
      [
        "Scarcely had the announcement been made when protests began.",
        "Scarcely the announcement had been made when protests began.",
        "Scarcely had the announcement been made then protests began.",
      ],
      0,
      {
        speakText:
          "Scarcely had the announcement been made when protests began.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-39",
      "On no account you must reveal this information.",
      [
        "On no account must you reveal this information.",
        "On no account you reveal this information.",
        "On no account do you must reveal this information.",
      ],
      0,
      {
        speakText: "On no account must you reveal this information.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-40",
      "Only when the results arrived we understood the situation.",
      [
        "Only when the results arrived did we understand the situation.",
        "Only when the results did arrive we understood the situation.",
        "Only when arrived the results we understood the situation.",
      ],
      0,
      {
        speakText:
          "Only when the results arrived did we understand the situation.",
        hint: "Doğru biçim: **Only when the results arrived did we understand the situation.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-41",
      "He speaks as though he knows everything, but he doesn't.",
      [
        "He speaks as though he knew everything, but he doesn't.",
        "He speaks as though he would know everything, but he doesn't.",
        "He speaks as though he has known everything, but he doesn't.",
      ],
      0,
      {
        speakText: "He speaks as though he knew everything, but he doesn't.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-42",
      "She acts as if she owns the place, but she doesn't.",
      [
        "She acts as if she owned the place, but she doesn't.",
        "She acts as if she would own the place, but she doesn't.",
        "She acts as if she had own the place, but she doesn't.",
      ],
      0,
      {
        speakText: "She acts as if she owned the place, but she doesn't.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-43",
      "I would rather he doesn't interfere.",
      [
        "I would rather he didn't interfere.",
        "I would rather he won't interfere.",
        "I would rather he not interferes.",
      ],
      0,
      {
        speakText: "I would rather he didn't interfere.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-44",
      "It is vital that every member attends the meeting.",
      [
        "It is vital that every member attend the meeting.",
        "It is vital that every member attended the meeting.",
        "It is vital that every member attending the meeting.",
      ],
      0,
      {
        speakText: "It is vital that every member attend the meeting.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-45",
      "The judge ordered that the witness is released.",
      [
        "The judge ordered that the witness be released.",
        "The judge ordered that the witness was released.",
        "The judge ordered the witness to released.",
      ],
      0,
      {
        speakText: "The judge ordered that the witness be released.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-46",
      "I would appreciate if you could reply.",
      [
        "I would appreciate it if you could reply.",
        "I would appreciate that you could reply.",
        "I would appreciate you to reply.",
      ],
      0,
      {
        speakText: "I would appreciate it if you could reply.",
        hint: "Doğru biçim: **I would appreciate it if you could reply.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-47",
      "It is worth to mention that the results are preliminary.",
      [
        "It is worth mentioning that the results are preliminary.",
        "It is worth mention that the results are preliminary.",
        "It is worthy mentioning that the results are preliminary.",
      ],
      0,
      {
        speakText: "It is worth mentioning that the results are preliminary.",
        hint: "Doğru biçim: **It is worth mentioning that the results are preliminary.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-48",
      "He is not so much a teacher than a mentor.",
      [
        "He is not so much a teacher as a mentor.",
        "He is not as much a teacher than a mentor.",
        "He is not more a teacher as a mentor.",
      ],
      0,
      {
        speakText: "He is not so much a teacher as a mentor.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c1-49",
      "Far from to solve the problem, he made it worse.",
      [
        "Far from solving the problem, he made it worse.",
        "Far from solve the problem, he made it worse.",
        "Far from solved the problem, he made it worse.",
      ],
      0,
      {
        speakText: "Far from solving the problem, he made it worse.",
        hint: "Doğru biçim: **Far from solving the problem, he made it worse.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c1-50",
      "The sooner we leave, the earliest we will arrive.",
      [
        "The sooner we leave, the earlier we will arrive.",
        "The sooner we leave, the earliest will we arrive.",
        "Sooner we leave, earlier we will arrive.",
      ],
      0,
      {
        speakText: "The sooner we leave, the earlier we will arrive.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
  ],

  C2: (mc) => [
    mc(
      "sr-c2-1",
      "So compelling the evidence was that the jury reached a verdict within hours.",
      [
        "So compelling was the evidence that the jury reached a verdict within hours.",
        "So compelling is the evidence that the jury reached a verdict within hours.",
        "So compelling were the evidence that the jury reached a verdict within hours.",
      ],
      0,
      {
        speakText:
          "So compelling was the evidence that the jury reached a verdict within hours.",
        hint: "**So + sıfat + yardımcı + özne…** devrik vurgu kalıbına dikkat et.",
      },
    ),
    mc(
      "sr-c2-2",
      "Had it not been for your intervention, the deal would collapse.",
      [
        "Had it not been for your intervention, the deal would have collapsed.",
        "If it had not been for your intervention, the deal will collapse.",
        "Had it not been your intervention, the deal would collapse.",
      ],
      0,
      {
        speakText:
          "Had it not been for your intervention, the deal would have collapsed.",
        hint: "Doğru biçim: **Had it not been for your intervention, the deal would have collapsed.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-3",
      "Being that as it may, we cannot ignore the evidence.",
      [
        "Be that as it may, we cannot ignore the evidence.",
        "Being that as it may, we cannot ignore the evidence.",
        "Be it as that may, we cannot ignore the evidence.",
      ],
      0,
      {
        speakText: "Be that as it may, we cannot ignore the evidence.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-4",
      "Comes what may, I will stand by my decision.",
      [
        "Come what may, I will stand by my decision.",
        "Comes what may, I will stand by my decision.",
        "Coming what may, I will stand by my decision.",
      ],
      0,
      {
        speakText: "Come what may, I will stand by my decision.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-5",
      "Far it be from me to question your integrity.",
      [
        "Far be it from me to question your integrity.",
        "Far it be from me to question your integrity.",
        "Far is it from me questioning your integrity.",
      ],
      0,
      {
        speakText: "Far be it from me to question your integrity.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-6",
      "Suffice it say that the negotiations were difficult.",
      [
        "Suffice it to say that the negotiations were difficult.",
        "Suffice to it say that the negotiations were difficult.",
        "Suffices it saying that the negotiations were difficult.",
      ],
      0,
      {
        speakText: "Suffice it to say that the negotiations were difficult.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-c2-7",
      "Being it ever so humble, there is no place like home.",
      [
        "Be it ever so humble, there is no place like home.",
        "Being it ever so humble, there is no place like home.",
        "Be ever so humble it, there is no place like home.",
      ],
      0,
      {
        speakText: "Be it ever so humble, there is no place like home.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-8",
      "The matter is too complex to be resolved it overnight.",
      [
        "The matter is too complex to be resolved overnight.",
        "The matter is so complex to be resolved overnight.",
        "The matter is too complex that it be resolved overnight.",
      ],
      0,
      {
        speakText: "The matter is too complex to be resolved overnight.",
        hint: "Doğru biçim: **The matter is too complex to be resolved overnight.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-9",
      "If were the circumstances otherwise, I might reconsider.",
      [
        "Were the circumstances otherwise, I might reconsider.",
        "Were otherwise the circumstances, I might reconsider.",
        "If were the circumstances otherwise, I might reconsider.",
      ],
      0,
      {
        speakText: "Were the circumstances otherwise, I might reconsider.",
        hint: "Doğru biçim: **Were the circumstances otherwise, I might reconsider.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-10",
      "Had he but listen, the disaster might have been avoided.",
      [
        "Had he but listened, the disaster might have been avoided.",
        "Had he but listen, the disaster might have been avoided.",
        "If he had but listened, the disaster might be avoided.",
      ],
      0,
      {
        speakText: "Had he but listened, the disaster might have been avoided.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-11",
      "Not for one moment did I doubted his intentions.",
      [
        "Not for one moment did I doubt his intentions.",
        "Not for one moment I doubted his intentions.",
        "Not for one moment did I have doubted his intentions.",
      ],
      0,
      {
        speakText: "Not for one moment did I doubt his intentions.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-12",
      "Under no circumstances this information should be disclosed.",
      [
        "Under no circumstances should this information be disclosed.",
        "Under no circumstances this information should be disclosed.",
        "Under no circumstances should be disclosed this information.",
      ],
      0,
      {
        speakText:
          "Under no circumstances should this information be disclosed.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-13",
      "Little did she knew what awaited her.",
      [
        "Little did she know what awaited her.",
        "Little she did know what awaited her.",
        "Little did she known what awaited her.",
      ],
      0,
      {
        speakText: "Little did she know what awaited her.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-14",
      "Only after having reviewed all the evidence the panel reached a decision.",
      [
        "Only after having reviewed all the evidence did the panel reach a decision.",
        "Only after having reviewed all the evidence the panel did reach a decision.",
        "Only after reviewed all the evidence did the panel reach a decision.",
      ],
      0,
      {
        speakText:
          "Only after having reviewed all the evidence did the panel reach a decision.",
        hint: "Doğru biçim: **Only after having reviewed all the evidence did the panel reach a decision.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-15",
      "Not until the final chapter the truth became clear.",
      [
        "Not until the final chapter did the truth become clear.",
        "Not until the final chapter the truth did become clear.",
        "Not until the final chapter became the truth clear.",
      ],
      0,
      {
        speakText: "Not until the final chapter did the truth become clear.",
        hint: "Doğru biçim: **Not until the final chapter did the truth become clear.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-16",
      "No sooner the contract had been signed than the dispute arose.",
      [
        "No sooner had the contract been signed than the dispute arose.",
        "No sooner the contract had been signed than the dispute arose.",
        "No sooner had the contract been signed when the dispute arose.",
      ],
      0,
      {
        speakText:
          "No sooner had the contract been signed than the dispute arose.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-17",
      "Such the magnitude of the crisis was that emergency measures were introduced.",
      [
        "Such was the magnitude of the crisis that emergency measures were introduced.",
        "Such the magnitude of the crisis was that emergency measures were introduced.",
        "Such did the magnitude of the crisis that emergency measures were introduced.",
      ],
      0,
      {
        speakText:
          "Such was the magnitude of the crisis that emergency measures were introduced.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-18",
      "So intricate the mechanism was that even experts struggled to understand it.",
      [
        "So intricate was the mechanism that even experts struggled to understand it.",
        "So intricate the mechanism was that even experts struggled to understand it.",
        "So intricate did the mechanism that even experts struggled to understand it.",
      ],
      0,
      {
        speakText:
          "So intricate was the mechanism that even experts struggled to understand it.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-19",
      "Rarely, if ever, I have encountered such resistance.",
      [
        "Rarely, if ever, have I encountered such resistance.",
        "Rarely, if ever, I have encountered such resistance.",
        "Rarely, if ever, did I have encountered such resistance.",
      ],
      0,
      {
        speakText: "Rarely, if ever, have I encountered such resistance.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-20",
      "At no time the public was informed of the risks.",
      [
        "At no time was the public informed of the risks.",
        "At no time the public was informed of the risks.",
        "At no time did the public was informed of the risks.",
      ],
      0,
      {
        speakText: "At no time was the public informed of the risks.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-21",
      "The proposal, if had it been implemented, would have transformed the industry.",
      [
        "The proposal, had it been implemented, would have transformed the industry.",
        "The proposal, if had been implemented, would have transformed the industry.",
        "The proposal, had it implemented, would transform the industry.",
      ],
      0,
      {
        speakText:
          "The proposal, had it been implemented, would have transformed the industry.",
        hint: "Doğru biçim: **The proposal, had it been implemented, would have transformed the industry.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-22",
      "If were the company to expand overseas, it would need additional funding.",
      [
        "Were the company to expand overseas, it would need additional funding.",
        "Were the company expand overseas, it would need additional funding.",
        "If were the company to expand overseas, it would need additional funding.",
      ],
      0,
      {
        speakText:
          "Were the company to expand overseas, it would need additional funding.",
        hint: "Doğru biçim: **Were the company to expand overseas, it would need additional funding.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-23",
      "If had I been informed earlier, I could have made alternative arrangements.",
      [
        "Had I been informed earlier, I could have made alternative arrangements.",
        "Had I informed earlier, I could have made alternative arrangements.",
        "If had I been informed earlier, I could have made alternative arrangements.",
      ],
      0,
      {
        speakText:
          "Had I been informed earlier, I could have made alternative arrangements.",
        hint: "Doğru biçim: **Had I been informed earlier, I could have made alternative arrangements.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-24",
      "Were it not the fact that he was absent, we would have succeeded.",
      [
        "Were it not for the fact that he was absent, we would have succeeded.",
        "Were it not the fact that he was absent, we would have succeeded.",
        "If were it not for the fact that he was absent, we would have succeeded.",
      ],
      0,
      {
        speakText:
          "Were it not for the fact that he was absent, we would have succeeded.",
        hint: "Doğru biçim: **Were it not for the fact that he was absent, we would have succeeded.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-25",
      "The more carefully is the evidence examined, the less convincing the theory becomes.",
      [
        "The more carefully the evidence is examined, the less convincing the theory becomes.",
        "The more carefully is the evidence examined, the less convincing the theory becomes.",
        "More carefully the evidence is examined, less convincing the theory becomes.",
      ],
      0,
      {
        speakText:
          "The more carefully the evidence is examined, the less convincing the theory becomes.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-26",
      "However the argument may be compelling, it remains unsubstantiated.",
      [
        "However compelling the argument may be, it remains unsubstantiated.",
        "However the argument may be compelling, it remains unsubstantiated.",
        "However compelling may the argument be, it remains unsubstantiated.",
      ],
      0,
      {
        speakText:
          "However compelling the argument may be, it remains unsubstantiated.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-27",
      "Much although I appreciate your concern, I must decline.",
      [
        "Much as I appreciate your concern, I must decline.",
        "Much I appreciate your concern as, I must decline.",
        "Much although I appreciate your concern, I must decline.",
      ],
      0,
      {
        speakText: "Much as I appreciate your concern, I must decline.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-28",
      "Try as might he, he could not persuade the committee.",
      [
        "Try as he might, he could not persuade the committee.",
        "Try as might he, he could not persuade the committee.",
        "Although try as he might, he could not persuade the committee.",
      ],
      0,
      {
        speakText: "Try as he might, he could not persuade the committee.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-29",
      "Whatever may the outcome be, we must remain impartial.",
      [
        "Whatever the outcome may be, we must remain impartial.",
        "Whatever may the outcome be, we must remain impartial.",
        "Whatever the outcome is may, we must remain impartial.",
      ],
      0,
      {
        speakText: "Whatever the outcome may be, we must remain impartial.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-30",
      "Are the consequences what they may, the investigation must continue.",
      [
        "Be the consequences what they may, the investigation must continue.",
        "Are the consequences what they may, the investigation must continue.",
        "Being the consequences what they may, the investigation must continue.",
      ],
      0,
      {
        speakText:
          "Be the consequences what they may, the investigation must continue.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-31",
      "The chairman demanded that the report is rewritten.",
      [
        "The chairman demanded that the report be rewritten.",
        "The chairman demanded that the report is rewritten.",
        "The chairman demanded the report to be rewrite.",
      ],
      0,
      {
        speakText: "The chairman demanded that the report be rewritten.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-32",
      "It is imperative that every precaution is taken.",
      [
        "It is imperative that every precaution be taken.",
        "It is imperative that every precaution is taken.",
        "It is imperative every precaution to be taken.",
      ],
      0,
      {
        speakText: "It is imperative that every precaution be taken.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-33",
      "The lawyer proposed that the witness should be recalled.",
      [
        "The lawyer proposed that the witness should be recalled.",
        "The lawyer proposed that the witness is recalled.",
        "The lawyer proposed the witness recalling.",
      ],
      0,
      {
        speakText: "The lawyer proposed that the witness should be recalled.",
        hint: "Doğru biçim: **The lawyer proposed that the witness should be recalled.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-34",
      "I would sooner you have told me the truth.",
      [
        "I would sooner you had told me the truth.",
        "I would sooner you have told me the truth.",
        "I would sooner you would tell me the truth.",
      ],
      0,
      {
        speakText: "I would sooner you had told me the truth.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-35",
      "It is high time the authorities take decisive action.",
      [
        "It is high time the authorities took decisive action.",
        "It is high time the authorities take decisive action.",
        "It is high time the authorities will take decisive action.",
      ],
      0,
      {
        speakText: "It is high time the authorities took decisive action.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-36",
      "He talks as though he has personally witnessed the event yesterday.",
      [
        "He talks as though he had personally witnessed the event.",
        "He talks as though he has personally witnessed the event yesterday.",
        "He talks as though he would personally witness the event.",
      ],
      0,
      {
        speakText: "He talks as though he had personally witnessed the event.",
        hint: "Doğru biçim: **He talks as though he had personally witnessed the event.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-37",
      "The document is understood to have been leaked deliberately.",
      [
        "The document is understood to have been leaked deliberately.",
        "The document is understood to be leaked deliberately yesterday.",
        "The document is understood having been leaked deliberately.",
      ],
      0,
      {
        speakText:
          "The document is understood to have been leaked deliberately.",
        hint: "Doğru biçim: **The document is understood to have been leaked deliberately.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-38",
      "The minister is reported to be considered resignation.",
      [
        "The minister is reported to have been considering resignation.",
        "The minister is reported to be considered resignation.",
        "The minister is reported having considered resignation.",
      ],
      0,
      {
        speakText:
          "The minister is reported to have been considering resignation.",
        hint: "Doğru biçim: **The minister is reported to have been considering resignation.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-39",
      "The findings are alleged to have manipulated.",
      [
        "The findings are alleged to have been manipulated.",
        "The findings are alleged to have manipulated.",
        "The findings are alleged being manipulated.",
      ],
      0,
      {
        speakText: "The findings are alleged to have been manipulated.",
        hint: "Doğru biçim: **The findings are alleged to have been manipulated.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-40",
      "The negotiations are thought having broken down.",
      [
        "The negotiations are thought to have broken down.",
        "The negotiations are thought to break down yesterday.",
        "The negotiations are thought having broken down.",
      ],
      0,
      {
        speakText: "The negotiations are thought to have broken down.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-c2-41",
      "Having deprived of essential resources, the team struggled to continue.",
      [
        "Having been deprived of essential resources, the team struggled to continue.",
        "Having deprived of essential resources, the team struggled to continue.",
        "Being deprived of essential resources, the team has struggled to continue yesterday.",
      ],
      0,
      {
        speakText:
          "Having been deprived of essential resources, the team struggled to continue.",
        hint: "Doğru biçim: **Having been deprived of essential resources, the team struggled to continue.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-42",
      "The report having thoroughly examined, the committee approved it.",
      [
        "The report having been thoroughly examined, the committee approved it.",
        "The report having thoroughly examined, the committee approved it.",
        "The report being thoroughly examined, the committee has approved it yesterday.",
      ],
      0,
      {
        speakText:
          "The report having been thoroughly examined, the committee approved it.",
        hint: "Doğru biçim: **The report having been thoroughly examined, the committee approved it.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-43",
      "With the deadline to approach, additional staff were recruited.",
      [
        "With the deadline approaching, additional staff were recruited.",
        "With the deadline to approach, additional staff were recruited.",
        "With approaching the deadline, additional staff were recruited.",
      ],
      0,
      {
        speakText:
          "With the deadline approaching, additional staff were recruited.",
        hint: "Doğru biçim: **With the deadline approaching, additional staff were recruited.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-44",
      "The negotiations having conclude, both parties issued a statement.",
      [
        "The negotiations having concluded, both parties issued a statement.",
        "The negotiations having conclude, both parties issued a statement.",
        "The negotiations have concluded, both parties having issued a statement.",
      ],
      0,
      {
        speakText:
          "The negotiations having concluded, both parties issued a statement.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-45",
      "He was the last person having informed of the decision.",
      [
        "He was the last person to have been informed of the decision.",
        "He was the last person having informed of the decision.",
        "He was the last person to have informed of the decision.",
      ],
      0,
      {
        speakText:
          "He was the last person to have been informed of the decision.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-c2-46",
      "There was no further objections, the motion was carried.",
      [
        "There being no further objections, the motion was carried.",
        "There was no further objections, the motion was carried.",
        "There being no further objections, the motion carried by them.",
      ],
      0,
      {
        speakText: "There being no further objections, the motion was carried.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-47",
      "The candidate, far from be inexperienced, had extensive expertise.",
      [
        "The candidate, far from being inexperienced, had extensive expertise.",
        "The candidate, far from be inexperienced, had extensive expertise.",
        "The candidate, far from being inexperienced, having extensive expertise.",
      ],
      0,
      {
        speakText:
          "The candidate, far from being inexperienced, had extensive expertise.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
    mc(
      "sr-c2-48",
      "The policy is unlikely having any significant impact.",
      [
        "The policy is unlikely to have any significant impact.",
        "The policy is unlikely having any significant impact.",
        "The policy unlikely to have any significant impact.",
      ],
      0,
      {
        speakText: "The policy is unlikely to have any significant impact.",
        hint: "Eksik **to** ekle; birçok kalıp **to + yalın fiil** ister.",
      },
    ),
    mc(
      "sr-c2-49",
      "Not that I am object to the proposal, but I question its feasibility.",
      [
        "Not that I object to the proposal, but I question its feasibility.",
        "Not that I am object to the proposal, but I question its feasibility.",
        "Not I object to the proposal, but I question its feasibility.",
      ],
      0,
      {
        speakText:
          "Not that I object to the proposal, but I question its feasibility.",
        hint: "Doğru biçim: **Not that I object to the proposal, but I question its feasibility.** — hatalı bölümü buna göre düzelt.",
      },
    ),
    mc(
      "sr-c2-50",
      "Being that as it may, the decision remains final.",
      [
        "Be that as it may, the decision remains final.",
        "Being that as it may, the decision remains final.",
        "Be it that as may, the decision remains final.",
      ],
      0,
      {
        speakText: "Be that as it may, the decision remains final.",
        hint: "Kelime sırasını ve eksik/fazla öğeleri kontrol et.",
      },
    ),
  ],
});
