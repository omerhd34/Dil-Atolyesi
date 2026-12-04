import type { GameListeningScribeRound } from "@/data/games/types";
import { fillGameLevels } from "@/data/games/content/shared";

export const listeningScribeByLevel = fillGameLevels<GameListeningScribeRound>({
  A1: [
    { id: "lscr-a1-1", speakText: "desk", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-2", speakText: "bird", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-3", speakText: "fish", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-4", speakText: "bread", hint: "Tek kelime; 5 harfli." },
    { id: "lscr-a1-5", speakText: "juice", hint: "Tek kelime; 5 harfli." },
    { id: "lscr-a1-6", speakText: "garden", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a1-7", speakText: "tea", hint: "Tek kelime; 3 harfli." },
    { id: "lscr-a1-8", speakText: "bus", hint: "Tek kelime; 3 harfli." },
    { id: "lscr-a1-9", speakText: "room", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-10", speakText: "chair", hint: "Tek kelime; 5 harfli." },
    { id: "lscr-a1-11", speakText: "book", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-12", speakText: "green", hint: "Tek kelime; 5 harfli." },
    { id: "lscr-a1-13", speakText: "yellow", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a1-14", speakText: "star", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-15", speakText: "wind", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-16", speakText: "sister", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a1-17", speakText: "brother", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a1-18", speakText: "game", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-19", speakText: "wall", hint: "Tek kelime; 4 harfli." },
    { id: "lscr-a1-20", speakText: "flower", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a1-21", speakText: "keyboard", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a1-22", speakText: "radio", hint: "Tek kelime; 5 harfli." },
    { id: "lscr-a1-23", speakText: "box", hint: "Tek kelime; 3 harfli." },
    { id: "lscr-a1-24", speakText: "watch", hint: "Tek kelime; 5 harfli." },
    { id: "lscr-a1-25", speakText: "welcome", hint: "Tek kelime; 7 harfli." },
    {
      id: "lscr-a1-26",
      speakText: "Good morning to everyone.",
      hint: "Sabah vaktinde topluluğa seslenen genel bir selamlama cümlesi.",
      acceptedAnswers: ["good morning to everyone"],
    },
    {
      id: "lscr-a1-27",
      speakText: "I am a worker.",
      hint: "Çalışan biri olduğunu belirten temel tanışma cümlesi.",
      acceptedAnswers: ["I'm a worker.", "I am a worker"],
    },
    {
      id: "lscr-a1-28",
      speakText: "Where are you from?",
      hint: "Nereli olduğunu öğrenmek için sorulan soru cümlesi.",
    },
    {
      id: "lscr-a1-29",
      speakText: "My city is Istanbul.",
      hint: "Yaşadığı şehrin İstanbul olduğunu belirten cümle.",
    },
    {
      id: "lscr-a1-30",
      speakText: "The morning air is very fresh.",
      hint: "Sabah havasının çok taze olduğunu belirten cümle.",
    },
    {
      id: "lscr-a1-31",
      speakText: "This is a big desk.",
      hint: "Büyük bir çalışma masasını tanıtan cümle.",
    },
    {
      id: "lscr-a1-32",
      speakText: "The bird is singing on the tree.",
      hint: "Kuşun ağaç üzerindeki ötüşünü anlatan cümle.",
    },
    {
      id: "lscr-a1-33",
      speakText: "What day is today?",
      hint: "Bugünün hangi gün olduğunu öğrenmek için sorulan soru.",
    },
    {
      id: "lscr-a1-34",
      speakText: "I want to eat bread.",
      hint: "Ekmek yeme isteğini belirten temel bir ifade.",
    },
    {
      id: "lscr-a1-35",
      speakText: "This is a warm room.",
      hint: "Kendi odasının sıcak olduğunu belirten cümle.",
    },
    {
      id: "lscr-a1-36",
      speakText: "The train arrives at noon.",
      hint: "Trenin öğle vakti varacağını anlatan cümle.",
    },
    {
      id: "lscr-a1-37",
      speakText: "Someone is drinking tea.",
      hint: "Birinin çay içtiğini ifade eden eylem cümlesi.",
    },
    {
      id: "lscr-a1-38",
      speakText: "The child is drawing a picture.",
      hint: "Çocuğun resim çizme eylemini sürdürdüğünü belirten cümle.",
    },
    {
      id: "lscr-a1-39",
      speakText: "People are playing basketball.",
      hint: "İnsanların basketbol oynadığını anlatan spor cümlesi.",
    },
    {
      id: "lscr-a1-40",
      speakText: "The fish is swimming in the water.",
      hint: "Balığın su içerisindeki yüzme halini belirten cümle.",
    },
    {
      id: "lscr-a1-41",
      speakText: "This is a yellow flower.",
      hint: "Sarı renkli bir çiçeği tanıtan cümle.",
    },
    {
      id: "lscr-a1-42",
      speakText: "My brother is cooking fish.",
      hint: "Erkek kardeşin balık pişirdiğini belirten aile cümlesi.",
    },
    {
      id: "lscr-a1-43",
      speakText: "The book is on the desk.",
      hint: "Kitabın masa üzerindeki konumunu anlatan yer bildiren cümle.",
    },
    {
      id: "lscr-a1-44",
      speakText: "See you tomorrow morning.",
      hint: "Yarın sabah görüşmek üzere veda kalıbı.",
    },
    {
      id: "lscr-a1-45",
      speakText: "Today is Sunday.",
      hint: "Haftanın tatil günü olan pazarı belirten zaman cümlesi.",
    },
    {
      id: "lscr-a1-46",
      speakText: "I am reading a story.",
      hint: "Bir hikaye okuma sürecinde olduğunu belirten ifade.",
    },
    {
      id: "lscr-a1-47",
      speakText: "Close the door, please.",
      hint: "Kapının kapatılmasını kibarca rica eden emir cümlesi.",
    },
    {
      id: "lscr-a1-48",
      speakText: "I have three birds.",
      hint: "Üç adet kuşu olduğunu belirten sahiplik cümlesi.",
    },
    {
      id: "lscr-a1-49",
      speakText: "The car moves very slowly.",
      hint: "Arabanın çok yavaş hareket ettiğini belirten nitelik cümlesi.",
    },
    {
      id: "lscr-a1-50",
      speakText: "Children love sweet apples.",
      hint: "Çocukların tatlı elmaları sevdiğini anlatan cümle.",
    },
  ],
  A2: [
    { id: "lscr-a2-1", speakText: "fountain", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-2", speakText: "calendar", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-3", speakText: "backpack", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-4", speakText: "umbrella", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-5", speakText: "balcony", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-6", speakText: "pharmacy", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-7", speakText: "platform", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-8", speakText: "highway", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-9", speakText: "postage", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-10", speakText: "suitcase", hint: "Tek kelime; 8 harfli." },
    {
      id: "lscr-a2-11",
      speakText: "cafeteria",
      hint: "Tek kelime; 9 harfli.",
    },
    { id: "lscr-a2-12", speakText: "grocery", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-13", speakText: "sweater", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-14", speakText: "jacket", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a2-15", speakText: "biscuit", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-16", speakText: "cushion", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-17", speakText: "padlock", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-18", speakText: "postcard", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-19", speakText: "painting", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-a2-20", speakText: "suburb", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a2-21", speakText: "cottage", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-22", speakText: "volcano", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-23", speakText: "valley", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-a2-24", speakText: "orchard", hint: "Tek kelime; 7 harfli." },
    { id: "lscr-a2-25", speakText: "tunnel", hint: "Tek kelime; 6 harfli." },
    {
      id: "lscr-a2-26",
      speakText: "We are going to visit the museum tonight.",
      hint: "Bu akşam müzeyi ziyaret edeceklerini belirten plan cümlesi.",
      acceptedAnswers: [
        "We're going to visit the museum tonight.",
        "We are going to visit the museum tonight",
      ],
    },
    {
      id: "lscr-a2-27",
      speakText: "Could you speak slower, please?",
      hint: "Daha yavaş konuşulmasını kibarca rica eden soru cümlesi.",
    },
    {
      id: "lscr-a2-28",
      speakText: "We traveled by train last month.",
      hint: "Geçen ay trenle seyahat ettiklerini anlatan geçmiş zaman cümlesi.",
    },
    {
      id: "lscr-a2-29",
      speakText: "I took a jacket because the wind was strong.",
      hint: "Rüzgar sert olduğu için ceket aldığını açıklayan cümle.",
    },
    {
      id: "lscr-a2-30",
      speakText: "Someone bought a new bicycle last week.",
      hint: "Geçen hafta yeni bir bisiklet alındığını belirten ifade.",
    },
    {
      id: "lscr-a2-31",
      speakText: "People take a walk every evening after dinner.",
      hint: "Her akşam yemekten sonra yürüyüş yapıldığını anlatan cümle.",
    },
    {
      id: "lscr-a2-32",
      speakText: "Friends are going to meet at the café tonight.",
      hint: "Arkadaşlarin bu akşam kafede buluşma planını belirten cümle.",
    },
    {
      id: "lscr-a2-33",
      speakText: "Travelers want to visit historical towns.",
      hint: "Gezginlerin tarihi kasabaları ziyaret etme arzusunu belirten ifade.",
    },
    {
      id: "lscr-a2-34",
      speakText: "We listened to wonderful songs last night.",
      hint: "Dün gece harika şarkılar dinlediklerini anlatan geçmiş zaman cümlesi.",
    },
    {
      id: "lscr-a2-35",
      speakText: "Could you give me the calendar, please?",
      hint: "Takvimin kendisine verilmesini rica eden kibar bir soru.",
    },
    {
      id: "lscr-a2-36",
      speakText: "This sweater is too small for me.",
      hint: "Kazakın kendisine çok küçük geldiğini belirten giysi cümlesi.",
    },
    {
      id: "lscr-a2-37",
      speakText: "I need to finish this project tomorrow.",
      hint: "Yarın bu projeyi bitirmesi gerektiğini belirten zorunluluk cümlesi.",
    },
    {
      id: "lscr-a2-38",
      speakText: "Which supermarket would you like to buy groceries from?",
      hint: "Hangi süpermarketten alışveriş yapmak istediğini soran cümle.",
    },
    {
      id: "lscr-a2-39",
      speakText: "Students worked late into the night yesterday.",
      hint: "Öğrencilerin dün gece geç saatlere kadar çalıştığını anlatan cümle.",
    },
    {
      id: "lscr-a2-40",
      speakText: "Customers bought some fresh bread from the bakery.",
      hint: "Müşterilerin fırından taze ekmek satın aldığını belirten ifade.",
    },
    {
      id: "lscr-a2-41",
      speakText: "Workers started repairing the old bridge last month.",
      hint: "İşçilerin geçen ay eski köprüyü onarmaya başladığını anlatan cümle.",
    },
    {
      id: "lscr-a2-42",
      speakText: "A brown dog got lost in the valley.",
      hint: "Kahverengi bir köpeğin vadide kaybolduğunu belirten olay cümlesi.",
    },
    {
      id: "lscr-a2-43",
      speakText: "We hiked in the forest last weekend.",
      hint: "Geçen hafta sonu ormanda yürüyüş yaptıklarını anlatan cümle.",
    },
    {
      id: "lscr-a2-44",
      speakText: "I wore woolen gloves because it was freezing.",
      hint: "Hava donduğu için yün eldiven giydiğini açıklayan cümle.",
    },
    {
      id: "lscr-a2-45",
      speakText: "Travelers were sad because they missed the bus.",
      hint: "Yolcuların otobüsü kaçırdığı için üzgün olduğunu belirten cümle.",
    },
    {
      id: "lscr-a2-46",
      speakText: "Colleagues are meeting their partners this weekend.",
      hint: "Meslektaşların bu hafta sonu ortaklarıyla buluşacağını belirten ifade.",
    },
    {
      id: "lscr-a2-47",
      speakText: "Families moved to their new apartment last month.",
      hint: "Ailelerin geçen ay yeni dairelerine taşındığını anlatan geçmiş zaman cümlesi.",
    },
    {
      id: "lscr-a2-48",
      speakText: "Students are thinking of taking a drawing course.",
      hint: "Öğrencilerin resim kursu almayı düşündüğünü belirten cümle.",
    },
    {
      id: "lscr-a2-49",
      speakText: "There was unexpected rain yesterday afternoon.",
      hint: "Dün öğleden sonra beklenmedik yağmur olduğunu belirten durum cümlesi.",
    },
    {
      id: "lscr-a2-50",
      speakText: "Travelers drink their tea without sugar.",
      hint: "Gezginlerin çaylarını şekersiz içtiğini belirten alışkanlık cümlesi.",
    },
  ],
  B1: [
    {
      id: "lscr-b1-1",
      speakText: "conference",
      hint: "Tek kelime; 10 harfli.",
    },
    { id: "lscr-b1-2", speakText: "schedule", hint: "Tek kelime; 8 harfli." },
    {
      id: "lscr-b1-3",
      speakText: "background",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b1-4",
      speakText: "achievement",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-b1-5",
      speakText: "resolution",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b1-6",
      speakText: "alternative",
      hint: "Tek kelime; 11 harfli.",
    },
    { id: "lscr-b1-7", speakText: "obstacle", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-b1-8", speakText: "objective", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b1-9", speakText: "advantage", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b1-10",
      speakText: "opportunity",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-b1-11",
      speakText: "atmosphere",
      hint: "Tek kelime; 10 harfli.",
    },
    { id: "lscr-b1-12", speakText: "community", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b1-13",
      speakText: "administration",
      hint: "Tek kelime; 14 harfli.",
    },
    { id: "lscr-b1-14", speakText: "industry", hint: "Tek kelime; 8 harfli." },
    {
      id: "lscr-b1-15",
      speakText: "curriculum",
      hint: "Tek kelime; 10 harfli.",
    },
    { id: "lscr-b1-16", speakText: "wellness", hint: "Tek kelime; 8 harfli." },
    {
      id: "lscr-b1-17",
      speakText: "innovation",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b1-18",
      speakText: "transmission",
      hint: "Tek kelime; 12 harfli.",
    },
    { id: "lscr-b1-19", speakText: "heritage", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-b1-20", speakText: "expansion", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b1-21",
      speakText: "capability",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b1-22",
      speakText: "accountability",
      hint: "Tek kelime; 14 harfli.",
    },
    {
      id: "lscr-b1-23",
      speakText: "partnership",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-b1-24",
      speakText: "contribution",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-b1-25",
      speakText: "initiative",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b1-26",
      speakText: "I've never visited Paris before.",
      hint: "Daha önce Paris'te hiç bulunmadığını belirten deneyim cümlesi.",
      acceptedAnswers: [
        "I have never visited Paris before.",
        "I've never visited Paris before",
      ],
    },
    {
      id: "lscr-b1-27",
      speakText: "Directors announced they would postpone the event.",
      hint: "Yöneticilerin etkinliği erteleyeceğini duyurduğunu aktaran dolaylı anlatım cümlesi.",
    },
    {
      id: "lscr-b1-28",
      speakText: "Could you let me know if the schedule shifts by ten minutes?",
      hint: "Program on dakika kayarsa haber verilmesini rica eden cümle.",
    },
    {
      id: "lscr-b1-29",
      speakText:
        "Colleagues collaborated closely to finalize the design on schedule.",
      hint: "Meslektaşların tasarımı zamanında bitirmek için yakınça işbirliği yaptığını belirten ifade.",
    },
    {
      id: "lscr-b1-30",
      speakText: " Organizers might call off the seminar if attendance drops.",
      hint: "Katılım düşerse organizatörlerin semineri iptal edebileceğini belirten ihtimal cümlesi.",
    },
    {
      id: "lscr-b1-31",
      speakText:
        "Engineers started building automated systems following the workshop.",
      hint: "Mühendislerin çalıştay sonrasında otomasyon sistemleri kurmaya başladığını anlatan cümle.",
    },
    {
      id: "lscr-b1-32",
      speakText:
        "Professionals decided to pursue their careers in coastal towns.",
      hint: "Profesyonellerin kariyerlerine kıyı kasabalarında devam etme kararı aldığını belirten ifade.",
    },
    {
      id: "lscr-b1-33",
      speakText:
        "Candidates attended a rigorous interview for the vacant role yesterday.",
      hint: "Adayların dün boş pozisyon için titiz bir mülakata katıldığını anlatan cümle.",
    },
    {
      id: "lscr-b1-34",
      speakText:
        "Authors successfully integrated regional folklore into their latest essays.",
      hint: "Yazarların bölge folklorunu son denemelerine başarıyla entegre ettiğini belirten cümle.",
    },
    {
      id: "lscr-b1-35",
      speakText:
        "If teams depart early, they won't encounter heavy congestion.",
      hint: "Ekipler erken ayrılırsa yoğun trafikte kalmayacaklarını belirten koşul cümlesi.",
    },
    {
      id: "lscr-b1-36",
      speakText:
        "Institutions surpassed their financial goals this fiscal period.",
      hint: "Kurumların bu mali dönemde finansal hedeflerini aştığını belirten iş cümlesi.",
    },
    {
      id: "lscr-b1-37",
      speakText:
        "Mastering complex technical skills demands continuous practice.",
      hint: "Karmaşık teknik becerilerde uzmanlaşmanın sürekli pratik gerektirdiğini savunan cümle.",
    },
    {
      id: "lscr-b1-38",
      speakText:
        "Teams launched preparations for the upcoming quarterly review.",
      hint: "Ekiplerin yaklaşan çeyreklik değerlendirme için hazırlıklara başladığını belirten ifade.",
    },
    {
      id: "lscr-b1-39",
      speakText:
        "If technical assistance is required, do not hesitate to contact support.",
      hint: "Teknik desteğe ihtiyaç duyulması halinde yardımlaşmaktan çekinilmemesini söyleyen kibar cümle.",
    },
    {
      id: "lscr-b1-40",
      speakText:
        "Athletes successfully finished the cross-country race organized last weekend.",
      hint: "Sporcuların geçen hafta sonu düzenlenen kır koordinesi yarışını başarıyla bitirdiğini anlatan cümle.",
    },
    {
      id: "lscr-b1-41",
      speakText:
        "Homeowners hired professional landscapers to redesign their backyards.",
      hint: "Ev sahiplerinin arka bahçelerini yeniden tasarlamak için profesyonel peyzajcılarla anlaştığını belirten ifade.",
    },
    {
      id: "lscr-b1-42",
      speakText:
        "Customers await the dispatch of the merchandise they purchased online.",
      hint: "Müşterilerin internetten satın aldıkları malların sevkiyatını beklediğini anlatan cümle.",
    },
    {
      id: "lscr-b1-43",
      speakText:
        "Volunteers tirelessly support wildlife conservation projects on weekends.",
      hint: "Gönüllülerin hafta sonları yaban hayatı koruma projelerine yorulmadan destek verdiğini belirten cümle.",
    },
    {
      id: "lscr-b1-44",
      speakText:
        "Corporations resolved to provide remote working options for staff.",
      hint: "Şirketlerin personele uzaktan çalışma seçenekleri sunma kararı aldığını belirten ifade.",
    },
    {
      id: "lscr-b1-45",
      speakText:
        "Researchers need to finalize this comprehensive survey by tomorrow.",
      hint: "Araştırmacıların bu kapsamlı anketi yarına kadar bitirmesi gerekliliğini belirten cümle.",
    },
    {
      id: "lscr-b1-46",
      speakText:
        "Specialists enrolled in specialized certification tracks to upgrade qualifications.",
      hint: "Uzmanların niteliklerini artırmak için özel sertifika programlarına kaydolduğunu anlatan cümle.",
    },
    {
      id: "lscr-b1-47",
      speakText:
        "Travelers submitted documentation for international transit clearance.",
      hint: "Gezginlerin uluslararası transit izni için evrak teslim ettiğini belirten cümle.",
    },
    {
      id: "lscr-b1-48",
      speakText:
        "Consumers cut down dining out habits to build personal savings.",
      hint: "Tüketicilerin bireysel tasarruf oluşturmak için dışarıda yemek yeme alışkanlığını azalttığını anlatan cümle.",
    },
    {
      id: "lscr-b1-49",
      speakText:
        "Artists contributed works to the cultural showcase arranged by the civic council.",
      hint: "Sanatçıların kent konseyi tarafından düzenlenen kültürel sergiye eser bağışladığını belirten cümle.",
    },
    {
      id: "lscr-b1-50",
      speakText:
        "Explorers intend to survey remote northern terrains during summer vacation.",
      hint: "Gezginlerin yaz tatilinde uzak kuzey arazilerini incelemeyi amaçladığını anlatan cümle.",
    },
  ],
  B2: [
    { id: "lscr-b2-1", speakText: "testimony", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b2-2",
      speakText: "hypothesis",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b2-3",
      speakText: "repercussion",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-b2-4",
      speakText: "standpoint",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b2-5",
      speakText: "equivalent",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b2-6",
      speakText: "methodology",
      hint: "Tek kelime; 11 harfli.",
    },
    { id: "lscr-b2-7", speakText: "benchmark", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b2-8", speakText: "catalyst", hint: "Tek kelime; 8 harfli." },
    { id: "lscr-b2-9", speakText: "commodity", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b2-10", speakText: "blueprint", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b2-11", speakText: "milestone", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b2-12", speakText: "guideline", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b2-13", speakText: "directive", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b2-14",
      speakText: "assessment",
      hint: "Tek kelime; 10 harfli.",
    },
    { id: "lscr-b2-15", speakText: "appraisal", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b2-16",
      speakText: "transcription",
      hint: "Tek kelime; 13 harfli.",
    },
    { id: "lscr-b2-17", speakText: "delegate", hint: "Tek kelime; 8 harfli." },
    {
      id: "lscr-b2-18",
      speakText: "spokesperson",
      hint: "Tek kelime; 12 harfli.",
    },
    { id: "lscr-b2-19", speakText: "coalition", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b2-20",
      speakText: "federation",
      hint: "Tek kelime; 10 harfli.",
    },
    { id: "lscr-b2-21", speakText: "manifesto", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-b2-22", speakText: "ambiguity", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-b2-23",
      speakText: "uniformity",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-b2-24",
      speakText: "authenticity",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-b2-25",
      speakText: "vulnerability",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-b2-26",
      speakText:
        "Analysts will run one final verification check before publishing the audit.",
      hint: "Analistlerin denetimi yayımlamadan önce son bir doğrulama kontrolü yapacağını belirten cümle.",
    },
    {
      id: "lscr-b2-27",
      speakText:
        "Due to unpredictable market shifts, directors altered their tactical blueprint completely.",
      hint: "Öngörülemeyen piyasa değişimleri nedeniyle yöneticilerin taktiksel taslaklarını tamamen değiştirdiğini anlatan cümle.",
    },
    {
      id: "lscr-b2-28",
      speakText:
        "If executives endorse the financial allocation, operations will accelerate significantly.",
      hint: "Yöneticiler finansal tahsisatı onaylarsa operasyonların belirgin şekilde hızlanacağını belirten koşul cümlesi.",
    },
    {
      id: "lscr-b2-29",
      speakText:
        "Specialists validated their proficiency in directing large-scale logistical operations.",
      hint: "Uzmanların büyük ölçekli lojistik operasyonları yönetmedeki yetkinliklerini doğruladığını belirten ifade.",
    },
    {
      id: "lscr-b2-30",
      speakText:
        "Researchers communicated empirical data findings convincingly to executive board members.",
      hint: "Araştırmacıların ampirik veri bulgularını icra komitesi üyelerine ikna edici bir şekilde aktardığını anlatan cümle.",
    },
    {
      id: "lscr-b2-31",
      speakText:
        "Architects introduced alternate logistics corridors to circumvent distribution bottlenecks.",
      hint: "Mimarların dağıtım darboğazlarını aşmak için alternatif lojistik koridorları tanıttığını belirten cümle.",
    },
    {
      id: "lscr-b2-32",
      speakText:
        "Scholars extensively scrutinized renewable energy paradigms in their latest periodical.",
      hint: "Akademisyenlerin son dergilerinde yenilenebilir enerji paradigmalarını kapsamlı bir şekilde incelediğini anlatan cümle.",
    },
    {
      id: "lscr-b2-33",
      speakText:
        "Adhering strictly to international safety codes holds absolute value for industrial entities.",
      hint: "Uluslararası güvenlik kodlarına sıkı sıkıya uymanın endüstriyel kuruluşlar için mutlak değer taşıdığını belirten ifade.",
    },
    {
      id: "lscr-b2-34",
      speakText:
        "Extracting lessons from prior setbacks builds the cornerstone of upcoming triumphs.",
      hint: "Önceki aksiliklerden ders çıkarmanın yaklaşan zaferlerin temel taşını oluşturduğunu savunan cümle.",
    },
    {
      id: "lscr-b2-35",
      speakText:
        "Digital innovations are swiftly modernizing conventional commercial procedures.",
      hint: "Dijital yeniliklerin geleneksel ticari prosedürleri hızla modernleştirdiğini belirten ifade.",
    },
    {
      id: "lscr-b2-36",
      speakText:
        "Engineers introduced novel approaches to elevate operational productivity across divisions.",
      hint: "Mühendislerin bölümler arası operasyonel üretkenliği artırmak için yeni yaklaşımlar tanıttığını anlatan cümle.",
    },
    {
      id: "lscr-b2-37",
      speakText:
        "Economists contributed as guest lecturers in the seminar convened on worldwide fiscal rules.",
      hint: "Ekonomistlerin dünya çapındaki mali kurallar üzerine toplanan seminerde konuk konuşmacı olarak katıldığını belirten cümle.",
    },
    {
      id: "lscr-b2-38",
      speakText:
        "Technicians warded off prospective digital intrusions by upgrading network defense protocols.",
      hint: "Teknisyenlerin ağ savunma protokollerini güncelleyerek olası dijital sızmaları savuşturduğunu anlatan cümle.",
    },
    {
      id: "lscr-b2-39",
      speakText:
        "Curators assembled a comprehensive retrospective highlighting epochs in modern visual arts.",
      hint: "Küratörlerin modern görsel sanatlardaki dönemleri öne çıkaran kapsamlı bir retrospektif derlediğini belirten cümle.",
    },
    {
      id: "lscr-b2-40",
      speakText:
        "This bold resolution initiated by the board triggered protracted debates among stakeholders.",
      hint: "Yönetim kurulu tarafından başlatılan bu cesur kararın hissedarlar arasında uzun süreli tartışmaları tetiklediğini anlatan cümle.",
    },
    {
      id: "lscr-b2-41",
      speakText:
        "Elevated consumer price indices directly influence retail purchasing patterns.",
      hint: "Yüksek tüketici fiyat endekslerinin perakende satın alma kalıplarını doğrudan etkilediğini belirten ifade.",
    },
    {
      id: "lscr-b2-42",
      speakText:
        "Technologists embedded machine learning intelligence utilities within corporate workflows.",
      hint: "Teknologların makine öğrenimi zekası araçlarını kurumsal iş akışlarına entegre ettiğini belirten cümle.",
    },
    {
      id: "lscr-b2-43",
      speakText:
        "Coordinators transcended cultural divides while managing an international collaborative initiative.",
      hint: "Koordinatörlerin uluslararası ortak bir girişimi yönetirken kültürel bölünmeleri aştığını anlatan cümle.",
    },
    {
      id: "lscr-b2-44",
      speakText:
        "Financial analysts foresaw capital appreciation possibilities by parsing intricate balance sheets.",
      hint: "Finansal analistlerin karmaşık bilanço tablolarını inceleyerek sermaye değer kazanma olasılıklarını öngördüğünü belirten cümle.",
    },
    {
      id: "lscr-b2-45",
      speakText:
        "Restoration specialists took precautions to maintain authentic architectural integrity during structural revivals.",
      hint: "Restorasyon uzmanlarının yapısal yenilemeler sırasında otantik mimari bütünlüğü korumak için önlem aldığını anlatan cümle.",
    },
    {
      id: "lscr-b2-46",
      speakText:
        "Open corporate transparency policies substantially reinforce consumer allegiance.",
      hint: "Açık kurumsal şeffaflık politikalarının tüketici sadakatini önemli ölçüde güçlendirdiğini belirten ifade.",
    },
    {
      id: "lscr-b2-47",
      speakText:
        "Managers formed fresh vendor partnerships to minimize ongoing maintenance expenditures.",
      hint: "Yöneticilerin devam eden bakım harcamalarını en aza indirmek için yeni tedarikçi ortaklıkları kurduğunu anlatan cümle.",
    },
    {
      id: "lscr-b2-48",
      speakText:
        "Risk managers simulated contingency scenarios ahead of schedule within systemic governance boundaries.",
      hint: "Risk yöneticilerinin sistemik yönetim sınırları içinde zamanından önce olası durum senaryolarını simüle ettiğini belirten cümle.",
    },
    {
      id: "lscr-b2-49",
      speakText:
        "Developers embraced iterative programming frameworks to expedite software production lifecycles.",
      hint: "Geliştiricilerin yazılım üretim yaşam döngülerini hızlandırmak için yinelenen programlama çerçevelerini benimsendiğini anlatan cümle.",
    },
    {
      id: "lscr-b2-50",
      speakText:
        "Environmentalists endorsed multilateral pacts concerning the safeguarding of planetary ecosystems.",
      hint: "Çevrecilerin gezegensel ekosistemlerin korunmasına ilişkin çok taraflı paktları onayladığını belirten cümle.",
    },
  ],
  C1: [
    {
      id: "lscr-c1-1",
      speakText: "operationalization",
      hint: "Tek kelime; 18 harfli.",
    },
    {
      id: "lscr-c1-2",
      speakText: "configuration",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c1-3",
      speakText: "architecture",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-4",
      speakText: "instrumentality",
      hint: "Tek kelime; 15 harfli.",
    },
    {
      id: "lscr-c1-5",
      speakText: "superstructure",
      hint: "Tek kelime; 14 harfli.",
    },
    {
      id: "lscr-c1-6",
      speakText: "epistemology",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-7",
      speakText: "lexicography",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-8",
      speakText: "prerequisite",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-9",
      speakText: "predilection",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-10",
      speakText: "juxtaposition",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c1-11",
      speakText: "extrapolation",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c1-12",
      speakText: "equivocation",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-13",
      speakText: "idiosyncrasy",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-14",
      speakText: "compatibility",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c1-15",
      speakText: "consequence",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c1-16",
      speakText: "proficiency",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c1-17",
      speakText: "dispensation",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-18",
      speakText: "implementation",
      hint: "Tek kelime; 14 harfli.",
    },
    {
      id: "lscr-c1-19",
      speakText: "jurisprudence",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c1-20",
      speakText: "administration",
      hint: "Tek kelime; 14 harfli.",
    },
    {
      id: "lscr-c1-21",
      speakText: "insufficiency",
      hint: "Tek kelime; 13 harfli.",
    },
    { id: "lscr-c1-22", speakText: "intricacy", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-c1-23",
      speakText: "adaptability",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c1-24",
      speakText: "multidimensionality",
      hint: "Tek kelime; 19 harfli.",
    },
    {
      id: "lscr-c1-25",
      speakText: "sovereignty",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c1-26",
      speakText:
        "I'd endorse the blueprint, but we require more metrics prior to scaling production.",
      hint: "Taslağı destekleyebileceğini ancak ölçeklendirme öncesi daha fazla metriğe ihtiyaç duyulduğunu belirten cümle.",
    },
    {
      id: "lscr-c1-27",
      speakText:
        "The institutional governance model embraced by the syndicate seeks to secure perennial viability.",
      hint: "Sendikanın benimsediği kurumsal yönetim modelinin kalıcı sürdürülebilirliği güvence altına almayı amaçladığını anlatan cümle.",
    },
    {
      id: "lscr-c1-28",
      speakText:
        "Prevalent administrative barriers obstruct the execution of pioneering initiatives.",
      hint: "Yaygın idari engellerin öncü girişimlerin yürütülmesini engellediğini belirten ifade.",
    },
    {
      id: "lscr-c1-29",
      speakText:
        "Specialists formulated an elaborate framework to address discrepancies in the telemetry metrics.",
      hint: "Uzmanların telemetri metriklerindeki uyumsuzlukları gidermek için ayrıntılı bir çerçeve formüle ettiğini anlatan cümle.",
    },
    {
      id: "lscr-c1-30",
      speakText:
        "Analysts rigorously evaluated structural fragilities across international logistical networks.",
      hint: "Analistlerin uluslararası lojistik ağlardaki yapısal kırılganlıkları titizlikle değerlendirdiğini belirten cümle.",
    },
    {
      id: "lscr-c1-31",
      speakText:
        "Engineers enhanced network throughput by refining sophisticated optimization algorithms.",
      hint: "Mühendislerin gelişmiş optimizasyon algoritmalarını iyileştirerek ağ veri akışını artırdığını anlatan cümle.",
    },
    {
      id: "lscr-c1-32",
      speakText:
        "Scholars interrogated reductionist paradigms prevailing within contemporary critical theory.",
      hint: "Akademisyenlerin çağdaş eleştirel teoride hüküm süren indirgemeci paradigmaları sorguladığını belirten ifade.",
    },
    {
      id: "lscr-c1-33",
      speakText:
        "Regrettably, the punitive jurisdiction of global compacts in this domain remains constrained.",
      hint: "Ne yazık ki bu alandaki küresel anlaşmaların cezai yetki alanının kısıtlı kaldığını belirten cümle.",
    },
    {
      id: "lscr-c1-34",
      speakText:
        "This abrupt shift in macroeconomic metrics could signal an underlying systemic transformation.",
      hint: "Makroekonomik metriklerdeki bu ani değişimin altta yatan sistemik bir dönüşümün sinyalini verebileceğini belirten cümle.",
    },
    {
      id: "lscr-c1-35",
      speakText:
        "Investigators explicitly noted that their empirical outputs might contain inherent slants.",
      hint: "Araştırmacıların ampirik çıktıların içsel eğilimler barındırabileceğini açıkça kaydettiğini anlatan cümle.",
    },
    {
      id: "lscr-c1-36",
      speakText:
        "Technologists underscored that preserving organizational autonomy is paramount for creative thought.",
      hint: "Teknologların yaratıcı düşünce için örgütsel özerkliğin korunmasının çok önemli olduğunu vurguladığını belirten cümle.",
    },
    {
      id: "lscr-c1-37",
      speakText:
        "Sociologists factored procedural limitations into account while assessing community behavioral trends.",
      hint: "Sosyologların toplumsal davranış eğilimlerini değerlendirirken prosedürsel sınırlamaları hesaba kattığını anlatan cümle.",
    },
    {
      id: "lscr-c1-38",
      speakText:
        "System architects stress-tested the horizontal scalability of intricate cloud infrastructures.",
      hint: "Sistem mimarlarının karmaşık bulut altyapılarının yatay ölçeklenebilirliğini stres testine tabi tuttuğunu belirten ifade.",
    },
    {
      id: "lscr-c1-39",
      speakText:
        "Researchers highlighted the significance of cross-disciplinary cooperation in scholarly circles.",
      hint: "Araştırmacıların akademik çevrelerde disiplinler arası işbirliğinin önemine dikkat çektiğini anlatan cümle.",
    },
    {
      id: "lscr-c1-40",
      speakText:
        "Existing commercial regulations can impose severe competitive handicaps upon emergent ventures.",
      hint: "Mevcut ticari düzenlemelerin yeni kurulan girişimlere ciddi rekabet dezavantajları yükleyebileceğini belirten ifade.",
    },
    {
      id: "lscr-c1-41",
      speakText:
        "Staticians cautioned that concurrent mathematical associations do not automatically imply direct causation.",
      hint: "İstatistikçilerin eş zamanlı matematiksel birlikteliklerin doğrudan nedensellik anlamına gelmediği konusunda uyardığını belirten cümle.",
    },
    {
      id: "lscr-c1-42",
      speakText:
        "Philosophers laid bare the deep intrinsic nexus connecting syntactic frameworks with cultural heritage.",
      hint: "Filozofların sözdizimsel çerçeveler ile kültürel miras arasındaki derin içsel bağı gözler önüne serdiğini anlatan cümle.",
    },
    {
      id: "lscr-c1-43",
      speakText:
        "Developers engineered robust protective layers to mitigate potential system threat vectors.",
      hint: "Geliştiricilerin potansiyel sistem tehdit vektörlerini hafifletmek için sağlam koruyucu katmanlar tasarladığını belirten cümle.",
    },
    {
      id: "lscr-c1-44",
      speakText:
        "Anthropologists advocated the vital necessity of ethnographic immersion in field inquiries.",
      hint: "Antropologların saha incelemelerinde etnografik katılımın hayati gerekliliğini savunduğunu belirten cümle.",
    },
    {
      id: "lscr-c1-45",
      speakText:
        "The economic tolls linked to planetary climate shifts could drastically exceed initial forecasts.",
      hint: "Gezegensel iklim değişiklikleriyle bağlantılı ekonomik bedellerin ilk tahminleri büyük ölçüde aşabileceğini belirten cümle.",
    },
    {
      id: "lscr-c1-46",
      speakText:
        "Architects introduced an innovative paradigm integrating critiques regarding technological determinism.",
      hint: "Mimarların teknolojik determinizme ilişkin eleştirileri entegre eden yenilikçi bir paradigma tanıttığını anlatan cümle.",
    },
    {
      id: "lscr-c1-47",
      speakText:
        "Scholars re-examined information generation mechanisms within critical sociological parameters.",
      hint: "Akademisyenlerin eleştirel sosyolojik parametreler dahilinde bilgi üretim mekanizmalarını yeniden incelediğini belirten cümle.",
    },
    {
      id: "lscr-c1-48",
      speakText:
        "Engineers engineered power-efficient topologies for high-throughput computational clusters.",
      hint: "Mühendislerin yüksek verimli hesaplama kümeleri için güç tasarruflu topolojiler tasarladığını belirten cümle.",
    },
    {
      id: "lscr-c1-49",
      speakText:
        "Historians circulated a revelatory manuscript concerning collective commemoration policies and civic statues.",
      hint: "Tarihçilerin kolektif anma politikaları ve kamusal heykeller üzerine düşündürücü bir el yazması dolaşıma soktuğunu belirten cümle.",
    },
    {
      id: "lscr-c1-50",
      speakText:
        "Agility embedded within organizational governance frameworks can accelerate crisis-period adaptation.",
      hint: "Örgütsel yönetim çerçevelerine gömülü çevikliğin kriz dönemindeki adaptasyonu hızlandırabileceğini belirten ifade.",
    },
  ],
  C2: [
    {
      id: "lscr-c2-1",
      speakText: "obfuscation",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c2-2",
      speakText: "reconciliation",
      hint: "Tek kelime; 14 harfli.",
    },
    {
      id: "lscr-c2-3",
      speakText: "incompatibility",
      hint: "Tek kelime; 15 harfli.",
    },
    {
      id: "lscr-c2-4",
      speakText: "sententiousness",
      hint: "Tek kelime; 15 harfli.",
    },
    {
      id: "lscr-c2-5",
      speakText: "expropriation",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c2-6",
      speakText: "reification",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c2-7",
      speakText: "phenomenology",
      hint: "Tek kelime; 13 harfli.",
    },
    { id: "lscr-c2-8", speakText: "teleology", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-c2-9",
      speakText: "eschatology",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c2-10",
      speakText: "historiography",
      hint: "Tek kelime; 14 harfli.",
    },
    {
      id: "lscr-c2-11",
      speakText: "intersubjectivity",
      hint: "Tek kelime; 17 harfli.",
    },
    { id: "lscr-c2-12", speakText: "aporia", hint: "Tek kelime; 6 harfli." },
    { id: "lscr-c2-13", speakText: "syllogism", hint: "Tek kelime; 9 harfli." },
    { id: "lscr-c2-14", speakText: "invective", hint: "Tek kelime; 9 harfli." },
    {
      id: "lscr-c2-15",
      speakText: "suzerainty",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-c2-16",
      speakText: "panopticism",
      hint: "Tek kelime; 11 harfli.",
    },
    {
      id: "lscr-c2-17",
      speakText: "thanatopolitics",
      hint: "Tek kelime; 15 harfli.",
    },
    {
      id: "lscr-c2-18",
      speakText: "hermeneutics",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c2-19",
      speakText: "hyperreality",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c2-20",
      speakText: "simulacrum",
      hint: "Tek kelime; 10 harfli.",
    },
    {
      id: "lscr-c2-21",
      speakText: "cryptomnesia",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c2-22",
      speakText: "obscurantism",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c2-23",
      speakText: "institutionalization",
      hint: "Tek kelime; 20 harfli.",
    },
    {
      id: "lscr-c2-24",
      speakText: "anthropocene",
      hint: "Tek kelime; 12 harfli.",
    },
    {
      id: "lscr-c2-25",
      speakText: "microfluidics",
      hint: "Tek kelime; 13 harfli.",
    },
    {
      id: "lscr-c2-26",
      speakText:
        "Notwithstanding its rhetorical allure, we reject the premise lacking empirical substantiation.",
      hint: "Ritorik çekiciliğine rağmen deneysel dayanağı olmayan öncülü reddettiklerini belirten iddialı cümle.",
    },
    {
      id: "lscr-c2-27",
      speakText:
        "Deconstructive frameworks profoundly destabilize orthodox dogmas of absolute certainty.",
      hint: "Yapısökümcü çerçevelerin mutlak kesinlik ortodoks dogmalarını derinden istikrarsızlaştırdığını savunan cümle.",
    },
    {
      id: "lscr-c2-28",
      speakText:
        "Scholars brilliantly elucidated how hidden metaphysical presuppositions constrain critical horizons.",
      hint: "Akademisyenlerin gizli metafizik ön kabullerin eleştirel ufukları nasıl kısıtladığını parlak bir şekilde açıkladığını anlatan cümle.",
    },
    {
      id: "lscr-c2-29",
      speakText:
        "Researchers extended theories of disciplinary power beyond traditional apparatuses into contemporary modalities.",
      hint: "Araştırmacıların disipliner iktidar teorilerini geleneksel aygıtların ötesine taşıyıp çağdaş kiplere genişlettiğini belirten cümle.",
    },
    {
      id: "lscr-c2-30",
      speakText:
        "Mathematicians rigorously verified thermodynamic limits within subatomic cryptographic protocols.",
      hint: "Matematikçilerin alt atomik şifreleme protokolleri içindeki termodinamik sınırları titizlikle doğruladığını anlatan cümle.",
    },
    {
      id: "lscr-c2-31",
      speakText:
        "Philosophers meticulously dismantled the internal antinomy binding stylistic formalism with socially committed creation.",
      hint: "Filozofların üslup biçimciliğini toplumsal olarak angaje yaratımla bağlayan içsel antinomiyi titizlikle ortadan kaldırdığını belirten cümle.",
    },
    {
      id: "lscr-c2-32",
      speakText:
        "The illocutionary force inherent in utterances actively shapes institutional realities rather than merely echoing them.",
      hint: "Söylemlerde içkin olan eylemsel gücün kurumsal gerçeklikleri yalnızca yansıtmakla kalmayıp aktif olarak biçimlendirdiğini savunan cümle.",
    },
    {
      id: "lscr-c2-33",
      speakText:
        "The intricate interplay linking collective remembrance with territorial topographies illuminates mechanics of dominance.",
      hint: "Kolektif anı ile mekânsal topoğrafyaları birbirine bağlayan karmaşık etkileşimin egemenlik mekanizmalarını aydınlattığını belirten cümle.",
    },
    {
      id: "lscr-c2-34",
      speakText:
        "Teorisyenler, geç kapitalizmin ürettiği simülasyon ekosisteminde failin erime sürecini eleştirel bir mercekle ele aldılar.",
      hint: "Teorisyenlerin geç kapitalizmin ürettiği simülasyon ekosisteminde failin erime sürecini eleştirel bir mercekle ele aldığını anlatan cümle (İngilizce karşılığı).",
      acceptedAnswers: [
        "Theorists critically scrutinized the dissolution of agency within the simulation ecosystem generated by late capitalism.",
      ],
    },
    {
      id: "lscr-c2-35",
      speakText:
        "Epistemologists posited structural hermeneutic injustice as an instrument to amplify subaltern perspectives.",
      hint: "Epistemologların altüst edilmiş perspektifleri güçlendirmek için yapısal hermeneutik adaletsizliği bir araç olarak öne sürdüğünü belirten cümle.",
    },
    {
      id: "lscr-c2-36",
      speakText:
        "Modellers simulated stochastic trajectories of strange attractors within non-linear systems theory.",
      hint: "Modellemcilerin doğrusal olmayan sistemler teorisi içinde garip çekicilerin stokastik yörüngelerini simüle ettiğini anlatan cümle.",
    },
    {
      id: "lscr-c2-37",
      speakText:
        "Environmental critics underscored the profound existential toll inflicted by ecological grief amidst global collapse.",
      hint: "Çevre eleştirmenlerinin küresel çöküş ortasında ekolojik yasımn yarattığı derin varoluşsal bedeli vurguladığını belirten cümle.",
    },
    {
      id: "lscr-c2-38",
      speakText:
        "How administrative authority mutates through proxy warfare remains the most sinister facet of international relations.",
      hint: "İdari otoritenin vekâlet savaşı yoluyla nasıl mutasyona uğradığının uluslararası ilişkilerin en uğursuz yönü olmaya devam ettiğini belirten cümle.",
    },
    {
      id: "lscr-c2-39",
      speakText:
        "The interpretive loop constitutes an ongoing dialectical motion oscillating between textual wholes and constituent segments.",
      hint: "Yorumlayıcı döngünün metinsel bütünler ile kurucu segmentler arasında salınan sürekli bir diyalektik hareketi oluşturduğunu açıklayan cümle.",
    },
    {
      id: "lscr-c2-40",
      speakText:
        "Economists unveiled systemic vulnerabilities engendered by volatile derivatives across transnational exchanges.",
      hint: "Ekonomistlerin ulusötesi borsalarda uçucu türevlerin ürettiği sistemik kırılganlıkları gözler önüne serdiğini anlatan cümle.",
    },
    {
      id: "lscr-c2-41",
      speakText:
        "Ethnographers defended ancestral indigenous cosmologies against dominant Western technocratic paradigms.",
      hint: "Etnografların atadan kalma yerli kozmolojilerini baskın Batı teknokratik paradigmasına karşı savunduğunu belirten cümle.",
    },
    {
      id: "lscr-c2-42",
      speakText:
        "Engineers formulated precautionary safety frameworks anticipating existential risks during recursive machine intelligence scaling.",
      hint: "Mühendislerin yinelemeli makine zekası ölçeklendirmesi sırasında varoluşsal riskleri öngören ihtiyati güvenlik çerçeveleri formüle ettiğini anlatan cümle.",
    },
    {
      id: "lscr-c2-43",
      speakText:
        "Auteurs published seminal monographs addressing temporal distortion mechanics within modern experimental cinema.",
      hint: "Yönetmenlerin modern deneysel sinemada zamansal bozulma mekanizmalarını ele alan çığır açan monografiler yayımladığını belirten cümle.",
    },
    {
      id: "lscr-c2-44",
      speakText:
        "Historical materialism conceptualizes societal evolution as an inevitable outcome of economic structural friction.",
      hint: "Tarihsel materyalizmin toplumsal evrimi ekonomik yapısal sürtünmenin kaçınılmaz bir sonucu olarak kavramsallaştırdığını belirten cümle.",
    },
    {
      id: "lscr-c2-45",
      speakText:
        "Political theorists critiqued sovereign border enforcement mechanisms invoking the legal paradigm of the state of exception.",
      hint: "Politik teorisyenlerin istisnai hal yasal paradigmasını çağrıştırarak egemen sınır uygulama mekanizmalarını eleştirdiğini anlatan cümle.",
    },
    {
      id: "lscr-c2-46",
      speakText:
        "Feminist linguists mapped out the discursive mechanisms embedding gender bias within grammatical syntax.",
      hint: "Feminist dilbilimcilerin toplumsal cinsiyet önyargısını dilbilgisi sözdizimine yerleştiren söylemsel mekanizmaları haritalandırdığını belirten cümle.",
    },
    {
      id: "lscr-c2-47",
      speakText:
        "Data scientists engineered diagnostic benchmarks challenging semantic extrapolation boundaries in large foundational models.",
      hint: "Veri bilimcilerinin büyük temel modellerdeki anlamsal dışlama sınırlarını zorlayan tanısal kıyaslamalar tasarladığını belirten cümle.",
    },
    {
      id: "lscr-c2-48",
      speakText:
        "Urban sociologists eloquently diagnosed how the commercialization of civic commons erodes community solidarity.",
      hint: "Kentsel sosyologların kent ortak alanlarının ticarileştirilmesinin toplumsal dayanışmayı nasıl erittiğini etkileyici bir dille teşhis ettiğini belirten cümle.",
    },
    {
      id: "lscr-c2-49",
      speakText:
        "Historical sociological frameworks interpret civilizational progress through shifts in predominant material synthesis modes.",
      hint: "Tarihsel sosyolojik çerçevelerin uygarlık ilerlemesini baskın maddi sentez biçimlerindeki değişimler aracılığıyla yorumladığını belirten cümle.",
    },
    {
      id: "lscr-c2-50",
      speakText:
        "Scholars collaborated to publish an uncompromising intellectual proclamation addressing advanced contemporary complexities.",
      hint: "Akademisyenlerin gelişmiş çağdaş karmaşıklıkları ele alan tavizsiz bir entelektüel bildiri yayımlamak için işbirliği yaptığını anlatan cümle.",
    },
  ],
});
