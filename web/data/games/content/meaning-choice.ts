import { buildMcByLevel } from "@/data/games/content/shared";

export const meaningChoiceByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "mc-a1-1",
      "Hangisi şu anki bir durumu ifade eder?",
      [
        "I will have a car.",
        "I had a car.",
        "I am having a car.",
        "I have a car.",
      ],
      3,
      {
        hint: "Sahiplik fiilleri (have) geniş zamanda durum bildirirken -ing almaz.",
      },
    ),
    mc(
      "mc-a1-2",
      "Hangisi geçmişte düzenli olarak yapılan bir alışkanlığı anlatır?",
      [
        "I am playing tennis now.",
        "I used to play tennis.",
        "I will play tennis tomorrow.",
        "I play tennis every day.",
      ],
      1,
      { hint: "Geçmişteki alışkanlıklar için **used to** kalıbı kullanılır." },
    ),
    mc(
      "mc-a1-3",
      "Hangisi şu an yapılmakta olan geçici bir eylemi gösterir?",
      [
        "She speaks English.",
        "She is speaking English right now.",
        "She spoke English yesterday.",
        "She has spoken English.",
      ],
      1,
      {
        hint: "Şu an gerçekleşen eylemlerde Present Continuous (**is/are + V-ing**) kullanılır.",
      },
    ),
    mc(
      "mc-a1-4",
      "Hangisi kesinleşmiş bir gelecek planını veya niyetini ifade eder?",
      [
        "I will help you.",
        "I am going to visit my grandparents this weekend.",
        "I help my mother.",
        "I helped my friend.",
      ],
      1,
      { hint: "Önceden planlanmış gelecekte **be going to** tercih edilir." },
    ),
    mc(
      "mc-a1-5",
      "Hangisi geçmişte belirli bir noktada tamamlanmış bir eylemi belirtir?",
      [
        "They built this house last year.",
        "They are building a house.",
        "They will build a house.",
        "They build houses.",
      ],
      0,
      {
        hint: "Geçmiş zamana ait net bir ifade (**last year**) Past Simple gerektirir.",
      },
    ),
    mc(
      "mc-a1-6",
      "Hangisi anlık verilen bir kararı veya geleceğe dair tahmini ifade eder?",
      [
        "Look at those clouds; it's going to rain.",
        "I am meeting him at 5 PM.",
        "The phone is ringing; I will answer it.",
        "I am studying now.",
      ],
      2,
      { hint: "Konuşma anında verilen kararlar için **will** kullanılır." },
    ),
    mc(
      "mc-a1-7",
      "Hangisi genel bir geçerliliği veya alışkanlığı ifade eder?",
      [
        "The sun rises in the east.",
        "The sun is rising now.",
        "The sun rose yesterday.",
        "The sun will rise tomorrow.",
      ],
      0,
      {
        hint: "Doğa kanunları ve genel geçer durumlar Present Simple ile ifade edilir.",
      },
    ),
    mc(
      "mc-a1-8",
      "Hangisi geçmişte kalmış, sonucu artık önemli olmayan bir durumu anlatır?",
      [
        "I lost my keys yesterday.",
        "I have lost my keys.",
        "I am losing my keys.",
        "I will lose my keys.",
      ],
      0,
      {
        hint: "Net bir geçmiş zaman zarfı (**yesterday**) Past Simple gerektirir.",
      },
    ),
    mc(
      "mc-a1-9",
      "Hangisi gelecekte belirli bir saatte yapıyor olacağımız bir süreci anlatır?",
      [
        "At 8 PM tomorrow, I will be sleeping.",
        "I will sleep at 8 PM.",
        "I slept at 8 PM.",
        "I am sleeping.",
      ],
      0,
      {
        hint: "Gelecekte süregelen eylemler için **will be + V-ing** kullanılır.",
      },
    ),
    mc(
      "mc-a1-10",
      "Hangisi geçmişte kalmış iki olaydan önce gerçekleşeni vurgular?",
      [
        "I eat before she arrives.",
        "I ate when she arrived.",
        "I have eaten.",
        "I had eaten before she arrived.",
      ],
      3,
      {
        hint: "Geçmişteki bir olaydan öncesi için Past Perfect (**had + V3**) kullanılır.",
      },
    ),
    mc(
      "mc-a1-11",
      "Hangisi geçmişte başlayıp etkisi hâlâ devam eden bir durumu anlatır?",
      [
        "I lived here for 5 years.",
        "I have lived here for 5 years.",
        "I live here.",
        "I am living here.",
      ],
      1,
      {
        hint: "Etkisi süren durumlar için Present Perfect (**have/has + V3**) kullanılır.",
      },
    ),
    mc(
      "mc-a1-12",
      "Hangisi gelecekte başka bir olaydan önce tamamlanmış olacak bir eylemi bildirir?",
      [
        "By next year, I will have graduated.",
        "I will graduate next year.",
        "I graduate next year.",
        "I am graduating.",
      ],
      0,
      {
        hint: "**By** kelimesiyle gelecekteki bir sınır vurgulanırken Future Perfect kullanılır.",
      },
    ),
    mc(
      "mc-a1-13",
      "Hangisi şu anda göz önündeki kanıta dayanan bir geleceği tahmin eder?",
      [
        "I think it will rain.",
        "Look at those dark clouds; it is going to rain.",
        "It rains a lot.",
        "It rained yesterday.",
      ],
      1,
      { hint: "Gözle görülür kanıtlar **be going to** ile tahmin edilir." },
    ),
    mc(
      "mc-a1-14",
      "Hangisi geçmişte belirli bir anda devam etmekte olan bir eylemi gösterir?",
      [
        "At 5 PM yesterday, I was studying.",
        "I studied at 5 PM yesterday.",
        "I study at 5 PM.",
        "I have studied.",
      ],
      0,
      {
        hint: "Geçmişteki belirli anlık süreçler Past Continuous ile anlatılır.",
      },
    ),
    mc(
      "mc-a1-15",
      "Hangisi daha önce hiç denenmemiş bir yaşam deneyimini sorar veya söyler?",
      [
        "Did you ever visit Paris?",
        "Have you ever visited Paris?",
        "Do you visit Paris?",
        "Are you visiting Paris?",
      ],
      1,
      {
        hint: "Yaşam boyu deneyimler **Have you ever...** kalıbı ile sorulur.",
      },
    ),
    mc(
      "mc-a1-16",
      "Hangisi düzenli yapılan tekrarlayan bir rutini ifade eder?",
      [
        "Ömer is working on Mondays.",
        "Ömer works on Mondays.",
        "Ömer worked on Mondays.",
        "Ömer will work on Mondays.",
      ],
      1,
      {
        hint: "Rutinler ve tekrarlanan eylemler Present Simple ile ifade edilir.",
      },
    ),
    mc(
      "mc-a1-17",
      "Hangisi gelecekteki resmi bir programı veya zaman çizelgesini belirtir?",
      [
        "The train leaves at 9 AM tomorrow.",
        "The train will leave at 9 AM.",
        "The train is leaving now.",
        "The train left.",
      ],
      0,
      {
        hint: "Tarife ve zaman çizelgelerinde gelecek anlamı için Present Simple kullanılır.",
      },
    ),
    mc(
      "mc-a1-18",
      "Hangisi yakın zamanda tamamlanmış ve sonucu şu anı etkileyen bir olayı anlatır?",
      [
        "I cleaned my room; it looks great now.",
        "I clean my room.",
        "I was cleaning my room.",
        "I will clean my room.",
      ],
      0,
      {
        hint: "Sonucu güncel olan tamamlanmış işler Present Perfect ile aktarılır.",
      },
    ),
    mc(
      "mc-a1-19",
      "Hangisi geçmişte iki uzun eylemin aynı anda sürdüğünü ifade eder?",
      [
        "While I was reading, she was cooking.",
        "While I read, she cooked.",
        "I read while she cooks.",
        "I will read while she cooks.",
      ],
      0,
      {
        hint: "Eş zamanlı geçmiş süreçler iki tarafta da Past Continuous gerektirir.",
      },
    ),
    mc(
      "mc-a1-20",
      "Hangisi gelecekteki bir eylem için tahminde bulunurken nesnel bir temel sunmaz?",
      [
        "I believe technology will change our lives.",
        "Look at the sign; we are going to crash.",
        "The bus is arriving.",
        "I am leaving.",
      ],
      0,
      {
        hint: "Kişisel düşünce ve inançlara dayalı gelecek tahminlerinde **will** kullanılır.",
      },
    ),
    mc(
      "mc-a1-21",
      "Hangisi geçmişte kısa bir eylemin araya girdiği süregelen bir durumu anlatır?",
      [
        "When she arrived, I was watching TV.",
        "When she arrived, I watched TV.",
        "When she arrives, I watch TV.",
        "When she was arriving, I watched TV.",
      ],
      0,
      {
        hint: "Süregelen eylem Past Continuous, araya giren kısa eylem Past Simple olur.",
      },
    ),
    mc(
      "mc-a1-22",
      "Hangisi kişinin kendi iradesiyle yaptığı bir söz vermeyi veya teklifi gösterir?",
      [
        "I am going to carry your bag.",
        "I will carry your bag for you.",
        "I carry your bag.",
        "I carried your bag.",
      ],
      1,
      { hint: "Anlık yardım teklifleri ve sözler **will** ile yapılır." },
    ),
    mc(
      "mc-a1-23",
      "Hangisi geçmişte başlamış ve geleceğe uzanan bir süreci vurgular?",
      [
        "She has been waiting for two hours.",
        "She waited for two hours.",
        "She is waiting for two hours.",
        "She waits for two hours.",
      ],
      0,
      {
        hint: "Sürenin ve devamlılığın vurgulandığı durumlar Present Perfect Continuous gerektirir.",
      },
    ),
    mc(
      "mc-a1-24",
      "Hangisi geçici bir durumu veya trendi ifade eder?",
      [
        "Prices of food go up.",
        "Prices of food are going up these days.",
        "Prices went up.",
        "Prices will go up.",
      ],
      1,
      {
        hint: "Bu aralar değişmekte olan geçici durumlar Present Continuous ile ifade edilir.",
      },
    ),
    mc(
      "mc-a1-25",
      "Hangisi bir hikaye anlatırken geçmişteki olayları arka arkaya sıralamak için kullanılır?",
      [
        "Ömer walked into the room, turned on the light, and sat down.",
        "Ömer was walking into the room, was turning on the light...",
        "Ömer has walked into the room...",
        "Ömer had walked into the room...",
      ],
      0,
      {
        hint: "Hikaye akışındaki ardışık ana olaylar Past Simple ile aktarılır.",
      },
    ),
  ],
  A2: (mc) => [
    mc(
      "mc-a2-1",
      "Hangisi şu an sürmekte olan bir eylemi ifade eder?",
      [
        "Ömer reads a book now.",
        "Ömer is reading a book right now.",
        "Ömer read a book.",
        "Ömer has read a book.",
      ],
      1,
      { hint: "Şu anki anlık eylemler Present Continuous ile ifade edilir." },
    ),
    mc(
      "mc-a2-2",
      "Hangisi geçmişte kalmış ve zamanı belirtilmemiş bir deneyimi vurgular?",
      [
        "I went to London last year.",
        "I have been to London.",
        "I am going to London.",
        "I go to London.",
      ],
      1,
      {
        hint: "Zamanın belirtilmediği yaşam deneyimleri Present Perfect ile aktarılır.",
      },
    ),
    mc(
      "mc-a2-3",
      "Hangisi gelecekteki kişisel bir niyeti veya planı gösterir?",
      [
        "I will buy a new car next month.",
        "I am going to buy a new car next month.",
        "I buy a new car.",
        "I bought a new car.",
      ],
      1,
      {
        hint: "Önceden tasarlanmış niyetler için **be going to** tercih edilir.",
      },
    ),
    mc(
      "mc-a2-4",
      "Hangisi geçmişte belirli bir sürede yapılmış alışkanlığı belirtir?",
      [
        "Ömer used to smoke, but he stopped.",
        "Ömer is smoking.",
        "Ömer smokes.",
        "Ömer will smoke.",
      ],
      0,
      { hint: "Eski alışkanlıklar **used to** ile ifade edilir." },
    ),
    mc(
      "mc-a2-5",
      "Hangisi geçmişte yarım kalmış veya kesintiye uğramış bir süreci anlatır?",
      [
        "I cooked dinner when the phone rang.",
        "I was cooking dinner when the phone rang.",
        "I cook dinner.",
        "I have cooked dinner.",
      ],
      1,
      { hint: "Kesintiye uğrayan uzun süreçler Past Continuous ile verilir." },
    ),
    mc(
      "mc-a2-6",
      "Hangisi genel bir kuralı veya bilimsel gerçeği ifade eder?",
      [
        "Water boils at 100 degrees.",
        "Water is boiling now.",
        "Water boiled yesterday.",
        "Water will boil.",
      ],
      0,
      { hint: "Bilimsel gerçekler Present Simple ile söylenir." },
    ),
    mc(
      "mc-a2-7",
      "Hangisi konuşma anında ani alınan bir kararı yansıtır?",
      [
        "The doorbell is ringing. I am going to open it.",
        "The doorbell is ringing. I will open it.",
        "I open it.",
        "I opened it.",
      ],
      1,
      { hint: "Ani kararlar ve teklifler **will** ile ifade edilir." },
    ),
    mc(
      "mc-a2-8",
      "Hangisi gelecekteki bir durum için kanıtsız bir tahminde bulunur?",
      [
        "I think team Turkey will win the match.",
        "Team Turkey is going to win.",
        "Team Turkey wins.",
        "Team Turkey won.",
      ],
      0,
      {
        hint: "Kişisel fikre dayalı tahminler **I think ... will** kalıbıyla yapılır.",
      },
    ),
    mc(
      "mc-a2-9",
      "Hangisi geçmişte başlayıp hâlâ devam eden bir süreyi vurgular?",
      [
        "We lived here for 3 years.",
        "We have lived here for 3 years.",
        "We are living here.",
        "We live here.",
      ],
      1,
      {
        hint: "Hâlâ devam eden durumlar için **for/since** ile Present Perfect kullanılır.",
      },
    ),
    mc(
      "mc-a2-10",
      "Hangisi geçmişte arka arkaya gerçekleşen olayları sıralar?",
      [
        "She opened the door, looked inside, and stepped out.",
        "She was opening the door...",
        "She has opened the door...",
        "She had opened the door...",
      ],
      0,
      { hint: "Ardışık eylemler Past Simple ile sıralanır." },
    ),
    mc(
      "mc-a2-11",
      "Hangisi gelecekteki sabit bir programı ifade eder?",
      [
        "The plane arrives at 6 PM.",
        "The plane will arrive at 6 PM.",
        "The plane is arriving.",
        "The plane arrived.",
      ],
      0,
      { hint: "Tarifeye bağlı hareketler Present Simple ile belirtilir." },
    ),
    mc(
      "mc-a2-12",
      "Hangisi geçmişteki bir eylemden hemen önce başka bir eylemin bittiğini anlatır?",
      [
        "When I arrived, they left.",
        "When I arrived, they had already left.",
        "When I arrived, they are leaving.",
        "When I arrive, they leave.",
      ],
      1,
      { hint: "Öncelik sırasını vurgulamak için Past Perfect kullanılır." },
    ),
    mc(
      "mc-a2-13",
      "Hangisi geçici bir durumu ifade etmek için kullanılır?",
      [
        "I live in Istanbul.",
        "I am staying with my friend for this week.",
        "I lived in Istanbul.",
        "I have lived in Istanbul.",
      ],
      1,
      {
        hint: "Geçici durumlar ve geçici konaklamalar Present Continuous ile anlatılır.",
      },
    ),
    mc(
      "mc-a2-14",
      "Hangisi geçmişte belirli bir zaman diliminde tamamlanmış bir eylemdir?",
      [
        "I saw him yesterday.",
        "I have seen him yesterday.",
        "I see him yesterday.",
        "I was seeing him yesterday.",
      ],
      0,
      { hint: "Net geçmiş zaman ifadeleri Past Simple gerektirir." },
    ),
    mc(
      "mc-a2-15",
      "Hangisi daha önce yapılmış bir eylemin sonucunun bugün de geçerli olduğunu gösterir?",
      [
        "I have washed the car; it is clean now.",
        "I washed the car yesterday.",
        "I wash the car.",
        "I am washing the car.",
      ],
      0,
      {
        hint: "Sonucu bugüne etki eden tamamlanmış eylemler Present Perfect ile verilir.",
      },
    ),
    mc(
      "mc-a2-16",
      "Hangisi gelecekte sürecek bir anı ifade eder?",
      [
        "This time tomorrow, I will be flying to Rome.",
        "I will fly to Rome tomorrow.",
        "I fly to Rome.",
        "I flew to Rome.",
      ],
      0,
      {
        hint: "Gelecekte belirli bir anda devam edecek eylemler Future Continuous ile söylenir.",
      },
    ),
    mc(
      "mc-a2-17",
      "Hangisi geçmişte iki kişinin karşılıklı aynı anda yaptığı uzun bir eylemi anlatır?",
      [
        "While Ömer was working, she was reading.",
        "While Ömer worked, she read.",
        "Ömer works while she reads.",
        "Ömer will work while she reads.",
      ],
      0,
      {
        hint: "Eş zamanlı uzun geçmiş eylemler her iki tarafta Past Continuous ister.",
      },
    ),
    mc(
      "mc-a2-18",
      "Hangisi yakın gelecekte kesinleşmiş bir randevuyu veya buluşmayı ifade eder?",
      [
        "I am meeting the manager tomorrow morning.",
        "I meet the manager tomorrow.",
        "I will meet the manager.",
        "I met the manager.",
      ],
      0,
      {
        hint: "Kişisel planlanmış randevular için Present Continuous kullanılabilir.",
      },
    ),
    mc(
      "mc-a2-19",
      "Hangisi henüz gerçekleşmemiş ancak beklenen bir durumu belirtir?",
      [
        "The train hasn't arrived yet.",
        "The train didn't arrive already.",
        "The train hasn't arrived just.",
        "The train didn't arrive ever.",
      ],
      0,
      {
        hint: "Olumsuz cümlelerde henüz anlamı için **yet** kelimesi kullanılır.",
      },
    ),
    mc(
      "mc-a2-20",
      "Hangisi daha önce çok kez yapılmış bir yaşam tecrübesini vurgular?",
      [
        "I have read this book many times.",
        "I read this book many times.",
        "I am reading this book many times.",
        "I will read this book many times.",
      ],
      0,
      { hint: "Tekrarlanan yaşam deneyimleri Present Perfect ile aktarılır." },
    ),
    mc(
      "mc-a2-21",
      "Hangisi geçmişteki bir eylemin hemen öncesinde süren bir durumu anlatır?",
      [
        "When the light went out, we were having dinner.",
        "When the light went out, we had dinner.",
        "When the light goes out, we have dinner.",
        "When the light had gone out, we were having dinner.",
      ],
      0,
      {
        hint: "Elektrik kesildiğinde yemek yeme sürecinde devam eden durum Past Continuous'tür.",
      },
    ),
    mc(
      "mc-a2-22",
      "Hangisi bir süredir yapılmakta olan ve az önce bitmiş bir işin sonucunu gösterir?",
      [
        "You are out of breath. Have you been running?",
        "Did you run?",
        "Do you run?",
        "Will you run?",
      ],
      0,
      {
        hint: "Etkisi görülen yeni bitmiş süreçler Present Perfect Continuous ile sorulur.",
      },
    ),
    mc(
      "mc-a2-23",
      "Hangisi gelecekteki bir tarihe kadar tamamlanmış olacak işleri ifade eder?",
      [
        "By next month, we will have finished the project.",
        "We will finish the project next month.",
        "We finish the project.",
        "We finished the project.",
      ],
      0,
      { hint: "Gelecekteki son teslim tarihleri Future Perfect gerektirir." },
    ),
    mc(
      "mc-a2-24",
      "Hangisi bir alışkanlığın şimdiki zamandaki hâlini anlatır?",
      [
        "Ömer is always losing his keys.",
        "Ömer lost his keys.",
        "Ömer had lost his keys.",
        "Ömer will lose his keys.",
      ],
      0,
      {
        hint: "Şikayet bildiren sürekli alışkanlıklar Present Continuous + **always** ile kurulur.",
      },
    ),
    mc(
      "mc-a2-25",
      "Hangisi geçmişte kalmış ama ne zaman olduğu söylenmeyen bir başarıyı belirtir?",
      [
        "She has won a gold medal.",
        "She won a gold medal in 2010.",
        "She wins a gold medal.",
        "She is winning a gold medal.",
      ],
      0,
      {
        hint: "Zamanın verilmediği başarı ve olaylar Present Perfect ile ifade edilir.",
      },
    ),
  ],
  B1: (mc) => [
    mc(
      "mc-b1-1",
      "Hangisi geçmişte başlamış, şu an da devam eden ve geleceğe uzanabilecek bir süreci vurgular?",
      [
        "I have learned English for three years.",
        "I have been learning English for three years.",
        "I learn English for three years.",
        "I had learned English.",
      ],
      1,
      {
        hint: "Sürenin ve eylemin devamlılığının vurgusu için Present Perfect Continuous kullanılır.",
      },
    ),
    mc(
      "mc-b1-2",
      "Hangisi geçmişte belirli bir noktadan önce başlayıp o noktada hâlâ sürmekte olan bir olayı anlatır?",
      [
        "When I met him, he had been working there for two years.",
        "When I met him, he worked there.",
        "When I met him, he is working there.",
        "When I met him, he has worked there.",
      ],
      0,
      {
        hint: "Geçmişteki bir ana kadar süregelen durumlar Past Perfect Continuous ile aktarılır.",
      },
    ),
    mc(
      "mc-b1-3",
      "Hangisi gelecekteki bir zaman diliminde kesintisiz devam edecek bir süreci belirtir?",
      [
        "This time next week, we will be relaxing on the beach.",
        "This time next week, we will relax on the beach.",
        "We relax on the beach.",
        "We are relaxing.",
      ],
      0,
      {
        hint: "Gelecekteki süregelen anlar için Future Continuous tercih edilir.",
      },
    ),
    mc(
      "mc-b1-4",
      "Hangisi geçmişteki bir eylemden ötürü bugünkü yorgunluğu veya durumu açıklamak için kullanılır?",
      [
        "I am tired because I have been gardening all morning.",
        "I am tired because I gardened.",
        "I am tired because I garden.",
        "I am tired because I had gardened.",
      ],
      0,
      {
        hint: "Sonucu yeni bitmiş veya hâlâ etkisini koruyan süreçler Present Perfect Continuous gerektirir.",
      },
    ),
    mc(
      "mc-b1-5",
      "Hangisi olasılık bildiren bir geleceği tahmin etmek için kullanılır?",
      [
        "If it stops raining, we might go for a walk.",
        "If it stops raining, we go for a walk.",
        "If it stops raining, we went for a walk.",
        "If it stops raining, we had gone.",
      ],
      0,
      {
        hint: "First Conditional yapısında sonuç kısmında **might** kullanılabilir.",
      },
    ),
    mc(
      "mc-b1-6",
      "Hangisi geçmişte yapılabilecek ama yapılmamış bir pişmanlığı veya ihtimali ifade eder?",
      [
        "I should study harder.",
        "I should have studied harder.",
        "I must have studied harder.",
        "I can study harder.",
      ],
      1,
      {
        hint: "Geçmişe dönük pişmanlıklar **should have + V3** ile ifade edilir.",
      },
    ),
    mc(
      "mc-b1-7",
      "Hangisi geçmişte kesinlikle gerçekleştiğine kanaat getirilen mantıksal bir çıkarımı gösterir?",
      [
        "Ömer didn't answer; he must have slept.",
        "Ömer must sleep.",
        "Ömer might sleep.",
        "Ömer should sleep.",
      ],
      0,
      {
        hint: "Geçmişe yönelik kesin çıkarımlar **must have + V3** kalıbıyla yapılır.",
      },
    ),
    mc(
      "mc-b1-8",
      "Hangisi geçmişte imkansız olduğunu bildiğimiz bir durumu ifade eder?",
      [
        "Ömer can't have stolen the money; he wasn't there.",
        "Ömer mustn't steal the money.",
        "Ömer shouldn't have stolen.",
        "Ömer couldn't steal.",
      ],
      0,
      {
        hint: "Geçmişteki imkansız çıkarsamalar **can't have + V3** ile kurulur.",
      },
    ),
    mc(
      "mc-b1-9",
      "Hangisi resmi raporlarda veya haber dilinde sıkça kullanılan edilgen (passive) geçmiş zamanı gösterir?",
      [
        "The museum was damaged in the fire.",
        "The museum damaged the fire.",
        "The museum is damaging.",
        "The museum has damaged.",
      ],
      0,
      { hint: "Geçmiş zaman edilgen çatı **was/were + V3** şeklindedir." },
    ),
    mc(
      "mc-b1-10",
      "Hangisi gelecekteki bir projede belirli bir tarihe kadar işin bitmiş olacağını vurgular?",
      [
        "By December, we will have completed the bridge.",
        "We will complete the bridge in December.",
        "We complete the bridge.",
        "We are completing the bridge.",
      ],
      0,
      {
        hint: "Sınır tarihi olan tamamlanmış gelecekler Future Perfect gerektirir.",
      },
    ),
    mc(
      "mc-b1-11",
      "Hangisi geçmişteki bir alışkanlığı anlatırken 'used to' yerine kullanılabilen ve vurgulu olan yapıdır?",
      [
        "Ömer would visit his grandmother every summer.",
        "Ömer is visiting his grandmother.",
        "Ömer visits his grandmother.",
        "Ömer has visited his grandmother.",
      ],
      0,
      {
        hint: "Geçmişteki tekrarlanan alışkanlıklar **would + V1** ile de ifade edilebilir.",
      },
    ),
    mc(
      "mc-b1-12",
      "Hangisi şu anki gerçek duruma ters düşen hayali bir durumu (Second Conditional) ifade eder?",
      [
        "If I were rich, I would buy a mansion.",
        "If I am rich, I will buy a mansion.",
        "If I was rich, I buy a mansion.",
        "If I had been rich, I would buy.",
      ],
      0,
      {
        hint: "Tip 2 şartlı cümlelerde **If + Past Simple**, sonuç kısmında **would** kullanılır.",
      },
    ),
    mc(
      "mc-b1-13",
      "Hangisi geçmişteki hayali bir duruma ve onun sonucuna ters düşen durumu (Third Conditional) anlatır?",
      [
        "If I had studied, I would have passed the exam.",
        "If I studied, I passed.",
        "If I study, I will pass.",
        "If I have studied, I would pass.",
      ],
      0,
      {
        hint: "Tip 3 şartlı cümlelerde **If + Past Perfect**, sonuç kısmında **would have + V3** yer alır.",
      },
    ),
    mc(
      "mc-b1-14",
      "Hangisi bir başkasının bizim için yaptığı bir hizmeti anlatır (Causative)?",
      [
        "I cut my hair.",
        "I had my hair cut.",
        "I am cutting my hair.",
        "I cut hair.",
      ],
      1,
      {
        hint: "Başkasına yaptırılan işler **have/get something done** kalıbıyla söylenir.",
      },
    ),
    mc(
      "mc-b1-15",
      "Hangisi dolaylı anlatımda (Reported Speech) geniş zamanın geçmiş zamana kaymış hâlidir?",
      [
        "Ömer said that he lived in Paris.",
        "Ömer said that he lives in Paris.",
        "Ömer says that he lived in Paris.",
        "Ömer told he lives in Paris.",
      ],
      0,
      {
        hint: "Dolaylı aktarımda fiiller bir derece geçmişe (backshift) kayar.",
      },
    ),
    mc(
      "mc-b1-16",
      "Hangisi dolaylı anlatımda gelecek zamanın (will) dönüştüğü kalıptır?",
      [
        "She said she would call me.",
        "She said she will call me.",
        "She says she would call me.",
        "She told she will call.",
      ],
      0,
      { hint: "Reported speech içinde **will** kelimesi **would** olur." },
    ),
    mc(
      "mc-b1-17",
      "Hangisi iki eylemden hangisinin önce olduğunu belirten 'by the time' bağlacıyla doğru kullanılır?",
      [
        "By the time he arrived, we had eaten dinner.",
        "By the time he arrived, we ate dinner.",
        "By the time he arrives, we ate.",
        "By the time he had arrived, we ate.",
      ],
      0,
      {
        hint: "**By the time + Past Simple**, ana cümle ise **Past Perfect** olur.",
      },
    ),
    mc(
      "mc-b1-18",
      "Hangisi bir eylemin amacını bildiren 'to' infinitive yapısına eşdeğer bir zarf cümlesidir?",
      [
        "I went to the store for buying milk.",
        "I went to the store to buy milk.",
        "I went to the store for buy milk.",
        "I went to the store buying milk.",
      ],
      1,
      {
        hint: "Amaç bildirmek için düz fiil yalın hâlde **to** ile kullanılır.",
      },
    ),
    mc(
      "mc-b1-19",
      "Hangisi bir sıfatın arkasından gelen ve 'yeterince' anlamı veren doğru kalıptır?",
      [
        "Ömer is enough tall to reach the shelf.",
        "Ömer is tall enough to reach the shelf.",
        "Ömer is too tall enough.",
        "Ömer enough is tall.",
      ],
      1,
      { hint: "**Enough** kelimesi sıfatlardan **sonra** gelir." },
    ),
    mc(
      "mc-b1-20",
      "Hangisi aşırılık bildiren ve olumsuz sonuç doğuran 'too' kalıbının doğru kullanımını gösterir?",
      [
        "The tea is too hot to drink.",
        "The tea is hot too to drink.",
        "The tea is enough hot to drink.",
        "The tea is too much hot.",
      ],
      0,
      { hint: "**Too + sıfat + to infinitive** kalıbı kullanılır." },
    ),
    mc(
      "mc-b1-21",
      "Hangisi geçmişte yapılması gerekmeyen ancak yine de yapılan bir eylemi ifade eder?",
      [
        "I needn't have bought extra tickets; we had enough.",
        "I didn't need to buy tickets.",
        "I shouldn't buy tickets.",
        "I mustn't have bought tickets.",
      ],
      0,
      {
        hint: "Gerek yoktu ama yapıldı anlamı **needn't have + V3** ile verilir.",
      },
    ),
    mc(
      "mc-b1-22",
      "Hangisi geçmişte zorunluluk olmadığı için yapılmayan bir durumu doğru açıklar?",
      [
        "I didn't need to wake up early, so I slept in.",
        "I needn't have woken up early.",
        "I shouldn't wake up early.",
        "I couldn't wake up early.",
      ],
      0,
      {
        hint: "Gerek yoktu ve yapılmadı anlamı **didn't need to + V1** ile ifade edilir.",
      },
    ),
    mc(
      "mc-b1-23",
      "Hangisi geçmişte uzun süre süren bir alışkanlığa zamanla alışma sürecini anlatır?",
      [
        "I am used to living in a noisy city.",
        "I used to live in a noisy city.",
        "I use to live in a noisy city.",
        "I get used to live.",
      ],
      0,
      {
        hint: "Mevcut duruma alışkın olmak için **be used to + V-ing** kullanılır.",
      },
    ),
    mc(
      "mc-b1-24",
      "Hangisi yeni bir duruma alışma sürecine girildiğini ifade eder?",
      [
        "I am getting used to waking up early.",
        "I used to wake up early.",
        "I got used to wake up early.",
        "I am use to waking up.",
      ],
      0,
      { hint: "Alışma süreci **get used to + V-ing** ile anlatılır." },
    ),
    mc(
      "mc-b1-25",
      "Hangisi iki zıt fikri bağlamak için kullanılan ve ardından cümle alan bir bağlaçtır?",
      [
        "Although it was raining, we went out.",
        "Despite it was raining...",
        "In spite of it was raining...",
        "Because it was raining...",
      ],
      0,
      {
        hint: "**Although** bağlacından sonra özne ve fiil içeren bir cümle gelir.",
      },
    ),
  ],
  B2: (mc) => [
    mc(
      "mc-b2-1",
      "Hangisi gelecekteki bir noktaya kadar kesintisiz sürmüş olacak bir eylemi ve süresini vurgular?",
      [
        "By next year, I will have been working here for 5 years.",
        "By next year, I will work here for 5 years.",
        "I am working here for 5 years.",
        "I will have worked here.",
      ],
      0,
      {
        hint: "Gelecekteki süre vurgulu tamamlanmalar Future Perfect Continuous ile yapılır.",
      },
    ),
    mc(
      "mc-b2-2",
      "Hangisi geçmişteki bir ana kadar uzun süre devam etmiş olan ve sonucunu o an gösteren süreci anlatır?",
      [
        "When the police arrived, the thieves had been digging a tunnel.",
        "The thieves dug a tunnel.",
        "The thieves have been digging.",
        "The thieves dug.",
      ],
      0,
      {
        hint: "Geçmişteki bir sınıra kadar süren süreçler Past Perfect Continuous ile aktarılır.",
      },
    ),
    mc(
      "mc-b2-3",
      "Hangisi devrik (inversion) yapı kullanarak güçlü bir vurgu yapan doğru cümledir?",
      [
        "Rarely have I seen such a breathtaking sunset.",
        "Rarely I have seen such a breathtaking sunset.",
        "Rarely I saw such a breathtaking sunset.",
        "I have rarely seen such a breathtaking sunset.",
      ],
      0,
      {
        hint: "Olumsuz zarflarla başlayan cümlelerde özne ile yardımcı fiil yer değiştirir.",
      },
    ),
    mc(
      "mc-b2-4",
      "Hangisi geçmişteki bir duruma pişmanlık belirten ve 'keşke' anlamı veren doğru kurgudur?",
      [
        "I wish I had studied harder for the exam.",
        "I wish I studied harder.",
        "I wish I would study harder.",
        "I wish I have studied harder.",
      ],
      0,
      {
        hint: "Geçmişe yönelik pişmanlıklar **I wish + Past Perfect** ile ifade edilir.",
      },
    ),
    mc(
      "mc-b2-5",
      "Hangisi şimdiki zamandaki hoşnutsuzluk duyulan bir durumun değişmesini istemeyi anlatır?",
      [
        "I wish it would stop raining.",
        "I wish it stopped raining.",
        "I wish it stops raining.",
        "I wish it had stopped raining.",
      ],
      0,
      {
        hint: "Başkalarının davranışından veya doğa olaylarından şikayet ederken **I wish + would** kullanılır.",
      },
    ),
    mc(
      "mc-b2-6",
      "Hangisi 'gibi' anlamı veren ve sanki anlamına gelen hypohetical (varsayımsal) bir durumu belirtir?",
      [
        "Ömer acts as if he knew everything.",
        "Ömer acts as if he knows everything.",
        "Ömer acts as if he will know everything.",
        "Ömer acts as if he has known everything.",
      ],
      0,
      {
        hint: "**As if / As though** yapısından sonra varsayım için Past Simple kullanılır.",
      },
    ),
    mc(
      "mc-b2-7",
      "Hangisi bir gerekliliği ortadan kaldıran veya tavsiye niteliğindeki akademik bir ifadedir?",
      [
        "It is imperative that all documents be submitted on time.",
        "It is imperative that all documents are submitted.",
        "It is imperative that all documents will submit.",
        "It is imperative that all documents submitted.",
      ],
      0,
      {
        hint: "Önemli/zorunlu talep kalıplarından sonra subjunctive (yalın fiil) kullanılır.",
      },
    ),
    mc(
      "mc-b2-8",
      "Hangisi geçmişte gerçekleşmemiş bir olasılığın alternatifini (Mixed Conditional) doğru kurar?",
      [
        "If I had saved money, I would be rich now.",
        "If I saved money, I would have been rich now.",
        "If I had saved money, I had been rich.",
        "If I save money, I am rich.",
      ],
      0,
      {
        hint: "Geçmişteki şartın bugüne olan sonucunda **If + Past Perfect**, sonuçta **would + V1** olur.",
      },
    ),
    mc(
      "mc-b2-9",
      "Hangisi bir eylemin başka bir eylemle eş zamanlı yapıldığını belirten 'gizli özne' kısaltmasını gösterir?",
      [
        "Walking down the street, I met an old friend.",
        "While walking down the street, an old friend met me.",
        "Walk down the street, I met a friend.",
        "To walk down the street, I met a friend.",
      ],
      0,
      {
        hint: "Participial clause yapılarında aynı özneye sahip cümleler **V-ing** ile kısaltılır.",
      },
    ),
    mc(
      "mc-b2-10",
      "Hangisi neden bildiren ve 'yapıldığı için' anlamı veren participial clause kısaltmasıdır?",
      [
        "Not knowing the answer, she remained silent.",
        "She didn't know the answer, she remained silent.",
        "Known the answer, she remained silent.",
        "Because knowing the answer, she spoke.",
      ],
      0,
      {
        hint: "Etken cümlelerin sebep bildiren kısaltmaları **V-ing** ile başlar.",
      },
    ),
    mc(
      "mc-b2-11",
      "Hangisi edilgen çatıdaki bir sebep cümlesinin doğru kısaltılmış hâlidir?",
      [
        "Built in 1920, the hotel is now a historical landmark.",
        "Building in 1920, the hotel is a landmark.",
        "To build in 1920, the hotel is a landmark.",
        "Because built in 1920, the hotel...",
      ],
      0,
      {
        hint: "Edilgen sebep kısaltmaları doğrudan **V3 (past participle)** ile başlar.",
      },
    ),
    mc(
      "mc-b2-12",
      "Hangisi 'No sooner... than' yapısının doğru devrik (inversion) kullanımını gösterir?",
      [
        "No sooner had we arrived home than it started to rain.",
        "No sooner we had arrived home than it started to rain.",
        "No sooner did we arrive home when it started to rain.",
        "No sooner had arrived we than it started.",
      ],
      0,
      {
        hint: "**No sooner** başa geldiğinde Past Perfect ile devrik kurulur ve **than** ile bağlanır.",
      },
    ),
    mc(
      "mc-b2-13",
      "Hangisi 'Hardly... when' yapısının doğru gramer kuralını yansıtır?",
      [
        "Hardly had I stepped outside when the phone rang.",
        "Hardly I had stepped outside when the phone rang.",
        "Hardly had I stepped outside than the phone rang.",
        "Hardly did I step outside before the phone rang.",
      ],
      0,
      {
        hint: "**Hardly** yapısı başa geldiğinde devrik yapılır ve arkasından **when** gelir.",
      },
    ),
    mc(
      "mc-b2-14",
      "Hangisi 'It is high time' kalıbından sonra gelen doğru zaman kipini gösterir?",
      [
        "It is high time we left for the airport.",
        "It is high time we leave for the airport.",
        "It is high time we will leave.",
        "It is high time we had left.",
      ],
      0,
      {
        hint: "**It's high time** kalıbından sonra eylemin yapılmadığını belirtmek için Past Simple kullanılır.",
      },
    ),
    mc(
      "mc-b2-15",
      "Hangisi 'Would rather' yapısından sonra iki farklı özne olduğunda kullanılan kuralı gösterir?",
      [
        "I would rather you didn't smoke in here.",
        "I would rather you don't smoke in here.",
        "I would rather you won't smoke in here.",
        "I would rather you shouldn't smoke.",
      ],
      0,
      {
        hint: "**Would rather + özne** yapısından sonra geçmiş zaman (Past Simple) kullanılır.",
      },
    ),
    mc(
      "mc-b2-16",
      "Hangisi miktar belirten 'neither... nor' yapısının özne uyumunu doğru gösterir?",
      [
        "Neither the teacher nor the students were present.",
        "Neither the teacher nor the students was present.",
        "Neither the teacher or the students were present.",
        "Neither the students nor the teacher were present.",
      ],
      0,
      {
        hint: "**Neither... nor** yapısında fiir kendisine en yakın olan özneye göre çekimlenir.",
      },
    ),
    mc(
      "mc-b2-17",
      "Hangisi miktar belirten 'not only... but also' yapısının doğru devrik kullanımını gösterir?",
      [
        "Not only did she pass the exam, but she also got the highest grade.",
        "Not only she passed the exam, but she also got the highest grade.",
        "Not only passed she the exam, but also got...",
        "Not only did she passed the exam...",
      ],
      0,
      {
        hint: "**Not only** cümlesinin başında devrik (inversion) yapı zorunludur.",
      },
    ),
    mc(
      "mc-b2-18",
      "Hangisi 'so... that' yapısının doğru bir cümle içinde pekiştirme amaçlı kullanımını gösterir?",
      [
        "So tired was he that he fell asleep immediately.",
        "So tired he was that he fell asleep.",
        "So he was tired that he fell asleep.",
        "So tiredly was he that he fell asleep.",
      ],
      0,
      {
        hint: "**So + sıfat** başa alındığında yardımcı fiil öznenin önüne gelir (inversion).",
      },
    ),
    mc(
      "mc-b2-19",
      "Hangisi 'such... that' yapısının doğru nitelendirme kuralını yansıtır?",
      [
        "It was such a boring movie that we left early.",
        "It was such boring a movie that we left early.",
        "It was so a boring movie that we left early.",
        "It was such boring movie that we left early.",
      ],
      0,
      {
        hint: "**Such + a/an + sıfat + isim + that** kalıbı doğru sıralamadır.",
      },
    ),
    mc(
      "mc-b2-20",
      "Hangisi concession (taviz/zıtlık) bildiren ve 'ne kadar ... olursa olsun' anlamı veren yapıdır?",
      [
        "However hard he tried, he couldn't solve the puzzle.",
        "Whatever hard he tried...",
        "Although hard he tried...",
        "Despite hard he tried...",
      ],
      0,
      {
        hint: "**However + sıfat/zarf + özne + fiil** kalıbı 'ne kadar ... olsa da' anlamına gelir.",
      },
    ),
    mc(
      "mc-b2-21",
      "Hangisi bir olasılığı en düşük seviyede ifade etmek için kullanılan devrik şart cümlesidir?",
      [
        "Should you need any assistance, please let me know.",
        "If you need any assistance, please let me know.",
        "Had you need any assistance...",
        "Were you need assistance...",
      ],
      0,
      {
        hint: "Şart cümlelerinde **If** atılarak **Should** başa alınabilir (Inversion).",
      },
    ),
    mc(
      "mc-b2-22",
      "Hangisi Tip 2 şart cümlelerinde 'If' kelimesini düşürerek yapılan biçimsel devriktir?",
      [
        "Were I in your position, I would accept the offer.",
        "If I were in your position, I would accept...",
        "Was I in your position...",
        "Had I in your position...",
      ],
      0,
      {
        hint: "Tip 2 şartlı cümlelerde **Were** başa çekilerek **If** atılabilir.",
      },
    ),
    mc(
      "mc-b2-23",
      "Hangisi Tip 3 şart cümlelerinde 'If' kaldırılarak kurulan doğru devrik yapıdır?",
      [
        "Had I known about the traffic, I would have taken another route.",
        "If I had known about the traffic...",
        "Have I known about the traffic...",
        "Were I known about the traffic...",
      ],
      0,
      {
        hint: "Tip 3 şartlı cümlelerde **Had** başa alınarak devrik yapı oluşturulur.",
      },
    ),
    mc(
      "mc-b2-24",
      "Hangisi hem isim hem de fiil olarak kullanılabilen ve vurgu farkı yaratan kelime gruplarındandır?",
      [
        "The project progressed significantly over the quarter.",
        "The project has been progressing significantly over quarter.",
        "The project is progress significantly.",
        "The project progress significantly.",
      ],
      0,
      {
        hint: "Geçmişte başlayıp net bir süreçle ilerleyen durumlar için Past/Present turlar uygundur.",
      },
    ),
    mc(
      "mc-b2-25",
      "Hangisi 'supposing that' veya 'provided that' gibi şart bağlaçlarının doğru kullanımını yansıtır?",
      [
        "Provided that you finish your homework, you can go out.",
        "Provided that you will finish your homework...",
        "Provided that you finished your homework...",
        "Provided that you finishing homework...",
      ],
      0,
      {
        hint: "Bu tarz şart bağlaçlarından sonra (zaman cümlelerinde olduğu gibi) Present Simple kullanılır.",
      },
    ),
  ],
  C1: (mc) => [
    mc(
      "mc-c1-1",
      "Hangisi akademik ve edebi dilde kullanılan, geçmişteki varsayımsal pişmanlıkları ifade eden devrik Tip 3 yapısıdır?",
      [
        "Had we anticipated the risks, we would have avoided the crisis.",
        "If we had anticipated the risks, we would have avoided...",
        "Did we anticipate the risks...",
        "Were we anticipated the risks...",
      ],
      0,
      {
        hint: "Akademik metinlerde **Had + özne + V3** şeklinde devrik Tip 3 sıkça tercih edilir.",
      },
    ),
    mc(
      "mc-c1-2",
      "Hangisi bir durumun ya da olgunun kaçınılmazlığını vurgulayan gelişmiş bir vurgu yapısıdır?",
      [
        "It is precisely this complexity that makes the theory so compelling.",
        "It is precisely this complexity what makes the theory...",
        "This is precisely complexity which makes...",
        "What makes the theory compelling that it is complex.",
      ],
      0,
      {
        hint: "Cümle içi vurgu için **It is / was + vurgulanan öğe + that/who** (Cleft sentence) kullanılır.",
      },
    ),
    mc(
      "mc-c1-3",
      "Hangisi özneyi değil, doğrudan eylemi vurgulayan bir cleft sentence (Pseudo-cleft) örneğidir?",
      [
        "What we need to address immediately is the budget deficit.",
        "It is the budget deficit what we need to address.",
        "The thing that we need addressing is budget.",
        "Which we need to address is the budget deficit.",
      ],
      0,
      {
        hint: "Eylemi vurgulayan pseudo-cleft yapıları **What + cümle + be + vurgu** şeklindedir.",
      },
    ),
    mc(
      "mc-c1-4",
      "Hangisi akademik yazımda nesnelliği artırmak için kullanılan edilgen modal (passive modal) yapısıdır?",
      [
        "These anomalies must be thoroughly investigated before drawing conclusions.",
        "These anomalies must thoroughly investigate.",
        "These anomalies must have thoroughly investigated.",
        "These anomalies must be thoroughly investigating.",
      ],
      0,
      {
        hint: "Zorunluluk bildiren edilgen modal yapısı **modal + be + V3** şeklindedir.",
      },
    ),
    mc(
      "mc-c1-5",
      "Hangisi geçmişte yapılmış olabileceği mantıken kesin olan bir durumu en üst düzeyde akademik kesinlikle ifade eder?",
      [
        "The artifact must have been crafted during the Bronze Age.",
        "The artifact should have been crafted...",
        "The artifact might be crafted...",
        "The artifact could craft...",
      ],
      0,
      {
        hint: "Geçmişe dair en güçlü mantıksal çıkarsama **must have + V3** ile yapılır.",
      },
    ),
    mc(
      "mc-c1-6",
      "Hangisi '-e rağmen' anlamı veren ve ardından isim öbeği (noun phrase) alan doğru edattır?",
      [
        "Despite the inclement weather, the expedition proceeded.",
        "Despite of the inclement weather...",
        "Although the inclement weather...",
        "Even though the inclement weather...",
      ],
      0,
      {
        hint: "**Despite** edatından sonra doğrudan isim öbeği gelir, 'of' almaz.",
      },
    ),
    mc(
      "mc-c1-7",
      "Hangisi 'bağlantılı olarak' veya 'göz önüne alındığında' anlamı veren gelişmiş bir participle yapısıdır?",
      [
        "Given the economic downturn, corporate investments have declined.",
        "Giving the economic downturn...",
        "To give the economic downturn...",
        "Have given the economic downturn...",
      ],
      0,
      {
        hint: "**Given that** veya doğrudan **Given + isim öbeği** 'göz önüne alındığında' demektir.",
      },
    ),
    mc(
      "mc-c1-8",
      "Hangisi 'rağmen' anlamı veren ve bir yan cümle (clause) alan doğru akademik bağlaçtır?",
      [
        "In spite of the fact that the data was flawed, the findings were published.",
        "Despite the data was flawed...",
        "In spite the data was flawed...",
        "Although of the fact that...",
      ],
      0,
      {
        hint: "Özne ve fiil içeren cümleler alabilmek için **in spite of the fact that** kalıbı kullanılır.",
      },
    ),
    mc(
      "mc-c1-9",
      "Hangisi karmaşık bir cümlede zıtlık vurgusunu ön plana çıkaran 'much as' yapısının doğru kullanımıdır?",
      [
        "Much as I respect your opinion, I cannot agree with your methodology.",
        "Much as I respect your opinion, but I cannot agree...",
        "Much as I respected, I cannot agree...",
        "Much as agreeing your opinion...",
      ],
      0,
      {
        hint: "**Much as** 'her ne kadar ...se de' anlamı verir ve arkasından 'but' almaz.",
      },
    ),
    mc(
      "mc-c1-10",
      "Hangisi varsayımsal bir durumu 'far be it from me' kalıbı ile doğru biçimde tamamlar?",
      [
        "Far be it from me to criticize your creative choices.",
        "Far be it from me criticizing your choices.",
        "Far be it for me to criticize...",
        "Far be it from me criticize...",
      ],
      0,
      {
        hint: "**Far be it from me to + V1** kalıbı 'haddim olmayarak' anlamı katar.",
      },
    ),
    mc(
      "mc-c1-11",
      "Hangisi resmî dilde bir ihtimalin düşüklüğünü vurgulayan 'be that as it may' kalıbının doğru kullanımıdır?",
      [
        "Be that as it may, the board has decided to proceed.",
        "Being that as it may...",
        "Be that as it is may...",
        "To be that as it may...",
      ],
      0,
      {
        hint: "**Be that as it may** kalıbı kalıplaşmış bir zıtlık geçiş ifadesidir.",
      },
    ),
    mc(
      "mc-c1-12",
      "Hangisi üst düzey bir metinde sebep-sonuç ilişkisini 'nedeniyle' anlamında kuran gelişmiş bir edattır?",
      [
        "Owing to unforeseen technical difficulties, the launch was postponed.",
        "Owing for unforeseen technical difficulties...",
        "Owing that technical difficulties...",
        "Owing of technical difficulties...",
      ],
      0,
      { hint: "**Owing to** bir edattır ve arkasından isim öbeği alır." },
    ),
    mc(
      "mc-c1-13",
      "Hangisi 'gerek ... gerekse' veya 'ister ... ister' anlamı veren gelişmiş bir bağlaç yapısıdır?",
      [
        "Whether the hypothesis is validated or refuted, further testing is required.",
        "Either the hypothesis is validated nor refuted...",
        "Neither the hypothesis is validated or refuted...",
        "Whether the hypothesis validated either refuted...",
      ],
      0,
      {
        hint: "**Whether ... or** kalıbı iki alternatifli şartları akademik dilde bağlar.",
      },
    ),
    mc(
      "mc-c1-14",
      "Hangisi bir cümlenin akışında istisna bildiren ve 'aksi takdirde / olmadıkça' anlamı katan yapıdır?",
      [
        "The parameters must remain constant, failing which the experiment will fail.",
        "The parameters must remain constant, failed which...",
        "The parameters must remain constant, fail which...",
        "The parameters must remain constant, to fail which...",
      ],
      0,
      {
        hint: "Resmî ve akademik dilde **failing which** 'aksi takdirde' anlamında ara cümle olarak kullanılır.",
      },
    ),
    mc(
      "mc-c1-15",
      "Hangisi 'ne kadar ... olursa olsun' anlamını veren concessive clause yapısıdır?",
      [
        "No matter how rigorous the analysis is, anomalies can occur.",
        "No matter how much rigorous the analysis...",
        "No matter what rigorous the analysis...",
        "No matter however rigorous the analysis...",
      ],
      0,
      { hint: "**No matter how + sıfat/zarf + özne + fiil** doğru kurgudur." },
    ),
    mc(
      "mc-c1-16",
      "Hangisi 'her ne olursa olsun' anlamını veren doğru bir isim cümleciği (noun clause) yapısıdır?",
      [
        "Whatever the outcome may be, the research has broken new ground.",
        "Whichever the outcome may be that...",
        "Whatevering the outcome may be...",
        "What the outcome may be whatever...",
      ],
      0,
      {
        hint: "**Whatever + özne + may be** yapısı 'her ne olursa olsun' demektir.",
      },
    ),
    mc(
      "mc-c1-17",
      "Hangisi akademik bir hipotezi sunarken kullanılan 'far from' yapısının doğru kullanımını gösterir?",
      [
        "Far from disproving the theory, the data reinforces its core tenets.",
        "Far from disprove the theory...",
        "Far from disproved the theory...",
        "Far from to disprove the theory...",
      ],
      0,
      {
        hint: "**Far from** yapısından sonra gelen fiil **-ing** takısı alır.",
      },
    ),
    mc(
      "mc-c1-18",
      "Hangisi 'gibi görünmek' anlamı veren ve üst düzey nitelik taşıyan 'to all intents and purposes' kalıbının yerine geçen yapıdır?",
      [
        "To all intents and purposes, the project has reached a stalemate.",
        "To all intent and purpose...",
        "For all intent and purposes...",
        "To every intent and purpose...",
      ],
      0,
      {
        hint: "**To all intents and purposes** kalıplaşmış bir deyimsel ifadedir.",
      },
    ),
    mc(
      "mc-c1-19",
      "Hangisi bir konunun özüne inerken kullanılan 'as it were' ifadesinin doğru kullanım bağlamını gösterir?",
      [
        "The institution became, as it were, a sanctuary for radical thinkers.",
        "The institution became, as it was, a sanctuary...",
        "The institution became, as it is being, a sanctuary...",
        "The institution became, as if it were, a sanctuary...",
      ],
      0,
      {
        hint: "**As it were** metaforik veya mecazi bir ifadeyi yumuşatmak için kullanılır.",
      },
    ),
    mc(
      "mc-c1-20",
      "Hangisi resmi yazışmalarda bir kuralın istisnasını belirtmek için kullanılan gelişmiş bir bağlaçtır?",
      [
        "Employees are prohibited from disclosing information, save where authorized.",
        "Employees are prohibited, save except authorized.",
        "Employees are prohibited, save unless authorized.",
        "Employees are prohibited, save for where authorizing.",
      ],
      0,
      {
        hint: "**Save where** veya **save for** akademik dilde '...durumlar hariç' anlamı verir.",
      },
    ),
    mc(
      "mc-c1-21",
      "Hangisi geçmişte başlamış ve gelecekteki bir noktaya kadar sürmekte olacağı kesin olan bir durumu anlatır?",
      [
        "By the time we retire, we will have been contributing to this fund for decades.",
        "By the time we retire, we will contribute for decades.",
        "We are contributing for decades.",
        "We have contributed for decades.",
      ],
      0,
      {
        hint: "Gelecekteki bir ana kadar sürecek uzun vadeli eylemler Future Perfect Continuous ile ifade edilir.",
      },
    ),
    mc(
      "mc-c1-22",
      "Hangisi geçmişteki bir ihtimalin gerçekleşmemiş olmasından duyulan rahatlığı veya durumu ifade eder?",
      [
        "Ömer could have crashed the car, but luckily he braked in time.",
        "Ömer could crash the car...",
        "Ömer can have crashed the car...",
        "Ömer must have crashed the car...",
      ],
      0,
      {
        hint: "Geçmişte teorik olarak var olan ama yapılmayan/olmayan ihtimaller **could have + V3** ile verilir.",
      },
    ),
    mc(
      "mc-c1-23",
      "Hangisi bir suçlamaya veya duruma karşı 'yapmış olabilirdim ama yapmadım' anlamı katan doğru modal yapısıdır?",
      [
        "I might have intervened, but I lacked sufficient evidence.",
        "I might intervene, but I lacked...",
        "I may have intervened, but I lack...",
        "I must have intervened, but I didn't.",
      ],
      0,
      {
        hint: "Geçmişteki zayıf bir ihtimali ve gerçekleşmediğini belirtmek için **might have + V3** kullanılır.",
      },
    ),
    mc(
      "mc-c1-24",
      "Hangisi dolaylı anlatımda (Reported Speech) geçmiş zamanın (Past Simple) dönüştüğü en doğru formdur?",
      [
        "She stated that she had finalized the manuscript prior to the deadline.",
        "She stated that she finalized the manuscript...",
        "She stated that she has finalized the manuscript...",
        "She stated that she would finalize the manuscript...",
      ],
      0,
      {
        hint: "Backshift kuralına göre Past Simple, dolaylı aktarımda Past Perfect'e (**had finalized**) dönüşür.",
      },
    ),
    mc(
      "mc-c1-25",
      "Hangisi akademik bir makalede sonucun kaçınılmazlığını belirten en kusursuz edilgen (passive) kurgudur?",
      [
        "It must be emphasized that correlation does not imply causation.",
        "It must emphasize that correlation...",
        "It must be emphasize that correlation...",
        "It must have been emphasize that...",
      ],
      0,
      {
        hint: "Akademik vurgularda **It must be emphasized that...** kalıbı standart bir kullanımdır.",
      },
    ),
  ],
  C2: (mc) => [
    mc(
      "mc-c2-1",
      "Hangisi C2 seviyesindeki edebi ve felsefi metinlerde görülen, 'hiçbir koşulda' anlamı katan devrik (inversion) ifadedir?",
      [
        "Under no circumstances should the integrity of the data be compromised.",
        "Under no circumstances the integrity of the data should be compromised.",
        "Under no circumstances should compromise the integrity of the data.",
        "Under no circumstances the integrity should be compromised.",
      ],
      0,
      {
        hint: "**Under no circumstances** gibi olumsuz zarf öbekleri başa geldiğinde yardımcı fiil öznenin önüne gelir.",
      },
    ),
    mc(
      "mc-c2-2",
      "Hangisi felsefi veya hukuki metinlerde karşımıza çıkan, geçmişteki varsayımsal bir eylemin bugünkü etkisini anlatan gelişmiş bir karışık (mixed) devrik yapıdır?",
      [
        "Had the regulatory framework been enforced earlier, the market stability would be evident today.",
        "If the regulatory framework had enforced earlier...",
        "Were the regulatory framework enforced earlier...",
        "Had been the regulatory framework enforced...",
      ],
      0,
      {
        hint: "Devrik Tip 3 koşul cümlesinin bugüne olan sonucu **would be** ile bağlanmıştır.",
      },
    ),
    mc(
      "mc-c2-3",
      "Hangisi akademik retorikte bir argümanı çürütmek veya zayıflatmak için kullanılan 'so far from' yapısının doğru kullanımını gösterir?",
      [
        "So far from resolving the crisis, the policy exacerbated systemic vulnerabilities.",
        "So far from resolve the crisis...",
        "So far from resolved the crisis...",
        "So far to resolve the crisis...",
      ],
      0,
      {
        hint: "**So far from** yapısından sonra gelen fiil mutlaka **-ing** formu alır.",
      },
    ),
    mc(
      "mc-c2-4",
      "Hangisi C2 düzeyindeki karmaşık metinlerde 'olduğu sürece / şartıyla' anlamını en üst düzeyde veren yasal/akademik bağlaçtır?",
      [
        "The decree remains valid, provided that no counter-evidence is brought to light.",
        "The decree remains valid, providing unless counter-evidence...",
        "The decree remains valid, on condition that no counter-evidence brought...",
        "The decree remains valid, supposing of counter-evidence...",
      ],
      0,
      {
        hint: "**Provided that** veya **on condition that** resmi ve hukuki şartları bağlamak için kullanılır.",
      },
    ),
    mc(
      "mc-c2-5",
      "Hangisi retorik bir sorunun ardından gelen ve yazarın kendi argümanını güçlendirmek için kullandığı gelişmiş bir bağlama geçişidir?",
      [
        "To argue otherwise would be to ignore a substantial body of empirical research.",
        "Arguing otherwise would be ignoring...",
        "To argue otherwise is ignoring...",
        "For arguing otherwise would be to ignore...",
      ],
      0,
      {
        hint: "Akademik eleştirilerde **To argue otherwise would be to + V1** kalıbı üst düzey bir retorik sunar.",
      },
    ),
    mc(
      "mc-c2-6",
      "Hangisi felsefi tartışmalarda 'kendi içinde çelişmek' veya 'mantıken imkansız olmak' anlamını veren en gelişmiş idiomtur?",
      [
        "Such a hypothesis runs counter to the fundamental tenets of quantum mechanics.",
        "Such a hypothesis runs opposite to fundamentals...",
        "Such a hypothesis runs against of fundamentals...",
        "Such a hypothesis runs cross to fundamentals...",
      ],
      0,
      {
        hint: "**Run counter to** kalıbı 'ters düşmek, aykırı olmak' anlamında C2 seviyesinde yer alır.",
      },
    ),
    mc(
      "mc-c2-7",
      "Hangisi akademik bir metinde iki durum arasındaki uçurumu veya zıtlığı en keskin şekilde ifade eden kalıptır?",
      [
        "There exists a profound dichotomy between theoretical abstraction and empirical observation.",
        "There exists a profound dichotomy among theory and empirical...",
        "There is profound dichotomy between theory to empirical...",
        "There exists profound dichotomy through theory and empirical...",
      ],
      0,
      {
        hint: "**A dichotomy between X and Y** akademik yazımda ikili keskin zıtlıkları belirtir.",
      },
    ),
    mc(
      "mc-c2-8",
      "Hangisi karmaşık bir konunun ayrıntılarına girerken kullanılan 'be that as it may' benzeri ama daha sofistike olan geçiş kalıbıdır?",
      [
        "Notwithstanding these theoretical limitations, the model offers significant predictive power.",
        "Despite of these theoretical limitations...",
        "Notwithstanding of these limitations...",
        "Although these theoretical limitations...",
      ],
      0,
      {
        hint: "**Notwithstanding** edatı 'rağmen' anlamına gelir ve arkasından isim öbeği alır.",
      },
    ),
    mc(
      "mc-c2-9",
      "Hangisi felsefi metinlerde bir kavramın özünü tanımlarken kullanılan 'inasmuch as' bağlacının doğru kurgusudur?",
      [
        "Language is unique to humans, inasmuch as it allows for recursive infinite combinations.",
        "Language is unique to humans, inasmuches as it allows...",
        "Language is unique to humans, in so much that allowing...",
        "Language is unique to humans, inasmuch of allowing...",
      ],
      0,
      {
        hint: "**Inasmuch as** 'çünkü, mademki, ...dığı sürece / ölçüde' anlamı veren resmi bir bağlaçtır.",
      },
    ),
    mc(
      "mc-c2-10",
      "Hangisi edebi dilde zamanın hızla akıp gittiğini veya bir durumun ortadan kalkmak üzere olduğunu anlatan en üst düzey ifadedir?",
      [
        "The ephemeral nature of human existence renders all earthly pursuits trivial.",
        "The ephemeral nature of human existence makes all earthly...",
        "The ephemerally nature of human existence is rendering...",
        "The ephemeral nature from human existence renders...",
      ],
      0,
      {
        hint: "**Ephemeral** (geçici, fâni) kelimesi C2 düzeyinde akademik/edebi metinlerde sıkça geçer.",
      },
    ),
    mc(
      "mc-c2-11",
      "Hangisi karmaşık bir argümandaki gizli varsayımı ortaya çıkaran sofistike bir akademik giriş kalıbıdır?",
      [
        "Implicit in this assumption is the belief that technological progress is linear.",
        "Implicit in this assumption are the belief that...",
        "Implicating in this assumption is the belief...",
        "Implicitly in this assumption is the belief...",
      ],
      0,
      {
        hint: "Yer değiştiren özne uyumuna dikkat edilerek kurulan **Implicit in X is Y** akademik bir devriktir.",
      },
    ),
    mc(
      "mc-c2-12",
      "Hangisi bir olgunun başka bir olgudan türediğini veya ona dayandığını en üst düzeyde ifade eden fiil kalıbıdır?",
      [
        "All sociological phenomena ultimately devolve upon individual cognitive processes.",
        "All sociological phenomena ultimately devolve into individual...",
        "All sociological phenomena ultimately devolve against individual...",
        "All sociological phenomena ultimately devolve through individual...",
      ],
      0,
      {
        hint: "**Devolve upon / on** bir sorumluluğun veya temelin başka birine/şeye geçmesi/dayanması anlamındadır.",
      },
    ),
    mc(
      "mc-c2-13",
      "Hangisi bir teorinin geçerliliğini yitirdiğini veya çürütüldüğünü bildiren en gelişmiş akademik ifadedir?",
      [
        "The orthodox paradigm has been thoroughly debunked by recent empirical findings.",
        "The orthodox paradigm has been thoroughly debunking...",
        "The orthodox paradigm has thoroughly debunked...",
        "The orthodox paradigm has been thorough debunked...",
      ],
      0,
      {
        hint: "**Debunk** (çürütmek, safsatayı ortaya çıkarmak) kelimesinin edilgen ve doğru çekimlenmiş hâlidir.",
      },
    ),
    mc(
      "mc-c2-14",
      "Hangisi karmaşık bir sistemin veya metnin yapı taşlarını analiz ederken kullanılan 'vis-à-vis' edatının doğru bağlamdaki kullanımıdır?",
      [
        "The administration's foreign policy vis-à-vis emerging economies remains ambiguous.",
        "The administration's foreign policy vis-à-vis to emerging economies...",
        "The administration's foreign policy vis-à-vis with emerging economies...",
        "The administration's foreign policy vis-à-vis through emerging economies...",
      ],
      0,
      {
        hint: "**Vis-à-vis** kelimesi '-e nazaran, karşısında, ile ilgili olarak' anlamında ek edat almadan kullanılır.",
      },
    ),
    mc(
      "mc-c2-15",
      "Hangisi akademik bir eleştiride iki tez arasındaki metodolojik uyumsuzluğu en üst düzeyde ifade eder?",
      [
        "There is a fundamental incongruity between the quantitative metrics and qualitative insights.",
        "There is a fundamental incongruity among quantitative metrics and qualitative...",
        "There is fundamental incongruity through quantitative and qualitative...",
        "There exists a fundamental incongruity by quantitative metrics to qualitative...",
      ],
      0,
      {
        hint: "**Incongruity between X and Y** uyumsuzluk ve tutarsızlık bildiren C2 düzeyinde bir ifadedir.",
      },
    ),
    mc(
      "mc-c2-16",
      "Hangisi bir durumun kaçınılmazlığını ve önüne geçilemez olduğunu anlatan en güçlü edebi/akademik kalıptır?",
      [
        "The unfolding of historical events is governed by an inexorable logic.",
        "The unfolding of historical events is governing by inexorable...",
        "The unfolding of historical events is governed through inexorable...",
        "The unfolding of historical events is governed from inexorable...",
      ],
      0,
      {
        hint: "**Inexorable** (durdurulamaz, önüne geçilemez, acımasızca ilerleyen) C2 seviyesi bir sıfattır.",
      },
    ),
    mc(
      "mc-c2-17",
      "Hangisi karmaşık ve içinden çıkılmaz bir bürokratik ya da mantıksal durumu ifade eden üst düzey deyimsel ifadedir?",
      [
        "Navigating the labyrinthine regulations of international tax law requires specialized expertise.",
        "Navigating the labyrinth regulations...",
        "Navigating the labyrinthingly regulations...",
        "Navigating the labyrinthed regulations...",
      ],
      0,
      {
        hint: "**Labyrinthine** (labirent gibi karmaşık, içinden çıkılmaz) kelimesi üst düzey nitelemedir.",
      },
    ),
    mc(
      "mc-c2-18",
      "Hangisi bir yazarın kendi argümanındaki potansiyel bir zayıflığı önceden sezerek kapattığı akademik stratejiyi belirtir?",
      [
        "To preempt potential criticisms, the author incorporates a longitudinal control group.",
        "To preempt potential criticisms, the author incorporating...",
        "To preempt potential criticisms, the author incorporated already...",
        "Preempting potential criticisms, the author is incorporate...",
      ],
      0,
      {
        hint: "**Preempt** (önünü almak, erken davranıp engellemek) akademik yazımda üst düzey bir fiildir.",
      },
    ),
    mc(
      "mc-c2-19",
      "Hangisi bir teorinin soyut kalmayıp somut neticeler doğurduğunu anlatan en gelişmiş akademik kalıptır?",
      [
        "The philosophical tenets translate inexorably into tangible socioeconomic realities.",
        "The philosophical tenets translate inexorable into tangible...",
        "The philosophical tenets are translating inexorably through tangible...",
        "The philosophical tenets translate inexorably by tangible...",
      ],
      0,
      {
        hint: "**Translate into** bir kavramın başka bir forma veya gerçeğe dönüştüğünü anlatır.",
      },
    ),
    mc(
      "mc-c2-20",
      "Hangisi akademik bir tartışmada tarafların uzlaşamaz noktalarını ifade eden en sofistike ifadedir?",
      [
        "The epistemological divide between the two schools of thought appears irreconcilable.",
        "The epistemological divide among the two schools appears irreconcilable.",
        "The epistemological divide through the two schools appears irreconcilable.",
        "The epistemological divide by the two schools appears irreconcilable.",
      ],
      0,
      {
        hint: "**Irreconcilable** (uzlaştırılması imkansız, taban tabana zıt) C2 seviyesi bir terimdir.",
      },
    ),
    mc(
      "mc-c2-21",
      "Hangisi karmaşık bir veri kümesindeki yanıltıcı korelasyonları eleştiren akademik bir kurgudur?",
      [
        "One must exercise caution lest spurious correlations be mistaken for direct causation.",
        "One must exercise caution lest spurious correlations are mistaken...",
        "One must exercise caution lest spurious correlations will be mistaken...",
        "One must exercise caution lest spurious correlations would mistake...",
      ],
      0,
      {
        hint: "**Lest** bağlacından sonra formal dilde should veya yalın subjunctive (be) kullanılır.",
      },
    ),
    mc(
      "mc-c2-22",
      "Hangisi bir tezin aşırı basitleştirildiğini eleştiren en üst düzey akademik argümandır?",
      [
        "To characterize the phenomenon as merely incidental is to commit a grave reductive fallacy.",
        "To characterize the phenomenon as merely incidental is committing...",
        "Characterizing the phenomenon as merely incidental to commit...",
        "Characterize the phenomenon as merely incidental is committing...",
      ],
      0,
      {
        hint: "**Reductive fallacy** (indirgemeci yanılgı) akademik tartışmalarda sıkça kullanılan bir kavramdır.",
      },
    ),
    mc(
      "mc-c2-23",
      "Hangisi karmaşık bir sistemin dış müdahale olmaksızın kendi kendini sürdürme kapasitesini en doğru tanımlar?",
      [
        "The autopoietic nature of the biological system ensures its continuous adaptation.",
        "The autopoietic nature from the biological system...",
        "The autopoietically nature of the biological system...",
        "The autopoietic nature through biological system...",
      ],
      0,
      {
        hint: "**Autopoietic** (otopoietik, kendi kendini üreten/yenileyen sistemler) ileri düzey bilimsel terimdir.",
      },
    ),
    mc(
      "mc-c2-24",
      "Hangisi akademik bir metinde bir kavramın sınırlarını çizerken kullanılan en sofistike sınırlama ifadesidir?",
      [
        "We must delimit the scope of our inquiry so as not to conflate distinct phenomena.",
        "We must delimit the scope of our inquiry so as not conflate distinct...",
        "We must delimit the scope of our inquiry in order to conflate not...",
        "We must delimit the scope of our inquiry for not conflating...",
      ],
      0,
      {
        hint: "**So as not to + V1** yapısı 'karıştırmamak / amaca hizmet etmek adına' negatif amaç bildirir.",
      },
    ),
    mc(
      "mc-c2-25",
      "Hangisi bir yazarın tezini savunurken kullandığı en kusursuz ve tavizsiz retorik vurgudur?",
      [
        "It is axiomatic that rigorous methodology precedes any valid theoretical formulation.",
        "It is axiomatic what rigorous methodology precedes...",
        "It is axiomatic which rigorous methodology precedes...",
        "It is axiomatic for rigorous methodology precedes...",
      ],
      0,
      {
        hint: "**Axiomatic** (aksi gözetilemez derecede açık, berrak,,self-evident) C2 düzeyinde bir ifadedir.",
      },
    ),
  ],
});
