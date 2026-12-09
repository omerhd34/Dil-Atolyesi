import { buildMcByLevel, type GameMcFn } from "@/data/games/content/shared";
import type { MultipleChoiceExercise } from "@/data/grammar/types";

function listenVerifyMc(
  mc: GameMcFn,
  id: string,
  options: readonly string[],
  correctIndex: number,
  speakText: string,
  extras?: { hint?: string },
): MultipleChoiceExercise {
  return mc(id, "", options, correctIndex, { speakText, ...extras });
}

export const listeningVerifyByLevel = buildMcByLevel({
  A1: (mc) => [
    listenVerifyMc(
      mc,
      "lv-a1-1",
      [
        "Nisa never drinks warm tea in the morning.",
        "Nisa wakes up early and drinks warm tea every morning.",
        "Nisa drinks cold coffee before going to school.",
        "Nisa only drinks fruit juice on weekend mornings.",
      ],
      1,
      "Nisa wakes up at seven every morning. She goes to the kitchen and makes a cup of warm tea. She loves drinking it before breakfast.",
      {
        hint: "Türkçesi: Nisa her sabah saat yedide uyanır, mutfağa gider ve bir fincan sıcak çay yapar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-2",
      [
        "Ömer never visits the library during the week.",
        "Ömer plays football at the park every Monday.",
        "Ömer goes to the university library on Monday mornings.",
        "Ömer stays in bed all day on Mondays.",
      ],
      2,
      "Today is Monday morning. Ömer takes his bag and walks to the university library. He reads his books there for two hours.",
      {
        hint: "Türkçesi: Bugün Pazartesi sabahı. Ömer çantasını alıp üniversite kütüphanesine yürür ve orada iki saat kitap okur.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-3",
      [
        "Şahin buys cold tea from the shop every afternoon.",
        "Şahin prepared orange juice for his guests yesterday.",
        "Şahin never drinks coffee at the office.",
        "Şahin prepares fresh coffee for his office team every day.",
      ],
      3,
      "Şahin arrives at his office early. He turns on the machine and prepares fresh coffee. His team always enjoys his delicious coffee.",
      {
        hint: "Türkçesi: Şahin ofisine erken varır, makineyi çalıştırıp taze kahve hazırlar. Ekibi her zaman bu kahvenin tadını çıkarır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-4",
      [
        "Vildan reads an interesting story book before going to sleep.",
        "Vildan watches television until midnight every night.",
        "Vildan never reads any books in the evening.",
        "Vildan only reads newspapers on Sunday mornings.",
      ],
      0,
      "It is ten o'clock in the evening. Vildan sits on her bed and opens an interesting story book. She reads ten pages before sleeping.",
      {
        hint: "Türkçesi: Akşam saat onda Vildan yatağına oturur, ilgi çekici bir hikaye kitabı açar ve uyumadan önce on sayfa okur.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-5",
      [
        "The white cat is running fast in the green garden.",
        "The small white cat is sleeping peacefully on the sofa.",
        "The cat does not like sleeping inside the house.",
        "The cat is eating fish in the small kitchen.",
      ],
      1,
      "Look at the living room. Our small white cat is on the blue sofa. It is very tired and sleeping peacefully.",
      {
        hint: "Türkçesi: Oturma odasına bakın. Küçük beyaz kedimiz mavi kanepede, çok yorgun ve huzurlu bir şekilde uyuyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-6",
      [
        "The children are reading quiet books inside the classroom.",
        "The children are sitting at their desks during the lesson.",
        "The children are playing football happily in the school yard.",
        "The children are drawing colorful pictures on white paper.",
      ],
      2,
      "The school bell rings for break time. All the children run outside to the school yard. They are playing football very happily.",
      {
        hint: "Türkçesi: Okul zili tenefüs için çalar. Bütün çocuklar okul bahçesine koşar ve çok mutlu bir şekilde futbol oynarlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-7",
      [
        "My mother is cooking delicious vegetable soup in the kitchen.",
        "My mother is cleaning the living room windows right now.",
        "My mother is shopping for clothes at the big mall.",
        "My mother is sleeping quietly in her warm bedroom.",
      ],
      0,
      "Dinner time is coming soon. My mother is in the kitchen with fresh vegetables. She is cooking delicious soup for our family.",
      {
        hint: "Türkçesi: Akşam yemeği vakti yaklaşıyor. Annem taze sebzelerle mutfakta ve ailemiz için lezzetli çorba pişiriyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-8",
      [
        "The brown dog is sleeping quietly under the wooden table.",
        "The big brown dog is barking loudly at the front door.",
        "The brown dog is swimming fast in the cold river.",
        "The brown dog is eating dry food in the garden.",
      ],
      1,
      "Someone is standing outside our house. Our big brown dog hears a noise. It runs to the front door and barks loudly.",
      {
        hint: "Türkçesi: Evimizin dışında biri duruyor. Büyük kahverengi köpeğimiz bir ses duyar, ön kapıya koşup yüksek sesle havlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-9",
      [
        "We never study foreign languages at our new school.",
        "We only have mathematics lessons on Monday mornings.",
        "We finished all our English courses last summer.",
        "We have English lessons at our school three times a week.",
      ],
      3,
      "I really like learning new languages. We have English lessons on Monday, Wednesday, and Friday. Our teacher is very kind and helpful.",
      {
        hint: "Türkçesi: Yeni diller öğrenmeyi çok seviyorum. Pazartesi, Çarşamba ve Cuma günleri İngilizce dersimiz var.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-10",
      [
        "Please open the large window to let fresh air inside.",
        "Please close the heavy door before you leave the room.",
        "Please turn off all the lights in the living room.",
        "Please clean the dirty glass table right now.",
      ],
      0,
      "The classroom is very warm today. We need some cool breeze inside. Please open the large window to get fresh air.",
      {
        hint: "Türkçesi: Bugün sınıf çok sıcak. İçeriye serin bir esintiye ihtiyacımız var. Lütfen temiz hava için büyük pencereyi açın.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-11",
      [
        "That red car is parked near the busy train station.",
        "That shiny red car outside belongs to my older brother.",
        "My older brother drives a big black bus every day.",
        "That red car is broken and needs a new engine.",
      ],
      1,
      "Look through the window at the street. There is a shiny red car near the tree. It belongs to my older brother.",
      {
        hint: "Türkçesi: Pencereden caddelere bak. Ağacın yanında parlak kırmızı bir araba var. O, abime ait.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-12",
      [
        "The blue pen is hidden inside my heavy school bag.",
        "The blue pen has no ink left to write today.",
        "The blue pen is lying on top of the wooden desk.",
        "The blue pen is on the floor under the chair.",
      ],
      2,
      "I need to write my name on this paper. Where is my blue pen? Oh, I see it lying on top of the wooden desk.",
      {
        hint: "Türkçesi: Bu kağıda adımı yazmalıyım. Mavi kalemim nerede? Ah, tahta masanın üstünde durduğunu görüyorum.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-13",
      [
        "Today is a very cold and rainy winter afternoon.",
        "Today is Sunday and everybody is resting at home.",
        "Today is a bright, sunny, and pleasant Monday morning.",
        "Today is Friday and the weather is dark and stormy.",
      ],
      2,
      "The sky is completely blue without any clouds. The sun is shining warmly on the trees. Today is a bright and pleasant Monday morning.",
      {
        hint: "Türkçesi: Gökyüzü bulutsuz ve tamamen mavi. Güneş ağaçların üzerine sıcakça parlıyor. Bugün parlak ve keyifli bir Pazartesi sabahı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-14",
      [
        "I am very thirsty and want a large glass of cold water.",
        "I am hungry and want to eat a warm cheese sandwich.",
        "I want to drink a cup of hot milk before sleeping.",
        "I want to drink sweet orange juice after my dinner.",
      ],
      0,
      "I just finished running in the park. I feel very hot and thirsty now. I want to drink a large glass of cold water.",
      {
        hint: "Türkçesi: Parkta koşmayı yeni bitirdim. Şimdi kendimi çok sıcak ve susamış hissediyorum. Büyük bir bardak soğuk su içmek istiyorum.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-15",
      [
        "Ömer walks slowly around the quiet neighborhood.",
        "Ömer runs very fast in the park every morning.",
        "Ömer never does any sports outside his house.",
        "Ömer only rides his bicycle on weekend evenings.",
      ],
      1,
      "Ömer loves doing morning exercise. He puts on his sports shoes and goes to the park. He runs very fast around the track.",
      {
        hint: "Türkçesi: Ömer sabah egzersizi yapmayı sever. Spor ayakkabılarını giyer ve parka gider. Pistte çok hızlı koşar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-16",
      [
        "Nisa waters the green plants on her balcony every night.",
        "Nisa does not like having flowers inside her room.",
        "Nisa planted yellow trees in the garden yesterday.",
        "Nisa loves buying colorful flowers from the local market.",
      ],
      3,
      "Nisa visits the local market every Saturday. She stops by the flower shop on the corner. She loves buying colorful flowers for her room.",
      {
        hint: "Türkçesi: Nisa her Cumartesi yerel pazarı ziyaret eder. Kösteki çiçekçiye uğrar. Odası için rengarenk çiçekler almayı sever.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-17",
      [
        "Şahin makes delicious coffee when guests visit his house.",
        "Şahin drinks green herbal tea every single afternoon.",
        "Şahin does not know how to use the coffee machine.",
        "Şahin buys cold drinks from the supermarket for guests.",
      ],
      0,
      "Friends are coming to visit Şahin tonight. He goes to the kitchen with fresh beans. He always makes delicious coffee for his guests.",
      {
        hint: "Türkçesi: Bu gece Şahin'i ziyarete arkadaşlar geliyor. Taze çekirdeklerle mutfağa gider. Misafirlerine her zaman lezzetli kahve yapar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-18",
      [
        "Vildan is writing a long letter on her new computer.",
        "Vildan is sitting quietly and reading an interesting history book.",
        "Vildan is listening to loud pop music with headphones.",
        "Vildan is watching an action movie on television.",
      ],
      1,
      "Vildan loves learning about the past. She is sitting in her comfortable chair right now. She is reading an interesting history book.",
      {
        hint: "Türkçesi: Vildan geçmiş hakkında bilgi edinmeyi sever. Şu an rahat koltuğunda oturuyor. İlginç bir tarih kitabı okuyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-19",
      [
        "The weather is freezing cold and snowy this morning.",
        "The weather is very nice, sunny, and warm outside today.",
        "The weather is dark, cloudy, and windy right now.",
        "The weather is raining heavily all over the city.",
      ],
      1,
      "Let us go out for a walk together. There is no wind and no rain today. The weather is very nice and warm outside.",
      {
        hint: "Türkçesi: Birlikte yürüyüşe çıkalım. Bugün rüzgar ve yağmur yok. Dışarısı hava olarak çok güzel ve ılık.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-20",
      [
        "He asks what time she usually wakes up on weekdays.",
        "He asks what time she eats her dinner every night.",
        "He asks when the morning train arrives at the station.",
        "He asks where they are going to meet tomorrow.",
      ],
      0,
      "School starts at half past eight every weekday. You are always on time for class. What time do you usually wake up?",
      {
        hint: "Türkçesi: Her hafta içi okul sekiz buçukta başlar. Derse her zaman vaktinde gelirsin. Genellikle saat kaçta uyanırsın?",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-21",
      [
        "My father is watching a football match in the living room.",
        "My father is sitting in the study and reading his newspaper.",
        "My father is working late at his office downtown.",
        "My father is sleeping soundly in his quiet bedroom.",
      ],
      1,
      "Every morning after breakfast, my father goes to his study room. He wears his reading glasses and drinks tea. He is reading his daily newspaper now.",
      {
        hint: "Türkçesi: Her sabah kahvaltıdan sonra babam çalışma odasına gider. Okuma gözlüğünü takar ve çay içer. Şimdi günlük gazetesini okuyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-22",
      [
        "The old computer on the table is broken and slow.",
        "The computer screen is completely dark and needs repair.",
        "The black computer on my desk is brand new and fast.",
        "The laptop inside the bag belongs to my younger sister.",
      ],
      2,
      "My parents bought me a gift for school yesterday. It is sitting right here on my desk. This black computer is brand new and very fast.",
      {
        hint: "Türkçesi: Ailem dün bana okul için bir hediye aldı. Tam burada masamda duruyor. Bu siyah bilgisayar yepyeni ve çok hızlı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-23",
      [
        "I have three large dogs living in my backyard.",
        "I have two friendly cats that live inside my home.",
        "I have a small yellow bird inside a metal cage.",
        "I do not have any pets living in my apartment.",
      ],
      1,
      "I love animals very much. One of my pets is black and the other is orange. I have two friendly cats at my home.",
      {
        hint: "Türkçesi: Hayvanları çok seviyorum. Evcil hayvanlarımın biri siyah diğeri turuncu. Evimde iki dost canlısı kedim var.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-24",
      [
        "She thanks him warmly for his kind help with the boxes.",
        "She asks him to carry her heavy bags to the car.",
        "She thanks him for waiting outside in the cold rain.",
        "She invites him to a birthday party at her house.",
      ],
      0,
      "These boxes are very heavy for me to carry alone. You helped me bring them upstairs safely. Thank you very much for your kind help.",
      {
        hint: "Türkçesi: Bu kutuları tek başıma taşımak için çok ağır. Onları güvenle yukarı çıkarmama yardım ettin. Nazik yardımın için çok teşekkür ederim.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-25",
      [
        "This is my large school building in the city center.",
        "This is my grandparents' old farm in the village.",
        "This is my comfortable and quiet house near the park.",
        "This is my uncle's busy office near the train station.",
      ],
      2,
      "Welcome to our street. Look at the white building with the green garden gate. This is my comfortable and quiet house.",
      {
        hint: "Türkçesi: Sokağımıza hoş geldiniz. Yeşil bahçe kapısı olan beyaz binaya bakın. Burası benim konforlu ve sakin evim.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-26",
      [
        "The students are talking loudly in the school corridor.",
        "The students are sitting quietly and listening to the teacher.",
        "The students are packing their bags to go home early.",
        "The students are running around the classroom playing games.",
      ],
      1,
      "The English lesson is starting right now. Everyone opens their books and looks at the board. The students are listening to the teacher carefully.",
      {
        hint: "Türkçesi: İngilizce dersi şimdi başlıyor. Herkes kitaplarını açıp tahtaya bakıyor. Öğrenciler öğretmeni dikkatle dinliyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-27",
      [
        "A small white bird is flying high in the blue sky.",
        "A white bird is sitting quietly on a low tree branch.",
        "A white bird is eating bread crumbs on the grass.",
        "A white bird is sleeping inside a nest on the roof.",
      ],
      0,
      "Look up above the tall trees in the park. There is a small white bird moving its wings. It is flying high in the blue sky.",
      {
        hint: "Türkçesi: Parktaki uzun ağaçların üzerine bakın. Kanatlarını çırpan küçük beyaz bir kuş var. Mavi gökyüzünde yüksekte uçuyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-28",
      [
        "He asks someone to pass him the salt at the table.",
        "He asks his friend to close the open bedroom window.",
        "He asks for help to carry a heavy box to the car.",
        "He asks his sister to turn off the loud television.",
      ],
      2,
      "I need to put this big box into my car. It is full of books and very heavy. Can you help me carry this heavy box?",
      {
        hint: "Türkçesi: Bu büyük kutuyu arabama koymam gerekiyor. Kitaplarla dolu ve çok ağır. Bu ağır kutuyu taşımama yardım edebilir misin?",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-29",
      [
        "She is wearing a beautiful green dress for the party today.",
        "She is wearing a warm blue coat and black winter boots.",
        "She is wearing a red sweater and blue jeans at school.",
        "She is wearing a long yellow scarf around her neck.",
      ],
      0,
      "Today is my cousin's birthday celebration. My sister wants to look very nice. She is wearing a beautiful green dress today.",
      {
        hint: "Türkçesi: Bugün kuzenimin doğum günü kutlaması. Kız kardeşim çok güzel görünmek istiyor. Bugün güzel bir yeşil elbise giyiyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-30",
      [
        "He plays tennis at the indoor sports club on Mondays.",
        "He plays basketball with his close friends every Sunday.",
        "He plays football alone in the garden every afternoon.",
        "He plays table tennis inside his garage on Fridays.",
      ],
      1,
      "He loves team sports very much. Every Sunday afternoon, he goes to the court near his house. He plays basketball with his close friends.",
      {
        hint: "Türkçesi: Takım sporlarını çok sever. Her Pazar öğleden sonra evinin yakınındaki sahaya gider. Yakın arkadaşlarıyla basketbol oynar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-31",
      [
        "We are going to visit our grandparents in their village tomorrow.",
        "We are going to travel to another country next month.",
        "We are going to move into a new apartment next week.",
        "We are going to stay at home and clean the house tomorrow.",
      ],
      0,
      "Our grandparents live in a quiet village outside the city. We miss them very much. We are going to visit our grandparents tomorrow.",
      {
        hint: "Türkçesi: Büyük anne ve babamız şehrin dışındaki sakin bir köyde yaşıyor. Onları çok özledik. Yarın büyük ailemizi ziyarete gideceğiz.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-32",
      [
        "The little girl is painting a big house on white paper.",
        "The little girl is drawing a cute picture of a cat.",
        "The little girl is writing new words in her notebook.",
        "The little girl is playing with dolls on the carpet.",
      ],
      1,
      "The little girl has colored pencils on her table. She loves animals very much. She is drawing a cute picture of a cat.",
      {
        hint: "Türkçesi: Küçük kızın masasında renkli kalemler var. Hayvanları çok seviyor. Sevimli bir kedi resmi çiziyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-33",
      [
        "My brother likes eating fresh fruit after every meal.",
        "My brother likes eating chocolate ice cream before dinner.",
        "My brother hates eating apples, bananas, and oranges.",
        "My brother only eats sweet cakes in the afternoon.",
      ],
      0,
      "My brother cares about healthy food. After lunch and dinner, he always washes apples or bananas. He likes eating fresh fruit after every meal.",
      {
        hint: "Türkçesi: Erkek kardeşim sağlıklı beslenmeye önem verir. Öğle ve akşam yemeklerinden sonra hep elma veya muz yıkar. Her öğünden sonra taze meyve yemeyi sever.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-34",
      [
        "The teacher cleans the classroom board with a wet cloth.",
        "The teacher reads a story book to the young children.",
        "The teacher writes new English sentences on the white board.",
        "The teacher checks homework papers at her wooden desk.",
      ],
      2,
      "We are learning new words in class today. The teacher takes a black marker in her hand. She writes new English sentences on the white board.",
      {
        hint: "Türkçesi: Bugün sınıfta yeni kelimeler öğreniyoruz. Öğretmen eline siyah bir tahta kalemi alır. Beyaz tahtaya yeni İngilizce cümleler yazar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-35",
      [
        "Large birds fly south together when winter weather comes.",
        "Small birds sing sweet songs in the garden trees every morning.",
        "Birds build small nests under the roof of our house.",
        "Birds look for small insects in the tall green grass.",
      ],
      1,
      "When I open my window in the morning, I hear lovely sounds. Many small birds sit on the branches outside. They sing sweet songs in the garden trees.",
      {
        hint: "Türkçesi: Sabah pencereyi açtığımda hoş sesler duyuyorum. Dışarıdaki dallarda birçok küçük kuş oturuyor. Bahçe ağaçlarında tatlı şarkılar söylüyorlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-36",
      [
        "I clean my teeth twice every single day with a toothbrush.",
        "I wash my face with cold water only in the evening.",
        "I take a long warm shower every morning before school.",
        "I brush my hair in front of the bathroom mirror.",
      ],
      0,
      "Keeping my teeth healthy is very important to me. I brush them after breakfast and before going to bed. I clean my teeth twice every single day.",
      {
        hint: "Türkçesi: Dişlerimin sağlıklı kalması benim için çok önemlidir. Onları kahvaltıdan sonra ve yatmadan önce fırçalarım. Dişlerimi her gün iki kez temizlerim.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-37",
      [
        "The old man is sitting quietly on a green wooden bench.",
        "The old man is reading a book under a big oak tree.",
        "The old man is feeding bread to white birds near the lake.",
        "The old man is walking slowly along the sunny park path.",
      ],
      3,
      "The park is very peaceful this afternoon. An old man with a wooden stick is enjoying the fresh air. He is walking slowly along the park path.",
      {
        hint: "Türkçesi: Bu öğleden sonra park çok huzurlu. Ahşap bastonlu yaşlı bir adam temiz havanın tadını çıkarıyor. Park yolunda yavaşça yürüyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-38",
      [
        "She baked a sweet apple pie in her kitchen yesterday.",
        "She ordered hot pizza from the restaurant for dinner.",
        "She bought a delicious chocolate cake for the birthday party.",
        "She ate a small piece of lemon cake this morning.",
      ],
      2,
      "Today is a special day for our family. My sister went to the bakery downtown this morning. She bought a delicious chocolate cake for the party.",
      {
        hint: "Türkçesi: Bugün ailemiz için özel bir gün. Kız kardeşim bu sabah şehir merkezindeki fırına gitti. Parti için lezzetli bir çikolatalı kek aldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-39",
      [
        "We live in a large and peaceful apartment on the third floor.",
        "We live in a small wooden house right next to the beach.",
        "We live in a noisy building in the center of the city.",
        "We live on a quiet farm far away from any town.",
      ],
      0,
      "Our home has three bedrooms and a big sunny balcony. There is no traffic noise on our street. We live in a large and peaceful apartment.",
      {
        hint: "Türkçesi: Evimizin üç yatak odası ve büyük güneşli bir balkonu var. Sokağımızda trafik gürültüsü yok. Geniş ve huzurlu bir apartmanda yaşıyoruz.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-40",
      [
        "The bright yellow sun shines warmly in the clear blue sky.",
        "The sun goes down behind the high mountains in the evening.",
        "Dark grey clouds cover the sun during the winter storm.",
        "The moon and stars shine brightly in the dark night sky.",
      ],
      0,
      "There is not a single cloud above us today. Everything outside looks bright and colorful. The bright sun shines warmly in the clear sky.",
      {
        hint: "Türkçesi: Bugün üzerimizde tek bir bulut bile yok. Dışarıdaki her şey parlak ve renkli görünüyor. Parlak güneş açık gökyüzünde sıcakça parlıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-41",
      [
        "He holds a silver key ring with five house keys.",
        "He carries a small blue notebook in his school backpack.",
        "He wears a brown leather watch on his left wrist.",
        "He keeps a black leather wallet inside his jacket pocket.",
      ],
      3,
      "He needs to pay for his coffee at the counter. He puts his hand into his jacket pocket. He has a black leather wallet with money inside.",
      {
        hint: "Türkçesi: Kasada kahvesinin parasını ödemesi gerekiyor. Elini ceketinin cebine sokar. İçinde para olan siyah deri bir cüzdanı var.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-42",
      [
        "They are playing electric guitars loudly in the garage.",
        "They are listening to soft, relaxing music in their room.",
        "They are singing happy songs at the school music concert.",
        "They are practicing piano lessons with their music teacher.",
      ],
      1,
      "The two brothers are resting after finishing their homework. They turn on the radio on their shelf. They are listening to soft music in their room.",
      {
        hint: "Türkçesi: İki kardeş ödevlerini bitirdikten sonra dinleniyor. Raftaki radyoyu açarlar. Odalarında yumuşak müzik dinliyorlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-43",
      [
        "She asks for a piece of clean white paper to write a note.",
        "She asks for a sharp red pencil to draw a flower.",
        "She asks for her blue mathematics notebook from the desk.",
        "She asks for a small rubber eraser to fix her mistake.",
      ],
      0,
      "I want to write down my phone number for you. My notebook is inside my bag right now. Please give me a piece of clean white paper.",
      {
        hint: "Türkçesi: Sana telefon numaramı yazmak istiyorum. Defterim şu an çantamın içinde. Lütfen bana temiz bir beyaz kağıt parçası ver.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-44",
      [
        "My sister is washing dirty dishes in the kitchen sink.",
        "My sister is cleaning her bedroom floor with a broom today.",
        "My sister is ironing her white school shirts in the hall.",
        "My sister is watering the green plants in the living room.",
      ],
      1,
      "Saturday is cleaning day at our house. My sister wants her room to look very tidy. She is cleaning her bedroom floor right now.",
      {
        hint: "Türkçesi: Cumartesi günleri evimizde temizlik günüdür. Kız kardeşim odasının çok düzenli görünmesini istiyor. Şu an yatak odasının zeminini temizliyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-45",
      [
        "The morning train to Ankara leaves from platform three.",
        "The evening bus to Izmir arrives at gate number five.",
        "The train ticket to Ankara is very expensive today.",
        "The fast train is delayed because of snow on the tracks.",
      ],
      0,
      "Passengers for Ankara, please listen carefully. Please take your bags and walk to the right side. The train to Ankara leaves from platform three.",
      {
        hint: "Türkçesi: Ankara yolcuları, lütfen dikkatlice dinleyin. Lütfen çantalarınızı alıp sağ tarafa yürüyün. Ankara treni 3 numaralı perondan kalkıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-46",
      [
        "I enjoy watching scary movies late at night alone.",
        "I enjoy playing video games with my cousins on weekends.",
        "I enjoy reading exciting adventure books in my free time.",
        "I enjoy swimming in the sea during summer holidays.",
      ],
      2,
      "When I finish my school homework, I like to relax on the sofa. I always choose stories about travel and discovery. I like reading adventure books in my free time.",
      {
        hint: "Türkçesi: Okul ödevimi bitirdiğimde kanepede dinlenmeyi severim. Her zaman seyahat ve keşif hikayelerini seçerim. Boş zamanlarımda macera kitapları okumayı severim.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-47",
      [
        "The student forgets to bring his homework to class today.",
        "The student sleeps at his desk during the history lesson.",
        "The student asks many questions because he does not understand.",
        "The smart student answers all the teacher's questions correctly.",
      ],
      3,
      "Ali studies his lessons every evening at home. Today the teacher asks the class five difficult questions. The smart student answers all questions correctly.",
      {
        hint: "Türkçesi: Ali evde her akşam ders çalışır. Bugün öğretmen sınıfa beş zor soru soruyor. Akıllı öğrenci bütün soruları doğru yanıtlıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-48",
      [
        "Our family usually eats dinner together at seven o'clock.",
        "Our family usually eats breakfast at nine in the morning.",
        "Our family eats lunch at a restaurant every single day.",
        "Our family never eats dinner before ten o'clock at night.",
      ],
      0,
      "My father comes home from work at half past six. We set the plates and spoons on the dining table. We usually eat our delicious dinner at seven.",
      {
        hint: "Türkçesi: Babam işten altı buçukta eve gelir. Yemek masasına tabakları ve kaşıkları kurarız. Genellikle lezzetli akşam yemeğimizi saat yedi de yeriz.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-49",
      [
        "The red roses in the garden need water every morning.",
        "The green trees lose all their leaves in autumn.",
        "The small white flowers grow near the garden wall.",
        "The bright yellow flower in the vase smells very sweet.",
      ],
      3,
      "Look at the glass vase on the kitchen table. My mother put a fresh garden flower inside it. The yellow flower smells very sweet and nice.",
      {
        hint: "Türkçesi: Mutfak masasındaki cam vazoya bakın. Annem içine taze bir bahçe çiçeği koydu. Sarı çiçek çok tatlı ve güzel kokuyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a1-50",
      [
        "She wishes him a good night and sweet dreams before bed.",
        "She wishes him a good morning and a great day at school.",
        "She says goodbye to her friends at the bus stop.",
        "She welcomes her guests at the front door of her house.",
      ],
      0,
      "It is late at night and time to turn off the lights. Everyone is going to their bedrooms now. Good night, sleep well and sweet dreams to you.",
      {
        hint: "Türkçesi: Gece geç saat oldu ve ışıkları kapatma vakti. Herkes şimdi yatak odalarına gidiyor. İyi geceler, iyi uykular ve tatlı rüyalar dilerim.",
      },
    ),
  ],
  A2: (mc) => [
    listenVerifyMc(
      mc,
      "lv-a2-1",
      [
        "We are planning to go to the cinema to watch a film tonight.",
        "We went to the theater to see a play yesterday afternoon.",
        "We decided to stay at home and cook dinner tonight.",
        "We canceled our cinema tickets because of bad weather.",
      ],
      0,
      "A new comedy movie starts at the city cinema today. My friends and I already bought our tickets online. We are planning to visit the cinema this evening.",
      {
        hint: "Türkçesi: Bugün şehir sinemasında yeni bir komedi filmi başlıyor. Arkadaşlarım ve ben biletlerimizi internetten çoktan aldık. Bu akşam sinemaya gitmeyi planlıyoruz.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-2",
      [
        "They are planning a winter skiing trip in the mountains next month.",
        "They traveled to a wonderful coastal town for their holiday last week.",
        "They stayed at home and painted their house during the holiday.",
        "They missed their flight and could not go on vacation last week.",
      ],
      1,
      "We worked very hard during the whole spring season. Finally, we took a break and packed our suitcases. We traveled to a wonderful holiday destination last week.",
      {
        hint: "Türkçesi: Tüm ilk sezon boyunca çok çalıştık. Sonunda mola verip valizlerimizi topladık. Geçen hafta harika bir tatil beldesine seyahat ettik.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-3",
      [
        "I forgot my umbrella at home and got completely wet in the rain.",
        "I wore my sunglasses because the afternoon sun was very bright.",
        "I took my large umbrella because dark clouds brought heavy rain.",
        "I bought a new blue umbrella from the shop near the station.",
      ],
      2,
      "When I looked outside the window this morning, the sky was very dark. Weather news warned about storms in the afternoon. I took my large umbrella because it started raining heavily.",
      {
        hint: "Türkçesi: Bu sabah pencereden dışarı baktığımda hava çok karanlıktı. Hava durumu haberleri öğleden sonra fırtına uyarısı yapmıştı. Şiddetli yağmur başladığı için büyük şemsiyemi aldım.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-4",
      [
        "Ömer sold his old car and started riding a bicycle to work.",
        "Ömer rented a small white car for his weekend trip to Izmir.",
        "Ömer took his broken car to the mechanic yesterday morning.",
        "Ömer bought a brand new car toward the end of last year.",
      ],
      3,
      "Ömer saved his money for two years to upgrade his vehicle. He visited several car dealerships in December. Finally, he purchased a brand new car toward the end of last year.",
      {
        hint: "Türkçesi: Ömer aracını yenilemek için iki yıl parasını biriktirdi. Aralık ayında birkaç araba bayisini ziyaret etti. Sonunda geçen yılın sonlarına doğru yepyeni bir araba satın aldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-5",
      [
        "Nisa drinks two cups of strong coffee before leaving her bed.",
        "Nisa goes for a brisk morning walk before drinking her coffee.",
        "Nisa stopped walking in the park because of cold winter weather.",
        "Nisa prefers drinking hot herbal tea instead of morning coffee.",
      ],
      1,
      "Nisa likes starting her day with fresh air and exercise. She puts on her sneakers at seven every morning. She goes for a long morning walk before drinking her coffee.",
      {
        hint: "Türkçesi: Nisa güne temiz hava ve egzersizle başlamayı sever. Her sabah saat yedi de spor ayakkabılarını giyer. Kahvesini içmeden önce uzun bir sabah yürüyüşüne çıkar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-6",
      [
        "Şahin is traveling alone to visit his grandparents this weekend.",
        "Şahin invited his office colleagues to a business lunch yesterday.",
        "Şahin has to stay late at the office and work alone tonight.",
        "Şahin arranged to meet his close friends at a cafe tonight.",
      ],
      3,
      "Şahin has been very busy with work all week long. Tonight he wants to relax and have a good chat. He arranged a meeting with his close friends at a cafe tonight.",
      {
        hint: "Türkçesi: Şahin bütün hafta işlerle çok meşguldü. Bu gece dinlenmek ve iyi bir sohbet etmek istiyor. Bu akşam yakın arkadaşlarıyla bir kafede buluşmak üzere sözleşti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-7",
      [
        "Vildan dreams of traveling around Spain during her summer holiday.",
        "Vildan lived in Madrid for three years when she was a student.",
        "Vildan speaks fluent Spanish with her neighbors every single day.",
        "Vildan canceled her trip to Spain and decided to visit Italy.",
      ],
      0,
      "Vildan loves Spanish culture, music, and historical architecture. She is saving money and learning basic Spanish phrases. She wants to spend her summer holiday traveling around Spain.",
      {
        hint: "Türkçesi: Vildan İspanyol kültürünü, müziğini ve tarihi mimarisini sever. Para biriktiriyor ve temel İspanyolca kalıpları öğreniyor. Yaz tatilini İspanya'yı gezerek geçirmek istiyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-8",
      [
        "We rented a boring documentary film over the last weekend.",
        "We watched an exciting adventure movie together last night.",
        "We went to a live music concert downtown yesterday evening.",
        "We fell asleep early because we were tired from work last night.",
      ],
      1,
      "Last night we stayed at home and made fresh popcorn. We chose a famous adventure film on television. We watched an exceptionally thrilling movie together last night.",
      {
        hint: "Türkçesi: Dün gece evde kaldık ve taze mısır patlattık. Televizyonda ünlü bir macera filmi seçtik. Dün gece birlikte olağanüstü heyecanlı bir film izledik.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-9",
      [
        "He lost his house keys somewhere in the park yesterday.",
        "He locked himself outside because he forgot his keys inside.",
        "He politely asks someone to hand him the front door key.",
        "He went to the shop to make a spare copy of his car key.",
      ],
      2,
      "I am holding two heavy grocery bags in my hands right now. I cannot reach inside my coat pocket. Could you please hand me the front door key?",
      {
        hint: "Türkçesi: Şu an ellerimde iki ağır market poşeti tutuyorum. Kabanımın cebine ulaşamıyorum. Lütfen ön kapı anahtarını bana uzatabilir misin?",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-10",
      [
        "This new cotton shirt feels a little too large for his shoulders.",
        "This blue shirt is much too tight around his neck and chest.",
        "He wants to buy a larger size of this white cotton shirt.",
        "His favorite shirt shrank after washing it in hot water.",
      ],
      0,
      "I tried on this blue cotton shirt in the fitting room. The color looks great, but the sleeves are very long. This casual shirt feels a bit too large for me.",
      {
        hint: "Türkçesi: Bu mavi pamuklu gömleği kabinde denedim. Rengi harika görünüyor ama kolları çok uzun. Bu günlük gömlek bana biraz fazla büyük geldi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-11",
      [
        "I woke up very early this morning without using an alarm.",
        "I must set my alarm clock to wake up early tomorrow morning.",
        "I slept until noon yesterday because it was Sunday morning.",
        "I forgot to set my alarm and arrived late for my meeting.",
      ],
      1,
      "I have an important train to catch at seven tomorrow morning. I do not want to oversleep and miss it. I must set my alarm clock to wake up early tomorrow.",
      {
        hint: "Türkçesi: Yarın sabah yedi de yakalamam gereken önemli bir trenim var. Uyuyakalıp onu kaçırmak istemiyorum. Yarın erken uyanmak için alarm saatimi kurmalıyım.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-12",
      [
        "He recommends an Italian restaurant that serves great pasta.",
        "They cooked a traditional Turkish meal at home yesterday.",
        "They decided not to eat out because restaurants are too expensive.",
        "He asks which restaurant she prefers for eating dinner tonight.",
      ],
      3,
      "There are many nice places to eat on this street. We can try seafood, Italian pasta, or traditional kebabs. Which restaurant would you like to eat at tonight?",
      {
        hint: "Türkçesi: Bu sokakta yemek yenecek birçok güzel yer var. Deniz mahsulleri, İtalyan makarnası veya geleneksel kebaplar deneyebiliriz. Bu akşam hangi restoranda yemek yemek istersin?",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-13",
      [
        "Ömer went to bed at nine o'clock because he felt very sleepy.",
        "Ömer stayed up late last night studying hard for his exams.",
        "Ömer watched football matches until midnight yesterday evening.",
        "Ömer finished all his school exams two weeks ago.",
      ],
      1,
      "Ömer has a very difficult mathematics exam this morning. He drank two cups of tea to stay awake. He spent the entire night studying hard for his exams.",
      {
        hint: "Türkçesi: Ömer'in bu sabah çok zor bir matematik sınavı var. Uyanık kalabilmek için iki fincan çay içti. Bütün geceyi sınavlarına çok çalışarak geçirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-14",
      [
        "Nisa visited the local market to buy fresh seasonal fruit.",
        "Nisa ordered groceries online because the market was closed.",
        "Nisa forgot to buy apples and oranges at the supermarket.",
        "Nisa bought fresh bread and milk from the corner bakery.",
      ],
      0,
      "Nisa wanted to make a healthy fruit salad for lunch. She walked to the neighborhood market this morning. She stopped there to buy fresh seasonal fruit.",
      {
        hint: "Türkçesi: Nisa öğle yemeği için sağlıklı bir meyve salatası yapmak istedi. Bu sabah mahalle pazarına yürüdü. Taze mevsim meyveleri almak için orada durdu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-15",
      [
        "Şahin started teaching English at a high school last year.",
        "Şahin practiced speaking French with tourists in Istanbul.",
        "Şahin joined a language course to learn German last month.",
        "Şahin bought a dictionary to translate Spanish books.",
      ],
      2,
      "Şahin plans to work for an international company next year. He wants to improve his foreign language skills. He enrolled in a language school to learn German last month.",
      {
        hint: "Türkçesi: Şahin gelecek yıl uluslararası bir şirkette çalışmayı planlıyor. Yabancı dil becerilerini geliştirmek istiyor. Geçen ay Almanca öğrenmek için bir dil okuluna kaydoldu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-16",
      [
        "Vildan found her missing dog sleeping under a park bench.",
        "Vildan adopted two white kittens from the animal shelter.",
        "Vildan took her sick cat to the animal hospital yesterday.",
        "Vildan felt very worried when her cat got lost in the garden.",
      ],
      3,
      "Vildan left the back door open for a few minutes yesterday. Her little cat ran outside among the tall bushes. She panicked when her cat got lost in the garden.",
      {
        hint: "Türkçesi: Vildan dün arka kapıyı birkaç dakikalığına açık bıraktı. Küçük kedisi uzun çalılıkların arasına doğru dışarı koştu. Kedisi bahçede kaybolunca çok endişelendi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-17",
      [
        "We spent our weekend camping in tents high up in the mountains.",
        "We stayed at a luxury five-star hotel near the sandy beach.",
        "We spent Sunday afternoon walking around the shopping mall.",
        "We canceled our mountain trip because of heavy snowfall.",
      ],
      0,
      "We packed our sleeping bags, flashlights, and warm clothes on Friday. We drove out of the noisy city into nature. We spent our entire weekend camping in the mountains.",
      {
        hint: "Türkçesi: Cuma günü tulumlarımızı, fenerlerimizi ve kalın giysilerimizi hazırladık. Gürültülü şehirden çıkıp doğaya doğru sürdük. Bütün hafta sonumuzu dağlarda kamp yaparak geçirdik.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-18",
      [
        "I forgot to take my jacket and caught a bad cold yesterday.",
        "I wore my thick winter coat because the weather outside was freezing.",
        "I wore a light cotton t-shirt because the sun was very hot.",
        "I left my winter coat on the bus on my way home.",
      ],
      1,
      "The temperature dropped below zero degrees this morning. There was ice on all the cars in the street. I put on my thick winter coat because it was freezing.",
      {
        hint: "Türkçesi: Bu sabah sıcaklık sıfır derecenin altına düştü. Sokaktaki tüm arabaların üzerinde buz vardı. Dondurucu soğuk olduğu için kalın kışlığımı giydim.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-19",
      [
        "Ömer arrived early at the station and caught the fast train.",
        "Ömer decided to drive his car instead of taking the train.",
        "Ömer bought a first-class train ticket for his business trip.",
        "Ömer felt disappointed because he missed his morning commuter train.",
      ],
      3,
      "Traffic on the way to the station was terrible today. Ömer ran to the platform, but the doors were already closing. He felt miserable after missing his morning train.",
      {
        hint: "Türkçesi: Bugün istasyona giden yolda trafik berbattı. Ömer perona koştu ama kapılar çoktan kapanıyordu. Sabah banliyö trenini kaçırdıktan sonra kendini çok kötü hissetti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-20",
      [
        "Nisa has to work overtime at the office this Saturday.",
        "Nisa is planning to meet her old school friends this weekend.",
        "Nisa is flying to Ankara to visit her aunt this weekend.",
        "Nisa plans to stay home and read books all weekend.",
      ],
      1,
      "Nisa has not seen her high school classmates for six months. They decided to have brunch together on Sunday. She is planning to catch up with her friends this weekend.",
      {
        hint: "Türkçesi: Nisa lise arkadaşlarını altı aydır görmemişti. Pazar günü birlikte brunch yapmaya karar verdiler. Bu hafta sonu arkadaşlarıyla hasret gidermeyi planlıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-21",
      [
        "Şahin finished moving into his new apartment last month.",
        "Şahin is still looking for a larger house near his office.",
        "Şahin decided to stay in his old house for another year.",
        "Şahin helped his brother move furniture to a new flat.",
      ],
      0,
      "Şahin packed all his books and clothes into cardboard boxes. A moving truck carried his furniture across town. He completed moving into his new house last month.",
      {
        hint: "Türkçesi: Şahin tüm kitaplarını ve kıyafetlerini karton kutulara doldurdu. Bir nakliye kamyonu mobilyalarını şehrin diğer ucuna taşıdı. Geçen ay yeni evine taşınma işlemini tamamladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-22",
      [
        "Vildan already speaks fluent Italian and French.",
        "Vildan traveled to Rome last summer to study art history.",
        "Vildan is thinking about joining a beginner's Italian class.",
        "Vildan stopped going to her evening language classes.",
      ],
      2,
      "Vildan loves Italian movies and classical opera music. She wants to understand the lyrics and dialogues better. She is considering signing up for an Italian course.",
      {
        hint: "Türkçesi: Vildan İtalyan filmlerini ve klasik opera müziklerini sever. Şarkı sözlerini ve diyalogları daha iyi anlamak istiyor. Bir İtalyan kursuna kaydolmayı düşünüyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-23",
      [
        "Drivers faced heavy traffic jams on the main road yesterday afternoon.",
        "The city highways were completely empty yesterday afternoon.",
        "Public buses arrived on time because there was no traffic.",
        "A snowstorm closed all the bridges across the city yesterday.",
      ],
      0,
      "There was a minor accident near the bridge at five o'clock. Hundreds of cars waited in a long line for an hour. Drivers experienced severe traffic delays yesterday afternoon.",
      {
        hint: "Türkçesi: Saat beş sularında köprünün yakınında küçük bir kaza oldu. Yüzlerce araba bir saat boyunca uzun bir kuyrukta bekledi. Sürücüler dün öğleden sonra ciddi trafik gecikmeleri yaşadı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-24",
      [
        "He asks her to return the book he lent her last month.",
        "He tells her that the book she is reading is very boring.",
        "He wants to buy a copy of that novel from the bookstore.",
        "He asks if she can lend him the novel after she finishes reading it.",
      ],
      3,
      "You have been reading that detective novel for three days. The story looks really exciting and mysterious. Could you lend me this book after you finish reading it?",
      {
        hint: "Türkçesi: Üç gündür o polisiye romanı okuyorsun. Hikaye gerçekten heyecan verici ve gizemli görünüyor. Okumayı bitirdikten sonra bu kitabı bana ödünç verebilir misin?",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-25",
      [
        "Ömer drinks bitter black coffee without any sugar or milk.",
        "Ömer never drinks coffee because he prefers green tea.",
        "Ömer always prefers drinking his Turkish coffee with sugar.",
        "Ömer ordered two cups of hot chocolate at the cafe.",
      ],
      2,
      "When we go to a cafe, Ömer always orders traditional coffee. He does not like the bitter taste of plain coffee. He prefers drinking his Turkish coffee with sugar.",
      {
        hint: "Türkçesi: Bir kafeye gittiğimizde Ömer hep geleneksel kahve sipariş eder. Sade kahvenin acı tadını sevmez. Türk kahvesini şekerli içmeyi tercih eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-26",
      [
        "She forgot her passport on the kitchen table before her flight.",
        "She carefully packed her suitcase before leaving for the airport.",
        "She arrived at the airport too late and missed her plane.",
        "She unpacked her bags after returning from her vacation.",
      ],
      1,
      "Her flight to London leaves early tomorrow morning. She put her clothes, shoes, and travel documents inside her bag. She packed her suitcase before heading to the airport.",
      {
        hint: "Türkçesi: Londra'ya olan uçuşu yarın sabah erken saatlerde kalkıyor. Kıyafetlerini, ayakkabılarını ve seyahat belgelerini çantasına koydu. Havalimanına gitmeden önce valizini hazırladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-27",
      [
        "We spent the whole afternoon shopping at the modern mall.",
        "We walked through the botanical garden to see rare plants.",
        "We visited the ancient historical museum in the city center.",
        "We took a boat trip across the river to see the castle.",
      ],
      2,
      "Our tour guide took us to the oldest building in the square. Inside, we saw ancient coins, statues, and old maps. We visited the historical museum in the city center.",
      {
        hint: "Türkçesi: Tur rehberimiz bizi meydandaki en eski binaya götürdü. İçeride antik paralar, heykeller ve eski haritalar gördük. Şehir merkezindeki tarih müzesini ziyaret ettik.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-28",
      [
        "He bought a brand new mountain bike from the sports shop.",
        "He fixed his broken bicycle chain inside the garage yesterday.",
        "He rode his bicycle to school in the heavy rain this morning.",
        "He lent his blue bicycle to his younger cousin for the week.",
      ],
      1,
      "The chain came off his bicycle while he was riding in the park. He took his tools and oil into the garage. He repaired his broken bicycle chain yesterday afternoon.",
      {
        hint: "Türkçesi: Parkta sürerken bisikletinin zinciri çıktı. Aletlerini ve yağını alıp garaja gitti. Dün öğleden sonra kırılan bisiklet zincirini tamir etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-29",
      [
        "They forgot their best friend's birthday yesterday evening.",
        "They went to a quiet restaurant to celebrate graduation.",
        "They bought a book as a gift for their English teacher.",
        "They planned a surprise birthday party for their classmate.",
      ],
      3,
      "Yesterday was Ayse's twentieth birthday. Her classmates decorated the room with balloons and bought a cake. They organized a surprise birthday party for her.",
      {
        hint: "Türkçesi: Dün Ayşe'nin yirminci doğum günüydü. Sınıf arkadaşları oditoryumu balonlarla süsleyip pasta aldı. Onun için sürpriz bir doğum günü partisi organize ettiler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-30",
      [
        "She practices playing the piano for two hours every day.",
        "She plays the violin in the school orchestra on Fridays.",
        "She sold her old piano because she had no time to play.",
        "She listens to classical piano music while studying.",
      ],
      0,
      "She wants to become a professional musician in the future. Every afternoon after school, she sits at the keyboard. She practices playing the piano for two hours every day.",
      {
        hint: "Türkçesi: Gelecekte profesyonel bir müzisyen olmak istiyor. Okuldan sonra her öğleden sonra klavyenin başına geçer. Her gün iki saat piyano çalma pratiği yapar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-31",
      [
        "We ordered fast food because it started raining outside.",
        "We decided to have a barbecue party in our sunny backyard.",
        "We went to a steakhouse downtown for our family dinner.",
        "We cleaned the backyard grass and planted new trees.",
      ],
      1,
      "The weather is warm and sunny this Sunday afternoon. My father prepared the grill and bought fresh meat and vegetables. We decided to have a barbecue in our backyard.",
      {
        hint: "Türkçesi: Bu Pazar öğleden sonra hava ılık ve güneşli. Babam mangalı hazırladı, taze et ve sebze aldı. Arka bahçemizde mangal partisi yapmaya karar verdik.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-32",
      [
        "He paid for everyone's coffee using his credit card.",
        "He found a lost leather wallet on the bus seat.",
        "He keeps all his money inside his front trouser pocket.",
        "He accidentally left his wallet on the cafe counter.",
      ],
      3,
      "He ordered a sandwich and a cup of tea at the cafe. After paying, he walked out in a hurry to catch his bus. He forgot his wallet on the counter of the coffee shop.",
      {
        hint: "Türkçesi: Kafede bir sandviç ve bir fincan çay sipariş etti. Ödeme yaptıktan sonra otobüsünü yakalamak için aceleyle dışarı çıktı. Cüzdanını kahve dükkanının tezgahında unuttu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-33",
      [
        "The local pharmacy around the corner sells prescription medicines.",
        "The new bakery down the street sells fresh bread and cakes.",
        "The doctor told him to rest in bed for three days.",
        "The hospital is located far outside the city center.",
      ],
      0,
      "I have a terrible headache and a sore throat today. I need to buy the medicine my doctor wrote for me. The pharmacy around the corner sells prescription medicines.",
      {
        hint: "Türkçesi: Bugün başım çok ağrıyor ve boğazım sızlıyor. Doktorumun yazdığı ilacı almam gerekiyor. Köşe başındaki eczane reçeteli ilaçlar satıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-34",
      [
        "They swam in the cold ocean water early in the morning.",
        "They enjoyed walking along the sandy beach at sunset.",
        "They built a large sandcastle near the water's edge.",
        "They took a ferry boat across the sea to the island.",
      ],
      1,
      "The sky turned orange and pink in the late afternoon. They took off their shoes and felt the cool sand. They walked along the sandy beach during sunset.",
      {
        hint: "Türkçesi: Geç öğleden sonra gökyüzü turuncu ve pembe renge büründü. Ayakkabılarını çıkarıp serin kumu hissettiler. Gün batımı sırasında kumsalda yürüdüler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-35",
      [
        "She wrote a long, friendly letter to her pen pal abroad.",
        "She sent a short text message to her mother on her phone.",
        "She received a heavy box of books from her cousin.",
        "She forgot to put a stamp on the envelope before mailing it.",
      ],
      0,
      "Her pen pal lives in a small town in Canada. She wanted to tell her about her new school and hobbies. She wrote a long letter to her pen pal abroad.",
      {
        hint: "Türkçesi: Mektup arkadaşı Kanada'da küçük bir kasabada yaşıyor. Ona yeni okulundan ve hobilerinden bahsetmek istiyordu. Yurt dışındaki mektup arkadaşına uzun bir mektup yazdı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-36",
      [
        "The supermarket opens at nine o'clock in the morning.",
        "She bought two chocolate cakes for her sister's birthday.",
        "The baker wakes up early to prepare fresh bread every morning.",
        "He learned how to cook pasta from an online video.",
      ],
      2,
      "The smell of warm bread fills our street at six in the morning. The baker works hard near the hot ovens. He prepares fresh bread and pastries every morning.",
      {
        hint: "Türkçesi: Sabah saat altıda sokağımızı sıcak ekmek kokusu doldurur. Fırıncı sıcak fırınların yanında çok çalışır. Her sabah taze ekmek ve hamur işleri hazırlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-37",
      [
        "We cut down the old apple tree in our backyard yesterday.",
        "We bought plastic flowers to decorate the living room table.",
        "We watered the green grass before going to sleep.",
        "We planted colorful red roses and yellow tulips in our garden.",
      ],
      3,
      "Spring has finally arrived and the soil is warm. We bought seeds and small plants from the garden center. We planted colorful roses and tulips in our garden.",
      {
        hint: "Türkçesi: Sonunda ilkbahar geldi ve toprak ılık. Bahçe merkezinden tohumlar ve küçük bitkiler aldık. Bahçemize rengarenk güller ve laleler ektik.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-38",
      [
        "He bought a pair of leather gloves at the winter sale.",
        "He wore a warm wool scarf around his neck in the cold wind.",
        "She knitted a colorful sweater for her younger brother.",
        "He forgot his warm hat on the train yesterday morning.",
      ],
      1,
      "The winter wind is blowing very strongly outside today. He wants to protect his throat from the cold air. He wore a warm wool scarf around his neck.",
      {
        hint: "Türkçesi: Bugün dışarıda kış rüzgarı çok sert esiyor. Boğazını soğuk havadan korumak istiyor. Boynuna sıcak bir yün atkı sardı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-39",
      [
        "They waited at the train station for their cousins to arrive.",
        "They bought postcards from the gift shop near the museum.",
        "They sent an important email from their office computer.",
        "They went to the central post office to mail a heavy parcel.",
      ],
      3,
      "They packed handmade gifts into a sturdy cardboard box. Then they wrote the address clearly on the top. They visited the central post office to send the parcel.",
      {
        hint: "Türkçesi: El yapımı hediyeleri sağlam bir karton kutuya koydular. Ardından adresi üzerine okunaklı bir şekilde yazdılar. Paketi göndermek için merkezi postaneyi ziyaret ettiler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-40",
      [
        "She cooked a large pot of chicken soup for dinner.",
        "She ordered a cheese burger and fries for her lunch.",
        "She prepared a healthy, fresh vegetable salad for lunch.",
        "She baked fresh cookies for her friends this afternoon.",
      ],
      2,
      "She washed fresh tomatoes, cucumbers, and green lettuce. She added a little olive oil and fresh lemon juice. She prepared a delicious vegetable salad for lunch.",
      {
        hint: "Türkçesi: Taze domatesleri, salatalıkları ve yeşil marulu yıkadı. Biraz zeytinyağı ve taze limon suyu ekledi. Öğle yemeği için lezzetli bir sebze salatası hazırladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-41",
      [
        "He hung a large landscape painting on the bedroom wall.",
        "He looked closely at his reflection in the old antique mirror.",
        "He cleaned the dirty bathroom window with soap and water.",
        "He broke his reading glasses when they fell on the floor.",
      ],
      1,
      "He combed his hair and fixed his shirt collar before leaving. There was a large mirror with a gold frame in the hall. He looked at his reflection in the antique mirror.",
      {
        hint: "Türkçesi: Çıkmadan önce saçını taradı ve gömlek yakasını düzeltti. Antrede altın çerçeveli büyük bir ayna vardı. Antika aynadaki yansımasına baktı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-42",
      [
        "We walked across the high stone bridge over the river.",
        "We went fishing by the lake early on Sunday morning.",
        "We swam across the wide river during the summer camp.",
        "We took a relaxing guided boat tour along the calm river.",
      ],
      3,
      "We bought tickets at the wooden dock near the bridge. The captain told us interesting stories about the city's history. We took a guided boat tour along the calm river.",
      {
        hint: "Türkçesi: Köprünün yakınındaki tahta iskeleden bilet aldık. Kaptan bize şehrin tarihi hakkında ilginç hikayeler anlattı. Sakin nehir boyunca rehberli tekne turuna çıktık.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-43",
      [
        "She left her passport on top of her study desk yesterday.",
        "She keeps all her important documents inside a locked drawer.",
        "She threw away old newspapers and magazines last week.",
        "She carries all her school books in a red backpack.",
      ],
      1,
      "She has her passport, birth certificate, and bank papers at home. She wants to keep them very safe and organized. She keeps her important documents inside a locked drawer.",
      {
        hint: "Türkçesi: Evde pasaportu, doğum belgesi ve banka evrakları var. Onları çok güvende ve düzenli tutmak istiyor. Önemli belgelerini kilitli bir çekmecede saklıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-44",
      [
        "They flew to Istanbul on an early morning airplane.",
        "They traveled across the country on a comfortable express bus.",
        "They drove their own car during their summer road trip.",
        "They missed the last night bus and stayed at a hotel.",
      ],
      1,
      "Train tickets were completely sold out for the holiday weekend. They decided to travel by road instead. They traveled across the country by express coach.",
      {
        hint: "Türkçesi: Tatil hafta sonu için tren biletleri tamamen tükenmişti. Bunun yerine karayoluyla seyahat etmeye karar verdiler. Ülke çapında ekspres otobüsle seyahat ettiler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-45",
      [
        "He got caught in a sudden rainstorm during his mountain hike.",
        "He checks the weather forecast before planning his weekend trip.",
        "He likes sunny summer days much more than snowy winters.",
        "He forgot to close the windows before the storm started.",
      ],
      1,
      "He wants to go fishing at the lake this Saturday. He opened the news app on his smartphone this morning. He checked the weekly weather forecast before planning his trip.",
      {
        hint: "Türkçesi: Bu Cumartesi gölde balık tutmaya gitmek istiyor. Bu sabah akıllı telefonundaki haber uygulamasını açtı. Gezisini planlamadan önce haftalık hava tahminini kontrol etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-46",
      [
        "She bought a colorful parrot from the bird market yesterday.",
        "She feeds the stray cats in her neighborhood every evening.",
        "She adopted a cute, fluffy white rabbit from the pet shop.",
        "She takes her golden puppy to the park twice a day.",
      ],
      2,
      "She wanted a quiet pet to keep in her apartment. She bought fresh carrots and a comfortable wooden house for it. She adopted a fluffy rabbit from the local pet shop.",
      {
        hint: "Türkçesi: Dairesinde beslemek için sakin bir evcil hayvan istiyordu. Onun için taze havuçlar ve konforlu ahşap bir yuva satın aldı. Yerel evcil hayvan dükkanından tüylü bir tavşan sahiplendi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-47",
      [
        "We camped in the forest because all hotels were full.",
        "We stayed at a cozy, family-run hotel near the main square.",
        "We stayed at our uncle's house during our visit to Bursa.",
        "We left the hotel early because the rooms were too noisy.",
      ],
      1,
      "The hotel had only ten rooms and a lovely garden. The owners cooked delicious homemade breakfast for us every day. We stayed at a cozy family-run hotel near the square.",
      {
        hint: "Türkçesi: Otelin sadece on odası ve sevimli bir bahçesi vardı. Sahipleri bizim için her gün lezzetli ev yapımı kahvaltılar pişirdi. Meydanın yakınında rahat, aile işletmesi bir otelde kaldık.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-48",
      [
        "He bought three new novels from the bookstore downtown.",
        "He borrowed several science books from the city library.",
        "He forgot to return his library books before the due date.",
        "He studies mathematics at the university library every night.",
      ],
      1,
      "He is writing a school project about planets and stars. He used his library card at the front desk yesterday. He borrowed several science books from the municipal library.",
      {
        hint: "Türkçesi: Gezegenler ve yıldızlar hakkında bir okul projesi yazıyor. Dün ön masada kütüphane kartını kullandı. Belediye kütüphanesinden birkaç bilim kitabı ödünç aldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-49",
      [
        "She took many photographs of wild animals in the forest.",
        "She drew a black and white portrait of her grandmother.",
        "She painted a colorful landscape of the green countryside.",
        "She visited a modern art gallery with her classmates.",
      ],
      2,
      "She took her brushes, canvas, and watercolors to the hill. She sat under a tree looking at the valley below. She painted a colorful landscape of the countryside.",
      {
        hint: "Türkçesi: Fırçalarını, tuvalini ve suluboyalarını tepenin üzerine götürdü. Aşağıdaki vadiye bakarak bir ağacın altında oturdu. Kırsal kesimin renkli bir manzara resmini yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-a2-50",
      [
        "They organized a big party at home for their son's graduation.",
        "They traveled to Paris to celebrate the New Year holiday.",
        "They had a quiet picnic by the river last Sunday afternoon.",
        "They celebrated their wedding anniversary at a lovely restaurant.",
      ],
      3,
      "Ten years ago today, they got married in a small ceremony. Tonight they dressed up and booked a table by the window. They celebrated their wedding anniversary at a nice restaurant.",
      {
        hint: "Türkçesi: Bundan tam on yıl önce küçük bir törenle evlendiler. Bu gece şık giyindiler ve pencere kenarında bir masa ayırtıp güzel bir restoranda evlilik yıl dönümlerini kutladılar.",
      },
    ),
  ],
  B1: (mc) => [
    listenVerifyMc(
      mc,
      "lv-b1-1",
      [
        "He announces that the afternoon meeting has been canceled.",
        "He asks to be informed if the upcoming meeting is delayed.",
        "He complains that the previous meeting lasted far too long.",
        "He asks everyone to arrive ten minutes early for the briefing.",
      ],
      1,
      "I have another urgent phone call scheduled right before our team session. If the manager runs late, I can finish my call properly. Could you let me know if the meeting is delayed by five minutes?",
      {
        hint: "Türkçesi: Ekip seansımızdan hemen önce planlanmış acil başka bir telefon görüşmem var. Müdür gecikirse görüşmemi rahatça bitirebilirim. Toplantı beş dakika ertelenirse bana haber verebilir misiniz?",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-2",
      [
        "The project was delayed because team members failed to communicate.",
        "Working alone proved much faster than collaborating in a group.",
        "The team cooperated closely to complete the project on schedule.",
        "Management decided to cancel the project due to budget cuts.",
      ],
      2,
      "The deadline for the client presentation was extremely tight this month. Everyone shared responsibilities and supported each other daily. We worked hard as a team to finish the project on time.",
      {
        hint: "Türkçesi: Bu ay müşteri sunumu için son teslim tarihi inanılmaz derecede sıkışıktı. Herkes sorumlulukları paylaştı ve günlük olarak birbirini destekledi. Projeyi zamanında bitirmek için ekip olarak çok çalıştık.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-3",
      [
        "All flights departed on schedule despite the heavy evening fog.",
        "Passengers were moved to a larger plane due to technical issues.",
        "The airport closed all runways because of a sudden snowstorm.",
        "The airline might cancel the flight if the weather worsens.",
      ],
      3,
      "Strong winds and heavy thunderstorms are approaching the coast tonight. Airport authorities are closely monitoring the radar updates. They might cancel the flight if weather conditions get worse.",
      {
        hint: "Türkçesi: Bu gece kıyı şeridine şiddetli rüzgarlar ve kuvvetli gök gürültülü fırtınalar yaklaşıyor. Havalimanı yetkilileri radar güncellemelerini yakından takip ediyor. Hava koşulları kötüleşirse uçuşu iptal edebilirler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-4",
      [
        "Ömer decided to change his career field after graduating last year.",
        "Ömer began working as a software engineer after finishing his internship.",
        "Ömer is currently looking for an unpaid summer internship.",
        "Ömer left his software engineering job to start a restaurant.",
      ],
      1,
      "During his final year at university, Ömer interned at a major tech firm. His supervisors were very impressed with his coding skills. Ömer started working as a software engineer after his internship last year.",
      {
        hint: "Türkçesi: Üniversitedeki son yılında Ömer büyük bir teknoloji firmasında staj yaptı. Yöneticileri onun kodlama becerilerinden çok etkilendi. Ömer geçen yılki stajının ardından yazılım mühendisi olarak çalışmaya başladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-5",
      [
        "Nisa moved to London to accept a position at a foreign bank.",
        "Nisa made the decision to continue her career in Istanbul.",
        "Nisa decided to take a year off from work to travel abroad.",
        "Nisa left Istanbul because she wanted to live in a smaller town.",
      ],
      1,
      "Nisa received two attractive job offers from different cities last month. After thinking about her long-term goals, she made her choice. Nisa decided to continue her career in Istanbul.",
      {
        hint: "Türkçesi: Nisa geçen ay farklı şehirlerden cazip iki iş teklifi aldı. Uzun vadeli hedefleri hakkında düşündükten sonra seçimini yaptı. Nisa kariyerine İstanbul'da devam etme kararı aldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-6",
      [
        "Şahin resigned from his current position at the company yesterday.",
        "Şahin interviewed three candidates for the vacant sales role.",
        "Şahin attended a job interview for a new position yesterday.",
        "Şahin was promoted to regional manager after five years of service.",
      ],
      2,
      "Şahin has been looking for a more challenging role in finance. He prepared his portfolio and practiced answering tough questions. Şahin had an interview for the new position at the company yesterday.",
      {
        hint: "Türkçesi: Şahin finans alanında daha zorlu bir rol arıyordu. Portföyünü hazırladı ve zorlu soruları yanıtlamaya çalıştı. Şahin dün şirketteki yeni pozisyon için mülakata girdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-7",
      [
        "Vildan's new book focuses purely on futuristic science fiction.",
        "Critics complained that Vildan's novel lacked cultural depth.",
        "Vildan translated a famous historical novel into three languages.",
        "Vildan skillfully combined local cultural elements in her latest novel.",
      ],
      3,
      "Readers praised Vildan's storytelling style in her recently published book. She wove traditional folklore and regional traditions into the main plot. Vildan successfully blended local cultural elements in her latest novel.",
      {
        hint: "Türkçesi: Okurlar, Vildan'ın yakın zamanda yayınlanan kitabındaki hikaye anlatım tarzını övdü. Geleneksel folkloru ve yöresel gelenekleri ana kurguya ustaca işledi. Vildan son romanında yerel kültürel unsurları başarıyla harmanladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-8",
      [
        "They got stuck in traffic because they left the house too late.",
        "Leaving early will help them avoid getting stuck in heavy traffic.",
        "Taking the subway is always faster than driving during rush hour.",
        "Road construction caused massive traffic delays across the city.",
      ],
      1,
      "The highway gets extremely crowded after eight o'clock in the morning. If we pack our bags tonight, we can hit the road at six. If we leave early, we won't get stuck in traffic.",
      {
        hint: "Türkçesi: Otoyol sabah saat sekizden sonra aşırı derecede kalabalıklaşıyor. Eğer çantalarımızı bu gece toplarsak, saat altıda yola çıkabiliriz. Erken çıkarsak trafikte kalmayız.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-9",
      [
        "The company failed to reach its financial goals this year.",
        "Sales dropped sharply during the last three months of operation.",
        "The company successfully surpassed its sales targets this quarter.",
        "Management lowered the quarterly targets due to weak demand.",
      ],
      2,
      "Our new marketing campaign attracted thousands of new customers. Both online and retail store revenues grew significantly. Our company exceeded its targets this quarter.",
      {
        hint: "Türkçesi: Yeni pazarlama kampanyamız binlerce yeni müşteri çekti. Hem çevrimiçi hem de perakende mağaza gelirleri belirgin şekilde arttı. Şirketimiz bu çeyrekteki hedeflerini aştı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-10",
      [
        "Memorizing grammar rules alone is enough to speak fluently.",
        "Learning a second language is impossible without living abroad.",
        "Watching movies occasionally guarantees fast language fluency.",
        "Becoming fluent in a foreign language requires consistent practice.",
      ],
      3,
      "Many students study vocabulary lists but feel shy when speaking. You need to listen, speak, and make mistakes every single day. Speaking a foreign language fluently requires regular practice.",
      {
        hint: "Türkçesi: Birçok öğrenci kelime listesi çalışıyor ancak konuşurken utangaç hissediyor. Her gün dinlemeniz, konuşmanız ve hata yapmanız gerekir. Bir yabancı dili akıcı konuşmak düzenli pratik gerektirir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-11",
      [
        "They have already begun preparing for next week's presentation.",
        "They postponed next week's presentation until the end of the month.",
        "They forgot to prepare the slides for tomorrow's client meeting.",
        "The manager canceled the presentation due to scheduling conflicts.",
      ],
      0,
      "We need to show our annual progress to the board of directors soon. Yesterday we gathered all the charts and divided the speaking parts. We started preparations for the presentation next week.",
      {
        hint: "Türkçesi: Yıllık ilerlememizi yakında yönetim kuruluna göstermemiz gerekiyor. Dün tüm grafikleri topladık ve konuşma kısımlarını paylaştık. Önümüzdeki haftaki sunum için hazırlıklara başladık.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-12",
      [
        "He refuses to assist anyone with the new computer software.",
        "He encourages the listener to ask for help whenever needed.",
        "He complains that nobody helps him finish his daily tasks.",
        "He asks his colleague to complete the entire report alone.",
      ],
      1,
      "Starting a new job can feel a bit overwhelming during the first week. I have worked with this system for years and know it well. If you need any help, feel free to let me know.",
      {
        hint: "Türkçesi: Yeni bir işe başlamak ilk hafta biraz bunaltıcı hissettirebilir. Bu sistemle yıllardır çalışıyorum ve onu iyi biliyorum. Herhangi bir yardıma ihtiyacın olursa bana bildirmekten çekinme.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-13",
      [
        "Ömer had to stop running halfway through the marathon due to pain.",
        "Ömer watched the annual city marathon on television last Sunday.",
        "Ömer successfully finished the marathon race last weekend.",
        "Ömer is training to run his very first marathon next spring.",
      ],
      2,
      "Ömer trained for six months by running ten kilometers every morning. Despite the warm weather on Sunday, he kept a steady pace. Ömer successfully completed the marathon held last weekend.",
      {
        hint: "Türkçesi: Ömer her sabah on kilometre koşarak altı ay antrenman yaptı. Pazar günkü sıcak havaya rağmen istikrarlı bir tempo tutturdu. Ömer geçen hafta sonu düzenlenen maratonu başarıyla tamamladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-14",
      [
        "Nisa painted and decorated her entire apartment by herself.",
        "Nisa decided to sell her new home because it needed repairs.",
        "Nisa works as an interior designer for luxury hotels.",
        "Nisa hired a professional interior designer for her new home.",
      ],
      3,
      "Nisa wanted her new apartment to look modern and functional. She did not have enough time to choose furniture and colors alone. Nisa hired an interior designer to decorate her new home.",
      {
        hint: "Türkçesi: Nisa yeni dairesinin modern ve işlevsel görünmesini istiyordu. Mobilya ve renkleri tek başına seçmek için yeterli zamanı yoktu. Nisa yeni evini dekore etmesi için bir iç mimar tuttu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-15",
      [
        "Şahin is waiting for the delivery of an item he ordered online.",
        "Şahin returned a damaged laptop he bought from an online store.",
        "Şahin prefers shopping in physical stores rather than online.",
        "Şahin works as a delivery driver for an e-commerce company.",
      ],
      0,
      "Şahin bought a new wireless keyboard from a website three days ago. He checks the tracking number on his phone every hour. Şahin is waiting for the delivery of the product he ordered online.",
      {
        hint: "Türkçesi: Şahin üç gün önce bir web sitesinden yeni bir kablosuz klavye satın aldı. Telefonundan her saat takip numarasını kontrol ediyor. Şahin internetten sipariş ettiği ürünün teslimatını bekliyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-16",
      [
        "Vildan works full-time as a veterinarian at a city animal clinic.",
        "Vildan volunteers to help animals at the shelter on weekends.",
        "Vildan adopted five stray dogs from the neighborhood shelter.",
        "Vildan donates money to wildlife charities instead of volunteering.",
      ],
      1,
      "Vildan cares deeply about homeless cats and dogs in her city. Every Saturday morning, she brings food and cleans their cages. Vildan voluntarily helps animals at the shelter on weekends.",
      {
        hint: "Türkçesi: Vildan şehrindeki evsiz kedileri ve köpeklere çok önem veriyor. Her Cumartesi sabahı yiyecek getirip kafeslerini temizliyor. Vildan hafta sonları barınaktaki hayvanlara gönüllü olarak yardım ediyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-17",
      [
        "The company requires all employees to work strictly from nine to five.",
        "Employees protested against working late on weekend shifts.",
        "The company decided to provide flexible working hours for staff.",
        "Management canceled remote work options for all departments.",
      ],
      2,
      "Employees complained about spending too much time in morning rush hour. Management listened to their feedback and updated the office policy. The company decided to offer flexible working hours to its employees.",
      {
        hint: "Türkçesi: Çalışanlar sabah saatlerindeki yoğun trafikte çok fazla zaman geçirmekten şikayetçiydi. Yönetim geri bildirimlerini dinledi ve ofis politikasını güncelledi. Şirket çalışanlarına esnek çalışma saatleri sunmaya karar verdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-18",
      [
        "They submitted the final report to the director yesterday morning.",
        "The deadline for the financial report was extended by two weeks.",
        "Management decided that the monthly report is no longer necessary.",
        "They must finish writing the report before tomorrow's deadline.",
      ],
      3,
      "The client asked for a detailed summary of our test results. We still have two sections left to write and check. We need to complete this report by tomorrow.",
      {
        hint: "Türkçesi: Müşteri test sonuçlarımızın ayrıntılı bir özetini istedi. Yazıp kontrol etmemiz gereken hâlâ iki bölümümüz var. Bu raporu yarına kadarki son teslim tarihine kadar tamamlamamız gerekiyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-19",
      [
        "Ömer enrolled in an online course to learn a new coding language.",
        "Ömer teaches computer programming at a local evening college.",
        "Ömer dropped out of his online course because it was too difficult.",
        "Ömer learned how to build websites without taking any courses.",
      ],
      0,
      "Technology changes rapidly, so developers must constantly update their skills. Ömer found a great video series with practical coding exercises. Ömer joined an online course to learn a new programming language.",
      {
        hint: "Türkçesi: Teknoloji hızla değişiyor, bu yüzden geliştiriciler becerilerini sürekli güncellemeli. Ömer pratik kodlama alıştırmaları içeren harika bir video serisi buldu. Ömer yeni bir programlama dili öğrenmek için çevrimiçi bir kursa katıldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-20",
      [
        "Nisa lost her passport at the Madrid airport last summer.",
        "Nisa canceled her trip to Spain because her visa was rejected.",
        "Nisa submitted an application for her Spanish travel document.",
        "Nisa works at the embassy processing international travel visas.",
      ],
      2,
      "Nisa plans to attend an architecture conference in Barcelona next month. Yesterday she gathered her photos, bank statements, and flight bookings. Nisa applied for her Spanish travel document.",
      {
        hint: "Türkçesi: Nisa gelecek ay Barselona'daki bir mimarlık konferansına katılmayı planlıyor. Dün fotoğraflarını, banka hesap özetlerini ve uçuş rezervasyonlarını topladı. Nisa İspanyol seyahat belgesi için başvuru yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-21",
      [
        "Şahin eats dinner at expensive restaurants every single night.",
        "Şahin opened a small traditional restaurant in his neighborhood.",
        "Şahin stopped cooking at home because he works very late.",
        "Şahin cut down on eating at restaurants in order to save money.",
      ],
      3,
      "Şahin realized he was spending too much of his salary on restaurant meals. Now he buys fresh groceries and cooks lunch at home. Şahin reduced eating out to save money.",
      {
        hint: "Türkçesi: Şahin maaşının çok büyük kısmını restoran yemeklerine harcadığını fark etti. Artık taze market alışverişi yapıyor ve evde öğle yemeği pişiriyor. Şahin para biriktirmek için dışarıda yemek yemeyi azalttı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-22",
      [
        "Vildan attended an exhibition hosted by the photography club.",
        "Vildan won first prize in a national landscape painting contest.",
        "Vildan sold her professional camera to buy a new laptop.",
        "Vildan organized a music concert for university students.",
      ],
      0,
      "Amateur photographers in town displayed their best black-and-white portraits. Vildan loves visual arts and spent two hours admiring the frames. Vildan joined the exhibition organized by the photography club.",
      {
        hint: "Türkçesi: Şehirdeki amatör fotoğrafçılar en iyi siyah-beyaz portrelerini sergiledi. Vildan görsel sanatları sever ve çerçeveleri hayranlıkla inceleyerek iki saat geçirdi. Vildan fotoğraf kulübünün düzenlediği sergiye katıldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-23",
      [
        "They canceled their picnic plans because of heavy thunderstorms.",
        "They will go on a picnic tomorrow if the weather stays good.",
        "They had a wonderful picnic by the lake yesterday afternoon.",
        "They prefer eating indoors rather than having outdoor picnics.",
      ],
      1,
      "We already bought sandwiches, fruit, and cold drinks for our outing. However, the sky looks a bit cloudy this evening. If weather conditions permit, we will go on a picnic tomorrow.",
      {
        hint: "Türkçesi: Gezimiz için şimdiden sandviçler, meyveler ve soğuk içecekler aldık. Ancak bu akşam gökyüzü biraz bulutlu görünüyor. Hava koşulları elverirse yarın pikniğe gideceğiz.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-24",
      [
        "The meeting room was empty because everyone worked from home.",
        "Extra chairs were brought in so every guest could sit comfortably.",
        "The presentation was moved to a larger auditorium downstairs.",
        "They had to stand because there were too few chairs in the room.",
      ],
      3,
      "More than fifty people arrived for the department briefing today. The small conference room only had thirty seats available. We had to stand because there weren't enough chairs in the meeting room.",
      {
        hint: "Türkçesi: Bugün departman brifingine elliden fazla kişi geldi. Küçük konferans salonunda sadece otuz koltuk mevcuttu. Toplantı odasında yeterli sandalye olmadığı için ayakta durmak zorunda kaldık.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-25",
      [
        "Ömer booked a beach resort in Antalya for his summer holiday.",
        "Ömer spent his entire vacation renovating his apartment.",
        "Ömer plans to explore the Black Sea region during his vacation.",
        "Ömer traveled across Europe by train last summer.",
      ],
      2,
      "Ömer loves green forests, misty mountains, and cool summer weather. He mapped out a road trip route through Trabzon and Rize. Ömer plans to explore the Black Sea region on his vacation this year.",
      {
        hint: "Türkçesi: Ömer yeşil ormanları, sisli dağları ve serin yaz havasını sever. Trabzon ve Rize üzerinden bir yolculuk rotası çıkardı. Ömer bu yılki tatilinde Karadeniz bölgesini keşfetmeyi planlıyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-26",
      [
        "She decided to shift her career path toward digital marketing.",
        "She retired from her marketing job after thirty years of work.",
        "She refused a promotion in the digital advertising department.",
        "She teaches traditional print journalism at the university.",
      ],
      0,
      "After working in traditional sales for five years, she wanted a fresh challenge. She noticed that online brands were growing rapidly. She decided to switch her career focus toward digital marketing.",
      {
        hint: "Türkçesi: Beş yıl geleneksel satış alanında çalıştıktan sonra taze bir meydan okuma istiyordu. Çevrimiçi markaların hızla büyüdüğünü fark etti. Kariyer odak noktasını dijital pazarlamaya kaydırmaya karar verdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-27",
      [
        "They adopted ten stray dogs from the municipal animal shelter.",
        "They closed the local animal shelter due to lack of funding.",
        "They organized a charity event to support local animal welfare.",
        "They protested against opening a new pet shop in the mall.",
      ],
      2,
      "The local animal shelter needed funds for food and medical supplies. Students baked cakes and sold handmade crafts at the school yard. They organized a charity bazaar to support local animal welfare.",
      {
        hint: "Türkçesi: Yerel hayvan barınağının yiyecek ve tıbbi malzeme için fonlara ihtiyacı vardı. Öğrenciler okul bahçesinde kekler pişirip el yapımı el sanatları sattı. Yerel hayvan refahını desteklemek için yardım panayırı düzenlediler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-28",
      [
        "He called a plumber because the bathroom pipe burst completely.",
        "He fixed the leaking kitchen tap by replacing an old washer.",
        "He bought a brand new stainless steel sink for his kitchen.",
        "He turned off the water supply and went to stay at a hotel.",
      ],
      1,
      "The tap in the kitchen had been dripping water all night long. He watched a repair guide, turned off the valve, and opened the handle. He repaired the leaky kitchen faucet with a new washer.",
      {
        hint: "Türkçesi: Mutfaktaki musluk bütün gece su damlatmıştı. Bir tamir rehberi izledi, vanayı kapattı ve kolu açtı. Eski bir contayı değiştirerek sızdıran mutfak musluğunu tamir etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-29",
      [
        "She opened an Italian restaurant in the center of Istanbul.",
        "She wrote a best-selling cookbook featuring traditional desserts.",
        "She joined an intensive cooking class to improve her culinary skills.",
        "She stopped cooking at home after starting her new job.",
      ],
      2,
      "She loved watching cooking shows but only knew how to make simple meals. She signed up for evening workshops with a professional chef. She enrolled in an intensive cooking class to improve her skills.",
      {
        hint: "Türkçesi: Yemek programları izlemeyi seviyordu ancak sadece basit yemekler yapmayı biliyordu. Profesyonel bir şefle akşam atölyelerine kaydoldu. Becerilerini geliştirmek için yoğun bir aşçılık kursuna yazıldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-30",
      [
        "They installed solar panels on their roof to lower electricity costs.",
        "Their electricity bills doubled after buying new kitchen appliances.",
        "They sold their countryside house and moved into a city flat.",
        "They complained that solar energy does not work in their region.",
      ],
      0,
      "Their house receives plenty of bright sunlight throughout the year. They wanted to protect the environment and reduce monthly bills. They decided to install solar panels on their roof to save energy.",
      {
        hint: "Türkçesi: Evleri yıl boyunca bol miktarda parlak güneş ışığı alıyor. Çevreyi korumak ve aylık faturaları azaltmak istediler. Enerji tasarrufu yapmak için çatılarına güneş panelleri kurmaya karar verdiler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-31",
      [
        "He designed a famous skyscraper in the financial district.",
        "He criticized modern architects for ignoring historical buildings.",
        "He works as a civil engineer building highway bridges.",
        "He published an insightful article focusing on modern city architecture.",
      ],
      3,
      "He spent months interviewing city planners and studying green buildings. His research explored how parks and offices can coexist peacefully. He wrote an insightful article about modern urban architecture.",
      {
        hint: "Türkçesi: Şehir plancılarıyla röportaj yaparak ve yeşil binaları inceleyerek aylar geçirdi. Araştırması, parkların ve ofislerin nasıl barış içinde bir arada var olabileceğini araştırdı. Modern kent mimarisi üzerine derinlemesine bir makale yazdı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-32",
      [
        "She sorted her digital photographs into organized thematic folders.",
        "She accidentally deleted all her vacation photos from her laptop.",
        "She printed hundreds of photos and put them in paper albums.",
        "She bought a new hard drive because her computer crashed.",
      ],
      0,
      "She had thousands of unorganized pictures saved on her computer desktop. Over the weekend, she grouped them by year and travel destination. She organized her digital photo collection into thematic folders.",
      {
        hint: "Türkçesi: Bilgisayarının masaüstünde kayıtlı binlerce düzenlenmemiş resmi vardı. Hafta sonu boyunca bunları yıla ve seyahat noktalarına göre gruplandırdı. Dijital fotoğraf koleksiyonunu tematik klasörlere ayırdı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-33",
      [
        "They organized a protest against building a recycling factory.",
        "They spent the weekend cleaning up their own house garden.",
        "They attended a weekend workshop focused on environmental protection.",
        "They watched a nature documentary about ocean pollution.",
      ],
      2,
      "Young volunteers gathered at the community hall on Saturday morning. Experts taught them about recycling, composting, and reducing plastic waste. They participated in a weekend workshop on environmental protection.",
      {
        hint: "Türkçesi: Genç gönüllüler Cumartesi sabahı toplum salonunda toplandı. Uzmanlar onlara geri dönüşüm, kompost yapımı ve plastik atıkları azaltma konusunda eğitim verdi. Çevre koruma konulu bir hafta sonu atölyesine katıldılar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-34",
      [
        "He bought a new car because cycling to work took too long.",
        "He began riding his bicycle to work every morning to stay healthy.",
        "He injured his knee while cycling in a mountain race.",
        "He takes the subway to work every morning to avoid traffic.",
      ],
      1,
      "Sitting at an office desk all day made him feel tired and sluggish. He bought a safety helmet and found a quiet bike path. He started cycling to work every morning to stay active and fit.",
      {
        hint: "Türkçesi: Bütün gün ofis masasında oturmak onu yorgun ve halsiz hissettiriyordu. Bir güvenlik kaskı satın aldı ve sakin bir bisiklet yolu buldu. Dinç ve formda kalmak için her sabah işe bisikletle gitmeye başladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-35",
      [
        "She filled her living room with heavy antique wooden furniture.",
        "She hired painters to paint all her walls bright orange.",
        "She moved into a smaller apartment with very little furniture.",
        "She redecorated her living room using modern minimalist furniture.",
      ],
      3,
      "She wanted her home to feel more spacious, bright, and uncluttered. She removed old carpets and chose simple, clean-lined sofas. She decided to redecorate her living room with modern minimalist furniture.",
      {
        hint: "Türkçesi: Evinin daha ferah, aydınlık ve dağınıklıktan uzak hissettirmesini istiyordu. Eski halıları kaldırdı ve sade, net hatlara sahip kanepeler seçti. Oturma odasını modern minimalist mobilyalarla yeniden dekore etmeye karar verdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-36",
      [
        "They organized a weekend hiking trip along national park trails.",
        "They got lost in the forest because they forgot their compass.",
        "They canceled their hiking trip due to heavy rain warnings.",
        "They spent the weekend relaxing at a spa resort in the mountains.",
      ],
      0,
      "They packed sturdy boots, water bottles, and trail maps on Friday night. Early Saturday morning, they drove to the forest entrance. They planned a weekend hiking trip across the national park trails.",
      {
        hint: "Türkçesi: Cuma gecesi sağlam botlar, su mataraları ve patika haritaları hazırladılar. Cumartesi sabahı erken saatlerde orman girişine arabayla gittiler. Milli park patikaları boyunca hafta sonu yürüyüş gezisi planladılar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-37",
      [
        "He lost his savings after making risky investments in stocks.",
        "He works as a financial advisor at a major investment bank.",
        "He attended a financial seminar to learn better savings management.",
        "He borrowed money from the bank to buy a new apartment.",
      ],
      2,
      "He wanted to learn how to budget his income and plan for retirement. Local economists gave practical advice on smart investing. He attended a financial literacy seminar to manage savings better.",
      {
        hint: "Türkçesi: Gelirini nasıl bütçelendireceğini ve emeklilik için nasıl plan yapacağını öğrenmek istiyordu. Yerel ekonomistler akıllı yatırım konusunda pratik tavsiyeler verdi. Birikimlerini daha iyi yönetmek için finansal okuryazarlık seminerine katıldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-38",
      [
        "She works as a software engineer developing mobile applications.",
        "She took an advanced computer programming class last summer.",
        "She repaired broken computers at the neighborhood school.",
        "She volunteered to teach basic computer skills at the local center.",
      ],
      3,
      "Many elderly residents wanted to learn how to send emails and browse safely. Every Tuesday afternoon, she spent two hours helping them practice. She volunteered to teach basic computer skills at the community center.",
      {
        hint: "Türkçesi: Birçok yaşlı sakinin e-posta göndermeyi ve güvenli gezinmeyi öğrenmek istiyordu. Her Salı öğleden sonra onlara pratik yapmaları için iki saat ayırdı. Toplum merkezinde temel bilgisayar becerileri öğretmek için gönüllü oldu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-39",
      [
        "They tested a new smartphone app that tracks public transit buses.",
        "They complained that public buses never arrive on schedule.",
        "They deleted the transit app because it drained their phone battery.",
        "They prefer driving their own cars rather than taking public transit.",
      ],
      0,
      "Software developers created a tool showing exact bus arrival times on a map. Commuters tried the beta version during rush hour and sent feedback. They tested a new mobile application designed for public transit tracking.",
      {
        hint: "Türkçesi: Yazılım geliştiriciler harita üzerinde tam otobüs varış saatlerini gösteren bir araç oluşturdu. Yolcular yoğun saatlerde beta sürümünü denedi ve geri bildirim gönderdi. Toplu taşıma takibi için tasarlanmış yeni bir mobil uygulamayı test ettiler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-40",
      [
        "He judged a high school public speaking competition last month.",
        "He competed in an inter-university debate tournament last semester.",
        "He dropped out of the debate club because he was too nervous.",
        "He wrote a research paper about renewable energy policies.",
      ],
      1,
      "His university team prepared arguments on climate change and technology. They spoke confidently in front of a large audience and judges. He participated in an inter-university debate competition last semester.",
      {
        hint: "Türkçesi: Üniversite takımı iklim değişikliği ve teknoloji üzerine argümanlar hazırladı. Büyük bir topluluk ve jüri önünde özgüvenle konuştular. Geçen dönem üniversiteler arası bir münazara yarışmasına katıldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-41",
      [
        "She published a collection of personal essays and short stories.",
        "She stopped keeping a diary because she had no free time.",
        "She reads famous biographies every night before going to sleep.",
        "She started writing a daily journal to improve expressive writing.",
      ],
      3,
      "She bought a leather-bound notebook and a smooth fountain pen. Every evening, she spends fifteen minutes reflecting on her day. She started keeping a daily journal to practice expressive writing.",
      {
        hint: "Türkçesi: Deri kaplı bir defter ve akıcı tükenmez bir dolma kalem satın aldı. Her akşam on beş dakikasını gününü değerlendirerek geçiriyor. İfade edici yazma pratiği yapmak için günlük tutmaya başladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-42",
      [
        "They traveled abroad to study at an international university.",
        "They organized a sports tournament for local high schools.",
        "They hosted a cultural exchange event for foreign students.",
        "They opened an international restaurant serving world cuisine.",
      ],
      2,
      "Students from twenty different countries gathered at the campus hall. Everyone brought traditional food and shared stories about their homeland. They organized a cultural exchange program for international students.",
      {
        hint: "Türkçesi: Yirmi farklı ülkeden öğrenciler kampüs salonunda toplandı. Herkes geleneksel yemekler getirdi ve memleketleri hakkında hikayeler paylaştı. Uluslararası öğrenciler için kültürel değişim programı düzenlediler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-43",
      [
        "He delivered a keynote speech at an international conference.",
        "He refused to give a presentation in front of his colleagues.",
        "He teaches acting and drama classes at a local theater.",
        "He joined an advanced public speaking course to gain confidence.",
      ],
      3,
      "He always felt anxious when speaking in front of large groups at work. He decided to practice body language, vocal tone, and eye contact. He enrolled in an advanced public speaking masterclass to build confidence.",
      {
        hint: "Türkçesi: İş yerinde kalabalık gruplar önünde konuşurken her zaman endişeli hissediyordu. Beden dili, ses tonu ve göz teması çalışmaya karar verdi. Özgüven kazanmak için ileri düzey topluluk önünde konuşma masterclass'ına kaydoldu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-44",
      [
        "She spent her summer break learning traditional pottery skills.",
        "She opened a ceramic shop selling handmade bowls and plates.",
        "She broke an antique ceramic vase while cleaning the shelf.",
        "She studied modern sculpture at an art academy in Italy.",
      ],
      0,
      "She visited a small artisan workshop in a quiet town during July. She learned how to shape wet clay on a spinning wheel. She spent her summer holiday learning traditional pottery techniques.",
      {
        hint: "Türkçesi: Temmuz ayında sakin bir kasabadaki küçük bir zanaatkar atölyesini ziyaret etti. Çark üzerinde ıslak kile nasıl şekil verileceğini öğrendi. Yaz tatilini geleneksel çömlekçilik tekniklerini öğrenerek geçirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-45",
      [
        "They moved to a gated community with private security guards.",
        "They complained to the police about noisy neighbors at night.",
        "They installed security cameras inside their own living room.",
        "They started a neighborhood watch program to boost safety.",
      ],
      3,
      "Residents wanted to make their quiet streets even safer for families. They created a group chat and agreed to report suspicious activity. They initiated a neighborhood watch program to improve security.",
      {
        hint: "Türkçesi: Sakinler sessiz sokaklarını aileler için daha da güvenli hale getirmek istiyordu. Bir grup sohbeti oluşturdular ve şüpheli faaliyetleri bildirmeyi kabul ettiler. Güvenliği artırmak için mahalle gözetim programı başlattılar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-46",
      [
        "He works as a swimming coach at the municipal indoor pool.",
        "He won a gold medal in the national Olympic swimming trials.",
        "He practiced for months to compete in a charity swimming event.",
        "He is afraid of deep water and never swims in the sea.",
      ],
      2,
      "The annual open-water race raises money for children's hospitals. He swam fifty laps every morning before going to work. He trained for months to participate in a local charity swimming race.",
      {
        hint: "Türkçesi: Yıllık açık su yarışı çocuk hastaneleri için para topluyor. İşe gitmeden önce her sabah elli tur yüzdü. Yerel bir yardım yüzme yarışına katılmak için aylarca antrenman yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-47",
      [
        "She closed her freelance business and joined a large agency.",
        "She built a detailed portfolio website to showcase her freelance work.",
        "She hired a web developer to fix her broken online store.",
        "She writes blog articles about graphic design trends.",
      ],
      1,
      "She wanted potential clients to easily view her past design projects. She included client reviews, case studies, and a contact form. She designed a comprehensive website portfolio for her freelance work.",
      {
        hint: "Türkçesi: Potansiyel müşterilerin geçmiş tasarım projelerini kolayca incelemesini istiyordu. Müşteri yorumlarını, vaka çalışmalarını ve bir iletişim formunu dahil etti. Serbest çalışması için kapsamlı bir web sitesi portföyü tasarladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-48",
      [
        "They visited a space museum to see real astronaut suits.",
        "They bought a telescope to watch birds in the national park.",
        "They study astrophysics at the national space research center.",
        "They joined a local astronomy club for weekend stargazing nights.",
      ],
      3,
      "Every clear Saturday night, members drive away from bright city lights. They set up telescopes on a hill to observe planets and stars. They joined a local astronomy club for weekend stargazing sessions.",
      {
        hint: "Türkçesi: Her berrak Cumartesi gecesi üyeler parlak şehir ışıklarından uzaklaşır. Gezegenleri ve yıldızları gözlemlemek için bir tepede teleskop kurarlar. Hafta sonu gökyüzü gözlemi seansları için yerel bir astronomi kulübüne katıldılar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-49",
      [
        "He spent his spring break skiing at a mountain resort.",
        "He works as a forest ranger protecting wildlife from hunters.",
        "He took part in a forest conservation project over spring break.",
        "He wrote a report about deforestation in tropical rainforests.",
      ],
      2,
      "Instead of going on a regular holiday, he wanted to help nature. Volunteers planted young trees and cleared invasive weeds in the woods. He participated in a forestry conservation project during spring break.",
      {
        hint: "Türkçesi: Normal bir tatile gitmek yerine doğaya yardım etmek istedi. Gönüllüler ormanda genç ağaçlar dikti ve istilacı yabani otları temizledi. Bahar tatilinde bir ormancılık koruma projesine katıldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b1-50",
      [
        "She started a monthly book club to discuss classic and modern novels.",
        "She works as a librarian at the central municipal library.",
        "She wrote a mystery novel that became a national bestseller.",
        "She prefers watching film adaptations rather than reading books.",
      ],
      0,
      "She wanted to meet other readers who enjoy deep literary discussions. Every month, the group chooses a new book and meets at a cozy cafe. She organized a book club that meets monthly to discuss novels.",
      {
        hint: "Türkçesi: Derin edebi tartışmalardan hoşlanan diğer okuyucularla tanışmak istiyordu. Grup her ay yeni bir kitap seçiyor ve rahat bir kafede buluşuyor. Romanları tartışmak üzere aylık toplanan bir kitap kulübü organize etti.",
      },
    ),
  ],
  B2: (mc) => [
    listenVerifyMc(
      mc,
      "lv-b2-1",
      [
        "The report was sent directly to upper management without any prior checks.",
        "She will perform a thorough final review of the report before submission.",
        "An external consultant volunteered to inspect the document for layout errors.",
        "They decided to postpone submitting the analytical report until next week.",
      ],
      1,
      "Before we finalize this extensive market analysis and forward it to the executive board, I want to ensure absolute accuracy. There is no room for miscalculations or typos in our financial projections. Therefore, I will give the report one final proofread before sending it.",
      {
        hint: "Türkçesi: Bu kapsamlı pazar analizini sonlandırıp yönetim kuruluna iletmeden önce mutlak doğruluğundan emin olmak istiyorum. Finansal projeksiyonlarımızda yanlış hesaplama veya yazım hatasına yer yok. Bu nedenle göndermeden önce rapora son bir kez göz atacağım.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-2",
      [
        "Market conditions remained exceptionally predictable throughout the fiscal year.",
        "The organization maintained its original commercial blueprint despite mounting losses.",
        "Unexpected market instability compelled the firm to revise its entire operational strategy.",
        "Financial analysts forecasted steady revenue growth without requiring structural adjustments.",
      ],
      2,
      "Navigating today's volatile economic landscape requires unprecedented flexibility and quick decision-making. When unexpected shifts occurred in foreign currency exchange rates last quarter, our leadership team had to act decisively. Due to market fluctuations, the company changed its strategy completely.",
      {
        hint: "Türkçesi: Günümüzün dalgalı ekonomik ortamında yol almak benzeri görülmemiş bir esneklik ve hızlı karar alma gerektirir. Geçtiğimiz çeyrekte döviz kurlarında beklenmedik değişimler olduğunda liderlik ekibimiz kararlı hareket etmek zorunda kaldı. Piyasa dalgalanmaları nedeniyle şirket stratejisini tamamen değiştirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-3",
      [
        "The financial oversight committee rejected the annual budgetary allocation outright.",
        "All development work on the software project halted due to permanent funding cuts.",
        "Operations proceeded at a sluggish pace while waiting for bureaucratic clearance.",
        "If the directors ratify the proposed budget, corporate activities will gain significant momentum.",
      ],
      3,
      "Our engineering department has been ready to launch the new infrastructure upgrade for weeks. Everything depends on whether the executive board feels confident about our projected ROI. If they approve the budget, the work will gain momentum.",
      {
        hint: "Türkçesi: Mühendislik departmanımız haftalardır yeni altyapı yükseltmesini başlatmaya hazırdı. Her şey yönetim kurulunun öngörülen yatırım getirisinden emin olup olmayacağına bağlı. Bütçeyi onaylarlarsa çalışmalar ivme kazanacak.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-4",
      [
        "Ömer struggled significantly when assigned basic structural engineering tasks.",
        "Ömer demonstrated outstanding competence in supervising intricate architectural undertakings.",
        "The large-scale architectural venture collapsed due to severe administrative negligence.",
        "Ömer decided to step down from his position as senior construction consultant.",
      ],
      1,
      "Managing multi-million-dollar urban development projects requires immense technical insight and leadership. Ömer coordinated multidisciplinary teams across different time zones with remarkable precision. Ömer proved his expertise in managing complex architectural projects.",
      {
        hint: "Türkçesi: Çok milyon dolarlık kentsel kalkınma projelerini yönetmek devasa teknik öngörü ve liderlik gerektirir. Ömer farklı zaman dilimlerindeki çok disiplinli ekipleri olağanüstü bir hassasiyetle koordine etti. Ömer karmaşık mimari projeleri yönetmedeki uzmanlığını kanıtladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-5",
      [
        "Nisa failed to articulate her consumer research insights clearly to the board.",
        "Senior leadership dismissed the empirical market data as entirely inconclusive.",
        "Nisa delivered a highly compelling presentation of her research data to top executives.",
        "Nisa delegated the responsibility of presenting findings to an external consultant.",
      ],
      2,
      "Gathering sociological data is only half the battle; communicating its value to decision-makers is equally vital. Nisa spent days structuring her slides with clear visual metrics and persuasive arguments. Nisa presented the market research findings persuasively to senior management.",
      {
        hint: "Türkçesi: Sosyolojik veri toplamak mücadelenin sadece yarısıdır; bunun değerini karar vericilere aktarmak da bir o kadar hayati önem taşır. Nisa slaytlarını net görsel metrikler ve ikna edici argümanlarla yapılandırmak için günler harcadı. Nisa pazar araştırması bulgularını üst yönetime ikna edici bir şekilde sundu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-6",
      [
        "Şahin completely failed to foresee disruptions within the international transport network.",
        "Corporate executives ignored early warnings regarding impending material shortages.",
        "Global shipping operations were suspended indefinitely due to localized port strikes.",
        "Şahin designed alternative supply routes to preemptively avert logistical bottlenecks.",
      ],
      3,
      "Modern supply chains are extremely vulnerable to sudden geopolitical tensions and weather anomalies. To ensure our manufacturing plants never run out of raw materials, Şahin took proactive measures. Şahin identified alternative routes to prevent supply chain disruptions.",
      {
        hint: "Türkçesi: Modern tedarik zincirleri ani jeopolitik gerilimlere ve hava durumu anomalilerine karşı aşırı derecede savunmasızdır. Üretim tesislerimizin asla hammaddesiz kalmamasını sağlamak için Şahin proaktif önlemler aldı. Şahin tedarik zinciri aksamalarını önlemek için alternatif rotalar belirledi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-7",
      [
        "Vildan conducted an exhaustive scholarly critique of ecological development paradigms in her thesis.",
        "Vildan's academic paper offered only a superficial overview of sustainable urban growth.",
        "University reviewers rejected Vildan's research manuscript on environmental economics.",
        "Vildan chose to focus exclusively on historical industrial models in her latest study.",
      ],
      0,
      "Writing a definitive doctoral dissertation demands rigorous investigation into existing theoretical frameworks. Vildan spent months cross-referencing global case studies on urban ecology and resource management. Vildan thoroughly examined sustainable development models in her academic paper.",
      {
        hint: "Türkçesi: Kesin bir doktora tezi yazmak, mevcut teorik çerçeveler üzerine titiz bir araştırma gerektirir. Vildan, kentsel ekoloji ve kaynak yönetimi üzerine küresel vaka çalışmalarını çapraz referanslayarak aylar harcadı. Vildan akademik makalesinde sürdürülebilir kalkınma modellerini etraflıca inceledi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-8",
      [
        "Regulatory compliance is widely regarded as optional for large multinational corporations.",
        "International industry standards frequently obstruct corporate innovation and agility.",
        "Complying with rigorous global standards is of paramount importance for contemporary enterprises.",
        "Most commercial enterprises operate successfully without following standardized guidelines.",
      ],
      2,
      "In an era marked by intense global competition and strict consumer protection laws, cutting corners is fatal. Businesses that fail to meet recognized international quality benchmarks quickly lose consumer trust. Complying with international standards is of vital importance for companies.",
      {
        hint: "Türkçesi: Yoğun küresel rekabet ve katı tüketiciyi koruma yasalarıyla damgalanmış bir çağda, işin kolaya kaçılması ölümcüldür. Tanınmış uluslararası kalite kıyaslamalarını karşılayamayan işletmeler tüketici güvenini hızla kaybeder. Şirketler için uluslararası standartlara uyum sağlamak hayati önem taşır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-9",
      [
        "Extracting valuable lessons from historical miscalculations establishes the foundation for future victories.",
        "Completely ignoring past operational failures is the secret to achieving rapid enterprise growth.",
        "Previous setbacks bear little relevance to modern corporate strategic planning initiatives.",
        "Long-term commercial success relies entirely on sheer luck rather than iterative learning.",
      ],
      0,
      "Every major breakthrough is built upon a mountain of discarded prototypes and failed experiments. Intelligent organizations conduct post-mortem analyses whenever a project deviates from expectations. Learning from past mistakes forms the basis of future successes.",
      {
        hint: "Türkçesi: Her büyük çığır açan gelişme, çöpe atılmış prototipler ve başarısız deneylerden oluşan bir dağın üzerine inşa edilir. Akıllı kuruluşlar, bir proje beklentilerden saparsa olay sonrası analizler gerçekleştirir. Geçmiş hatalardan ders çıkarmak gelecekteki başarıların temelini oluşturur.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-10",
      [
        "Traditional retail and service frameworks remain completely immune to digital disruptions.",
        "Technological progression has stagnated noticeably across major industrial sectors.",
        "Rapid technological innovations are fundamentally reshaping legacy commercial models worldwide.",
        "Enterprises continue relying on obsolete analog processes without adopting software tools.",
      ],
      2,
      "Artificial intelligence, cloud computing, and big data analytics are rewriting the rules of commerce. Companies that fail to digitize their core operations risk obsolescence within a single decade. Technological advancements are rapidly transforming traditional business models.",
      {
        hint: "Türkçesi: Yapay zeka, bulut bilişim ve büyük veri analitiği ticaretin kurallarını yeniden yazıyor. Temel operasyonlarını dijitalleştirmeyen şirketler tek bir on yılda eskiyip ortadan kalkma riskiyle karşı karşıyadır. Teknolojik gelişmeler geleneksel iş modellerini hızla dönüştürüyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-11",
      [
        "Ömer strongly advocated for retaining legacy marketing workflows within the firm.",
        "Marketing department output plummeted despite Ömer's structural interventions.",
        "The executive committee rejected all of Ömer's proposals for optimizing sales workflows.",
        "Ömer formulated innovative operational frameworks to elevate marketing division productivity.",
      ],
      3,
      "To keep pace with fast-moving consumer trends, our promotional teams needed a workflow overhaul. Ömer evaluated existing bottlenecks and introduced streamlined automation scripts. Ömer proposed new methods to improve the performance of the marketing department.",
      {
        hint: "Türkçesi: Hızla değişen tüketici trendlerine ayak uydurabilmek için tanıtım ekiplerimizin iş akışını elden geçirmesi gerekiyordu. Ömer mevcut darboğazları değerlendirdi ve sadeleştirilmiş otomasyon betikleri tanıttı. Ömer pazarlama departmanının performansını artırmak için yeni yöntemler önerdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-12",
      [
        "Nisa featured prominently as a keynote speaker addressing global macroeconomic policy trends.",
        "Nisa attended the international economic summit merely as a silent observer.",
        "Conference organizers abruptly canceled the scheduled panel discussion on monetary policy.",
        "Nisa declined the official invitation to address the multinational economic forum.",
      ],
      0,
      "Academic recognition often leads to invitations to influence public discourse at elite gatherings. Nisa prepared an insightful keynote addressing income inequality and trade regulations. Nisa participated as a speaker in the panel organized on global economic policies.",
      {
        hint: "Türkçesi: Akademik tanınırlık genellikle elit toplantılarda kamusal söylemi etkileme davetlerine yol açar. Nisa gelir eşitsizliğini ve ticaret düzenlemelerini ele alan içgörülü bir ana konuşma hazırladı. Nisa küresel ekonomi politikaları üzerine düzenlenen panelde konuşmacı olarak yer aldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-13",
      [
        "The corporation suffered a devastating data breach despite extensive cybersecurity defenses.",
        "Network security architecture remained severely outdated, leaving database vulnerabilities exposed.",
        "Şahin successfully neutralized emerging cyber threats by systematically updating security protocols.",
        "Şahin neglected to patch critical software vulnerabilities before the malicious exploit occurred.",
      ],
      2,
      "Sophisticated phishing attacks and ransomware syndicates pose a constant hazard to digital infrastructure. By conducting rigorous penetration testing and reinforcing encryption standards, our IT lead averted disaster. Şahin prevented potential cyber attacks by updating data security protocols.",
      {
        hint: "Türkçesi: Sofistike oltalama saldırıları ve fidye yazılımı sendikaları dijital altyapı için sürekli bir tehlike oluşturmaktadır. Sıkı sızma testleri gerçekleştirerek ve şifreleme standartlarını güçlendirerek BT liderimiz felaketi önledi. Şahin veri güvenliği protokollerini güncelleyerek potansiyel siber saldırıları engelledi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-14",
      [
        "Vildan declined the prestigious offer to curate the municipal historical art showcase.",
        "The retrospective art exhibition faced harsh criticism for lacking a cohesive thematic core.",
        "Vildan chose to focus exclusively on avant-garde sculpture in her museum curation.",
        "Vildan curated an extensive gallery exhibition chronicling centuries of artistic metamorphosis.",
      ],
      3,
      "Bringing historical masterworks together requires both aesthetic vision and rigorous archival research. Vildan spent over a year collaborating with international galleries to secure rare canvases. Vildan curated a comprehensive exhibition addressing transformations in art history.",
      {
        hint: "Türkçesi: Tarihi başyapıtları bir araya getirmek hem estetik vizyon hem de titiz arşiv araştırması gerektirir. Vildan nadir tuvalleri güvence altına almak için uluslararası galerilerle bir yıldan fazla iş birliği yaptı. Vildan sanat tarihindeki dönüşümleri ele alan kapsamlı bir serginin küratörlüğünü yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-15",
      [
        "The corporation's controversial resolution sparked prolonged debates among major shareholders.",
        "Institutional investors unanimously ratified the enterprise's radical restructuring initiative.",
        "Executive management enacted the controversial policy shift without informing stakeholders.",
        "Shareholders displayed total apathy toward the impending corporate reorganization plan.",
      ],
      0,
      "When a publicly traded company alters its core dividend distribution model, friction is inevitable. Board members weighed short-term capital retention against long-term investor satisfaction. This radical decision made by the company led to long discussions among shareholders.",
      {
        hint: "Türkçesi: Halka açık bir şirket temel kar payı dağıtım modelini değiştirdiğinde sürtüşme kaçınılmazdır. Yönetim kurulu üyeleri kısa vadeli sermaye tutmayı uzun vadeli yatırımcı memnuniyetine karşı tarttı. Şirketin aldığı bu kökten karar hissedarlar arasında uzun tartışmalara yol açtı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-16",
      [
        "Household purchasing patterns remain entirely immune to fluctuating national inflation indices.",
        "Escalating price indices unexpectedly encouraged shoppers to invest heavily in luxury assets.",
        "Soaring inflation figures exert an immediate psychological and financial pressure on consumer spending.",
        "Retail markets stabilized almost instantly despite record-breaking national inflation spikes.",
      ],
      2,
      "When the cost of essential commodities and housing climbs faster than average wages, households tighten budgets. Consumer confidence indexes drop as families prioritize necessities over discretionary retail goods. High inflation rates directly affect consumer spending habits.",
      {
        hint: "Türkçesi: Temel malların ve konutların maliyeti ortalama ücretlerden daha hızlı tırmandığında haneler bütçelerini kısar. Aileler keyfi perakende mallar yerine zorunlu ihtiyaçlara öncelik verdikçe tüketici güven endeksleri düşer. Yüksek enflasyon oranları tüketici harcama alışkanlıklarını doğrudan etkiler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-17",
      [
        "Ömer insisted on preserving manual spreadsheet calculations for financial tracking within the firm.",
        "The executive board abandoned plans to adopt machine learning software across divisions.",
        "Overall staff productivity dropped noticeably following the rollout of automated analytics tools.",
        "Ömer seamlessly embedded artificial intelligence analytics instruments into internal corporate workflows.",
      ],
      3,
      "To extract actionable insights from raw transactional data, human intuition alone is no longer sufficient. Ömer bridged the gap between raw data pipelines and executive dashboards by deploying smart algorithms. Ömer integrated AI-powered analytics tools into company processes.",
      {
        hint: "Türkçesi: Ham işlem verilerinden eyleme geçirilebilir içgörüler elde etmek için artık yalnız insan sezgisi yeterli değildir. Ömer, akıllı algoritmalar devreye sokarak ham veri hatları ile yönetici panoları arasındaki boşluğu kapattı. Ömer yapay zeka destekli analitik araçlarını şirket süreçlerine entegre etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-18",
      [
        "Nisa expertly mediated deep cultural divides while directing a complex international coalition.",
        "Nisa abruptly withdrew from the multinational humanitarian initiative due to personal conflicts.",
        "The cross-border partnership collapsed entirely because of insurmountable linguistic barriers.",
        "Nisa completely disregarded local customs while executing the global expansion strategy.",
      ],
      0,
      "Leading teams composed of individuals from diverse cultural backgrounds requires exceptional empathy. Nisa established clear communication channels that respected varied cultural norms and working styles. Nisa overcame cultural barriers while coordinating a multinational project.",
      {
        hint: "Türkçesi: Farklı kültürel kökenlerden bireylerden oluşan ekiplere liderlik etmek olağanüstü bir empati gerektirir. Nisa, çeşitli kültürel normlara ve çalışma stillerine saygı duyan açık iletişim kanalları kurdu. Nisa çok uluslu bir projeyi koordine ederken kültürel engelleri aştı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-19",
      [
        "Şahin struggled to comprehend the basic accounting metrics presented in corporate balance sheets.",
        "Şahin predicted highly profitable investment opportunities by meticulously auditing intricate financial statements.",
        "Lucrative market opportunities vanished because the financial analytics team arrived late.",
        "Şahin relied entirely on intuitive guesswork rather than quantitative data when trading equities.",
      ],
      1,
      "Spotting undervalued market assets requires an analytical eye capable of reading between lines of data. Şahin cross-examined cash flow reports, debt-to-equity ratios, and quarterly earnings statements. Şahin anticipated investment opportunities by analyzing complex financial statements.",
      {
        hint: "Türkçesi: Değeri düşük piyasa varlıklarını fark etmek, verilerin satır aralarını okuyabilen analitik bir göz gerektirir. Şahin nakit akışı raporlarını, borç-öz sermaye oranlarını ve üç aylık kazanç tablolarını çapraz inceledi. Şahin karmaşık mali tabloları analiz ederek yatırım fırsatlarını öngördü.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-20",
      [
        "The controversial renovation project severely compromised vital elements of the ancient monument.",
        "Modern plastic and concrete replaced all original timber framework during the reconstruction.",
        "Vildan ensured that structural restoration efforts strictly respected the edifice's historic identity.",
        "Vildan showed blatant disregard for architectural authenticity during the restoration phase.",
      ],
      2,
      "Preserving heritage buildings means balancing modern safety codes with deep architectural reverence. Every stone facade and ornate molding required careful stabilization rather than total replacement. Vildan took care to preserve the historical texture during the architectural restoration process.",
      {
        hint: "Türkçesi: Miras binaları korumak, modern güvenlik yönetmelikleri ile derin mimari saygıyı dengelemek anlamına gelir. Her taş cephe ve süslü pervaz, tamamen değiştirmek yerine dikkatli bir stabilizasyon gerektiriyordu. Vildan, mimari restorasyon sürecinde tarihi dokuyu korumaya özen gösterdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-21",
      [
        "Concealing internal operational details has proven most effective for customer retention.",
        "Open corporate communication policies significantly reinforce long-term consumer brand loyalty.",
        "Consumer brand allegiance evaporates instantly whenever companies publish supply chain data.",
        "Modern shoppers exhibit total indifference toward corporate ethics or transparency metrics.",
      ],
      1,
      "Today's consumers demand accountability, forcing brands to openly share their values and challenges. When organizations admit mistakes candidly and communicate clearly, public trust deepens. Transparent corporate communication strategies increase brand loyalty.",
      {
        hint: "Türkçesi: Günümüz tüketicileri hesap verebilirlik talep ederek markaları değerlerini ve zorluklarını açıkça paylaşmaya zorlamaktadır. Kuruluşlar hatalarını açıkça kabul ettiğinde ve net iletişim kurduğunda kamuoyu güveni derinleşir. Şeffaf kurumsal iletişim stratejileri marka sadakatini artırır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-22",
      [
        "The organization's overall procurement expenses surged after changing raw material vendors.",
        "Ömer renewed contracts with legacy suppliers despite skyrocketing component prices.",
        "Procurement negotiations hit a permanent deadlock, preventing any budgetary relief.",
        "Ömer established a diversified supplier network specifically to suppress overhead expenditures.",
      ],
      3,
      "Controlling operational overhead without compromising product quality is a delicate balancing act. By sourcing competitive bids from global vendors, our logistics lead optimized expenditures. Ömer established a new supplier network in order to reduce operational costs.",
      {
        hint: "Türkçesi: Ürün kalitesinden ödün vermeden operasyonel genel giderleri kontrol etmek hassas bir dengeleme eylemidir. Küresel satıcılardan rekabetçi teklifler bularak lojistik liderimiz harcamaları optimize etti. Ömer işletme maliyetlerini düşürmek için yeni bir tedarikçi ağı kurdu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-23",
      [
        "Nisa rigorously tested prospective emergency contingencies beforehand as part of robust risk governance.",
        "Enterprise leadership ignored potential catastrophic scenarios until market crises materialized.",
        "Existing risk management frameworks completely lacked protocols for unexpected supply shocks.",
        "Nisa dismissed emergency simulation exercises as an unproductive administrative distraction.",
      ],
      0,
      "Waiting for a disaster to strike before formulating a response plan is a recipe for corporate collapse. Nisa simulated severe financial shocks and operational outages to measure system resilience. Nisa tested potential crisis scenarios in advance within the framework of risk management.",
      {
        hint: "Türkçesi: Bir müdahale planı oluşturmadan önce bir felaketin vurmasını beklemek kurumsal çöküş için bir reçetedir. Nisa, sistem direncini ölçmek için şiddetli finansal şokları ve operasyonel kesintileri simüle etti. Nisa risk yönetimi çerçevesinde olası kriz senaryolarını önceden test etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-24",
      [
        "The software engineering department clung strictly to rigid, sequential waterfall project models.",
        "Feature deployment timelines extended indefinitely following the adoption of new workflows.",
        "Şahin championed iterative agile development methodologies to accelerate software product delivery.",
        "Şahin discarded modern software engineering frameworks in favor of legacy programming.",
      ],
      2,
      "Releasing software updates once a year leaves companies vulnerable to agile competitors. By breaking development into rapid two-week sprints, our tech lead transformed production output. Şahin adopted agile methodologies to accelerate the software development lifecycle.",
      {
        hint: "Türkçesi: Yılda bir kez yazılım güncellemeleri yayınlamak şirketleri çevik rakiplere karşı savunmasız bırakır. Geliştirmeyi hızlı iki haftalık sprintlere bölerek teknoloji liderimiz üretim çıktısını dönüştürdü. Şahin, yazılım geliştirme yaşam döngüsünü hızlandırmak için çevik metodolojileri benimsedi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-25",
      [
        "Vildan publicly opposed multilateral environmental treaties during legislative assemblies.",
        "World governments systematically neglected ecological preservation pacts at recent climate forums.",
        "Vildan argued that conservation agreements act as barriers to developing economies.",
        "Vildan passionately advocated for international diplomatic accords aimed at protecting global biodiversity.",
      ],
      3,
      "Defending natural habitats requires coordinated global action transcending national borders. Vildan drafted policy recommendations highlighting the economic value of thriving ecosystems. Vildan defended international treaties regarding the preservation of biodiversity.",
      {
        hint: "Türkçesi: Doğal yaşam alanlarını savunmak, ulusal sınırları aşan koordine küresel eylem gerektirir. Vildan, gelişen ekosistemlerin ekonomik değerini vurgulayan politika önerileri taslak haline getirdi. Vildan biyolojik çeşitliliğin korunmasına ilişkin uluslararası anlaşmaları savundu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-26",
      [
        "The interdisciplinary research team published exhaustive findings on green energy adoption rates.",
        "Government scientists deliberately withheld critical data regarding photovoltaic efficiency metrics.",
        "The peer-reviewed study contained major calculation errors regarding carbon capture output.",
        "Researchers concluded prematurely that large-scale renewable transition remains financially impossible.",
      ],
      0,
      "Comprehensive data collection is essential when advising lawmakers on national energy policy. Our research unit analyzed five years of solar and wind integration across municipal grids. The research team published comprehensive findings on renewable energy adoption.",
      {
        hint: "Türkçesi: Ulusal enerji politikası konusunda yasa koyuculara tavsiyede bulunurken kapsamlı veri toplamak esastır. Araştırma birimimiz belediye şebekelerindeki beş yıllık güneş ve rüzgar entegrasyonunu analiz etti. Araştırma ekibi yeşil enerji benimsenmesi üzerine kapsamlı bulgular yayınladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-27",
      [
        "City planners consistently prioritized high-density commercial concrete over neighborhood parks.",
        "Eminent urban designers stressed the critical necessity of expanding municipal green zones.",
        "Local residents staged protests against the removal of mature trees for parking lots.",
        "Real estate developers completely bypassed environmental zoning laws in their master plans.",
      ],
      1,
      "Concrete jungles trap heat and diminish urban quality of life for residents. Integrating parks and tree-lined corridors into city planning is vital for public health. Urban planners emphasized the necessity of expanding public green spaces.",
      {
        hint: "Türkçesi: Beton ormanları ısıyı hapseder ve sakinlerin kentsel yaşam kalitesini düşürür. Parkları ve ağaç dikili koridorları şehir planlamasına entegre etmek halk sağlığı için hayati önem taşır. Şehir plancıları halka açık yeşil alanların genişletilmesi gerektiğini vurguladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-28",
      [
        "The outgoing executive officer launched a bitter legal battle to retain control.",
        "Shareholders spent months struggling to identify a competent corporate leader.",
        "The executive recruitment committee was forced to extend its application deadline.",
        "The board of directors voted unanimously to appoint an accomplished new chief executive.",
      ],
      3,
      "Choosing a successor for a major enterprise requires absolute alignment among stakeholders. After reviewing numerous executive profiles, the board reached a harmonious consensus. The board of directors appointed a new chief executive officer unanimously.",
      {
        hint: "Türkçesi: Büyük bir işletme için bir halef seçmek, paydaşlar arasında mutlak uyum gerektirir. Çok sayıda yönetici profilini inceledikten sonra yönetim kurulu uyumlu bir fikir birliğine varıdı. Yönetim kurulu oy birliğiyle yeni bir icra kurulu başkanı atadı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-29",
      [
        "Financial pundits anticipate a catastrophic worldwide depression in the coming quarters.",
        "Macroeconomic forecasters project steady, moderate expansion across developing markets next year.",
        "Global market indicators point ominously toward sudden hyperinflationary spirals.",
        "Institutional investors remain deeply pessimistic regarding commercial enterprise prospects.",
      ],
      1,
      "Despite lingering geopolitical tensions, emerging economies show remarkable resilience. Central bank monetary policies appear to be curbing extreme price volatility effectively. Economic analysts predict moderate growth across emerging markets next year.",
      {
        hint: "Türkçesi: Süregelen jeopolitik gerilimlere rağmen gelişen ekonomiler dikkate değer bir direnç göstermektedir. Merkez bankası para politikaları aşırı fiyat dalgalanmalarını etkili bir şekilde dizginliyor gibi görünüyor. Ekonomik analistler gelecek yıl gelişen piyasalarda ılımlı bir büyüme öngörüyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-30",
      [
        "Tuition costs escalated dramatically across all undergraduate degree programs this academic year.",
        "Severe endowment funding cuts forced the university to cancel numerous student grants.",
        "The administration restricted financial aid eligibility exclusively to varsity athletes.",
        "The university established a groundbreaking scholarship initiative supporting economically disadvantaged scholars.",
      ],
      3,
      "Access to elite higher education should depend on intellectual capability, not family wealth. University leadership redirected alumni donations to create a comprehensive tuition-waiver fund. The university launched an innovative scholarship program for disadvantaged students.",
      {
        hint: "Türkçesi: Elit yükseköğretime erişim aile servetine değil entelektüel kapasiteye bağlı olmalıdır. Üniversite yönetimi kapsamlı bir öğrenim ücreti muafiyet fonu oluşturmak için mezun bağışlarını yönlendirdi. Üniversite dezavantajlı öğrencileri destekleyen çığır açan bir burs programı başlattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-31",
      [
        "Environmental coalitions petitioned governments to mandate immediate caps on industrial carbon emissions.",
        "Heavy manufacturing executives lobbied aggressively against stringent environmental compliance rules.",
        "Legislators voted to postpone mandatory climate action targets until the following decade.",
        "National carbon pricing mechanisms failed to generate noticeable ecological improvements.",
      ],
      0,
      "Rising global temperatures leave no time for half-measures or voluntary corporate targets. Scientists and activists are demanding legally binding restrictions on fossil fuel usage. Environmental activists urged governments to curb carbon emissions immediately.",
      {
        hint: "Türkçesi: Yükselen küresel sıcaklıklar yarım önlemlere veya gönüllü kurumsal hedeflere zaman bırakmıyor. Bilim insanları ve aktivistler fosil yakıt kullanımına yasal olarak bağlayıcı kısıtlamalar getirilmesini talep ediyor. Çevre aktivistleri hükümetleri karbon emisyonlarını derhal dizginlemeye çağırdı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-32",
      [
        "Art authenticators revealed that several prominent gallery masterpieces were clever forgeries.",
        "The historic exhibition broke all previous attendance records over its opening weekend.",
        "The national gallery acquired a magnificent collection of Renaissance oil paintings.",
        "Conservators restored damaged canvas textures using advanced chemical bonding agents.",
      ],
      2,
      "Securing masterworks from the fifteenth century requires diplomatic finesse and deep endowments. Visitors can now examine rare portraits and religious iconography up close in gallery hall four. The museum acquired a rare collection of Renaissance oil paintings.",
      {
        hint: "Türkçesi: On beşinci yüzyıldan başyapıtlar temin etmek diplomatik incelik ve derin fonlar gerektirir. Ziyaretçiler artık dördüncü galeri salonunda nadir portreleri ve dini ikonografiyi yakından inceleyebilir. Müze, Rönesans yağlıboya tablolarından oluşan nadir bir koleksiyon edindi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-33",
      [
        "Traditional postal mail delivery remains the dominant mode of international messaging.",
        "Telecommunications grids suffered catastrophic widespread failures during the winter blizzard.",
        "Legislative bodies imposed rigid technical caps on broadband data transmission speeds.",
        "Breakthrough technological innovations have completely restructured modern telecommunications infrastructure.",
      ],
      3,
      "Fiber optics, 5G networks, and satellite constellations have erased geographical communication barriers. Information flows across continents in milliseconds, empowering global remote collaboration. Technological innovations have revolutionized modern telecommunication networks.",
      {
        hint: "Türkçesi: Fiber optikler, 5G ağları ve uydu takımyıldızları coğrafi iletişim engellerini ortadan kaldırdı. Bilgi kıtalar arasında milisaniyeler içinde akarak küresel uzaktan işbirliğini güçlendiriyor. Teknolojik yenilikler modern telekomünikasyon ağlarında devrim yarattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-34",
      [
        "Public health authorities initiated a comprehensive nationwide immunization literacy campaign.",
        "Regional hospitals faced critical shortages of sterile surgical equipment and vaccines.",
        "Biomedical researchers engineered a revolutionary treatment protocol for chronic ailments.",
        "Healthcare personnel organized strikes demanding better compensation and safer conditions.",
      ],
      0,
      "Combating preventable infectious diseases requires widespread public education and accessible clinics. Medical professionals traveled to rural districts to administer vaccines and answer questions. Public health officials launched a nationwide vaccination awareness campaign.",
      {
        hint: "Türkçesi: Önlenebilir bulaşıcı hastalıklarla mücadele, yaygın halk eğitimi ve erişilebilir klinikler gerektirir. Sağlık profesyonelleri aşı yapmak ve soruları yanıtlamak için kırsal bölgelere seyahat etti. Halk sağlığı yetkilileri ülke çapında bir aşılama farkındalık kampanyası başlattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-35",
      [
        "The high-rise commercial tower project was canceled due to critical structural foundation flaws.",
        "Engineers incorporated recycled steel and smart glass into the sustainable skyscraper.",
        "Municipal inspectors approved the multi-use complex following rigorous safety audits.",
        "The progressive architectural studio captured an international prize for eco-friendly building engineering.",
      ],
      3,
      "Designing structures that minimize energy consumption while maximizing aesthetic appeal is challenging. Judges praised the building's natural ventilation systems and solar integration. The architectural firm won an international award for sustainable building design.",
      {
        hint: "Türkçesi: Estetik çekiciliği maksimize ederken enerji tüketimini minimize eden yapılar tasarlamak zordur. Jüri, binanın doğal havalandırma sistemlerini ve güneş enerjisi entegrasyonunu övdü. Mimarlık stüdyosu çevre dostu bina mühendisliği dalında uluslararası bir ödül kazandı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-36",
      [
        "Conservationists tracked animal migration routes using lightweight satellite telemetry collars.",
        "Leading geneticists cooperated closely to sequence the complete DNA of a critically endangered mammal.",
        "Pampas poaching crises forced wildlife rangers to relocate vulnerable herds inland.",
        "Destruction of natural wilderness remains the single greatest driver of global wildlife loss.",
      ],
      1,
      "Understanding the genetic diversity of declining animal populations is vital for survival breeding. Specialists extracted tissue samples to map chromosomal markers in high-security laboratories. Leading scientists collaborated to sequence the genome of an endangered species.",
      {
        hint: "Türkçesi: Azalan hayvan popülasyonlarının genetik çeşitliliğini anlamak, neslin devamı için üretme açısından hayati önem taşır. Uzmanlar yüksek güvenlikli laboratuvarlarda kromozomal belirteçleri haritalandırmak için doku örnekleri çıkardı. Önde gelen bilim insanları tehlike altındaki bir türün genomunu dizilemek için iş birliği yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-37",
      [
        "Literary reviewers praised the author's meticulous historical research and fluid prose style.",
        "The biographical volume dominated bestseller charts across multiple international territories.",
        "Studio executives quickly acquired film adaptation rights following the book's release.",
        "The publishing imprint launched a critically acclaimed biography of a visionary political reformer.",
      ],
      3,
      "Unearthing forgotten diaries and government archives brings historical figures back to life. Readers gain deep insight into the personal sacrifices behind monumental political shifts. The publishing house released an acclaimed biography of a political pioneer.",
      {
        hint: "Türkçesi: Unutulmuş günlükleri ve hükümet arşivlerini gün ışığına çıkarmak tarihi figürleri yeniden hayata döndürür. Okuyucular anıtsal siyasi değişimlerin arkasındaki kişisel fedakarlıklar hakkında derin bir içgörü kazanır. Yayınevi, siyasi bir öncünün beğenilen biyografisini yayınladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-38",
      [
        "Peace negotiations collapsed entirely after delegations deadlocked over territorial borders.",
        "International mediators successfully brokered a comprehensive, permanent ceasefire treaty.",
        "Humanitarian supply convoys entered contested zones following neutral nation mediation.",
        "The historic peace pact established heavily policed demilitarized buffers.",
      ],
      1,
      "Ending decades of armed conflict requires patience, compromise, and trusted neutral arbiters. Diplomats worked through sleepless nights in Geneva to finalize troop withdrawal schedules. International diplomats successfully negotiated a permanent ceasefire agreement.",
      {
        hint: "Türkçesi: Onlarca yıllık silahlı çatışmayı sona erdirmek sabır, uzlaşma ve güvenilir tarafsız hakemler gerektirir. Diplomatlar birlik çekilme takvimlerini sonuçlandırmak için Cenevre'de uykusuz geceler geçirdi. Uluslararası diplomatlar kalıcı bir ateşkes anlaşmasını başarıyla müzakere etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-39",
      [
        "The national space administration successfully touched down a robotic scientific rover on Mars.",
        "Astrophysicists analyzed mineral composition data transmitted by the interplanetary probe.",
        "Engineers designed resilient solar panel arrays capable of surviving Martian dust storms.",
        "The interplanetary mission yielded unprecedented geological insights regarding the red planet.",
      ],
      0,
      "Landing a complex laboratory vehicle on another world is an extraordinary engineering feat. Ground control teams monitored telemetry anxiously as the craft entered the thin atmosphere. The aerospace agency successfully landed a robotic rover on Mars.",
      {
        hint: "Türkçesi: Başka bir dünyaya karmaşık bir laboratuvar aracı indirmek olağanüstü bir mühendislik başarısıdır. Araç ince atmosfere girerken yer kontrol ekipleri telemetriyi endişeyle izledi. Uzay ajansı Mars'a robotik bir bilimsel keşif aracı indirmeyi başardı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-40",
      [
        "Traditional standardized testing frameworks often fail to measure student imagination.",
        "Secondary schools integrated foundational software coding into core graduation requirements.",
        "Progressive educators strongly advocate prioritizing analytical reasoning over rote memorization.",
        "Instructors reported overwhelmingly positive student engagement following interactive lessons.",
      ],
      2,
      "Memorizing facts for an exam no longer prepares young people for a rapidly shifting workforce. Curriculums must foster problem-solving, collaboration, and questioning abilities. Educational reformers advocate for critical thinking over rote memorization.",
      {
        hint: "Türkçesi: Bir sınav için gerçekleri ezberlemek, gençleri artık hızla değişen bir işgücüne hazırlamamaktadır. Müfredatlar problem çözme, işbirliği ve sorgulama yeteneklerini teşvik etmelidir. Eğitim reformcuları ezberci öğrenme yerine eleştirel düşünceyi savunuyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-41",
      [
        "Unchecked ocean acidification poses an immediate existential peril to global aquatic biodiversity.",
        "Conservation coalitions established heavily guarded marine sanctuaries along fragile coasts.",
        "Researchers monitored seawater temperature fluctuations to study coral bleaching phenomena.",
        "Marine biologists uncovered breathtaking, thriving coral reef colonies in deep ocean trenches.",
      ],
      3,
      "Exploring unexplored oceanic depths often reveals unexpected reservoirs of marine life. Submersible expeditions documented colorful invertebrate species flourishing far below sunlight zones. Marine biologists discovered vibrant coral reef ecosystems in deep waters.",
      {
        hint: "Türkçesi: Keşfedilmemiş okyanus derinliklerini incelemek genellikle beklenmeyen deniz yaşamı rezervlerini ortaya çıkarır. Deniz altı keşif gezileri, güneş ışığı bölgelerinin çok altında gelişen renkli omurgasız türlerini belgeledi. Deniz biyologları derin sularda canlı mercan resifi ekosistemleri keşfetti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-42",
      [
        "Daily commuters enthusiastically welcomed the addition of rapid subway lines and hybrid buses.",
        "The municipal government sanctioned funding for a massive public transit network expansion.",
        "Extensive infrastructure construction triggered temporary street closures and detour routes.",
        "Public transport ridership surged dramatically immediately following fare restructuring.",
      ],
      1,
      "Alleviating chronic urban congestion requires reliable, high-capacity mass transit systems. City planners designed new routes connecting suburban neighborhoods directly to downtown hubs. The city council approved funding for an ambitious public transit expansion.",
      {
        hint: "Türkçesi: Kronik kentsel sıkışıklığı hafifletmek güvenilir, yüksek kapasiteli toplu taşıma sistemleri gerektirir. Şehir plancıları banliyö mahallelerini doğrudan şehir merkezi merkezlerine bağlayan yeni rotalar tasarladı. Belediye meclisi iddialı bir toplu taşıma genişlemesi için finansmanı onayladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-43",
      [
        "Prolonged daily screen time correlates directly with elevated anxiety disorders among teenagers.",
        "Digital detox retreats gained immense popularity among professionals seeking mental equilibrium.",
        "Cognitive psychologists investigate how social media recommendation algorithms impair human attention spans.",
        "Clinical researchers recommended establishing strict boundaries regarding personal device usage.",
      ],
      2,
      "Endless scrolling through bite-sized video feeds rewires how our brains process narrative. Studies indicate that constant notification triggers disrupt deep focus and memory retention. Psychologists study the impact of social media algorithms on attention spans.",
      {
        hint: "Türkçesi: Küçük video akışlarında sonsuz gezinme, beyinlerimizin anlatıyı işleme biçimini yeniden yapılandırır. Araştırmalar, sürekli bildirim tetikleyicilerinin derin odaklanmayı ve hafıza kalıcılığını bozduğunu gösteriyor. Psikologlar sosyal medya algoritmalarının dikkat süreleri üzerindeki etkisini inceliyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-44",
      [
        "Master chefs demonstrated time-honored fermentation, curing, and open-fire cooking methods.",
        "Festival visitors sampled heirloom grains and organic farm-to-table culinary creations.",
        "Food historians delivered lectures examining the cultural evolution of ancient diets.",
        "The prestigious culinary academy hosted a festival honoring ancient indigenous food heritage.",
      ],
      3,
      "Preserving ancestral culinary traditions protects agricultural diversity and cultural memory. Chefs from remote regions gathered to share recipes passed down through generations. The culinary institute hosted a festival celebrating indigenous heritage food.",
      {
        hint: "Türkçesi: Ata mutfak geleneklerini korumak tarımsal çeşitliliği ve kültürel hafızayı korur. Uzak bölgelerden şefler nesilden nesile aktarılan tarifleri paylaşmak için bir araya geldi. Mutfak enstitüsü yerli miras yemeklerini kutlayan bir festivale ev sahipliği yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-45",
      [
        "Dig sites yielded remarkably well-preserved ceramic vessels, bronze ornaments, and coinage.",
        "Advanced radiocarbon analysis dated the newly uncovered architectural ruins to 2500 BCE.",
        "Field archaeologists excavated fascinating artifacts belonging to an unrecorded trading empire.",
        "Historians redrew ancient maritime trade route maps based on these material discoveries.",
      ],
      2,
      "Sifting carefully through layers of buried earth brings lost civilizations back into the light. Every broken shard of pottery tells a story of commerce, art, and daily survival. Archaeologists unearthed artifacts belonging to an ancient trading civilization.",
      {
        hint: "Türkçesi: Gömülü toprak katmanlarını dikkatle elemek kayıp medeniyetleri yeniden ışığa çıkarır. Her kırık çanak çömlek parçası ticaret, sanat ve günlük hayatta kalma hikayesi anlatır. Arkeologlar antik bir ticaret medeniyetine ait eserler ortaya çıkardı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-46",
      [
        "Respected music critics praised the guest conductor's fresh interpretation of classical standards.",
        "Tickets for the charity gala concert sold out within minutes of release.",
        "The classical music event raised substantial funds for youth conservatory scholarships.",
        "The national symphony orchestra delivered a breathtaking performance in the grand auditorium.",
      ],
      3,
      "Acoustic perfection and synchronized musicianship filled the hall during the opening movement. Violins, cellos, and brass instruments blended seamlessly under masterful direction. The national orchestra performed a magnificent symphony at the concert hall.",
      {
        hint: "Türkçesi: Açılış bölümü sırasında salonda akustik mükemmellik ve senkronize müzisyenlik hakimdi. Kemanlar, çellolar ve nefesli çalgılar usta bir yönetim altında kusursuz bir şekilde harmanlandı. Ulusal orkestra konser salonunda muhteşem bir senfoni icra etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-47",
      [
        "Global renewable energy investments surpassed traditional fossil fuel funding for the first time.",
        "Photovoltaic and wind turbine generation costs plummeted across international energy exchanges.",
        "Major utility corporations aggressively transitioned their grid infrastructure toward green power.",
        "Government tax incentives accelerated residential solar panel installations nationwide.",
      ],
      0,
      "Market forces and climate urgency have permanently altered the trajectory of global energy. Investors are pouring capital into clean technology because it offers superior long-term yields. Renewable energy investments surpassed fossil fuel funding for the first time.",
      {
        hint: "Türkçesi: Piyasa güçleri ve iklim aciliyeti küresel enerjinin yörüngesini kalıcı olarak değiştirdi. Yatırımcılar temiz teknolojiye sermaye akıtıyor çünkü üstün uzun vadeli getiriler sunuyor. Yenilenebilir enerji yatırımları ilk kez geleneksel fosil yakıt finansmanını geride bıraktı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-48",
      [
        "Vulnerable coastal towns executed orderly evacuations ahead of the dangerous storm surge.",
        "Emergency civil defense teams staged rescue watercraft and generator supplies inland.",
        "Meteorological services tracked an exceptionally destructive hurricane churning toward mainland shores.",
        "Advanced satellite telemetry provided high-resolution forecasting data for disaster response.",
      ],
      2,
      "Warm ocean temperatures fueled the rapid intensification of the tropical weather system. Forecasters issued warnings days in advance, saving countless lives through preparedness. Meteorologists tracked an unusually powerful hurricane heading toward land.",
      {
        hint: "Türkçesi: Ilık okyanus sıcaklıkları tropikal hava sisteminin hızla şiddetlenmesini tetikledi. Tahminciler günler öncesinden uyarılarda bulunarak hazırlık yoluyla sayısız hayat kurtardı. Meteorologlar karaya doğru ilerleyen olağanüstü güçlü bir kasırgayı takip etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-49",
      [
        "Upcoming fiction writers pitched their manuscript concepts directly to acquisitions editors.",
        "Engaging panel discussions investigated the shifting economics of digital publishing platforms.",
        "Open-air poetry recitals drew massive, enthusiastic crowds to the park pavilion.",
        "The international literary festival organized masterclasses directed by award-winning novelists.",
      ],
      3,
      "Celebrating the written word brings together storytellers and avid readers from afar. Participants discussed character development, narrative structure, and publishing realities. The literary festival featured workshops led by prize-winning novelists.",
      {
        hint: "Türkçesi: Yazılı kelimeyi kutlamak, hikaye anlatıcılarını ve hevesli okuyucuları uzaktan bir araya getirir. Katılımcılar karakter gelişimini, anlatı yapısını ve yayıncılık gerçeklerini tartıştı. Edebiyat festivali ödüllü romancıların liderlik ettiği atölyelere ev sahipliği yaptı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-b2-50",
      [
        "Delegates signed a binding multilateral treaty criminalizing international state-sponsored hacking.",
        "Leading software executives committed to implementing end-to-end encryption across platforms.",
        "Intelligence agencies established secure channels for sharing threat intelligence regarding attacks.",
        "World leaders convened a special summit addressing escalating cybersecurity threats and data privacy.",
      ],
      3,
      "As critical infrastructure becomes increasingly digitized, protecting networks is a matter of security. Representatives from over fifty nations debated legal frameworks for digital borders. Global leaders convened to address cybersecurity threats and data privacy.",
      {
        hint: "Türkçesi: Kritik altyapı giderek dijitalleştikçe ağları korumak bir güvenlik meselesi haline gelmektedir. Elliden fazla ulusun temsilcileri dijital sınırlar için yasal çerçeveleri tartıştılar. Dünya liderleri tırmanan siber güvenlik tehditlerini ve veri gizliliğini ele almak için özel bir zirvede toplandı.",
      },
    ),
  ],
  C1: (mc) => [
    listenVerifyMc(
      mc,
      "lv-c1-1",
      [
        "I endorse the strategic proposal theoretically, though prior empirical validation remains mandatory.",
        "The committee dismissed the initiative outright without conducting any professional assessment.",
        "We possess more than sufficient operational data to deploy the system immediately.",
        "Every member of the steering committee unanimously ratified the implementation roadmap.",
      ],
      0,
      "While the theoretical architecture of the new software deployment looks exceptionally promising, caution is required. Scaling prematurely without stress-testing edge cases could jeopardize client data integrity. I'd back the proposal, but we need more data before rolling it out.",
      {
        hint: "Türkçesi: Yeni yazılım dağıtımının teorik mimarisi son derece umut verici görünse de ihtiyatlı olmak gerekir. Sınır durumlarını stres testine tabi tutmadan erken ölçeklendirme, müşteri verisi bütünlüğünü tehlikeye atabilir. Teklifi desteklerim ancak yayına almadan önce daha fazla veriye ihtiyacımız var.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-2",
      [
        "Executive leadership prioritized short-term capital returns over sustainable long-term health.",
        "The organization completely lacks any coherent methodological framework for future planning.",
        "The institution's overarching strategic paradigm strives to secure enduring ecological viability.",
        "Long-term environmental sustainability targets were formally abandoned during the board meeting.",
      ],
      2,
      "True institutional leadership requires looking far beyond the immediate quarterly financial report. We must ensure our operational footprint does not compromise future generations' resource access. The strategic framework adopted by the institution aims to guarantee long-term sustainability.",
      {
        hint: "Türkçesi: Gerçek kurumsal liderlik, acil üç aylık mali raporun çok ötesine bakmayı gerektirir. Operasyonel ayak izimizin gelecek nesillerin kaynak erişimini tehlikeye atmadığından emin olmalıyız. Kurumun benimsediği stratejik çerçeve, uzun vadeli sürdürülebilirliği garanti etmeyi amaçlamaktadır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-3",
      [
        "Innovative projects receive immediate executive clearance without navigating bureaucratic delays.",
        "Red tape and bureaucratic hurdles were successfully eradicated across all departments.",
        "Management streamlined administrative workflows to accelerate overall project delivery times.",
        "Preexisting administrative bottlenecks consistently impede the execution of progressive initiatives.",
      ],
      3,
      "Introducing disruptive technologies into legacy corporate cultures is rarely frictionless. Endless compliance checks, committee approvals, and sign-offs slow momentum to a crawl. Existing bureaucratic hurdles delay the implementation of innovative projects.",
      {
        hint: "Türkçesi: Geleneksel kurumsal kültürlere yıkıcı teknolojiler sokmak nadiren sürtünmesizdir. Sonsuz uyumluluk kontrolleri, komite onayları ve imza süreçleri ivmeyi neredeyse durma noktasına getirir. Mevcut bürokratik engeller yenilikçi projelerin hayata geçirilmesini geciktirir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-4",
      [
        "Ömer completely disregarded glaring discrepancies present within the research database.",
        "The observed statistical anomalies were officially attributed to random measurement error.",
        "Ömer formulated an exhaustive, rigorous methodology to reconcile persistent dataset anomalies.",
        "Ömer delegated all data cleansing operations to unverified junior research contractors.",
      ],
      2,
      "When incoming data streams contain conflicting metrics and corrupted fields, analyses fail. Cleaning thousands of records requires writing custom parsing scripts and verification algorithms. Ömer developed a comprehensive methodology to resolve inconsistencies in the dataset.",
      {
        hint: "Türkçesi: Gelen veri akışları çelişkili metrikler ve bozuk alanlar içerdiğinde analizler başarısız olur. Binlerce kaydı temizlemek, özel ayrıştırma betikleri ve doğrulama algoritmaları yazmayı gerektirir. Ömer veri setindeki tutarsızlıkları gidermek için kapsamlı bir metodoloji geliştirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-5",
      [
        "Nisa overlooked critical systemic vulnerabilities inherent in international trade supply chains.",
        "Global supply networks proved entirely impervious to external geopolitical and economic shocks.",
        "Nisa's academic research focused exclusively on domestic retail distribution channels.",
        "Nisa conducted a rigorous anatomical dissection of structural vulnerabilities in global supply networks.",
      ],
      3,
      "Modern supply chains are web-like structures prone to cascading failures under pressure. By mapping Tier-1 and Tier-2 supplier dependencies, hidden chokepoints became apparent. Nisa thoroughly analyzed the vulnerabilities within the global supply chain.",
      {
        hint: "Türkçesi: Modern tedarik zincirleri, baskı altında ardışık başarısızlıklara meyilli ağ benzeri yapılardır. Birinci ve ikinci kademe tedarikçi bağımlılıkları haritalandırılarak gizli tıkanma noktaları ortaya çıktı. Nisa, küresel tedarik zincirindeki güvenlik açıklarını etraflıca analiz etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-6",
      [
        "System performance deteriorated noticeably following Şahin's experimental algorithmic patches.",
        "Şahin enhanced overall system efficacy by refining intricate computational algorithmic architectures.",
        "Şahin left the core backend software algorithms completely untouched during optimization.",
        "Complex computational models triggered frequent memory leaks and catastrophic system crashes.",
      ],
      1,
      "Running heavy concurrent processes demands optimal code efficiency and memory management. By refactoring time-complexity bottlenecks in the sorting algorithms, processing speeds doubled. Şahin increased system efficiency by optimizing complex algorithmic models.",
      {
        hint: "Türkçesi: Yoğun eşzamanlı süreçleri çalıştırmak, optimum kod verimliliği ve bellek yönetimi gerektirir. Sıralama algoritmalarındaki zaman karmaşıklığı darboğazlarını yeniden düzenleyerek işlem hızları iki katına çıktı. Şahin karmaşık algoritmik modelleri optimize ederek sistem verimliliğini artırdı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-7",
      [
        "Vildan systematically interrogated reductionist paradigms dominating contemporary art criticism.",
        "Vildan embraced traditional, formalist art criticism dogmas without intellectual reservation.",
        "Contemporary art theorists universally endorsed Vildan's groundbreaking theoretical framework.",
        "Vildan deliberately avoided all theoretical abstractions in her art history publications.",
      ],
      0,
      "Treating visual culture through a narrow, purely formal lens limits critical understanding. Vildan argued that artistic output must be analyzed alongside political and social upheavals. Vildan interrogated the reductionist paradigms dominating contemporary art criticism.",
      {
        hint: "Türkçesi: Görsel kültürü dar, saf biçimsel bir mercekten ele almak eleştirel anlayışı sınırlar. Vildan, sanatsal çıktının siyasi ve toplumsal çalkantılarla birlikte analiz edilmesi gerektiğini savundu. Vildan çağdaş sanat eleştirisine hakim olan indirgemeci paradigmaları sistematik olarak sorguladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-8",
      [
        "Global multilateral treaties exercise absolute punitive jurisdiction over transgressing nations.",
        "International legal frameworks effectively prevent all potential cross-border territorial disputes.",
        "Regrettably, international law possesses negligible tangible enforcement authority in this arena.",
        "Enforcement protocols under international law operate seamlessly across sovereign states.",
      ],
      2,
      "Without a centralized global police force or binding judiciary, compliance relies on diplomacy. Powerful states frequently bypass multilateral resolutions when national interests conflict. Unfortunately, the enforcement power of international law in this area is quite limited.",
      {
        hint: "Türkçesi: Merkezileştirilmiş bir küresel polis gücü veya bağlayıcı bir yargı organı olmadan uyum diplomasiye dayanır. Güçlü devletler ulusal çıkarlar çatıştığında çok taraflı kararları sık sık baypas eder. Ne yazık ki bu alandaki uluslararası hukukun yaptırım gücü oldukça sınırlıdır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-9",
      [
        "This abrupt macroeconomic divergence might portend a profound structural transformation.",
        "Economic indicators remained perfectly stable despite minor cyclical market fluctuations.",
        "Macroeconomic trends point exclusively toward temporary seasonal inventory adjustments.",
        "Financial analysts dismissed the statistical anomaly as irrelevant market white noise.",
      ],
      0,
      "When core inflation, employment, and trade balances decouple simultaneously, models break. Central bankers watch these leading indicators anxiously for signs of systemic paradigm shifts. This sudden deviation in economic indicators may herald a structural transformation.",
      {
        hint: "Türkçesi: Çekirdek enflasyon, istihdam ve ticaret dengeleri aynı anda koptuğunda modeller bozulur. Merkez bankacıları bu öncü göstergeleri, sistemik paradigma değişimlerinin belirtileri için endişeyle izler. Ekonomik göstergelerdeki bu ani sapma, yapısal bir dönüşümün habercisi olabilir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-10",
      [
        "The research findings were rigorously verified to be completely devoid of cognitive bias.",
        "Investigators systematically concealed methodological flaws present in their empirical study.",
        "Independent peer reviewers confirmed absolute objectivity across all tested variables.",
        "The investigators explicitly acknowledged that their empirical conclusions might harbor subjective bias.",
      ],
      3,
      "Acknowledging the limits of one's methodology is a mark of true scientific integrity. Researchers noted that sample selection skew could influence the final outcome interpretation. The researchers explicitly stated that their findings might be subject to bias.",
      {
        hint: "Türkçesi: Metodolojisinin sınırlarını kabul etmek gerçek bir bilimsel dürüstlük göstergesidir. Araştırmacılar örneklem seçimi çarpıklığının nihai sonuç yorumunu etkileyebileceğini belirtti. Araştırmacılar bulgularının önyargıya tabi olabileceğini açıkça ifade etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-11",
      [
        "Ömer underscored that safeguarding institutional autonomy is indispensable for cultivating innovation.",
        "Ömer argued that corporate independence stifles creative thinking and standardization.",
        "Institutional sovereignty was intentionally sacrificed in pursuit of bureaucratic conformity.",
        "Creative output flourished across departments despite strict administrative oversight.",
      ],
      0,
      "True breakthroughs rarely emerge from environments shackled by micromanagement. Researchers and creators require the freedom to explore unconventional hypotheses without fear. Ömer emphasized that preserving institutional autonomy is essential for innovative ideas.",
      {
        hint: "Türkçesi: Gerçek çığırlar nadiren mikroyönetimle zincirlenmiş ortamlardan çıkar. Araştırmacılar ve yaratıcılar korkmadan alışılagelmişin dışındaki hipotezleri keşfetme özgürlüğüne ihtiyaç duyar. Ömer, kurumsal özerkliği korumanın yenilikçi fikirler için vazgeçilmez olduğunu vurguladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-12",
      [
        "Nisa completely disregarded boundary limitations throughout her empirical sociological research.",
        "Complex sociological phenomena were analyzed without regard for confounding variables.",
        "Nisa meticulously accounted for methodological constraints while investigating sociological phenomena.",
        "Rigid methodological boundaries severely crippled Nisa's qualitative field observations.",
      ],
      2,
      "Conducting fieldwork in urban environments introduces countless uncontrolled variables. Acknowledging sample size limits ensures academic honesty in published sociological papers. Nisa took methodological constraints into account while examining sociological phenomena.",
      {
        hint: "Türkçesi: Kentsel ortamlarda saha çalışması yürütmek sayısız kontrol edilemeyen değişkeni beraberinde getirir. Örneklem boyutu sınırlarını kabul etmek, yayınlanan sosyolojik makalelerde akademik dürüstlüğü sağlar. Nisa sosyolojik olguları incelerken metodolojik kısıtlamaları hesaba kattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-13",
      [
        "Şahin assumed the legacy software infrastructure could effortlessly handle exponential user growth.",
        "Software scalability stress tests were omitted prior to the enterprise production deployment.",
        "The underlying system architecture collapsed entirely under minimal simulated traffic load.",
        "Şahin rigorously evaluated the horizontal and vertical scalability of the complex software architecture.",
      ],
      3,
      "As user bases scale into millions, database locks and network bottlenecks emerge. Simulating high concurrency loads reveals whether backend microservices can scale dynamically. Şahin tested the scalability of the complex software infrastructure.",
      {
        hint: "Türkçesi: Kullanıcı tabanları milyonlara ulaştıkça veritabanı kilitleri ve ağ darboğazları ortaya çıkar. Yüksek eşzamanlılık yüklerini simüle etmek, arka uç mikro hizmetlerinin dinamik olarak ölçeklenip ölçeklenemeyeceğini ortaya çıkarır. Şahin karmaşık yazılım altyapısının ölçeklenebilirliğini test etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-14",
      [
        "Vildan eloquently drew attention to the vital importance of interdisciplinary scholarship in academia.",
        "Vildan strongly advocated for strict academic departmental isolation within university research.",
        "Cross-disciplinary collaboration failed to produce any meaningful or publishable academic insights.",
        "Modern academic institutions dismissed cross-functional studies as impractical intellectual hobbies.",
      ],
      0,
      "Solving complex modern crises requires merging insights from philosophy, technology, and art. Scholars who remain siloed within single disciplines often miss holistic solutions. Vildan drew attention to the importance of interdisciplinary work in the academic world.",
      {
        hint: "Türkçesi: Karmaşık modern krizleri çözmek felsefe, teknoloji ve sanattan içgörüleri birleştirmeyi gerektirir. Tek disiplinler içinde kapalı kalan akademisyenler sıklıkla bütüncül çözümleri kaçırır. Vildan akademik dünyada disiplinler arası çalışmanın hayati önemine dikkat çekti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-15",
      [
        "Current legal frameworks heavily favor emerging startup competitors over established conglomerates.",
        "Regulatory compliance expenditures remain practically negligible for newly founded enterprises.",
        "Prevailing market regulations can impose severe competitive disadvantages on nascent startup ventures.",
        "Government antitrust policies protect innovative startups from all forms of market friction.",
      ],
      2,
      "Navigating complex licensing, tax, and reporting requirements drains capital from small firms. Large corporations absorb these legal overheads easily, whereas startups struggle. Current regulations in the market can create disadvantages for startups.",
      {
        hint: "Türkçesi: Karmaşık lisanslama, vergi ve raporlama gereksinimlerinde gezinmek küçük firmalardan sermaye sızdırır. Büyük şirketler bu yasal masrafları kolayca absorbe ederken girişimler zorlanır. Piyasadaki mevcut düzenlemeler girişimler için rekabet dezavantajları yaratabilir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-16",
      [
        "Ömer cautioned that statistical correlations do not invariably imply direct causal relationships.",
        "Ömer mathematically proved that observed correlation always demonstrates strict direct causation.",
        "Coincidental statistical alignment was mistaken by researchers for definitive scientific proof.",
        "Financial analysts ignored correlation matrices when evaluating predictive trading models.",
      ],
      0,
      "Finding a mathematical link between two variables does not mean one drives the other. Confounding hidden factors frequently explain simultaneous statistical trends in data sets. Ömer reminded that statistical correlations do not always imply causality.",
      {
        hint: "Türkçesi: İki değişken arasında matematiksel bir bağ bulmak, birinin diğerini yönlendirdiği anlamına gelmez. Gizli karıştırıcı faktörler sıklıkla veri setlerindeki eşzamanlı istatistiksel trendleri açıklar. Ömer istatistiksel korelasyonların her zaman nedensellik anlamına gelmediğini hatırlattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-17",
      [
        "Nisa argued that grammatical language structures operate entirely independently of culture.",
        "The empirical connection between indigenous linguistics and culture proved statistically weak.",
        "Cultural identity exerted no discernible influence whatsoever on long-term linguistic evolution.",
        "Nisa brilliantly illuminated the profound nexus connecting linguistic structures to cultural identity.",
      ],
      3,
      "Language is not merely a tool for communication; it encodes worldview and heritage. The vocabulary and syntax of a community shape how its members perceive reality. Nisa laid bare the deep connection between linguistic structures and cultural identity.",
      {
        hint: "Türkçesi: Dil sadece bir iletişim aracı değildir; dünya görüşünü ve mirası kodlar. Bir topluluğun kelime dağarcığı ve sözdizimi, üyelerinin gerçeği nasıl algıladığını şekillendirir. Nisa, dil yapıları ile kültürel kimliği birbirine bağlayan derin bağı gözler önüne serdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-18",
      [
        "Şahin relied exclusively on reactive patching strategies following major corporate security breaches.",
        "Critical cybersecurity gaps remained unaddressed across the enterprise server network.",
        "Preemptive defense protocols failed entirely during simulated penetration testing audits.",
        "Şahin engineered sophisticated preemptive mechanisms to counteract potential cybersecurity vulnerabilities.",
      ],
      3,
      "Waiting for malicious actors to exploit system weaknesses is an outdated defensive posture. Implementing automated anomaly detection stops intrusions before data exfiltration occurs. Şahin developed proactive mechanisms to prevent cybersecurity vulnerabilities.",
      {
        hint: "Türkçesi: Kötü niyetli aktörlerin sistem zayıflıklarından yararlanmasını beklemek eskimiş bir savunma duruşudur. Otomatik anomali tespiti uygulamak, veri sızıntısı gerçekleşmeden önce müdahaleleri durdurur. Şahin siber güvenlik açıklarını önlemek için proaktif mekanizmalar geliştirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-19",
      [
        "Vildan dismissed immersive ethnographic fieldwork as an obsolete anthropological research method.",
        "Participant observation yielded highly contradictory and unreliable data during cultural studies.",
        "Vildan passionately defended the indispensable function of participant observation in ethnography.",
        "Ethnographic researchers opted for quantitative remote surveys rather than living on-site.",
      ],
      2,
      "Understanding a community from within requires sharing daily routines, rituals, and languages. Reading secondary texts cannot replace the nuances captured through long-term immersion. Vildan defended the critical role of participant observation in anthropological fieldwork.",
      {
        hint: "Türkçesi: Bir topluluğu içeriden anlamak günlük rutinleri, ritüelleri ve dilleri paylaşmayı gerektirir. İkincil metinleri okumak, uzun vadeli içselleştirme yoluyla yakalanan nüansların yerini tutamaz. Vildan, antropolojik saha çalışmasında katılımlı gözlemin kritik rolünü savundu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-20",
      [
        "Climate change remediation expenditures will likely fall well below estimated budgetary caps.",
        "Financial forecasting models successfully accounted for all future environmental liabilities.",
        "Global warming economic impacts remain statistically negligible across long time horizons.",
        "The macroeconomic toll of global climate disruption may drastically dwarf initial fiscal projections.",
      ],
      3,
      "Standard economic models often fail to factor in compounding ecological catastrophes. Infrastructure destruction, agricultural collapse, and migration drive costs into astronomical figures. The financial costs of the global climate crisis might far exceed projections.",
      {
        hint: "Türkçesi: Standart ekonomik modeller sıklıkla bileşik ekolojik felaketleri hesaba katmayı başarısız olur. Altyapı yıkımı, tarımsal çöküş ve göç maliyetleri astronomik rakamlara taşır. Küresel iklim krizinin mali maliyetleri tahminleri büyük ölçüde aşabilir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-21",
      [
        "Ömer posited a novel theoretical framework incorporating critiques of technological determinism.",
        "Ömer endorsed hard technological determinism without any critical theoretical reservations.",
        "Critiques of technological influence were entirely omitted from Ömer's sociological model.",
        "The proposed framework ignored historical perspectives surrounding industrial innovation.",
      ],
      0,
      "Assuming technology autonomously dictates human social structures is a flawed premise. Human agency, political choices, and cultural values actively shape how tools evolve. Ömer proposed a new model taking critiques of technological determinism into account.",
      {
        hint: "Türkçesi: Teknolojinin insan toplumsal yapılarını otonom bir şekilde dikte ettiğini varsaymak kusurlu bir öncüldür. İnsan iradesi, siyasi seçimler ve kültürel değerler araçların nasıl evrimleştiğini aktif olarak şekillendirir. Ömer, teknolojik determinizm eleştirilerini hesaba katan yeni bir model önerdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-22",
      [
        "Nisa maintained traditional androcentric epistemological frameworks without intellectual critique.",
        "Feminist philosophical theory was systematically excluded from Nisa's analysis of science.",
        "Epistemological structures remained entirely static across historical philosophical epochs.",
        "Nisa critically re-examined knowledge generation paradigms through feminist epistemological lenses.",
      ],
      3,
      "Who produces knowledge, and whose perspectives are validated, shapes entire academic fields. Examining historical research through inclusive frameworks exposes institutional blind spots. Nisa re-evaluated the processes of knowledge production in the context of feminist epistemology.",
      {
        hint: "Türkçesi: Bilgiyi kimin ürettiği ve kimin bakış açılarının doğrulandığı tüm akademik alanları şekillendirir. Tarihsel araştırmaları kapsayıcı çerçevelerle incelemek kurumsal kör noktaları ortaya çıkarır. Nisa, feminist epistemoloji bağlamında bilgi üretim süreçlerini yeniden değerlendirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-23",
      [
        "Computing cluster power consumption surged uncontrollably during peak data processing tasks.",
        "Şahin ignored power optimization parameters in his hardware infrastructure design schematics.",
        "Şahin meticulously configured energy-efficient hardware topologies for high-performance computing clusters.",
        "High-performance computing systems operated continuously without adequate thermal safeguards.",
      ],
      2,
      "Supercomputers consume immense amounts of electricity, driving up operational data center costs. By optimizing voltage regulation and cooling loops, efficiency improved dramatically. Şahin designed energy-saving architectures in high-performance computing systems.",
      {
        hint: "Türkçesi: Süper bilgisayarlar devasa miktarda elektrik tüketerek veri merkezi işletme maliyetlerini artırır. Voltaj regülasyonunu ve soğutma döngülerini optimize ederek verimlilik dramatik bir şekilde arttı. Şahin yüksek performanslı bilişim sistemlerinde enerji tasarruflu mimariler tasarladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-24",
      [
        "Vildan authored an illuminating treatise exploring collective memory and civic monuments.",
        "Vildan's published monograph overlooked the political dimensions embedded in public memory.",
        "Monuments and societal memory were analyzed through a strictly superficial aesthetic lens.",
        "The theoretical treatise offered minimal insight into public remembrance practices.",
      ],
      0,
      "Public statues and memorials are physical manifestations of state ideology and historical narrative. Communities constantly negotiate which heroes to honor and which historical traumas to acknowledge. Vildan published an eye-opening article on memory politics and public monuments.",
      {
        hint: "Türkçesi: Kamusal heykeller ve anıtlar, devlet ideolojisinin ve tarihi anlatının fiziksel tezahürleridir. Topluluklar hangi kahramanları onurlandıracaklarını ve hangi tarihsel travmaları kabul edeceklerini sürekli müzakere eder. Vildan hafıza politikaları ve kamusal anıtlar üzerine ufuk açıcı bir makale yayınladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-25",
      [
        "Rigid, bureaucratic governance protocols guarantee stability during turbulent economic cycles.",
        "Corporate operational flexibility hinders effective crisis decision-making under intense pressure.",
        "Agility within corporate governance structures can substantially expedite crisis adaptation.",
        "Bureaucratic inertia proved surprisingly beneficial during unexpected market supply shocks.",
      ],
      2,
      "When sudden market disruptions occur, organizations bound by layers of approval lag behind. Empowering localized teams to make rapid operational choices ensures organizational survival. Flexibility in corporate governance principles can accelerate adaptation during times of crisis.",
      {
        hint: "Türkçesi: Ani piyasa bozulmaları meydana geldiğinde, onay katmanlarıyla bağlı kuruluşlar geride kalır. Yerelleştirilmiş ekipleri hızlı operasyonel seçimler yapmaları için yetkilendirmek kurumsal hayatta kalmayı sağlar. Kurumsal yönetim ilkelerindeki esneklik kriz zamanlarında adaptasyonu hızlandırabilir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-26",
      [
        "The critical theorist skillfully deconstructed dominant discourses surrounding geopolitical hegemony.",
        "Global geopolitical hegemony was accepted as a natural, permanent, and immutable reality.",
        "The rigorous discourse analysis reinforced conventional structures of international power.",
        "The researcher avoided political critique in favor of detached, neutral description.",
      ],
      0,
      "Language deployed by powerful states often normalizes dominance as benevolent order. Unpacking underlying rhetorical tropes exposes how consent is manufactured internationally. The theorist deconstructed dominant discourses surrounding geopolitical hegemony.",
      {
        hint: "Türkçesi: Güçlü devletler tarafından kullanılan dil, genellikle tahakkümü hayırsever düzen olarak normalleştirir. Temel retorik mecazları açmak, uluslararası düzeyde rızanın nasıl üretildiğini ortaya çıkarır. Teorisyen jeopolitik hegemonyayı çevreleyen baskın söylemleri yapıbozuma uğrattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-27",
      [
        "Unchecked urban expansion appears to have zero measurable impact on local wildlife populations.",
        "Local biodiversity flourished alongside expanding metropolitan concrete infrastructure.",
        "Robust empirical evidence substantiates the direct correlation between urbanization and biodiversity loss.",
        "Researchers discovered no statistical link between habitat fragmentation and city growth.",
      ],
      2,
      "As asphalt replaces forests and wetlands, native species face severe habitat contraction. Ecological studies track bird and mammal population declines adjacent to expanding metropolitan zones. Empirical evidence substantiates the correlation between urbanization and biodiversity loss.",
      {
        hint: "Türkçesi: Asfalt ormanların ve sulak alanların yerini aldıkça yerli türler şiddetli yaşam alanı daralmasıyla karşı karşıya kalır. Ekolojik çalışmalar, genişleyen metropol alanlarına bitişik kuş ve memeli popülasyonu düşüşlerini takip eder. Ampirik kanıtlar kentleşme ile biyoçeşitlilik kaybı arasındaki doğrudan korelasyonu kanıtlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-28",
      [
        "Secretive governance structures have proven most effective in preventing bureaucratic malfeasance.",
        "Rigid transparency mandates hampered administrative efficiency across public sector agencies.",
        "Official corruption flourished unchecked despite rigorous open-data oversight initiatives.",
        "Institutional transparency serves as a vital structural bulwark against systemic corruption.",
      ],
      3,
      "Sunlight is the best disinfectant when managing public funds and administrative authority. When audit trails are public and accessible, misappropriation becomes exceedingly difficult. Institutional transparency serves as a bulwark against systemic corruption.",
      {
        hint: "Türkçesi: Kamu fonları ve idari yetki yönetilirken güneş ışığı en iyi dezenfektandır. Denetim izleri halka açık ve erişilebilir olduğunda zimmete para geçirme son derece zorlaşır. Kurumsal şeffaflık, sistemik yolsuzluğa karşı hayati bir yapısal siper görevi görür.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-29",
      [
        "Contemporary philosophical inquiry frequently interrogates the ontological status of artificial minds.",
        "Advanced artificial intelligence raises zero profound or novel philosophical questions.",
        "Ontologists reached a consensus that machine consciousness is conceptually impossible.",
        "Academic philosophy remains entirely detached from rapid modern technological innovations.",
      ],
      0,
      "As machine learning models exhibit increasingly complex cognitive behaviors, definitions blur. Does processing data constitute genuine understanding, or is it sophisticated mimicry? Philosophical inquiry often interrogates the ontological status of artificial minds.",
      {
        hint: "Türkçesi: Makine öğrenimi modelleri giderek karmaşıklaşan bilişsel davranışlar sergiledikçe tanımlar bulanıklaşır. Veri işlemek gerçek bir anlayış mı oluşturur, yoksa sofistike bir taklit mi? Felsefi sorgulama sıklıkla yapay zihinlerin ontolojik statüsünü sorgular.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-30",
      [
        "Poverty and social stratification are viewed purely as products of individual moral choice.",
        "Upward social mobility operates frictionally and equally across all economic strata.",
        "Sociological critique closely examines how structural economic inequalities reproduce themselves generationally.",
        "Systemic structural barriers have been largely eradicated in modern capitalist democracies.",
      ],
      2,
      "Access to capital, quality education, and healthcare shapes life outcomes before adulthood. Sociologists analyze how institutions perpetuate class advantages across multiple generations. Sociological critique examines how structural inequalities reproduce themselves.",
      {
        hint: "Türkçesi: Sermayeye, nitelikli eğitime ve sağlığa erişim yetişkinlikten önce yaşam sonuçlarını şekillendirir. Sosyologlar kurumların sınıf avantajlarını birden fazla nesil boyunca nasıl sürdürdüğünü analiz eder. Sosyolojik eleştiri yapısal eşitsizliklerin kendilerini nasıl yeniden ürettiğini inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-31",
      [
        "Economic forecasting tools anticipated immediate, painless deflationary stabilization.",
        "Global financial markets entered a historic era of absolute consumer price stability.",
        "Economists miscalculated the compounding magnitude of global supply shocks entirely.",
        "Sophisticated econometric forecasting models predict persistent inflationary pressures globally.",
      ],
      3,
      "Modeling multi-variable financial futures requires complex stochastic calculus and data feeds. Central banks utilize these econometric projections to calibrate interest rate adjustments. Advanced econometric models forecast persistent inflationary pressures globally.",
      {
        hint: "Türkçesi: Çok değişkenli finansal gelecekleri modellemek karmaşık stokastik kalkülüs ve veri akışları gerektirir. Merkez bankaları faiz oranı ayarlamalarını kalibre etmek için bu ekonometrik projeksiyonları kullanır. Gelişmiş ekonometrik modeller küresel çapta kalıcı enflasyon baskıları öngörmektedir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-32",
      [
        "Traditional laboratory wet-lab experiments remain the sole method for observing cellular structures.",
        "Protein folding prediction algorithms consistently fail when tested against known biochemical benchmarks.",
        "Biochemical researchers abandoned computational tools in favor of manual molecular modeling.",
        "Advanced computational biology models simulate protein folding dynamics with unprecedented precision.",
      ],
      3,
      "Understanding how amino acid chains twist into functional three-dimensional shapes unlocks cures. Machine learning models now predict complex macromolecular structures in mere minutes. Advanced computational biology models simulate protein folding dynamics with unprecedented precision.",
      {
        hint: "Türkçesi: Amino asit zincirlerinin işlevsel üç boyutlu şekillere nasıl kıvrıldığını anlamak tedavilerin kilidini açar. Makine öğrenimi modelleri artık karmaşık makromoleküler yapıları dakikalar içinde öngörüyor. Gelişmiş hesaplamalı biyoloji modelleri, protein katlanma dinamiklerini benzeri görülmemiş bir hassasiyetle simüle eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-33",
      [
        "Macroeconomic stabilization policies require delicate coordination between fiscal spending and monetary rates.",
        "Central banks operate entirely independent of governmental budgetary and fiscal legislative measures.",
        "Monetary policy adjustments exert zero measurable influence over national employment statistics.",
        "Fiscal stimulus packages invariably trigger immediate hyperinflationary spirals across open markets.",
      ],
      0,
      "Managing economic cycles demands synchronized levers: tax rates, public expenditure, and interest rates. If monetary tightening conflicts with expansive fiscal budgets, market confusion ensues. Macroeconomic stabilization policies require delicate coordination between fiscal spending and monetary rates.",
      {
        hint: "Türkçesi: Ekonomik döngüleri yönetmek senkronize kaldırçacılar gerektirir: vergi oranları, kamu harcamaları ve faiz oranları. Para politikası sıkılaştırması genişletici mali bütçelerle çelişirse piyasa kargaşası baş gösterir. Makroekonomik istikrar politikaları mali harcamalar ile para politikası oranları arasında hassas bir koordinasyon gerektirir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-34",
      [
        "Objective quantitative metrics fully capture the rich texture of human consciousness.",
        "Phenomenology completely dismisses subjective perception as an unreliable psychological illusion.",
        "Phenomenological inquiry prioritizes the subjective structure of first-person lived experience above all else.",
        "Philosophers abandoned the study of consciousness in favor of hard behaviorist mechanics.",
      ],
      2,
      "Attempting to dissect human awareness purely through external observation misses the core of being. Investigating how things appear directly to consciousness forms the heart of this philosophical tradition. Phenomenological inquiry prioritizes the subjective structure of first-person lived experience above all else.",
      {
        hint: "Türkçesi: İnsan bilincini tamamen dış gözlem yoluyla incelemeye çalışmak varlığın özünü kaçırır. Nesnelerin doğrudan bilince nasıl göründüğünü araştırmak bu felsefi geleneğin kalbini oluşturur. Fenomenolojik sorgulama, her şeyden önce birinci şahıs yaşantısının öznel yapısına öncelik verir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-35",
      [
        "Epistemological debates were permanently settled during the early seventeenth-century scientific revolution.",
        "Human intuition serves as the sole universally accepted arbiter of scientific truth.",
        "Philosophers abandoned truth claims entirely in favor of radical nihilistic relativism.",
        "Rigorous epistemological critique questions the fundamental criteria by which human societies validate knowledge.",
      ],
      3,
      "Distinguishing justified true belief from mere opinion lies at the core of philosophical investigation. Examining how authority, evidence, and consensus shape accepted facts is essential. Rigorous epistemological critique questions the fundamental criteria by which human societies validate knowledge.",
      {
        hint: "Türkçesi: Haklı gerekçelendirilmiş inancı saf görüşten ayırt etmek felsefi araştırmanın özünde yatar. Otoritenin, kanıtın ve uzlaşmanın kabul edilen gerçekleri nasıl şekillendirdiğini incelemek esastır. Sıkı epistemolojik eleştiri, insan toplumlarının bilgiyi doğruladığı temel kriterleri sorgular.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-36",
      [
        "Comparative legal analysis evaluates structural divergences across civil and common law traditions.",
        "All national legal systems operate under identical procedural and constitutional frameworks.",
        "Common law jurisdictions rely exclusively on codified legislative statutes rather than precedent.",
        "Comparative jurisprudence was declared obsolete by modern international trade courts.",
      ],
      0,
      "Understanding how different societies codify justice reveals deeply embedded cultural values. Courts that rely on judicial precedent differ fundamentally from those based on rigid civil codes. Comparative legal analysis evaluates structural divergences across civil and common law traditions.",
      {
        hint: "Türkçesi: Farklı toplumların adaleti nasıl kodladığını anlamak derinlemesine gömülü kültürel değerleri ortaya çıkarır. Yargı içtihadına dayanan mahkemeler katı medeni kanunlara dayananlardan temelden farklıdır. Karşılaştırmalı hukuki analiz, medeni hukuk ve ortak hukuk geleneklerindeki yapısal sapmaları değerlendirir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-37",
      [
        "Game-theoretic models hold zero explanatory power when applied to animal behavioral ecology.",
        "Natural selection operates entirely independently of strategic resource competition among organisms.",
        "Evolutionary game theory mathematically formalizes strategic decision-making in biological populations.",
        "Evolutionary biologists rejected mathematical modeling in favor of purely descriptive field notes.",
      ],
      2,
      "Organisms constantly make survival choices that mirror mathematical payoff matrices and strategies. Analyzing these interactions explains the persistence of altruism and aggression in nature. Evolutionary game theory mathematically formalizes strategic decision-making in biological populations.",
      {
        hint: "Türkçesi: Organizmalar sürekli olarak matematiksel kazanç matrislerini ve stratejilerini yansıtan hayatta kalma seçimleri yapar. Bu etkileşimleri analiz etmek doğadaki fedakarlık ve saldırganlığın kalıcılığını açıklar. Evrimsel oyun teorisi, biyolojik popülasyonlardaki stratejik karar almayı matematiksel olarak resmileştirir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-38",
      [
        "Fossil evidence regarding early hominid evolution has remained completely unchanged for a century.",
        "Modern genetic sequencing disproves every archaeological finding regarding ancient human dispersal.",
        "Paleoanthropologists rely exclusively on oral traditions rather than physical fossil records.",
        "Advanced paleoanthropological excavations continually refine our understanding of human migration.",
      ],
      3,
      "Unearthing hominid remains in remote cave systems sheds light on our complex evolutionary tree. DNA extraction from ancient teeth reveals interbreeding events that reshaped our lineage. Advanced paleoanthropological excavations continually refine our understanding of human migration.",
      {
        hint: "Türkçesi: Uzaktaki mağara sistemlerinde hominid kalıntılarının gün ışığına çıkarılması karmaşık evrim ağacımıza ışık tutar. Antik dişlerden DNA çıkarılması soyumuzu yeniden şekillendiren melezleşme olaylarını ortaya çıkarır. Gelişmiş paleoantropolojik kazılar insan göçü hakkındaki anlayışımızı sürekli olarak geliştirir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-39",
      [
        "Urban sociologists investigate how spatial segregation exacerbates systemic socioeconomic disparities.",
        "Modern metropolitan neighborhoods reflect perfectly integrated and egalitarian wealth distributions.",
        "Geographic housing patterns bear zero relation to educational or employment outcomes.",
        "Urban planning policies successfully eliminated neighborhood stratification in major cities.",
      ],
      0,
      "Where individuals grow up dictates their access to quality schooling, jobs, and safe environments. Analyzing neighborhood boundaries reveals how systemic divides perpetuate across generations. Urban sociologists investigate how spatial segregation exacerbates systemic socioeconomic disparities.",
      {
        hint: "Türkçesi: Bireylerin nerede büyüdüğü; nitelikli eğitime, işlere ve güvenli ortamlara erişimlerini dikte eder. Mahalle sınırlarını analiz etmek, sistemik uçurumların nesiller boyu nasıl devam ettiğini ortaya çıkarır. Kent sosyologları mekansal ayrışmanın sistemik sosyoekonomik eşitsizlikleri nasıl şiddetlendirdiğini inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-40",
      [
        "Quantum processors rely on standard binary electrical switches identical to classical laptops.",
        "Quantum supremacy claims were proven false across all cryptographic computation benchmarks.",
        "Quantum computing paradigms leverage superposition and entanglement to solve intractable problems.",
        "Physicists abandoned quantum mechanics research in favor of enhanced silicon microchips.",
      ],
      2,
      "Unlike classical bits that are strictly zero or one, quantum states exist in probabilistic combinations. This foundational shift allows computers to model molecular chemistry at unprecedented speeds. Quantum computing paradigms leverage superposition and entanglement to solve intractable problems.",
      {
        hint: "Türkçesi: Kesinlikle sıfır veya bir olan klasik bitlerin aksine, kuantum durumları olasılıksal kombinasyonlarda bulunur. Bu temel kayma, bilgisayarların moleküler kimyayı benzeri görülmemiş hızlarda modellemesine olanak tanır. Kuantum hesaplama paradigmaları çözülmesi imkansız problemleri çözmek için süperpozisyon ve dolanıklığı kullanır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-41",
      [
        "Brain scanning equipment provides a complete, flawless mechanical explanation of subjective consciousness.",
        "Neuroscientific imaging technologies illuminate real-time metabolic correlates of cognitive processing.",
        "Neuroscientists abandoned functional magnetic resonance imaging due to total lack of utility.",
        "Cognitive processing occurs entirely independently of neural activation patterns or synapses.",
      ],
      1,
      "Tracking blood oxygen levels inside active brain regions maps out specialized functional networks. While correlation does not equal causation, neural imaging guides modern psychological science. Neuroscientific imaging technologies illuminate real-time metabolic correlates of cognitive processing.",
      {
        hint: "Türkçesi: Aktif beyin bölgelerinin içindeki kan oksijen seviyelerini takip etmek özelleşmiş işlevsel ağları haritalandırır. Korelasyon nedensellik anlamına gelmese de sinirsel görüntüleme modern psikolojik bilime rehberlik eder. Nörobilimsel görüntüleme teknolojileri bilişsel işlemenin gerçek zamanlı metabolik karşılıklarını aydınlatır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-42",
      [
        "Gravitational waves were proven to be optical illusions caused by atmospheric distortion.",
        "Albert Einstein's equations regarding spacetime curvature were invalidated by modern telescopes.",
        "Astrophysical observations of gravitational waves confirmed foundational predictions of general relativity.",
        "Astrophysicists rely solely on laboratory particle accelerators rather than cosmic observation.",
      ],
      2,
      "When massive binary black holes collide, they send ripples echoing across the fabric of spacetime. Detecting these minuscule fluctuations required ultra-sensitive laser interferometer instruments. Astrophysical observations of gravitational waves confirmed foundational predictions of general relativity.",
      {
        hint: "Türkçesi: Muazzam ikili kara delikler çarpıştığında uzay-zaman dokusu boyunca yankılanan dalgalanmalar gönderirler. Bu ufak dalgalanmaları tespit etmek ultra hassas lazer interferometre aletleri gerektiriyordu. Kütleçekim dalgalarının astrofiziksel gözlemleri genel göreliliğin temel öngörülerini doğruladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-43",
      [
        "Every human language shares an identical grammatical syntax and morphological structure.",
        "Linguistic typology classifies world languages based on structural and grammatical similarities.",
        "Linguists abandoned structural classification schemes in favor of purely historical genealogies.",
        "Grammatical typology has zero relevance for understanding human cognitive universalism.",
      ],
      1,
      "Analyzing how different tongues handle word order, case marking, and tense reveals deep patterns. Grouping languages structurally helps scholars trace universal constraints on human thought. Linguistic typology classifies world languages based on structural and grammatical similarities.",
      {
        hint: "Türkçesi: Farklı dillerin kelime sırasını, durum eklerini ve zamanı nasıl ele aldığını analiz etmek derin örüntüleri ortaya çıkarır. Dilleri yapısal olarak gruplandırmak akademisyenlerin insan düşüncesi üzerindeki evrensel kısıtlamaları izlemesine yardımcı olur. Dilbilimsel tipoloji dünya dillerini yapısal ve dilbilgisel benzerliklere göre sınıflandırır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-44",
      [
        "Behavioral economics integrates psychological insights into models of human financial decision-making.",
        "Classical economic theory assumes human beings always act with flawless rational calculation.",
        "Cognitive biases play zero role in consumer spending or stock market trading patterns.",
        "Economists rejected behavioral research because human choices are entirely predictable.",
      ],
      0,
      "Real people frequently make irrational financial choices influenced by emotion and framing. Recognizing these mental shortcuts revolutionized how market regulators design public policy. Behavioral economics integrates psychological insights into models of human financial decision-making.",
      {
        hint: "Türkçesi: Gerçek insanlar sıklıkla duygu ve çerçevelemeden etkilenen irrasyonel finansal seçimler yaparlar. Bu zihinsel kısayolları tanımak, piyasa düzenleyicilerinin kamu politikasını tasarlama biçiminde devrim yarattı. Davranışsal iktisat, psikolojik içgörüleri insan finansal karar alma modellerine entegre eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-45",
      [
        "Environmental factors have zero influence over cellular function or hereditary traits.",
        "Genetic mutation is the sole biological process governing cellular differentiation.",
        "Epigenetic mechanisms regulate gene expression without altering underlying DNA nucleotide sequences.",
        "Epigenetics invalidated the entire framework of Mendelian and evolutionary genetics.",
      ],
      2,
      "Life experiences, stress, and nutrition leave chemical tags on DNA that activate or silence genes. This fascinating layer of control explains how identical twins can develop distinct health profiles. Epigenetic mechanisms regulate gene expression without altering underlying DNA nucleotide sequences.",
      {
        hint: "Türkçesi: Yaşam deneyimleri, stres ve beslenme DNA üzerinde genleri aktive eden veya susturan kimyasal etiketler bırakır. Bu büyüleyici kontrol katmanı, tek yumurta ikizlerinin nasıl farklı sağlık profilleri geliştirebileceğini açıklar. Epigenetik mekanizmalar temel DNA nükleotid dizilerini değiştirmeden gen ekspresyonunu düzenler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-46",
      [
        "Paleoclimatological data extracted from ice cores reconstructs atmospheric composition over millennia.",
        "Historical weather records extend back millions of years through written government archives.",
        "Trapped air bubbles in glacial ice offer zero reliable evidence regarding ancient climates.",
        "Climatologists rely exclusively on modern satellite observations recorded over the last decade.",
      ],
      0,
      "Drilling deep into polar ice sheets yields frozen cylinders containing layers of ancient snowfall. Analyzing trapped gas bubbles reveals how carbon dioxide levels fluctuated over prehistoric epochs. Paleoclimatological data extracted from ice cores reconstructs atmospheric composition over millennia.",
      {
        hint: "Türkçesi: Kutup buz örtülerinin derinliklerine sondaj yapmak antik kar yağışı katmanlarını içeren donmuş silindirler verir. Hapsedilmiş gaz kabarcıklarını analiz etmek karbon dioksit seviyelerinin tarih öncesi dönemlerde nasıl dalgalandığını ortaya çıkarır. Buz çekirdeklerinden çıkarılan paleoklimatolojik veriler bin yıllar boyunca atmosferik bileşimi yeniden inşa eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-47",
      [
        "Every individual within a national boundary speaks with identical pronunciation and lexicon.",
        "Social class and regional background exert zero influence over daily linguistic choices.",
        "Sociolinguistic variation demonstrates how speech patterns reflect social stratification and identity.",
        "Sociolinguists focus exclusively on dead languages rather than living spoken dialects.",
      ],
      2,
      "Pronunciation, slang, and stylistic shifts signal group belonging, status, and peer alignment. Language is an active social marker rather than a neutral, uniform system of communication. Sociolinguistic variation demonstrates how speech patterns reflect social stratification and identity.",
      {
        hint: "Türkçesi: Telaffuz, argo ve biçimsel değişimler gruba ait olma, statü ve akran uyumunu işaret eder. Dil, tarafsız, tek tip bir iletişim sisteminden ziyade aktif bir sosyal işarettir. Sosyodilbilimsel varyasyon, konuşma kalıplarının sosyal tabakalaşmayı ve kimliği nasıl yansıttığını gösterir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-48",
      [
        "Industrial robots rely exclusively on rigid steel frames capable of injuring human operators.",
        "Soft robotics research was abandoned due to lack of commercial manufacturing applications.",
        "Human-robot collaboration requires total physical separation behind heavy protective barriers.",
        "Advanced robotics laboratories increasingly integrate compliant materials for safe human-machine interaction.",
      ],
      3,
      "Traditional heavy automation operates in isolated cages to prevent accidental workplace harm. Developing flexible, fluid-driven manipulators allows machines to work safely alongside people. Advanced robotics laboratories increasingly integrate compliant materials for safe human-machine interaction.",
      {
        hint: "Türkçesi: Geleneksel ağır otomasyon, kazara iş yeri zararlarını önlemek için izole kafeslerde çalışır. Esnek, sıvı tahrikli manipülatörler geliştirmek makinelerin insanlarla birlikte güvenli bir şekilde çalışmasına olanak tanır. Gelişmiş robotik laboratuvarları güvenli insan-makine etkileşimi için esnek malzemeleri giderek daha fazla entegre ediyor.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-49",
      [
        "Macro-sociological institutional analysis examines how large-scale social structures shape human behavior.",
        "Human action occurs in a complete vacuum devoid of cultural or institutional norms.",
        "Individual psychological preference is the sole driver of global historical events.",
        "Sociologists abandoned structural analysis in favor of studying isolated biological brains.",
      ],
      0,
      "Legal systems, educational institutions, and economic markets exert immense pressure on choices. Understanding large-scale historical outcomes requires looking beyond individual motives to systems. Macro-sociological institutional analysis examines how large-scale social structures shape human behavior.",
      {
        hint: "Türkçesi: Yasal sistemler, eğitim kurumları ve ekonomik piyasalar seçimler üzerinde muazzam bir baskı uygular. Büyük ölçekli tarihi sonuçları anlamak, bireysel motivasyonların ötesine geçerek sistemlere bakmayı gerektirir. Makro sosyolojik kurumsal analiz, büyük ölçekli toplumsal yapıların insan davranışını nasıl şekillendirdiğini inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c1-50",
      [
        "International environmental treaties are drafted without input from empirical scientific research.",
        "Climatologists, economists, and sociologists operate in absolute intellectual isolation.",
        "Intergovernmental scientific panels synthesize multidisciplinary research to guide global environmental policy.",
        "Scientific consensus reports hold zero influence over international legislative agreements.",
      ],
      2,
      "Providing world leaders with unbiased, peer-reviewed environmental assessments is vital work. Thousands of experts volunteer their time to compile comprehensive global risk evaluations. Intergovernmental scientific panels synthesize multidisciplinary research to guide global environmental policy.",
      {
        hint: "Türkçesi: Dünya liderlerine tarafsız, hakem denetiminden geçmiş çevresel değerlendirmeler sunmak hayati bir iştir. Binlerce uzman kapsamlı küresel risk değerlendirmeleri derlemek için zamanlarını gönüllü olarak verir. Hükümetler arası bilimsel paneller küresel çevre politikasını yönlendirmek için multidisipliner araştırmaları sentezler.",
      },
    ),
  ],
  C2: (mc) => [
    listenVerifyMc(
      mc,
      "lv-c2-1",
      [
        "Regardless of rhetorical elegance, unsubstantiated claims remain categorically invalid without evidence.",
        "Persuasive public speaking guarantees immediate acceptance of any theoretical proposition.",
        "Empirical proof holds secondary importance when evaluating philosophical arguments.",
        "The orator successfully persuaded the audience by omitting supporting data entirely.",
      ],
      0,
      "In academic and professional discourse, charisma must never substitute for rigorous verification. Sophistry and eloquent delivery can mask logical fallacies temporarily, but scrutiny prevails. However persuasive it sounds, we won't accept the claim without evidence.",
      {
        hint: "Türkçesi: Akademik ve profesyonel söylemde karizma asla titiz doğrulamanın yerini almamalıdır. Safsatası ve sesli sunumu mantıksal hataları geçici olarak maskeleyebilir ancak inceleme galip gelir. Ne kadar ikna edici duyulursa duyulsun delil olmadan iddiayı kabul etmeyeceğiz.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-2",
      [
        "Traditional metaphysical frameworks successfully defended absolute objective truth.",
        "Post-structuralist philosophies radically subvert orthodox narratives of absolute truth.",
        "Critical theory models were universally discarded by modern linguistic philosophers.",
        "Grand historical narratives gained renewed intellectual authority in contemporary thought.",
      ],
      1,
      "Deconstructing foundational assumptions exposes how knowledge is culturally constructed. Thinkers demonstrated that objective certainty is mediated entirely through shifting semiotic systems. Post-structuralist theories radically shake narratives of absolute truth.",
      {
        hint: "Türkçesi: Temel varsayımları yapıbozuma uğratmak, bilginin kültürel olarak nasıl inşa edildiğini ortaya çıkarır. Düşünürler nesnel kesinliğin tamamen değişen semiotik sistemler aracılığıyla aracılık edildiğini kanıtladı. Post-yapısalcı teoriler mutlak hakikat anlatılarını kökten sarsar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-3",
      [
        "Ontological premises have zero bearing on the scope of epistemological investigation.",
        "The epistemological framework expanded infinitely despite rigid ontological dogmas.",
        "Ömer brilliantly demonstrated how unexamined ontological commitments constrict epistemological inquiry.",
        "Ömer rejected ontological philosophy in favor of pure pragmatic empiricism.",
      ],
      2,
      "What we believe exists inherently shapes how we believe knowledge can be acquired. By questioning foundational categories of being, analytical limitations became glaringly obvious. Ömer masterfully exemplified how ontological assumptions narrow the epistemological framework.",
      {
        hint: "Türkçesi: Nelerin var olduğuna inandığımız, bilginin nasıl edinilebileceğine inandığımızı doğası gereği şekillendirir. Varlığın temel kategorilerini sorgulayarak analitik sınırlamalar bariz bir şekilde ortaya çıktı. Ömer, ontolojik varsayımların epistemolojik çerçeveyi nasıl daralttığını ustalıkla örnekledi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-4",
      [
        "Foucault's theories on governmentality were entirely excluded from Nisa's research.",
        "The concept of biopolitics remained static and unexamined in modern political philosophy.",
        "Nisa argued that sovereign power operates independently of biological management.",
        "Nisa transcended Foucault's original formulation of biopolitics to examine contemporary manifestations.",
      ],
      3,
      "State regulation over human bodies and populations has evolved alongside digital surveillance. Modern populations face algorithmic governance that manages life processes in unprecedented ways. Nisa took the concept of biopolitics beyond Foucault's perspective and examined it in its contemporary forms.",
      {
        hint: "Türkçesi: Devletin insan bedenleri ve popülasyonlar üzerindeki düzenlemesi dijital gözetimle birlikte evrimleşti. Modern popülasyonlar, yaşam süreçlerini görülmemiş şekillerde yöneten algoritmik yönetişimle karşı karşıyadır. Nisa, biyopolitika kavramını Foucault'nun perspektifinin ötesine taşıyarak çağdaş biçimlerinde inceledi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-5",
      [
        "Şahin rigorously validated the theoretical entropy thresholds governing quantum cryptographic protocols.",
        "The quantum encryption algorithms suffered from unquantified information leakage risks.",
        "Mathematical proof regarding quantum entropy limits proved unattainable for researchers.",
        "Şahin relied on heuristic approximations rather than rigorous proof for cryptography.",
      ],
      0,
      "Securing information against subversion by quantum computers requires absolute mathematical certainty. Analyzing thermodynamic noise and cryptographic randomness demanded advanced calculus. Şahin mathematically proved the entropy limits in quantum encryption algorithms.",
      {
        hint: "Türkçesi: Bilgiyi kuantum bilgisayarların tahrifatına karşı korumak mutlak matematiksel kesinlik gerektirir. Termodinamik gürültüyü ve kriptografik rastgeleliği analiz etmek ileri düzey kalkülüs gerektirdi. Şahin kuantum şifreleme algoritmalarındaki entropi sınırlarını matematiksel olarak kanıtladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-6",
      [
        "Aesthetic formalism and political activism exist in complete philosophical harmony.",
        "The deconstructive analysis ignored formalist artistic traditions entirely.",
        "Vildan deconstructed the intricate dialectical tension binding aesthetic formalism to politically engaged art.",
        "Artistic production was evaluated through a single, unyielding economic lens.",
      ],
      2,
      "Balancing internal artistic beauty with urgent political messaging creates profound friction. Critics have long debated whether autonomous art can effectively challenge oppressive state structures. Vildan deconstructed the dialectical tension between aesthetic formalism and politically engaged art.",
      {
        hint: "Türkçesi: Dahili sanatsal güzelliği acil siyasi mesajlaşmayla dengelemek derin bir sürtüşme yaratır. Eleştirmenler özerk sanatın baskıcı devlet yapılarına etkili bir şekilde meydan okuyup okuyamayacağını uzun süredir tartışmaktadır. Vildan, estetik biçimcilik ile siyasi olarak angaje sanat arasındaki karmaşık diyalektik gerilimi yapıbozuma uğrattı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-7",
      [
        "Language possesses performative force, actively bringing social realities into being rather than describing them.",
        "Language functions exclusively as a passive mirror reflecting pre-existing social structures.",
        "Social reality operates independently of linguistic categorization and discursive acts.",
        "Speech acts hold zero consequences for institutional power dynamics or identities.",
      ],
      0,
      "Uttering certain declarations in institutional contexts alters rights, status, and obligations instantly. Naming phenomena brings them into the sphere of legal and cultural consciousness. The performative power of language doesn't just reflect social reality; it actively produces it.",
      {
        hint: "Türkçesi: Kurumsal bağlamlarda belirli beyanlarda bulunmak hakları, statüyü ve yükümlülükleri anında değiştirir. Olayları adlandırmak onları yasal ve kültürel bilinç alanına getirir. Dilin edimsel gücü sadece sosyal gerçekliği yansıtmaz; onu aktif olarak üretir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-8",
      [
        "Physical architecture holds no symbolic resonance regarding historical trauma or politics.",
        "Collective remembrance operates in a vacuum divorced from urban geography.",
        "The interplay between collective memory and physical spaces lays bare underlying structures of power.",
        "State power is exercised solely through military force rather than spatial control.",
      ],
      2,
      "Monuments, street names, and ruined sites anchor national mythologies within physical territory. Contesting who gets remembered in urban spaces is a fierce political struggle. The relationship between collective memory and spatial practices reveals the dynamics of power and memory.",
      {
        hint: "Türkçesi: Anıtlar, sokak isimleri ve yıkık yerler ulusal mitolojileri fiziksel topraklar içine sabitler. Kentsel alanlarda kimin hatırlanacağını tartışmak şiddetli bir siyasi mücadeledir. Kolektif hafıza ile mekansal pratikler arasındaki ilişki güç ve hafıza dinamiklerini gözler önüne serer.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-9",
      [
        "Late capitalism successfully strengthened the autonomous human ego and agency.",
        "Ömer critiqued subject dissolution within late capitalist simulation universes.",
        "Simulation theory was dismissed as an irrelevant science-fiction trope by Ömer.",
        "The human subject maintained absolute mastery over hyperreal media environments.",
      ],
      1,
      "As consumer culture and digital mediation saturate daily existence, authentic experience fades. Individuals become nodes within self-referential loops of signs and manufactured desires. Ömer critically examined the dissolution of the subject in the simulation universe created by late capitalism.",
      {
        hint: "Türkçesi: Tüketim kültürü ve dijital aracılık günlük varoluşu doyurduğunda otantik deneyim soluklaşır. Bireyler işaretlerin ve üretilmiş arzuların kendi kendine göndergesel döngüleri içinde düğümler haline gelir. Ömer, geç kapitalizmin yarattığı simülasyon evreninde öznenin çözülüşünü eleştirel bir gözle inceledi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-10",
      [
        "Epistemic injustice was rejected as a minor linguistic misunderstanding.",
        "Marginalized communities retained equal authority in producing legitimate institutional knowledge.",
        "The formulation of epistemic injustice ignored questions of credibility entirely.",
        "Nisa conceptualized epistemic injustice as a mechanism to amplify marginalized testimonies.",
      ],
      3,
      "When societal prejudice causes listeners to systematically undermine a speaker's credibility, harm occurs. Restoring intellectual agency requires creating platforms for silenced knowledge traditions. Nisa formulated the concept of epistemic injustice as a tool to make the voices of marginalized groups heard.",
      {
        hint: "Türkçesi: Toplumsal önyargı, dinleyicilerin bir konuşmacının güvenilirliğini sistematik olarak zayıflatmasına neden olduğunda zarar meydana gelir. Entelektüel ajansı yeniden tesis etmek, susturulmuş bilgi gelenekleri için platformlar yaratmayı gerektirir. Nisa, marjinalize edilmiş grupların seslerini duyurmak için epistemik adaletsizlik kavramını bir araç olarak biçimlendirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-11",
      [
        "Complex system dynamics were successfully reduced to linear, predictable equations.",
        "Chaos theory principles failed to yield repeatable computational simulation models.",
        "Şahin mathematically modeled and simulated chaotic attractor behaviors within complex nonlinear systems.",
        "Şahin abandoned nonlinear dynamics in favor of elementary statistical averages.",
      ],
      2,
      "Systems ranging from weather patterns to financial markets exhibit extreme sensitivity to initial conditions. Simulating these strange attractors requires sophisticated numerical integration techniques. Şahin modeled and simulated the behavioral patterns of chaotic attractors in complex system dynamics.",
      {
        hint: "Türkçesi: Hava durumlarından finansal piyasalara kadar olan sistemler başlangıç koşullarına karşı aşırı hassasiyet gösterir. Bu garip çekicileri simüle etmek sofistike sayısal entegrasyon teknikleri gerektirir. Şahin karmaşık doğrusal olmayan sistemler içindeki kaotik çekici davranış kalıplarını modelledi ve simüle etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-12",
      [
        "Solastalgia was classified as a temporary, harmless psychological adjustment.",
        "Vildan underscored the profound psychological trauma inflicted by solastalgia amid ecological collapse.",
        "Ecological degradation was shown to have zero measurable impact on human mental health.",
        "Vildan rejected psychological frameworks when studying environmental crisis impacts.",
      ],
      1,
      "Witnessing the destruction of one's beloved home environment produces a distinct form of grief. Unlike homesickness, this distress occurs while individuals remain anchored in their altered landscape. Vildan emphasized the traumatic effects of the concept of 'solastalgia' on human psychology in the age of ecological crisis.",
      {
        hint: "Türkçesi: Sevilen ev ortamının yıkımına tanık olmak kendine has bir yas biçimi üretir. Yurt özleminden farklı olarak bu sıkıntı, bireyler değiştirilmiş manzaralarına demir atmış halde kalırken meydana gelir. Vildan ekolojik kriz çağında 'solastalji' kavramının insan psikolojisi üzerindeki travmatik etkilerini vurguladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-13",
      [
        "Sovereign power operates transparently to preserve human life during international conflicts.",
        "Proxy warfare has been eradicated by cooperative international governance structures.",
        "The transmutation of sovereignty through necropolitical proxy warfare represents modern statecraft's darkest facet.",
        "Necropolitical theory holds zero relevance for understanding contemporary geopolitics.",
      ],
      2,
      "When states delegate violence to militias and corporate entities, accountability dissolves. Deciding who may live and who must be exposed to death defines ultimate sovereign authority. How forms of sovereignty are transformed by necropolitical proxy wars is the darkest face of global politics.",
      {
        hint: "Türkçesi: Devletler şiddeti milislere ve kurumsal kuruluşlara devrettiğinde hesap verebilirlik ortadan kalkar. Kimin yaşayacağına ve kimin ölüme maruz bırakılması gerektiğine karar vermek nihai egemen otoriteyi tanımlar. Egemenlik biçimlerinin nekropolitik vekalet savaşlarıyla nasıl dönüştüğü küresel politikanın en karanlık yüzüdür.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-14",
      [
        "The hermeneutic circle constitutes an iterative interpretive dance between textual wholes and component parts.",
        "Textual interpretation is a static, one-way process devoid of contextual feedback.",
        "Analyzing component parts of a text yields zero insight into its overarching meaning.",
        "The hermeneutic circle was discredited as an obsolete literary criticism method.",
      ],
      0,
      "Understanding a complex document requires moving constantly from isolated sentences to the whole. Each part informs our reading of the whole, which in turn recontextualizes the parts. The hermeneutic circle is a continuous interpretive movement from the whole of the text to its parts and from its parts to the whole.",
      {
        hint: "Türkçesi: Karmaşık bir belgeyi anlamak, izole cümlelerden bütüne doğru sürekli hareket etmeyi gerektirir. Her parça bütünü okumamızı bilgilendirir, bu da parçaları yeniden bağlamsallaştırır. Hermeneutik çember, metnin bütününden parçalarına ve parçalarından bütününe doğru sürekli bir yorumlayıcı harekettir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-15",
      [
        "Global financial markets operate with absolute immunity against speculative shocks.",
        "Derivative instruments successfully eliminated systemic economic volatility worldwide.",
        "Ömer praised speculative financial engineering as a cornerstone of stability.",
        "Ömer unmasked the systemic fragilities engendered by speculative financial derivatives.",
      ],
      3,
      "Complex financial instruments trade risk across global networks in opaque ways. When leverage accumulates unchecked, localized asset corrections trigger systemic liquidity freezes. Ömer exposed the systemic vulnerabilities created by speculative financial instruments in global markets.",
      {
        hint: "Türkçesi: Karmaşık finansal enstrümanlar riski küresel ağlar genelinde opak şekillerde takas eder. Kaldıraç kontrolsüz bir şekilde biriktiğinde yerelleştirilmiş varlık düzeltmeleri sistemik likidite donmalarını tetikler. Ömer küresel piyasalarda spekülatif türev enstrümanların yarattığı sistemik kırılganlıkları gözler önüne serdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-16",
      [
        "Nisa defended indigenous cosmologies against Western scientific hegemony in her ethnographic work.",
        "Indigenous knowledge systems were subordinated entirely to positivist Western paradigms.",
        "Ethnographic research confirmed the universal supremacy of Western scientific models.",
        "Nisa avoided engaging with indigenous worldviews during her field investigations.",
      ],
      0,
      "Imposing a single scientific framework onto diverse cultural understandings erases alternative truths. Traditional ecological knowledge offers sophisticated insights overlooked by reductionist science. Nisa defended the cosmologies of indigenous peoples against the Western scientific paradigm in her ethnographic research.",
      {
        hint: "Türkçesi: Tek bir bilimsel çerçeveyi çeşitli kültürel anlayışlara dayatmak alternatif gerçekleri siler. Geleneksel ekolojik bilgi, indirgemeci bilimin göz ardı ettiği sofistike içgörüler sunar. Nisa etnografik araştırmasında yerli halkların kozmolojilerini Batı bilimsel paradigmasına karşı savundu.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-17",
      [
        "Developing artificial general intelligence presents zero ethical or existential challenges.",
        "Existential risk modeling for advanced AI was dismissed as alarmist fiction.",
        "Şahin formulated an anticipatory risk framework addressing existential hazards of artificial general intelligence.",
        "Şahin argued that machine intelligence will naturally align with human ethics.",
      ],
      2,
      "As artificial intelligence systems approach autonomous recursive self-improvement, control problems escalate. Anticipating alignment failures before superhuman capabilities emerge is an existential imperative. Şahin proposed a risk model anticipating the ethical and existential risks in the process of developing Artificial General Intelligence (AGI).",
      {
        hint: "Türkçesi: Yapay zeka sistemleri otonom özyinelemeli kendi kendine gelişime yaklaştıkça kontrol sorunları tırmanır. İnsanüstü yetenekler ortaya çıkmadan önce uyum başarısızlıklarını tahmin etmek varoluşsal bir zorunluluktur. Şahin Yapay Genel Zeka geliştirme sürecindeki etik ve varoluşsal riskleri öngören bir risk modeli önerdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-18",
      [
        "Avant-garde filmmakers strictly adhere to conventional linear narrative time structures.",
        "The monograph dismissed experimental film editing as a meaningless technical trick.",
        "Temporal perception in cinema remains entirely uniform across all cinematic genres.",
        "Vildan published a seminal monograph examining temporal distortion within avant-garde cinema.",
      ],
      3,
      "Bending chronology, ellipses, and stream-of-consciousness cuts alter how audiences experience story. Master filmmakers manipulate pacing to mirror psychological states rather than clock time. Vildan penned a groundbreaking monograph on the bending of time perception in avant-garde cinema.",
      {
        hint: "Türkçesi: Kronolojiyi bükmek, atlamalar ve bilinç akışı kesimleri izleyicilerin hikayeyi deneyimleme biçimini değiştirir. Usta film yapımcıları saat zamanından ziyade psikolojik durumları yansıtmak için tempoyu manipüle eder. Vildan avangard sinemada zaman algısının bükülmesi üzerine çığır açan bir monografi kaleme aldı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-19",
      [
        "Dialectical materialism posits historical evolution as an inevitable byproduct of class antagonism.",
        "Historical progress is driven purely by spiritual ideas rather than material conditions.",
        "Class struggle plays an accidental, non-essential role in societal transformation.",
        "Dialectical materialism views human history as a static, unchanging phenomenon.",
      ],
      0,
      "Economic structures and the ownership of productive forces dictate social organization. Contradictions between social classes ultimately propel historical epochs toward revolution. Dialectical materialism explains social change as a necessary consequence of class struggles.",
      {
        hint: "Türkçesi: Ekonomik yapılar ve üretici güçlerin mülkiyeti toplumsal örgütlenmeyi dikte eder. Sınıflar arasındaki çelişkiler nihayetinde tarihsel dönemleri devrime doğru iter. Diyalektik materyalizm toplumsal değişimi sınıf mücadelelerinin kaçınılmaz bir sonucu olarak açıklar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-20",
      [
        "Border security protocols operate strictly within standard constitutional legality.",
        "Ömer critiqued nation-state border enforcement doctrines through the prism of the state of exception.",
        "The state of exception concept holds no explanatory power for migration policies.",
        "Nation-states maintained open, frictionless borders during geopolitical crises.",
      ],
      1,
      "Suspending normal legal protections at territorial frontiers creates zones of absolute vulnerability. Sovereign power asserts itself by deciding when the rule of law itself may be set aside. Ömer criticized the border security policies of nation-states through the concept of the state of exception.",
      {
        hint: "Türkçesi: Toprak sınırlarında normal yasal korumaları askıya almak mutlak savunmasızlık bölgeleri yaratır. Egemen güç, hukukun üstünlüğünün ne zaman bir kenara bırakılabileceğine karar vererek kendini gösterir. Ömer ulus devletlerin sınır güvenliği politikalarını istisna hali kavramı üzerinden eleştirdi.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-21",
      [
        "Human language remains entirely neutral regarding gender hierarchy and power.",
        "Feminist theory was deemed inapplicable to the study of lexical syntax.",
        "Lexical sexism was shown to be a statistical illusion with zero social impact.",
        "Nisa decoded the linguistic codification of sexism utilizing feminist critical theory frameworks.",
      ],
      3,
      "Idioms, pronouns, and semantic derogation silently reinforce patriarchal social arrangements. Unpacking these linguistic structures reveals how bias is naturalized through everyday speech. Nisa deciphered the linguistic construction of sexism within the framework of feminist critical theory.",
      {
        hint: "Türkçesi: Deyimler, zamirler ve anlamsal küçümsemeler ataerkil sosyal düzenlemeleri sessizce pekiştirir. Bu dil yapılarını açmak önyargının günlük konuşma yoluyla nasıl doğallaştırıldığını ortaya çıkarır. Nisa feminist eleştirel teori çerçevesini kullanarak cinsiyetçiliğin dilsel kodlamasını deşifre etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-22",
      [
        "Large language models demonstrated flawless, human-equivalent semantic understanding.",
        "Şahin constructed an empirical experiment probing semantic comprehension ceilings in large language models.",
        "Experimentation regarding AI semantic limits was abandoned due to predictable outcomes.",
        "Language models possess true intentionality and conceptual consciousness.",
      ],
      1,
      "Testing whether statistical token prediction mimics genuine conceptual reasoning is complex. Crafting adversarial prompts exposes where transformer architectures hallucinate or fail logically. Şahin designed an experiment testing the limits of semantic comprehension in large language models (LLMs).",
      {
        hint: "Türkçesi: İstatistiksel belirteç tahmininin gerçek kavramsal akıl yürütmeyi taklit edip etmediğini test etmek karmaşıktır. Çekişmeli komutlar oluşturmak, transformatör mimarilerinin nerede halüsinasyon gördüğünü veya mantıksal olarak başarısız olduğunu ortaya çıkarır. Şahin büyük dil modellerinde anlamsal kavrama sınırlarını test eden bir deney tasarladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-23",
      [
        "Privatizing public spaces successfully enhances community cohesion and civic trust.",
        "Civic consciousness flourishes unhindered amidst corporate real estate developments.",
        "Vildan articulated how the commercialization of public squares systematically erodes civic solidarity.",
        "Public space commodification has zero impact on democratic political participation.",
      ],
      2,
      "When parks and plazas are converted into privatized retail zones, citizenship shrinks to consumption. Access is regulated, excluding those unable to pay, destroying spontaneous democratic assembly. Vildan eloquently explained how the commodification of public space erodes civic solidarity.",
      {
        hint: "Türkçesi: Parklar ve meydanlar özelleştirilmiş perakende alanlarına dönüştürüldüğünde yurttaşlık tüketime indirgenir. Erişim düzenlenir, ödeme yapamayacak olanlar hariç tutularak spontane demokratik meclisler yok edilir. Vildan kamusal alanın metalaştırılmasının yurttaşlık dayanışmasını nasıl sistematik olarak aşındırdığını ifade etti.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-24",
      [
        "Historical materialism interprets human civilization through the shifting evolution of productive modes.",
        "Human history is propelled primarily by autonomous philosophical abstractions.",
        "The manner in which societies produce goods bears no relation to political institutions.",
        "Technological modes of production remained static throughout millennia.",
      ],
      0,
      "From hunter-gatherer bands to feudal estates and industrial capitalism, survival shapes culture. Legal codes, religious systems, and arts superstructure emerge from underlying economic bases. Historical materialism attempts to explain human history through the evolution of modes of production.",
      {
        hint: "Türkçesi: Avcı-toplayıcı gruplardan feodal mülkler ve endüstriyel kapitalizme kadar hayatta kalma kültürü şekillendirir. Yasal kodlar, din sistemleri ve sanat üst yapısı temel ekonomik tabanlardan ortaya çıkar. Tarihsel materyalizm insan tarihini üretim biçimlerinin evrimi yoluyla açıklamaya çalışır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-25",
      [
        "The scholarly collective dissolved permanently without publishing any theoretical output.",
        "Ömer, Şahin, Nisa, and Vildan collaboratively published a visionary manifesto targeting complex crises.",
        "The proposed manifesto addressed elementary academic puzzles rather than systemic issues.",
        "Interdisciplinary collaboration among the researchers failed to materialize.",
      ],
      1,
      "Confronting intersecting ecological, technological, and political crises demands unified thought. By pooling expertise across engineering, philosophy, and sociology, a bold path forward emerged. Ömer and Şahin, together with Nisa and Vildan, published an intellectual manifesto against advanced complex problems.",
      {
        hint: "Türkçesi: Kesişen ekolojik, teknolojik ve siyasi krizlerle yüzleşmek birleşik düşünceyi gerektirir. Mühendislik, felsefe ve sosyoloji alanlarında uzmanlığı havuzda toplayarak cesur bir ileri yol ortaya çıktı. Ömer ve Şahin, Nisa ve Vildan ile birlikte ileri düzey karmaşık problemlere karşı entelektüel bir manifesto yayınladı.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-26",
      [
        "Isolated scholarly communities consistently welcome heterodox methodologies from external fields.",
        "Specialized intellectual silos guarantee absolute objectivity and rapid cross-pollination of ideas.",
        "Interdisciplinary barriers were universally dismantled across higher education long ago.",
        "Epistemic closure within specialized academic enclaves frequently impedes cross-disciplinary innovation.",
      ],
      3,
      "When scholars communicate exclusively within narrow peer groups, conceptual stagnation sets in. Specialized jargons erect invisible walls that discourage outsiders from offering fresh perspectives. Epistemic closure within specialized academic enclaves frequently impedes cross-disciplinary innovation.",
      {
        hint: "Türkçesi: Akademisyenler yalnızca dar akran grupları içinde iletişim kurduğunda kavramsal durgunluk baş gösterir. Özelleştirilmiş jargonu dışındakilerin taze perspektifler sunmasını caydıran görünmez duvarlar örer. Özel akademik yerleşimler içindeki epistemik kapanma sıklıkla disiplinler arası yeniliği engeller.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-27",
      [
        "The ontological turn in contemporary anthropology challenges Western nature-culture dichotomies.",
        "Traditional anthropological frameworks successfully maintained a universal division between nature and culture.",
        "Indigenous ontologies were proven to be scientifically inaccurate representations of material reality.",
        "Modern anthropologists abandoned qualitative fieldwork in favor of biological laboratory testing.",
      ],
      0,
      "Encountering indigenous societies that do not separate human culture from the natural world forces a rethink. Scholars must take non-Western ways of being seriously as coherent philosophical systems. The ontological turn in contemporary anthropology challenges Western nature-culture dichotomies.",
      {
        hint: "Türkçesi: İnsan kültürünü doğal dünyadan ayırmayan yerli topluluklarla karşılaşmak yeniden düşünmeye zorlar. Akademisyenler batılı olmayan varoluş biçimlerini tutarlı felsefi sistemler olarak ciddiye almalıdır. Çağdaş antropolojideki ontolojik dönüşüm Batı doğa-kültür dikotomilerine meydan okur.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-28",
      [
        "Human consciousness remains the sole anchor through which material reality acquires existence.",
        "Correlationist philosophy successfully proved that objects cannot be known outside human thought.",
        "Speculative realism asserts that objects possess an independent reality detached from human perception.",
        "Speculative realists abandoned metaphysics in favor of strict phenomenological idealism.",
      ],
      2,
      "Challenging centuries of philosophical tradition that placed human thought at the center of being is bold. Objects interact with one another independently of whether any human mind observes them. Speculative realism asserts that objects possess an independent reality detached from human perception.",
      {
        hint: "Türkçesi: İnsan düşüncesini varlığın merkezine koyan yüzyıllık felsefi geleneğe meydan okumak cesurdur. Nesneler, herhangi bir insan zihni onları gözlemleyip gözlemlemediğinden bağımsız olarak birbirleriyle etkileşime girer. Spekülatif realizm, nesnelerin insan algısından kopuk bağımsız bir gerçekliğe sahip olduğunu öne sürer.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-29",
      [
        "Computer code operates as a neutral, value-free tool entirely devoid of ideological bias.",
        "Human administrators review every automated bureaucratic decision before institutional execution.",
        "Automated software systems eliminated systemic inequalities within judicial sentencing protocols.",
        "Algorithmic governance mechanisms instantiate automated normative judgments without explicit human oversight.",
      ],
      3,
      "When automated scoring systems determine credit eligibility or parole, politics takes digital form. Because training data reflects historical prejudices, software encodes structural biases invisibly. Algorithmic governance mechanisms instantiate automated normative judgments without explicit human oversight.",
      {
        hint: "Türkçesi: Otomatik puanlama sistemleri kredi uygunluğunu veya şartlı tahliyeyi belirlediğinde siyaset dijital biçim alır. Eğitim verileri tarihsel önyargıları yansıttığı için yazılım yapısal önyargıları görünmez bir şekilde kodlar. Algoritmik yönetişim mekanizmaları açık insan denetimi olmaksızın otomatik normatif yargılar oluşturur.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-30",
      [
        "Rational calculation and technological optimization invariably elevate human moral consciousness.",
        "The critique of instrumental reason highlights how optimizing efficiency crowds out substantive ethical reflection.",
        "Instrumental rationality was proven to be synonymous with universal human emancipation.",
        "Modern industrial efficiency eliminated all forms of alienation and moral blindness.",
      ],
      1,
      "When a society values means over ends, asking whether a goal is worth pursuing gets ignored. Calculating the most efficient path replaces debating the fundamental justice of the destination. The critique of instrumental reason highlights how optimizing efficiency crowds out substantive ethical reflection.",
      {
        hint: "Türkçesi: Bir toplum amaçlardan ziyade araçlara değer verdiğinde bir hedefin peşinden gitmeye değer olup olmadığını sormak göz ardı edilir. En verimli yolu hesaplamak varış noktasının temel adaleti hakkında tartışmanın yerini alır. Araçsal akıl eleştirisi, verimliliği optimize etmenin esaslı etik düşünceyi nasıl kalabalıktan dışarı ittiğini vurgular.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-31",
      [
        "National governments retain absolute regulatory control over international financial movements.",
        "Border controls successfully insulate domestic economies from global market volatility.",
        "Transnational capital flows erode the traditional sovereignty and fiscal autonomy of nation-states.",
        "Globalization strengthened the legislative independence of local municipal administrations.",
      ],
      2,
      "When massive investments can cross national boundaries in milliseconds, tax policies lose teeth. States compete globally for capital by offering deregulation, sacrificing public welfare goals. Transnational capital flows erode the traditional sovereignty and fiscal autonomy of nation-states.",
      {
        hint: "Türkçesi: Devasa yatırımlar milli sınırları milisaniyeler içinde aşabildiğinde vergi politikaları dişini kaybeder. Devletler kuralsızlaştırma sunarak sermaye için küresel çapta rekabet eder ve kamu refahı hedeflerini feda eder. Ulusötesi sermaye akışları ulus devletlerin geleneksel egemenliğini ve mali özerkliğini aşındırır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-32",
      [
        "Constitutional legal protections remain completely inviolable during declared states of emergency.",
        "Bare life represents the pinnacle of democratic rights and political enfranchisement.",
        "Modern legal systems successfully eliminated spaces of exception within their borders.",
        "Agamben's theory of bare life illustrates how sovereign power reduces citizens to killable bodies.",
      ],
      3,
      "Stripping individuals of legal status creates zones where violence occurs without legal consequence. Concentration camps and detention facilities epitomize this reduction of human life to biology. Agamben's theory of bare life illustrates how sovereign power reduces citizens to killable bodies.",
      {
        hint: "Türkçesi: Bireyleri yasal statüden mahrum bırakmak şiddetin yasal sonuç olmaksızın meydana geldiği bölgeler yaratır. Toplama kampları ve gözaltı tesisleri insan hayatının biyolojiye bu şekilde indirgenmesini özetler. Agamben'in çıplak hayat teorisi egemen iktidarın vatandaşları nasıl öldürülebilir bedenlere indirgediğini gösterir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-33",
      [
        "Western intellectual traditions offer a complete and exhaustive account of human knowledge.",
        "Colonial legacies exert zero enduring influence over modern university faculty structures.",
        "The decolonization of academic curriculums demands a radical re-centering of non-Western epistemologies.",
        "Global education standards achieved absolute ideological neutrality centuries ago.",
      ],
      2,
      "For generations, academic canons prioritized European perspectives while marginalizing others. Restoring intellectual balance requires honoring indigenous histories, sciences, and philosophies. The decolonization of academic curriculums demands a radical re-centering of non-Western epistemologies.",
      {
        hint: "Türkçesi: Nesiller boyunca akademik kanonlar Avrupalı perspektiflere öncelik verirken diğerlerini marjinalleştirdi. Entelektüel dengeyi yeniden kurmak yerli tarihleri, bilimleri ve felsefeleri onurlandırmayı gerektirir. Akademik müfredatların dekolonizasyonu, batılı olmayan epistemolojilerin radikal bir şekilde yeniden merkeze alınmasını talep eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-34",
      [
        "Human emotion and behavior are exclusively governed by rational, conscious thought processes.",
        "Affect theory investigates pre-reflective bodily intensities that bypass conscious cognitive deliberation.",
        "Affective responses operate identically across all cultural and historical contexts.",
        "Psychologists abandoned affect research because bodily sensations hold zero psychological data.",
      ],
      1,
      "Before we mentally process an event, our bodies experience visceral shocks, tremors, and shifts. These pre-personal intensities drive political moods, media consumption, and social bonding. Affect theory investigates pre-reflective bodily intensities that bypass conscious cognitive deliberation.",
      {
        hint: "Türkçesi: Bir olayı zihinsel olarak işlemden geçirmeden önce bedenimiz içgüdüsel şoklar, titremeler ve değişimler yaşar. Bu kişisel öncesi yoğunluklar siyasi ruh hallerini, medya tüketimini ve sosyal bağları yönlendirir. Duygu teorisi bilinçli bilişsel müzakereyi atlatan yansıtma öncesi bedensel yoğunlukları inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-35",
      [
        "Accelerationist philosophy contends that capitalism must be pushed to its technological limits to implode.",
        "Accelerationists advocate for a return to pre-industrial agrarian handicraft production.",
        "Capitalist expansion is inherently stable and incapable of reaching systemic terminal points.",
        "Technological acceleration preserves traditional social hierarchies without inducing disruption.",
      ],
      0,
      "Rather than resisting technological automation, some radical thinkers propose intensifying it. Pushing market forces and digital networks to their absolute breaking point triggers transformation. Accelerationist philosophy contends that capitalism must be pushed to its technological limits to implode.",
      {
        hint: "Türkçesi: Teknolojik otomasyona direnmek yerine bazı radikal düşünürler onu yoğunlaştırmayı öneriyor. Piyasa güçlerini ve dijital ağları mutlak kırılma noktalarına itmek dönüşümü tetikler. İvme kazanma felsefesi kapitalizmin içten patlaması için teknolojik sınırlarına itilmesi gerektiğini savunur.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-36",
      [
        "Semiotic analysis is strictly limited to human linguistic texts and artificial literary works.",
        "Cellular biological processes operate entirely through mechanical chance without interpretive signs.",
        "Biologists rejected semiotic frameworks because nature lacks any communicative dimension.",
        "Biosemiotics examines how biological organisms interpret signs and communicate across cellular levels.",
      ],
      3,
      "Life itself is fundamentally interpretive; cells read DNA codons and respond to chemical cues. Extending sign theory into biology reveals deep continuities between mind and organic matter. Biosemiotics examines how biological organisms interpret signs and communicate across cellular levels.",
      {
        hint: "Türkçesi: Yaşamın kendisi temelde yorumlayıcıdır; hücreler DNA kodonlarını okur ve kimyasal ipuçlarına yanıt verir. İşaret teorisini biyolojiye uzatmak zihin ile organik madde arasında derin süreklilikler ortaya çıkarır. Biyosemiyotik, biyolojik organizmaların işaretleri nasıl yorumladığını ve hücresel düzeyler arasında nasıl iletişim kurduğunu inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-37",
      [
        "Every modern airport terminal and highway rest stop embodies rich local cultural heritage.",
        "Non-places foster deep communal attachment and enduring civic pride among visitors.",
        "Urban planners deliberately design transit hubs to function as historic community shrines.",
        "The architectural concept of the non-place describes transient spaces devoid of historical identity.",
      ],
      3,
      "Airports, highway hotels, and supermarkets are designed for anonymous, rapid transit. Users share no common history, turning these environments into standardized, interchangeable zones. The architectural concept of the non-place describes transient spaces devoid of historical identity.",
      {
        hint: "Türkçesi: Havalimanları, otoyol otelleri ve süpermarketler anonim, hızlı transit geçiş için tasarlanmıştır. Kullanıcılar ortak bir geçmişi paylaşmaz ve bu ortamları standartlaştırılmış, değiştirilebilir alanlara dönüştürür. Yer-olmama mimari konsepti, tarihi kimlikten yoksun geçici mekanları tanımlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-38",
      [
        "Discursive formations, in the Foucauldian sense, dictate the unspoken boundaries of what can be said.",
        "Human language operates as an infinite canvas unconstrained by historical rules of discourse.",
        "Power structures exert zero influence over institutional knowledge production or speech.",
        "Discursive regimes remain completely permanent and immutable across all historical epochs.",
      ],
      0,
      "Every era establishes implicit rules determining which statements count as rational truth. Stepping outside these sanctioned conceptual boundaries marks one as unintelligible or mad. Discursive formations, in the Foucauldian sense, dictate the unspoken boundaries of what can be said.",
      {
        hint: "Türkçesi: Her çağ hangi ifadelerin rasyonel gerçek olarak sayıldığını belirleyen örtük kurallar kurar. Bu onaylanmış kavramsal sınırların dışına çıkmak insanı anlaşılmaz veya deli olarak işaretler. Foucaultcu anlamda söylemsel oluşumlar neyin söylenebileceğinin söylenmemiş sınırlarını dikte eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-39",
      [
        "Ethical obligation begins and ends with protecting self-interest and personal autonomy.",
        "Encountering strangers requires measuring their utility before extending moral consideration.",
        "The ethics of alterity demands unconditional responsibility toward the radically transcendent other.",
        "Philosophers abandoned alterity ethics because human relationships are purely transactional.",
      ],
      2,
      "True ethics arises not from universal rules, but from the unyielding gaze of another person. Facing someone whose vulnerability calls into question our egoistic freedom founds morality. The ethics of alterity demands unconditional responsibility toward the radically transcendent other.",
      {
        hint: "Türkçesi: Gerçek etik evrensel kurallardan değil, başka bir kişinin boyun eğmeyen bakışından doğar. Savunmasızlığı bencil özgürlüğümüzü sorgulayanbiriyle yüzleşmek ahlakı kurar. Başkalık etiği, radikal bir şekilde aşkın olan ötekine karşı koulsuz sorumluluk talep eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-40",
      [
        "Mass data collection operates as a purely benevolent service optimizing digital consumer choice.",
        "Data metrics are neutral scientific reflections of objective social reality without bias.",
        "Surveillance capitalism benefits user privacy while eliminating corporate advertising incentives.",
        "Critical data studies analyze how big data analytics operationalize surveillance capitalism and power.",
      ],
      3,
      "Every digital click, location ping, and biometric scan is harvested to predict behavior. Treating data as raw exhaust overlooks how digital tracking commodifies human attention and life. Critical data studies analyze how big data analytics operationalize surveillance capitalism and power.",
      {
        hint: "Türkçesi: Davranışları tahmin etmek için her dijital tıklama, konum sinyali ve biyometrik tarama hasat edilir. Veriyi ham egzoz olarak ele almak dijital takibin insan dikkatini ve yaşamını nasıl metalaştırdığını göz ardı eder. Eleştirel veri çalışmaları büyük veri analitiğinin gözetim kapitalizmini ve gücünü nasıl işlevselleştirdiğini inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-41",
      [
        "Cosmopolitics proposes a pluralistic planetary framework accommodating diverse human and non-human entities.",
        "Cosmopolitanism insists on imposing a single, uniform legal code across all nations.",
        "Planetary governance models exclude non-human actors from ecological policy considerations.",
        "Cosmopolitics seeks to establish a centralized world government erasing local cultures.",
      ],
      0,
      "Addressing global crises requires imagining political communities that transcend nation-states. Bringing animals, rivers, and technological networks into diplomatic assemblies redefines politics. Cosmopolitics proposes a pluralistic planetary framework accommodating diverse human and non-human entities.",
      {
        hint: "Türkçesi: Küresel krizleri ele almak ulus-devletleri aşan siyasi topluluklar hayal etmeyi gerektirir. Hayvanları, nehirleri ve teknolojik ağları diplomatik meclislere getirmek siyaseti yeniden tanımlar. Kozmopolitika, çeşitli insani ve insan dışı varlıkları barındıran çoğulcu bir gezegensel çerçeve önerir.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-42",
      [
        "Subaltern populations retain full legislative representation within imperial state structures.",
        "Postcolonial studies focus exclusively on elite metropolitan intellectuals and monarchs.",
        "The subaltern, in postcolonial theory, designates social groups excluded from dominant communication channels.",
        "Subaltern voices are amplified effortlessly by mainstream commercial media outlets.",
      ],
      2,
      "When structural oppression denies marginalized groups access to institutional speech, silence results. Speaking on behalf of the dispossessed often reproduces the very power dynamics being opposed. The subaltern, in postcolonial theory, designates social groups excluded from dominant communication channels.",
      {
        hint: "Türkçesi: Yapısal baskı marjinalize edilmiş grupların kurumsal konuşmaya erişimini reddettiğinde sessizlik ortaya çıkar. Mülksüzler adına konuşmak sıklıkla karşı çıkılan güç dinamiklerini yeniden üretebilir. Postkolonyal teoride madun, baskın iletişim kanallarından hariç tutulan sosyal grupları ifade eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-43",
      [
        "Patascience explores imaginary solutions and virtual sciences parodying rigorous academic disciplines.",
        "Pataphysics operates as a strict empirical methodology validated by international academies.",
        "Imaginary solutions have successfully replaced quantum mechanics in university physics labs.",
        "The study of exceptions holds zero interest for experimental or theoretical thinkers.",
      ],
      0,
      "Invented by Alfred Jarry, the science of imaginary solutions studies the particular and unusual. Rather than seeking universal laws, it revels in exceptions and whimsical intellectual rigor. Patascience explores imaginary solutions and virtual sciences parodying rigorous academic disciplines.",
      {
        hint: "Türkçesi: Alfred Jarry tarafından icat edilen hayali çözümler bilimi, tikel ve olağandışı olanı inceler. Evrensel yasalar aramak yerine istisnalarla ve kaprisli entelektüel titizlikle coşar. Patabilim, titiz akademik disiplinlerle alay eden hayali çözümleri ve sanal bilimleri keşfeder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-44",
      [
        "Psychoanalysis remains the sole universally accepted model of human psychic architecture.",
        "Desiring-production operates strictly within nuclear family structures and fixed identities.",
        "Schizoanalytic theory seeks to reinforce bourgeois familial neuroses and repression.",
        "Schizoanalysis, developed by Deleuze and Guattari, disrupts Oedipal psychoanalysis with nomadic desiring-machines.",
      ],
      3,
      "Rejecting the claustrophobic confines of family psychology, the psyche is mapped as a factory. Desire connects flows, machines, and assemblages across an open, boundless social landscape. Schizoanalysis, developed by Deleuze and Guattari, disrupts Oedipal psychoanalysis with nomadic desiring-machines.",
      {
        hint: "Türkçesi: Aile psikolojisinin klostrofobik sınırlarını reddeden psişe bir fabrika olarak haritalandırılır. Arzu, açık, sınırsız bir sosyal manzara boyunca akışları, makineleri ve düzenlemeleri birbirine bağlar. Deleuze ve Guattari tarafından geliştirilen şizoanaliz, göçebe arzulayan makinelerle Oidipus psikanalizini kesintiye uğratır.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-45",
      [
        "Time is experienced identically, democratically, and equally by every member of society.",
        "Chronological pacing holds zero relevance for labor exploitation or political authority.",
        "State authorities exercise power exclusively through spatial borders rather than schedules.",
        "Chronopolitics examines how temporal control functions as a vital instrument of social domination.",
      ],
      3,
      "Who controls the clock dictates who waits, who labors, and whose life is deemed expendable. Fragmented shift work and accelerated deadlines discipline populations effectively. Chronopolitics examines how temporal control functions as a vital instrument of social domination.",
      {
        hint: "Türkçesi: Saati kimin kontrol ettiği kimin bekleyeceğini, kimin çalışacağını ve kimin hayatının harcanabilir kabul edileceğini dikte eder. Parçalanmış vardiyalı çalışma ve hızlandırılmış son tarihler nüfusu etkili bir şekilde disipline eder. Kronopolitika, zamansal kontrolün sosyal tahakkümün hayati bir aracı olarak nasıl işlev gördüğünü inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-46",
      [
        "Zenithian critical hermeneutics seeks the unvoiced horizons of meaning lurking behind historical texts.",
        "Textual interpretation aims exclusively at recovering the author's literal, conscious intention.",
        "Historical documents contain transparent meanings devoid of ideological blind spots.",
        "Hermeneutic philosophy abandoned textual critique in favor of dogmatic scriptural literalism.",
      ],
      0,
      "Reading a document requires uncovering what the text takes for granted without stating. Bringing hidden cultural assumptions to light transforms our understanding of historical archives. Zenithian critical hermeneutics seeks the unvoiced horizons of meaning lurking behind historical texts.",
      {
        hint: "Türkçesi: Bir belgeyi okumak, metnin söylemeden neyi veri kabul ettiğini ortaya çıkarmayı gerektirir. Gizli kültürel varsayımları gün ışığına çıkarmak tarihi arşivleri anlamamızı dönüştürür. Zenit eleştirel hermenötiği tarihi metinlerin ardında saklanan sesiz anlam ufuklarını arar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-47",
      [
        "Artistic beauty operates in a pristine realm completely untainted by political power.",
        "Sensory perception is uniform, neutral, and unmediated by social conditioning.",
        "The politics of aesthetics investigates how sensory distribution partitions what can be seen and heard.",
        "Aesthetic theory holds zero connection to revolutionary social movements or resistance.",
      ],
      2,
      "Who gets to occupy public space, whose voice is heard as music versus noise, is political. The sensible world is carved up by institutions that determine legitimate perception and art. The politics of aesthetics investigates how sensory distribution partitions what can be seen and heard.",
      {
        hint: "Türkçesi: Kamusal alanı kimin işgal edeceği, kimin sesinin müzik ya da gürültü olarak duyulacağı politiktir. Duyusal dünya meşru algıyı ve sanatı belirleyen kurumlar tarafından bölünmüştür. Estetik siyaseti, duyusal dağılımın görülebilir ve duyulabilir olanı nasıl böldüğünü inceler.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-48",
      [
        "Monsters in literature represent harmless domestic creatures devoid of symbolic meaning.",
        "Cultural anxieties find zero expression in horror fiction or mythological narratives.",
        "Teratological analysis is restricted exclusively to biological veterinary pathology.",
        "Teratology, in cultural theory, analyzes monstrous anomalies as symptoms of societal anxieties.",
      ],
      3,
      "Figures of terror incarnate cultural taboos, racial fears, and technological nightmares. When a society creates a monster, it projects its deepest internal contradictions onto it. Teratology, in cultural theory, analyzes monstrous anomalies as symptoms of societal anxieties.",
      {
        hint: "Türkçesi: Terör figürleri kültürel tabu, ırksal korkular ve teknolojik kabusları cisimleştirir. Bir toplum canavar yarattığında en derin iç çelişkilerini onun üzerine yansıtır. Kültürel teoride teratoloji, canavarca anomalileri toplumsal kaygıların semptomları olarak analiz eder.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-49",
      [
        "Hyperstition describes ideas that function as fictions which eventually bring about their own reality.",
        "Cultural myths and science fiction tropes remain strictly decoupled from material historical change.",
        "Fictional narratives possess zero causal efficacy regarding future technological innovation.",
        "Belief systems are passive reflections of reality rather than active productive forces.",
      ],
      0,
      "When a conceptual fiction is injected into culture, it loops back to reshape human behavior. Futures are summoned into being by the very stories told about them in the present. Hyperstition describes ideas that function as fictions which eventually bring about their own reality.",
      {
        hint: "Türkçesi: Kavramsal bir kurgu kültüre enjekte edildiğinde insan davranışını yeniden şekillendirmek üzere geri döner. Gelecekler günümüzde haklarında anlatılan hikayeler tarafından varlığa çağrılır. Hiperstisyon, sonunda kendi gerçekliklerini yaratan kurgular olarak işlev gören fikirleri tanımlar.",
      },
    ),
    listenVerifyMc(
      mc,
      "lv-c2-50",
      [
        "The scholarly quartet abandoned theoretical research in favor of commercial software development.",
        "The published critique focused exclusively on elementary grammar rather than structural logic.",
        "Intellectual cooperation among the four researchers permanently dissolved last autumn.",
        "Ömer, Şahin, Nisa, and Vildan authored a monumental critique of late-stage digital rationalization.",
      ],
      3,
      "Synthesizing insights from code, architecture, psychology, and art yields profound clarity. Their joint treatise exposed the hidden costs of total digital optimization on human agency. Ömer, Şahin, Nisa, and Vildan authored a monumental critique of late-stage digital rationalization.",
      {
        hint: "Türkçesi: Kod, mimari, psikoloji ve sanattan elde edilen içgörüleri sentezlemek derin bir netlik sağlar. Ortak risaleleri, tam dijital optimizasyonun insan ajansı üzerindeki gizli maliyetlerini gözler önüne serdi. Ömer, Şahin, Nisa ve Vildan geç aşama dijital rasyonalizasyon üzerine anıtsal bir eleştiri kaleme aldı.",
      },
    ),
  ],
});
