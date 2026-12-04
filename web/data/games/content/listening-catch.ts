import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { buildMcByLevel, type GameMcFn } from "@/data/games/content/shared";

type ListenMcExtras = {
  hint?: string;
  speakText?: string;
  explanation?: string;
};

function listenMc(
  mc: GameMcFn,
  id: string,
  options: readonly string[],
  correctIndex: number,
  extras?: ListenMcExtras,
): MultipleChoiceExercise {
  return mc(id, "", options, correctIndex, extras);
}

export const listeningCatchByLevel = buildMcByLevel({
  A1: (mc) => [
    listenMc(mc, "lcw-a1-1", ["El", "Ev", "Kitap", "Su"], 2, {
      speakText: "book",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(
      mc,
      "lcw-a1-2",
      ["Merhaba", "Hoşça kal", "Teşekkürler", "Lütfen"],
      0,
      { speakText: "hello", hint: "Tek kelime; 5 harfli." },
    ),
    listenMc(mc, "lcw-a1-3", ["Köpek", "Kuş", "Balık", "Kedi"], 3, {
      speakText: "cat",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-4", ["Kedi", "Köpek", "Fare", "At"], 1, {
      speakText: "dog",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-5", ["Armut", "Muz", "Elma", "Üzüm"], 2, {
      speakText: "apple",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a1-6", ["Süt", "Çay", "Kahve", "Su"], 3, {
      speakText: "water",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a1-7", ["Okul", "Ev", "Hastane", "Market"], 0, {
      speakText: "school",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a1-8", ["Su", "Süt", "Meyve suyu", "Ayran"], 1, {
      speakText: "milk",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-a1-9", ["Otobüs", "Tren", "Araba", "Bisiklet"], 2, {
      speakText: "car",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-10", ["Ofis", "Dükkan", "Banka", "Ev"], 3, {
      speakText: "house",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a1-11", ["Masa", "Sandalye", "Yatak", "Dolap"], 0, {
      speakText: "table",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a1-12", ["Silgi", "Kalem", "Defter", "Kitap"], 1, {
      speakText: "pen",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-13", ["Mavi", "Yeşil", "Kırmızı", "Sarı"], 2, {
      speakText: "red",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-14", ["Kırmızı", "Siyah", "Beyaz", "Mavi"], 3, {
      speakText: "blue",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-a1-15", ["Güneş", "Ay", "Yıldız", "Bulut"], 0, {
      speakText: "sun",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-16", ["Güneş", "Ay", "Yıldız", "Dünya"], 1, {
      speakText: "moon",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-a1-17", ["Baba", "Kardeş", "Anne", "Büyükanne"], 2, {
      speakText: "mother",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a1-18", ["Anne", "Amca", "Dayı", "Baba"], 3, {
      speakText: "father",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a1-19", ["Top", "Bebek", "Araba", "Kutu"], 0, {
      speakText: "ball",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-a1-20", ["Pencere", "Kapı", "Duvar", "Çatı"], 1, {
      speakText: "door",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-a1-21", ["Kapı", "Duvar", "Pencere", "Zemin"], 2, {
      speakText: "window",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(
      mc,
      "lcw-a1-22",
      ["Telefon", "Televizyon", "Radyo", "Bilgisayar"],
      3,
      { speakText: "computer", hint: "Tek kelime; 8 harfli." },
    ),
    listenMc(mc, "lcw-a1-23", ["Telefon", "Bilgisayar", "Tablet", "Saat"], 0, {
      speakText: "phone",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a1-24", ["Cüzdan", "Çanta", "Kutu", "Zarf"], 1, {
      speakText: "bag",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a1-25", ["Takvim", "Telefon", "Saat", "Lamba"], 2, {
      speakText: "clock",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(
      mc,
      "lcs-a1-1",
      ["Hoşça kal.", "Teşekkürler.", "Lütfen.", "Merhaba."],
      3,
      {
        speakText: "Hello.",
        hint: "Karşıdakine hal hatır sorulan yaygın bir selamlama cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-2",
      [
        "Ben iyiyim, teşekkürler.",
        "Benim adım Ali.",
        "Bu kitap yeni.",
        "Yağmur yağıyor.",
      ],
      0,
      {
        speakText: "I'm fine, thank you.",
        hint: "Nasıl olduğunu belirten temel bir yanıt cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-3",
      ["Nasılsın?", "Adın ne?", "Nerelisin?", "Kaç yaşındasın?"],
      1,
      {
        speakText: "What is your name?",
        hint: "Birinin adını öğrenmek için sorulan soru cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-4",
      [
        "Benim adım Nisa.",
        "Benim adım Sahin.",
        "Benim adım Omer.",
        "Benim adım Vildan.",
      ],
      2,
      {
        speakText: "My name is Omer.",
        hint: "Kendi adının Ömer olduğunu söyleyen tanışma cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-5",
      [
        "Bugün hava yağmurlu değil, aksine çok güzel.",
        "Bugün hava oldukça soğuk ve kapalı.",
        "Bugün hava rüzgarlı ve fırtınalı geçiyor.",
        "Bugün hava çok güzel.",
      ],
      3,
      {
        speakText: "The weather is very nice today.",
        hint: "Bugünkü hava durumunun çok güzel olduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-6",
      ["Bu bir elma.", "Bu bir muz.", "Bu bir portakal.", "Bu bir kitap."],
      0,
      {
        speakText: "This is an apple.",
        hint: "Elma meyvesini işaret ederek yapılan tanım cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-7",
      [
        "Köpek evde uyuyor.",
        "Köpek bahçede koşuyor.",
        "Köpek karada yürüyor.",
        "Köpek havada uçmuyor.",
      ],
      1,
      {
        speakText: "The dog is running in the garden.",
        hint: "Köpeğin bahçe içerisindeki hareketini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-8",
      ["Günün hangi vakti?", "Hangi gün?", "Saat kaç?", "Hangi aydayız?"],
      2,
      {
        speakText: "What time is it?",
        hint: "Saatin kaç olduğunu öğrenmek için sorulan soru.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-9",
      [
        "Çay içmek istemiyorum.",
        "Kahve içmeyi tercih etmem.",
        "Süt içmeyi sevmem.",
        "Su içmek istiyorum.",
      ],
      3,
      {
        speakText: "I want to drink water.",
        hint: "Su içme isteğini belirten temel bir ihtiyaç cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-10",
      [
        "Bu benim evim.",
        "Bu benim okulum değil.",
        "Bu başka bir araba.",
        "Bu benim masam değil.",
      ],
      0,
      {
        speakText: "This is my house.",
        hint: "Kendi evini gösteren veya tanıtan sahiplik cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-11",
      [
        "Nisa eve dönüyor.",
        "Nisa okula gidiyor.",
        "Nisa parkta oynamıyor.",
        "Nisa kitap okuyor.",
      ],
      1,
      {
        speakText: "Nisa goes to school.",
        hint: "Nisa'nın okula gidiş rutinini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-12",
      [
        "Sahin yemek yiyor.",
        "Sahin uyuyor.",
        "Sahin kahve yapıyor.",
        "Sahin kahve yapmıyor.",
      ],
      2,
      {
        speakText: "Sahin makes coffee.",
        hint: "Şahin'in kahve hazırladığını ifade eden eylem cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-13",
      [
        "Vildan müzik dinliyor.",
        "Vildan televizyon izlemiyor.",
        "Vildan uyuyor.",
        "Vildan kitap okuyor.",
      ],
      3,
      {
        speakText: "Vildan is reading a book.",
        hint: "Vildan'ın kitap okuma eylemini sürdürdüğünü belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-14",
      [
        "Omer futbol oynuyor.",
        "Omer basketbol oynuyor.",
        "Omer tenis oynamıyor.",
        "Omer yüzüyor.",
      ],
      0,
      {
        speakText: "Omer is playing football.",
        hint: "Ömer'in futbol oynadığını anlatan spor cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-15",
      [
        "Kedi masada oturuyor.",
        "Köpek evde uyuyor.",
        "Kedi yerde koşmuyor.",
        "Kedi dışarıda miyavluyor.",
      ],
      1,
      {
        speakText: "The cat is sleeping on the sofa.",
        hint: "Kedinin koltuk üstündeki dinlenme halini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-16",
      [
        "Bu mavi bir araba değil.",
        "Bu siyah bir araba.",
        "Bu kırmızı bir araba.",
        "Bu beyaz bir araba.",
      ],
      2,
      {
        speakText: "This is a red car.",
        hint: "Kırmızı renkli bir arabayı tanıtan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-17",
      [
        "Babam gazete okuyor.",
        "Kardeşim uyuyor.",
        "Annem mutfakta değil.",
        "Annem yemek pişiriyor.",
      ],
      3,
      {
        speakText: "My mother is cooking dinner.",
        hint: "Annenin akşam yemeği hazırladığını belirten aile cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-18",
      [
        "Kalem masanın üzerinde.",
        "Kalem kutunun içinde.",
        "Kalem sandalyenin altında değil.",
        "Kalem çantada.",
      ],
      0,
      {
        speakText: "The pen is on the table.",
        hint: "Kalemin masa üzerindeki konumunu anlatan yer bildiren cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-19",
      [
        "Lütfen buraya gel.",
        "Teşekkür ederim, iyiyim.",
        "Görüşürüz.",
        "Günaydın.",
      ],
      1,
      {
        speakText: "Thank you very much.",
        hint: "Derin bir minnettarlık ve teşekkür ifade eden kalıp.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-20",
      [
        "Bugün salı.",
        "Bugün çarşamba değil.",
        "Bugün pazartesi.",
        "Bugün cuma.",
      ],
      2,
      {
        speakText: "Today is Monday.",
        hint: "Haftanın ilk günü olan pazartesiyi belirten zaman cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-21",
      [
        "Türkçe öğreniyorum.",
        "Matematik çalışmıyorum.",
        "Müzik dinlemiyorum.",
        "İngilizce öğreniyorum.",
      ],
      3,
      {
        speakText: "I am learning English.",
        hint: "İngilizce öğrenme sürecinde olduğunu belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-22",
      [
        "Pencereyi açar mısın?",
        "Kapıyı kapatır mısın?",
        "Işığı kapat.",
        "Kitabı alma.",
      ],
      0,
      {
        speakText: "Open the window, please.",
        hint: "Pencerenin açılmasını kibarca rica eden emir cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-23",
      [
        "Benim bir köpeğim var.",
        "Benim iki kedim var.",
        "Hiç kedim yok.",
        "Benim kuşum var.",
      ],
      1,
      {
        speakText: "I have two cats.",
        hint: "İki adet kedisi olduğunu belirten sahiplik cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-24",
      [
        "Omer yavaş yürüyor.",
        "Omer hiç koşmaz.",
        "Omer çok hızlı koşuyor.",
        "Omer bisiklete biniyor.",
      ],
      2,
      {
        speakText: "Omer runs very fast.",
        hint: "Ömer'in çok hızlı koşabildiğini belirten nitelik cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a1-25",
      [
        "Nisa çiçekleri sevmiyor.",
        "Nisa elmaları tercih eder.",
        "Nisa kitap okuyor.",
        "Nisa çiçekleri çok seviyor.",
      ],
      3,
      {
        speakText: "Nisa loves flowers very much.",
        hint: "Nisa'nın çiçeklere olan sevgisini anlatan cümle.",
      },
    ),
  ],
  A2: (mc) => [
    listenMc(mc, "lcw-a2-1", ["Yarın", "Bugün", "Dün", "Şimdi"], 2, {
      speakText: "yesterday",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(
      mc,
      "lcw-a2-2",
      ["Dün", "Geçen hafta", "Gelecek yıl", "Yarın"],
      3,
      { speakText: "tomorrow", hint: "Tek kelime; 8 harfli." },
    ),
    listenMc(mc, "lcw-a2-3", ["Seyahat", "Tatil", "İş", "Okul"], 0, {
      speakText: "journey",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(
      mc,
      "lcw-a2-4",
      ["Mevsim", "Hava durumu", "İklim", "Sıcaklık"],
      1,
      { speakText: "weather", hint: "Tek kelime; 7 harfli." },
    ),
    listenMc(mc, "lcw-a2-5", ["Banyo", "Salon", "Mutfak", "Yatak odası"], 2, {
      speakText: "kitchen",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-a2-6", ["Eczane", "Doktor", "Hemşire", "Hastaneye"], 3, {
      speakText: "hospital",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-a2-7", ["Havaalanı", "İstasyon", "Liman", "Durak"], 0, {
      speakText: "airport",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-a2-8", ["Durak", "İstasyon", "Terminal", "Gar"], 1, {
      speakText: "station",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-a2-9", ["Pasaport", "Para", "Bilet", "Kimlik"], 2, {
      speakText: "ticket",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a2-10", ["Bilet", "Vize", "Çanta", "Pasaport"], 3, {
      speakText: "passport",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-a2-11", ["Lokanta", "Kafe", "Fırın", "Market"], 0, {
      speakText: "restaurant",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(mc, "lcw-a2-12", ["Mağaza", "Market", "Bakkal", "Manav"], 1, {
      speakText: "market",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a2-13", ["Ayakkabı", "Şapka", "Giysi", "Çanta"], 2, {
      speakText: "clothes",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-a2-14", ["Çorap", "Bot", "Terlik", "Ayakkabı"], 3, {
      speakText: "shoes",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a2-15", ["Para", "Kredi kartı", "Çek", "Fatura"], 0, {
      speakText: "money",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a2-16", ["Çanta", "Cüzdan", "Cep", "Kutu"], 1, {
      speakText: "wallet",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a2-17", ["Kilit", "Kapı", "Anahtar", "Pencere"], 2, {
      speakText: "key",
      hint: "Tek kelime; 3 harfli.",
    }),
    listenMc(mc, "lcw-a2-18", ["Paket", "E-posta", "Mesaj", "Mektup"], 3, {
      speakText: "letter",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a2-19", ["Resim", "Fotoğraf", "Ayna", "Tablo"], 0, {
      speakText: "picture",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-a2-20", ["Köy", "Şehir", "Kasaba", "Ülke"], 1, {
      speakText: "city",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-a2-21", ["Şehir", "Kasaba", "Köye", "Dağ"], 2, {
      speakText: "village",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-a2-22", ["Tepe", "Vadi", "Ova", "Dağ"], 3, {
      speakText: "mountain",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-a2-23", ["Nehir", "Göl", "Deniz", "Okyanus"], 0, {
      speakText: "river",
      hint: "Tek kelime; 5 harfli.",
    }),
    listenMc(mc, "lcw-a2-24", ["Park", "Orman", "Bahçe", "Çayırlık"], 1, {
      speakText: "forest",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-a2-25", ["Yol", "Cadde", "Köprü", "Sokak"], 2, {
      speakText: "bridge",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(
      mc,
      "lcs-a2-1",
      [
        "Dün sinemadaydık, bugün gitmeyeceğiz.",
        "Film iptal edildiği için evde kalacağız.",
        "Sinemaya gitmekten vazgeçtik.",
        "Yarın sinemaya gideceğiz.",
      ],
      3,
      {
        speakText: "We are going to the cinema tomorrow.",
        hint: "Yarın sinemaya gideceklerini belirten plan cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-2",
      [
        "Geçen hafta tatile gittik.",
        "Gelecek hafta tatile gideceğiz, şimdiden hazırlandık.",
        "Bu yıl tatil yapmayacağız.",
        "Tatil planımız iptal oldu.",
      ],
      0,
      {
        speakText: "We went on holiday last week.",
        hint: "Geçen hafta tatile gittiklerini anlatan geçmiş zaman cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-3",
      [
        "Hava güneşli olduğu için şemsiyeye gerek yok.",
        "Hava yağmurlu olduğu için şemsiye aldım.",
        "Hava kapalıydı ama yağmur yağmadı.",
        "Şemsiyemi evde unuttum.",
      ],
      1,
      {
        speakText: "I took an umbrella because it was raining.",
        hint: "Yağmur yağdığı için şemsiye aldığını açıklayan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-4",
      [
        "Omer yeni bir araba almayı planlıyor.",
        "Omer araba almaktan vazgeçti.",
        "Omer geçen yıl yeni bir araba satın aldı.",
        "Omer eski arabasını tamir ettirdi.",
      ],
      2,
      {
        speakText: "Omer bought a new car last year.",
        hint: "Ömer'in geçen yıl yeni bir araba aldığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-5",
      [
        "Nisa kahvesini içtikten sonra uyumaya gider.",
        "Nisa sabahları yürüyüş yapmayı sevmez.",
        "Nisa hiç kahve içmez.",
        "Nisa her sabah kahveden önce yürüyüş yapar.",
      ],
      3,
      {
        speakText: "Nisa takes a walk every morning before coffee.",
        hint: "Nisa'nın kahveden önce sabah yürüyüşü yaptığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-6",
      [
        "Sahin bu akşam arkadaşlarıyla buluşacak.",
        "Sahin evde yalnız oturmayı tercih ediyor.",
        "Sahin arkadaşlarıyla buluşmaktan vazgeçti.",
        "Sahin şehir dışında olacak.",
      ],
      0,
      {
        speakText: "Sahin is going to meet his friends tonight.",
        hint: "Şahin'in bu akşam arkadaşlarıyla buluşma planını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-7",
      [
        "Vildan Fransa'ya gitmek istemiyor.",
        "Vildan İspanya'ya seyahat etmek istiyor.",
        "Vildan tatilini evde geçirecek.",
        "Vildan seyahat planını iptal etti.",
      ],
      1,
      {
        speakText: "Vildan wants to travel to Spain.",
        hint: "Vildan'ın İspanya'ya seyahat etme arzusunu belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-8",
      [
        "Bugün sinemada harika bir film izledik.",
        "Film çok sıkıcıydı ve yarım bıraktık.",
        "Dün akşam harika bir film izledik.",
        "Hiç film izleme fırsatımız olmadı.",
      ],
      2,
      {
        speakText: "We watched a great movie last night.",
        hint: "Dün gece harika bir film izlediklerini anlatan geçmiş zaman cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-9",
      [
        "Kalemi masadan alır mısın?",
        "Anahtarı kaybettim, bulamıyorum.",
        "Kapıyı kilitler misin?",
        "Bana anahtarı verir misin?",
      ],
      3,
      {
        speakText: "Could you give me the key, please?",
        hint: "Anahtarın kendisine verilmesini rica eden kibar bir soru.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-10",
      [
        "Bu gömlek bana çok büyük.",
        "Bu gömlek tam üzerime göre oldu.",
        "Bu gömlek oldukça dar geldi.",
        "Gömleğin bedeni küçük.",
      ],
      0,
      {
        speakText: "This shirt is too big for me.",
        hint: "Gömleğin kendisine çok büyük geldiğini belirten giysi cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-11",
      [
        "Bugün çok geç uyandım.",
        "Yarın erken kalkmam gerekiyor.",
        "Sabah erken kalkmayı sevmem.",
        "Alarmı kurmayı unuttum.",
      ],
      1,
      {
        speakText: "I need to wake up early tomorrow.",
        hint: "Yarın erken uyanması gerektiğini belirten zorunluluk cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-12",
      [
        "Ne pişireceğimizi düşünelim.",
        "Bugün evde yemek yiyelim.",
        "Hangi restoranda yemek yemek istersin?",
        "Hiç aç değilim.",
      ],
      2,
      {
        speakText: "Which restaurant would you like to eat at?",
        hint: "Hangi restoranda yemek yemek istediğini soran cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-13",
      [
        "Omer erken saatte uykuya daldı.",
        "Omer ders çalışmayı bıraktı.",
        "Omer bütün gece uyumadı.",
        "Omer dün gece geç saatlere kadar ders çalıştı.",
      ],
      3,
      {
        speakText: "Omer studied late into the night yesterday.",
        hint: "Ömer'in dün gece geç saatlere kadar ders çalıştığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-14",
      [
        "Nisa marketten biraz meyve aldı.",
        "Nisa markete gitmekten vazgeçti.",
        "Nisa meyve yerine çikolata aldı.",
        "Marketin kapalı olduğunu gördü.",
      ],
      0,
      {
        speakText: "Nisa bought some fruit from the market.",
        hint: "Nisa'nın marketten biraz meyve satın aldığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-15",
      [
        "Sahin uzun süredir aynı dili çalışıyor.",
        "Sahin geçen ay yeni bir dil öğrenmeye başladı.",
        "Sahin dil öğrenmeyi bıraktı.",
        "Sahin kursa yazılmadı.",
      ],
      1,
      {
        speakText: "Sahin started learning a new language last month.",
        hint: "Şahin'in geçen ay yeni bir dil öğrenmeye başladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-16",
      [
        "Vildan kedisini evde güvenle uyutuyor.",
        "Kedi hemen eve geri döndü.",
        "Vildan'ın kedisi bahçede kayboldu.",
        "Vildan'ın hiç kedisi olmadı.",
      ],
      2,
      {
        speakText: "Vildan's cat got lost in the garden.",
        hint: "Vildan'ın kedisinin bahçede kaybolduğunu belirten olay cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-17",
      [
        "Evde oturup dinlendik.",
        "Sahilde yürüyüş yaptık.",
        "Otele gidip konakladık.",
        "Geçen hafta sonu dağda kamp yaptık.",
      ],
      3,
      {
        speakText: "We camped in the mountains last weekend.",
        hint: "Geçen hafta sonu dağda kamp yaptıklarını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-18",
      [
        "Hava soğuk olduğu için paltomu giydim.",
        "Hava çok sıcak olduğu için ince giyindim.",
        "Hava yağmurluydu ama palto giymedim.",
        "Paltomu evde unuttum.",
      ],
      0,
      {
        speakText: "I wore my coat because it was cold.",
        hint: "Hava soğuk olduğu için paltosunu giydiğini açıklayan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-19",
      [
        "Omer trene yetiştiği için çok mutluydu.",
        "Omer tren saatini kaçırdığı için üzgündü.",
        "Omer seyahat etmekten vazgeçti.",
        "Omer başka bir araç buldu.",
      ],
      1,
      {
        speakText: "Omer was sad because he missed the train.",
        hint: "Ömer'in treni kaçırdığı için üzgün olduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-20",
      [
        "Nisa hafta sonunu evde yalnız geçirecek.",
        "Nisa arkadaşlarıyla buluşmayı iptal etti.",
        "Nisa bu hafta sonu arkadaşlarıyla buluşacak.",
        "Nisa şehir dışında olacak.",
      ],
      2,
      {
        speakText: "Nisa is meeting her friends this weekend.",
        hint: "Nisa'nın bu hafta sonu arkadaşlarıyla buluşacağını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-21",
      [
        "Sahin eski evinde oturmaya devam ediyor.",
        "Sahin taşınma kararından vazgeçti.",
        "Sahin evini satışa çıkardı.",
        "Sahin yeni evine geçen ay taşındı.",
      ],
      3,
      {
        speakText: "Sahin moved to his new house last month.",
        hint: "Şahin'in geçen ay yeni evine taşındığını anlatan geçmiş zaman cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-22",
      [
        "Vildan İtalyanca kursuna yazılmayı düşünüyor.",
        "Vildan çok iyi İtalyanca konuşuyor.",
        "Vildan kursa gitmekten vazgeçti.",
        "Vildan başka bir dil öğreniyor.",
      ],
      0,
      {
        speakText: "Vildan is thinking of taking an Italian course.",
        hint: "Vildan'ın İtalyanca kursu almayı düşündüğünü belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-23",
      [
        "Yolculuğumuz oldukça sakin ve akıcıydı.",
        "Dün öğleden sonra yoğun bir trafik vardı.",
        "Trafik kuralları değiştirildi.",
        "Yollar tamamen trafiğe kapalıydı.",
      ],
      1,
      {
        speakText: "There was heavy traffic yesterday afternoon.",
        hint: "Dün öğleden sonra yoğun trafik olduğunu belirten durum cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-24",
      [
        "Bu kitabı sana asla vermeyeceğim.",
        "Kitabı henüz okumaya başlamadım.",
        "Bu kitabı okuduktan sonra bana verir misin?",
        "Kitabı çoktan iade ettim.",
      ],
      2,
      {
        speakText: "Could you give me this book after you read it?",
        hint: "Okuduktan sonra kitabın verilmesini rica eden kibar bir soru.",
      },
    ),
    listenMc(
      mc,
      "lcs-a2-25",
      [
        "Omer kahvesini sade ve şekersiz içer.",
        "Omer kahve yerine çay tercih eder.",
        "Omer hiç kahve içmez.",
        "Omer kahvesini şekerli içer.",
      ],
      3,
      {
        speakText: "Omer drinks his coffee with sugar.",
        hint: "Ömer'in kahvesini şekerli içtiğini belirten alışkanlık cümlesi.",
      },
    ),
  ],
  B1: (mc) => [
    listenMc(mc, "lcw-b1-1", ["Rapor", "Ofis", "Tatil", "Toplantı"], 3, {
      speakText: "meeting",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-2", ["Rapor", "Sunum", "Dosya", "Belge"], 0, {
      speakText: "report",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-b1-3", ["Bilgi", "Deneyim", "Beceri", "Eğitim"], 1, {
      speakText: "experience",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(mc, "lcw-b1-4", ["Sonuç", "Hedef", "Başarı", "Plan"], 2, {
      speakText: "success",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-5", ["Seçim", "Fikir", "Öneri", "Karar"], 3, {
      speakText: "decision",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-b1-6", ["Çözüm", "Problem", "Soru", "Cevap"], 0, {
      speakText: "solution",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-b1-7", ["Sorun", "Problem", "Hata", "Eksik"], 1, {
      speakText: "problem",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-8", ["Hedef", "Sonuç", "Amaç", "Neden"], 2, {
      speakText: "purpose",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-9", ["Dezavantaj", "Fayda", "Zarar", "Avantaj"], 3, {
      speakText: "advantage",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-b1-10", ["Fırsat", "Tehdit", "Risk", "Şans"], 0, {
      speakText: "opportunity",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b1-11", ["Doğa", "Çevre", "Dünya", "Evren"], 1, {
      speakText: "environment",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b1-12", ["Halk", "Kitle", "Toplum", "Grup"], 2, {
      speakText: "society",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-13", ["Devlet", "Yasa", "Politika", "Hükümet"], 3, {
      speakText: "government",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(mc, "lcw-b1-14", ["Ekonomi", "Bütçe", "Para", "Piyasa"], 0, {
      speakText: "economy",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-15", ["Öğretim", "Eğitim", "Okul", "Kurs"], 1, {
      speakText: "education",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-b1-16", ["Hastalık", "Tedavi", "Sağlık", "İlaç"], 2, {
      speakText: "health",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(
      mc,
      "lcw-b1-17",
      ["Bilişim", "Yazılım", "Donanım", "Teknoloji"],
      3,
      { speakText: "technology", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(mc, "lcw-b1-18", ["İletişim", "Bağlantı", "Medya", "Haber"], 0, {
      speakText: "communication",
      hint: "Tek kelime; 13 harfli.",
    }),
    listenMc(mc, "lcw-b1-19", ["Sanat", "Kültür", "Gelenek", "Tarih"], 1, {
      speakText: "culture",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-20", ["İlerleme", "Değişim", "Gelişme", "Büyüme"], 2, {
      speakText: "development",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b1-21", ["Beceri", "Kapasite", "Güç", "Yetenek"], 3, {
      speakText: "ability",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-b1-22", ["Sorumluluk", "Görev", "Yetki", "Hak"], 0, {
      speakText: "responsibility",
      hint: "Tek kelime; 14 harfli.",
    }),
    listenMc(mc, "lcw-b1-23", ["Bağ", "İlişki", "Bağlantı", "İletişim"], 1, {
      speakText: "relationship",
      hint: "Tek kelime; 12 harfli.",
    }),
    listenMc(mc, "lcw-b1-24", ["Destek", "Yardım", "Katkı", "Pay"], 2, {
      speakText: "contribution",
      hint: "Tek kelime; 12 harfli.",
    }),
    listenMc(mc, "lcw-b1-25", ["Proje", "Plan", "Yatırım", "Girişim"], 3, {
      speakText: "initiative",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(
      mc,
      "lcs-b1-1",
      [
        "Toplantı beş dakika ötelenirse haber verir misin?",
        "Toplantı zamanında başlayacak, kimse gecikmesin.",
        "Toplantının iptal edildiğini duyur.",
        "Toplantı süresini uzatmayalım.",
      ],
      0,
      {
        speakText:
          "Could you let me know if the meeting is delayed by five minutes?",
        hint: "Toplantı beş dakika ertelenirse haber verilmesini rica eden cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-2",
      [
        "Kimse yeterince çalışmadığı için proje aksadı.",
        "Projeyi zamanında bitirmek için ekip olarak çok çalıştık.",
        "Proje bütçe yetersizliğinden durduruldu.",
        "Ekip üyeleri anlaşamadığı için dağıldı.",
      ],
      1,
      {
        speakText: "We worked hard as a team to finish the project on time.",
        hint: "Projeyi zamanında bitirmek için ekipçe çok çalıştıklarını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-3",
      [
        "Hava şartları ne olursa olsun uçuşlar iptal edilmeyecek.",
        "Uçuşlar olumsuz havadan dolayı tamamen durduruldu.",
        "Hava koşulları kötüleşirse uçuşu iptal edebilirler.",
        "Meteoroloji herhangi bir uyarı yapmadı.",
      ],
      2,
      {
        speakText:
          "They might cancel the flight if weather conditions get worse.",
        hint: "Hava koşulları kötüleşirse uçuşu iptal edebileceklerini belirten ihtimal cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-4",
      [
        "Omer mezun olur olmaz farklı bir sektöre yöneldi.",
        "Omer yazılım stajını tamamlayamadı.",
        "Omer başka bir şirkette staj yapmaya devam ediyor.",
        "Omer geçen yılki stajından sonra yazılım mühendisi olarak çalışmaya başladı.",
      ],
      3,
      {
        speakText:
          "Omer started working as a software engineer after his internship last year.",
        hint: "Ömer'in geçen yılki stajından sonra yazılım mühendisi olarak çalışmaya başladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-5",
      [
        "Nisa kariyerine İstanbul'da devam etmeye karar verdi.",
        "Nisa kariyerine başka bir ülkede devam etme kararı aldı.",
        "Nisa iş tekliflerini geri çevirdi.",
        "Nisa kariyerine ara vermeyi seçti.",
      ],
      0,
      {
        speakText: "Nisa decided to continue her career in Istanbul.",
        hint: "Nisa'nın kariyerine İstanbul'da devam etme kararı aldığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-6",
      [
        "Sahin mevcut pozisyonundan memnun olduğu için mülakata girmek istemedi.",
        "Sahin şirketteki yeni pozisyonu için dün mülakata girdi.",
        "Sahin'in mülakatı ileri bir tarihe ertelendi.",
        "Sahin mülakatta başarısız oldu.",
      ],
      1,
      {
        speakText:
          "Sahin had an interview for the new position at the company yesterday.",
        hint: "Şahin'in dün şirketteki yeni pozisyon için mülakata girdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-7",
      [
        "Vildan son kitabında sadece evrensel temalara yer verdi.",
        "Vildan yerel öğeleri kullanmaktan kaçındı.",
        "Vildan son romanında yerel kültürel öğeleri başarıyla harmanlamış.",
        "Kitaptaki kültürel öğeler eleştirilere neden oldu.",
      ],
      2,
      {
        speakText:
          "Vildan successfully blended local cultural elements in her latest novel.",
        hint: "Vildan'ın son romanında yerel kültürel öğeleri başarıyla harmanladığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-8",
      [
        "Geç çıkarsak kesinlikle trafikte kalacağız.",
        "Trafikten kaçmak için farklı bir yol denedik.",
        "Trafik yoğunluğu planlarımızı bozdu.",
        "Eğer erken çıkarsak trafikte kalmayız.",
      ],
      3,
      {
        speakText: "If we leave early, we won't get stuck in traffic.",
        hint: "Erken çıkarlarsa trafikte kalmayacaklarını belirten koşul cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-9",
      [
        "Şirketimiz bu çeyrekte hedeflerini fazlasıyla aştı.",
        "Şirket bu çeyrekte hedeflerinin gerisinde kaldı.",
        "Satışlar geçen yılla aynı seviyede kaldı.",
        "Yönetim hedefleri düşürmek zorunda kaldı.",
      ],
      0,
      {
        speakText: "Our company exceeded its targets this quarter.",
        hint: "Şirketlerinin bu çeyrekteki hedefleri aştığını belirten iş cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-10",
      [
        "Sadece dil bilgisi kuralı ezberlemek akıcı konuşmayı sağlar.",
        "Yabancı bir dilde akıcı konuşmak düzenli pratik gerektirir.",
        "Pratik yapmadan da akıcı konuşabilirsiniz.",
        "Dil öğrenmek sadece teorik bir süreçtir.",
      ],
      1,
      {
        speakText:
          "Speaking a foreign language fluently requires regular practice.",
        hint: "Yabancı bir dilde akıcı konuşmanın düzenli pratik gerektirdiğini savunan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-11",
      [
        "Gelecek haftaki sunum henüz planlanmadı.",
        "Sunumun tarihi değiştirildi.",
        "Gelecek hafta yapılacak sunum için hazırlıklara başladık.",
        "Hazırlıklar başka bir ekibe devredildi.",
      ],
      2,
      {
        speakText: "We started preparations for the presentation next week.",
        hint: "Gelecek haftaki sunum için hazırlıklara başladıklarını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-12",
      [
        "Herhangi bir yardıma ihtiyacım yok, kendi başıma hallederim.",
        "Yardım istemek sizin için sorun yaratabilir.",
        "Bu konuda kimseye yardım edemem.",
        "Eğer yardıma ihtiyacın olursa bana çekinmeden söyleyebilirsin.",
      ],
      3,
      {
        speakText: "If you need any help, feel free to let me know.",
        hint: "Yardıma ihtiyaç duyulması halinde çekinmeden haber verilmesini söyleyen kibar cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-13",
      [
        "Omer geçen hafta sonu düzenlenen maratonu başarıyla tamamladı.",
        "Omer sakatlandığı için maratonu yarıda bıraktı.",
        "Omer maratona katılmaktan son anda vazgeçti.",
        "Omer yarışta dereceye giremedi.",
      ],
      0,
      {
        speakText:
          "Omer successfully completed the marathon held last weekend.",
        hint: "Ömer'in geçen hafta sonu düzenlenen maratonu başarıyla tamamladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-14",
      [
        "Nisa evini kendi zevkine göre kendisi boyadı.",
        "Nisa yeni evini dekore etmek için iç mimarla anlaştı.",
        "Nisa mimar yardımı almaktan kaçındı.",
        "Dekorasyon işleri ertelendi.",
      ],
      1,
      {
        speakText: "Nisa hired an interior designer to decorate her new home.",
        hint: "Nisa'nın yeni evini dekore etmek için iç mimarla anlaştığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-15",
      [
        "Sahin ürünü mağazadan bizzat satın aldı.",
        "Sahin siparişini iptal etti.",
        "Sahin internet üzerinden sipariş ettiği ürünün kargosunu bekliyor.",
        "Kargo adrese ulaştı ve teslim edildi.",
      ],
      2,
      {
        speakText:
          "Sahin is waiting for the delivery of the product he ordered online.",
        hint: "Şahin'in internetten sipariş ettiği ürünün teslimatını beklediğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-16",
      [
        "Vildan barınaklara maddi bağış yapmayı tercih ediyor.",
        "Vildan hayvan barınağında çalışmayı bıraktı.",
        "Barınaktaki hayvanların bakımı başkasına verildi.",
        "Vildan hafta sonları barınaktaki hayvanlara gönüllü olarak yardım ediyor.",
      ],
      3,
      {
        speakText:
          "Vildan voluntarily helps animals at the shelter on weekends.",
        hint: "Vildan'ın hafta sonları barınaktaki hayvanlara gönüllü olarak yardım ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-17",
      [
        "Şirket çalışanlarına esnek çalışma saatleri sunmaya karar verdi.",
        "Şirket mesai saatlerini katı bir şekilde sabitledi.",
        "Esnek çalışma modeli tamamen kaldırıldı.",
        "Çalışanlar esnek saatlerden memnun kalmadı.",
      ],
      0,
      {
        speakText:
          "The company decided to offer flexible working hours to its employees.",
        hint: "Şirketin çalışanlarına esnek çalışma saatleri sunma kararı aldığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-18",
      [
        "Raporu bitirmek için önümüzde uzun bir süre var.",
        "Bu raporu yarına kadar tamamlamamız gerekiyor.",
        "Raporun teslim tarihi bir ay uzatıldı.",
        "Yarına kadar raporun yetişmesi imkansız.",
      ],
      1,
      {
        speakText: "We need to complete this report by tomorrow.",
        hint: "Bu raporun yarına kadar tamamlanması gerekliliğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-19",
      [
        "Omer programlama öğrenmek için kitap okuyor.",
        "Omer yazılım kursundan yeterli verim alamadı.",
        "Omer yeni yazılım dilini öğrenmek için online kursa katıldı.",
        "Omer kendi kendine kod yazmayı öğrendi.",
      ],
      2,
      {
        speakText:
          "Omer joined an online course to learn a new programming language.",
        hint: "Ömer'in yeni bir programlama dili öğrenmek için online kursa katıldığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-20",
      [
        "Nisa pasaportunu yenilemek için kuruma gitti.",
        "Nisa vize başvurusunu geri çekti.",
        "Nisa'nın seyahat belgesi onaylanmadı.",
        "Nisa İspanyolca seyahat belgesi için başvuru yaptı.",
      ],
      3,
      {
        speakText: "Nisa applied for her Spanish travel document.",
        hint: "Nisa'nın İspanya seyahat belgesi için başvuru yaptığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-21",
      [
        "Sahin tasarruf yapmak için dışarıda yemek yemeyi azalttı.",
        "Sahin bütçesini artırmak için ek iş arıyor.",
        "Sahin dışarıda yemek yemekten vazgeçmiyor.",
        "Sahin lüks harcamalarını artırdı.",
      ],
      0,
      {
        speakText: "Sahin reduced eating out to save money.",
        hint: "Şahin'in tasarruf yapmak için dışarıda yemek yemeyi azalttığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-22",
      [
        "Vildan sergi açma teklifini reddetti.",
        "Vildan fotoğrafçılık kulübünün düzenlediği sergiye katıldı.",
        "Sergi başka bir sanatçının katılımıyla yapıldı.",
        "Vildan sergiyi organize eden kişiydi.",
      ],
      1,
      {
        speakText:
          "Vildan joined the exhibition organized by the photography club.",
        hint: "Vildan'ın fotoğrafçılık kulübünün düzenlediği sergiye katıldığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-23",
      [
        "Hava kötü olduğu için kesinlikle piknik yapamayacağız.",
        "Piknik planı başka bir güne ertelendi.",
        "Hava koşulları elverirse yarın pikniğe gideceğiz.",
        "Piknik yerine kapalı bir mekana gideceğiz.",
      ],
      2,
      {
        speakText:
          "If weather conditions permit, we will go on a picnic tomorrow.",
        hint: "Hava koşulları elverirse yarın pikniğe gideceklerini belirten koşul cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-24",
      [
        "Salon çok büyük olduğu için herkes rahatça oturdu.",
        "Ayakta kalmamak için sandalyeleri kendimiz taşıdık.",
        "Toplantı oturma düzeni olmaksızın ayakta yapıldı.",
        "Toplantı salonunda yeterli sandalye bulunmadığı için ayakta kaldık.",
      ],
      3,
      {
        speakText:
          "We had to stand because there weren't enough chairs in the meeting room.",
        hint: "Toplantı salonunda yeterli sandalye olmadığı için ayakta kaldıklarını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b1-25",
      [
        "Omer bu yıl tatilde Karadeniz'i keşfetmeyi planlıyor.",
        "Omer bu yıl tatilini Akdeniz sahilinde geçirecek.",
        "Omer Karadeniz turunu iptal etti.",
        "Omer tatil için dağ evi kiraladı.",
      ],
      0,
      {
        speakText:
          "Omer plans to explore the Black Sea region on his vacation this year.",
        hint: "Ömer'in bu yılki tatilinde Karadeniz bölgesini keşfetmeyi planladığını anlatan cümle.",
      },
    ),
  ],
  B2: (mc) => [
    listenMc(mc, "lcw-b2-1", ["Sonuç", "Varsayım", "Kanıt", "Öneri"], 2, {
      speakText: "evidence",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-b2-2", ["Teori", "Hipotez", "Gerçek", "Varsayım"], 3, {
      speakText: "assumption",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(mc, "lcw-b2-3", ["Sonuç", "Etki", "Neticem", "Çıktı"], 0, {
      speakText: "consequence",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b2-4", ["Görüş", "Bakış açısı", "Fikir", "Yorum"], 1, {
      speakText: "perspective",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b2-5", ["Seçenek", "Şık", "Alternatif", "Yol"], 2, {
      speakText: "alternative",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b2-6", ["Tavır", "Yöntem", "Sistem", "Yaklaşım"], 3, {
      speakText: "approach",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-b2-7", ["Kriter", "Ölçüt", "Kural", "Şart"], 0, {
      speakText: "criterion",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-b2-8", ["Unsur", "Faktör", "Etken", "Parça"], 1, {
      speakText: "factor",
      hint: "Tek kelime; 6 harfli.",
    }),
    listenMc(mc, "lcw-b2-9", ["Köken", "Çeşme", "Kaynak", "Pınar"], 2, {
      speakText: "resource",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-b2-10", ["Taktik", "Plan", "Yöntem", "Strateji"], 3, {
      speakText: "strategy",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-b2-11", ["Hedef", "Amaç", "Nihai nokta", "Varış"], 0, {
      speakText: "objective",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-b2-12", ["Kural", "İlke", "Temel", "Yasa"], 1, {
      speakText: "principle",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(
      mc,
      "lcw-b2-13",
      ["Taktik", "Strateji", "Politika", "Yönetim"],
      2,
      { speakText: "policy", hint: "Tek kelime; 6 harfli." },
    ),
    listenMc(mc, "lcw-b2-14", ["İnceleme", "Araştırma", "Test", "Analiz"], 3, {
      speakText: "analysis",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(
      mc,
      "lcw-b2-15",
      ["Değerlendirme", "Ölçme", "Tahmin", "Kontrol"],
      0,
      { speakText: "evaluation", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(mc, "lcw-b2-16", ["Açıklama", "Yorum", "Anlam", "Çeviri"], 1, {
      speakText: "interpretation",
      hint: "Tek kelime; 14 harfli.",
    }),
    listenMc(mc, "lcw-b2-17", ["Üye", "Ortak", "Katılımcı", "Temsilci"], 2, {
      speakText: "participant",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b2-18", ["Elçi", "Memur", "Vekil", "Temsilci"], 3, {
      speakText: "representative",
      hint: "Tek kelime; 14 harfli.",
    }),
    listenMc(mc, "lcw-b2-19", ["Topluluk", "Dernek", "Kurum", "Birlik"], 0, {
      speakText: "community",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-b2-20", ["Kuruluş", "Kurum", "Dernek", "Ajans"], 1, {
      speakText: "institution",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-b2-21", ["İfade", "Beyan", "Açıklama", "Nutuk"], 2, {
      speakText: "statement",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-b2-22", ["Münazara", "Kavga", "Görüşme", "Tartışma"], 3, {
      speakText: "controversy",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(
      mc,
      "lcw-b2-23",
      ["Çeşitlilik", "Farklılık", "Çokluk", "Zenginlik"],
      0,
      { speakText: "diversity", hint: "Tek kelime; 9 harfli." },
    ),
    listenMc(
      mc,
      "lcw-b2-24",
      ["Kesinlik", "Güvenilirlik", "Doğruluk", "Sağlamlık"],
      1,
      { speakText: "reliability", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(
      mc,
      "lcw-b2-25",
      ["Kalıcılık", "Devamlılık", "Sürdürülebilirlik", "Sağlamlık"],
      2,
      { speakText: "sustainability", hint: "Tek kelime; 14 harfli." },
    ),
    listenMc(
      mc,
      "lcs-b2-1",
      [
        "Raporu kontrol etmeden doğrudan üst yönetime göndereceğim.",
        "Raporun incelenmesi başka bir uzmana bırakıldı.",
        "Rapor hatalarla dolu olduğu için reddedildi.",
        "Raporu göndermeden önce son bir kez gözden geçiririm.",
      ],
      3,
      {
        speakText:
          "I'll give the report one final proofread before sending it.",
        hint: "Raporu göndermeden önce son bir kez gözden geçireceğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-2",
      [
        "Pazardaki dalgalanmalar nedeniyle şirket stratejisini tamamen değiştirdi.",
        "Şirket, piyasa istikrarlı olduğu için stratejisini korudu.",
        "Şirket yönetimi strateji değiştirmekte gecikti.",
        "Piyasa koşulları operasyonları hiçbir şekilde etkilemedi.",
      ],
      0,
      {
        speakText:
          "Due to market fluctuations, the company changed its strategy completely.",
        hint: "Pazardaki dalgalanmalar nedeniyle şirketin stratejisini tamamen değiştirdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-3",
      [
        "Yönetim kurulu bütçe teklifini kesin bir dille reddetti.",
        "Eğer bütçeyi onaylarlarsa çalışmalar hız kazanacak.",
        "Bütçe onaylanmadı ancak projeler askıya alınmadı.",
        "Finansal kurul kararı ileri bir tarihe erteledi.",
      ],
      1,
      {
        speakText: "If they approve the budget, the work will gain momentum.",
        hint: "Bütçe onaylanırsa çalışmaların hız kazanacağını belirten koşul cümlesi.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-4",
      [
        "Omer büyük ölçekli mimari projelerde başarısız oldu.",
        "Proje yönetimindeki hatalar Omer'e yüklendi.",
        "Omer, karmaşık mimari projeleri yönetme konusundaki uzmanlığını kanıtladı.",
        "Omer bu alanda yeterli deneyime sahip olmadığını belirtti.",
      ],
      2,
      {
        speakText:
          "Omer proved his expertise in managing complex architectural projects.",
        hint: "Ömer'in karmaşık mimari projeleri yönetmedeki uzmanlığını kanıtladığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-5",
      [
        "Nisa araştırma verilerini yönetime aktarmakta zorlandı.",
        "Yönetim ekibi sunulan verileri tamamen geçersiz saydı.",
        "Nisa sunum sorumluluğunu başka birine devretti.",
        "Nisa, pazar araştırması bulgularını üst yönetime ikna edici bir şekilde sundu.",
      ],
      3,
      {
        speakText:
          "Nisa presented the market research findings persuasively to senior management.",
        hint: "Nisa'nın pazar araştırması bulgularını üst yönetime ikna edici şekilde sunduğunu anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-6",
      [
        "Sahin, tedarik zinciri kesintilerini önlemek için alternatif rotalar belirledi.",
        "Sahin tedarik zincirindeki aksaklıkları önlemede yetersiz kaldı.",
        "Şirket kriz anında herhangi bir tedbir almadı.",
        "Alternatif rotalar maliyeti artırdığı için reddedildi.",
      ],
      0,
      {
        speakText:
          "Sahin identified alternative routes to prevent supply chain disruptions.",
        hint: "Şahin'in tedarik zinciri kesintilerini önlemek için alternatif rotalar belirlediğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-7",
      [
        "Vildan makalesinde çevre ekonomisine yüzeysel bir bakış açısı sundu.",
        "Vildan, akademik makalesinde sürdürülebilir kalkınma modellerini derinlemesine inceledi.",
        "Akademik kurul Vildan'ın tezini yetersiz buldu.",
        "Çalışmada yalnızca endüstriyel modellere odaklanıldı.",
      ],
      1,
      {
        speakText:
          "Vildan thoroughly examined sustainable development models in her academic paper.",
        hint: "Vildan'ın akademik makalesinde sürdürülebilir kalkınma modellerini derinlemesine incelediğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-8",
      [
        "Uluslararası standartlara uymak büyük şirketler için isteğe bağlıdır.",
        "Standartlara uymamak şirketlere herhangi bir dezavantaj yaratmaz.",
        "Uluslararası standartlara uyum sağlamak firmalar için hayati önem taşımaktadır.",
        "Piyasa kuralları ulusal düzeyde esnetilebilir.",
      ],
      2,
      {
        speakText:
          "Complying with international standards is of vital importance for companies.",
        hint: "Uluslararası standartlara uyum sağlamanın şirketler için hayati önem taşıdığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-9",
      [
        "Geçmişteki hataları tamamen unutmak büyümenin anahtarıdır.",
        "Hatalar başarıya giden yolda hiçbir anlam ifade etmez.",
        "Uzun vadeli başarı şansa dayalıdır.",
        "Geçmişteki hatalardan ders çıkarmak gelecekteki başarıların temelini oluşturur.",
      ],
      3,
      {
        speakText:
          "Learning from past mistakes forms the basis of future successes.",
        hint: "Geçmişteki hatalardan ders çıkarmanın gelecekteki başarıların temelini oluşturduğunu savunan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-10",
      [
        "Teknolojik gelişmeler geleneksel iş modellerini hızla dönüştürüyor.",
        "Geleneksel iş modelleri dijital değişimlere karşı tamamen dirençlidir.",
        "Şirketler dijitalleşme sürecinden kaçınmaktadır.",
        "Piyasada analog süreçler hâlâ baskın durumdadır.",
      ],
      0,
      {
        speakText:
          "Technological advancements are rapidly transforming traditional business models.",
        hint: "Teknolojik gelişmelerin geleneksel iş modellerini hızla dönüştürdüğünü belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-11",
      [
        "Omer pazarlama departmanında eski iş akışlarının korunmasını savundu.",
        "Omer, pazarlama departmanının performansını artırmak için yeni metotlar önerdi.",
        "Yönetim kurulu Omer'in sunduğu tüm teklifleri geri çevirdi.",
        "Departmanın verimliliği önerilere rağmen azaldı.",
      ],
      1,
      {
        speakText:
          "Omer proposed new methods to improve the performance of the marketing department.",
        hint: "Ömer'in pazarlama departmanının performansını artırmak için yeni metotlar önerdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-12",
      [
        "Nisa uluslararası zirveye yalnızca izleyici olarak katıldı.",
        "Ekonomi konulu panel son anda iptal edildi.",
        "Nisa, küresel ekonomi politikaları üzerine düzenlenen panele konuşmacı olarak katıldı.",
        "Nisa resmi daveti reddettiğini açıkladı.",
      ],
      2,
      {
        speakText:
          "Nisa participated as a speaker in the panel organized on global economic policies.",
        hint: "Nisa'nın küresel ekonomi politikaları üzerine düzenlenen panele konuşmacı olarak katıldığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-13",
      [
        "Şirket geniş çaplı savunmalara rağmen büyük bir veri sızıntısı yaşadı.",
        "Sistem açıkları kapatılmadığı için sızma gerçekleştirildi.",
        "BT departmanı saldırı ihtimalini önceden fark edemedi.",
        "Sahin, veri güvenliği protokollerini güncelleyerek olası siber saldırıları engelledi.",
      ],
      3,
      {
        speakText:
          "Sahin prevented potential cyber attacks by updating data security protocols.",
        hint: "Şahin'in veri güvenliği protokollerini güncelleyerek olası siber saldırıları engellediğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-14",
      [
        "Vildan, sanat tarihindeki dönüşümleri ele alan kapsamlı bir sergi küratörlüğü yaptı.",
        "Vildan belediye sanat sergisinin küratörlüğünü yapmayı reddetti.",
        "Tarihsel sergi tema eksikliği nedeniyle eleştirildi.",
        "Sergide yalnızca avangart heykellere yer verildi.",
      ],
      0,
      {
        speakText:
          "Vildan curated a comprehensive exhibition addressing transformations in art history.",
        hint: "Vildan'ın sanat tarihindeki dönüşümleri ele alan kapsamlı bir serginin küratörlüğünü yaptığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-15",
      [
        "Kurumsal yapı değişikliği tüm ortaklar tarafından sessizce onaylandı.",
        "Şirketin aldığı bu radikal karar hissedarlar arasında uzun tartışmalara yol açtı.",
        "Yönetim kurulu kararı hissedarlara haber vermeden uyguladı.",
        "Hissedarlar şirketin aldığı karara tamamen kayıtsız kaldı.",
      ],
      1,
      {
        speakText:
          "This radical decision made by the company led to long discussions among shareholders.",
        hint: "Şirketin aldığı bu radikal kararın hissedarlar arasında uzun tartışmalara yol açtığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-16",
      [
        "Tüketicilerin harcama alışkanlıkları enflasyondan hiçbir şekilde etkilenmez.",
        "Artan fiyatlar lüks tüketim talebini beklenmedik biçimde artırdı.",
        "Yüksek enflasyon oranları tüketici harcama alışkanlıklarını doğrudan etkiliyor.",
        "Enflasyon şoklarına rağmen perakende piyasası anında dengelendi.",
      ],
      2,
      {
        speakText:
          "High inflation rates directly affect consumer spending habits.",
        hint: "Yüksek enflasyon oranlarının tüketici harcama alışkanlıklarını doğrudan etkilediğini belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-17",
      [
        "Omer finansal takiplerde manuel hesap tablolarını korumakta ısrar etti.",
        "Yönetim kurulu veri analitiği yazılımı alma planından vazgeçti.",
        "Otomasyon araçlarının ardından genel verimlilikte düşüş görüldü.",
        "Omer, yapay zeka destekli analiz araçlarını şirket süreçlerine entegre etti.",
      ],
      3,
      {
        speakText:
          "Omer integrated AI-powered analytics tools into company processes.",
        hint: "Ömer'in yapay zeka destekli analiz araçlarını şirket süreçlerine entegre ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-18",
      [
        "Nisa, çokuluslu bir projeyi koordine ederken karşılaştığı kültürel engelleri aştı.",
        "Nisa kişisel anlaşmazlıklar yüzünden insani yardım projesinden ayrıldı.",
        "Dil bariyerleri nedeniyle ortaklık tamamen bozuldu.",
        "Küresel genişleme stratejisinde yerel kültüre hiç dikkat edilmedi.",
      ],
      0,
      {
        speakText:
          "Nisa overcame cultural barriers while coordinating a multinational project.",
        hint: "Nisa'nın çokuluslu bir projeyi koordine ederken kültürel engelleri aştığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-19",
      [
        "Sahin bilanço ve finansal metrikleri anlamakta oldukça zorlandı.",
        "Sahin, karmaşık finansal tabloları analiz ederek yatırım fırsatlarını öngördü.",
        "Analiz ekibi geç kaldığı için karlı fırsatlar kaçırıldı.",
        "Sahin öngörülerinde nicel veriler yerine sezgilerini kullandı.",
      ],
      1,
      {
        speakText:
          "Sahin anticipated investment opportunities by analyzing complex financial statements.",
        hint: "Şahin'in karmaşık finansal tabloları analiz ederek yatırım fırsatlarını öngördüğünü belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-20",
      [
        "Yenileme projesi tarihi anıtın temel öğelerine ciddi zararlar verdi.",
        "Yeniden yapım aşamasında orijinal ahşaplar tamamen betonla değiştirildi.",
        "Vildan, mimari restorasyon sürecinde tarihi dokuyu korumaya özen gösterdi.",
        "Restorasyon sürecinde mimari özgünlüğüne yeterince önem verilmedi.",
      ],
      2,
      {
        speakText:
          "Vildan took care to preserve the historical texture during the architectural restoration process.",
        hint: "Vildan'ın mimari restorasyon sürecinde tarihi dokuyu korumaya özen gösterdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-21",
      [
        "Operasyonel detayları gizlemek müşteri bağlılığını artırmanın en iyi yoludur.",
        "Tedarik zinciri verileri paylaşıldığında tüketici güveni anında sarsılır.",
        "Günümüz müşterileri kurumsal etik kriterlerini tamamen göz ardı eder.",
        "Kurumsal iletişim stratejilerinin şeffaf olması marka sadakatini artırır.",
      ],
      3,
      {
        speakText:
          "Transparent corporate communication strategies increase brand loyalty.",
        hint: "Kurumsal iletişim stratejilerinin şeffaf olmasının marka sadakatini artırdığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-22",
      [
        "Omer, operasyonel maliyetleri düşürmek adına yeni bir tedarikçi ağı kurdu.",
        "Tedarikçi değiştikten sonra şirketin hammadde masrafları ciddi oranda arttı.",
        "Omer yüksek fiyatlara rağmen eski tedarikçilerle sözleşme yeniledi.",
        "Satın alma müzakereleri kalıcı bir çıkmaza saplandı.",
      ],
      0,
      {
        speakText:
          "Omer established a new supplier network in order to reduce operational costs.",
        hint: "Ömer'in operasyonel maliyetleri düşürmek adına yeni bir tedarikçi ağı kurduğunu anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-23",
      [
        "Şirket yönetimi krizler ortaya çıkana kadar olası senaryoları görmezden geldi.",
        "Nisa, risk yönetimi çerçevesi altında olası kriz senaryolarını önceden test etti.",
        "Mevcut risk planlarında beklenmedik tedarik şoklarına yer verilmemişti.",
        "Nisa kriz simülasyon çalışmalarını vakit kaybı olarak nitelendirdi.",
      ],
      1,
      {
        speakText:
          "Nisa tested potential crisis scenarios in advance within the framework of risk management.",
        hint: "Nisa'nın risk yönetimi çerçevesinde olası kriz senaryolarını önceden test ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-24",
      [
        "Yazılım departmanı katı ve ardışık klasik modellemeye sıkıca bağlı kaldı.",
        "Yeni iş akışlarına geçildikten sonra özellik teslim süreleri uzadı.",
        "Sahin, yazılım geliştirme döngüsünü hızlandırmak için çevik metodolojileri benimsedi.",
        "Sahin modern mühendislik çerçevelerini reddedip eski kodlara döndü.",
      ],
      2,
      {
        speakText:
          "Sahin adopted agile methodologies to accelerate the software development lifecycle.",
        hint: "Şahin'in yazılım geliştirme döngüsünü hızlandırmak için çevik metodolojileri benimsediğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-b2-25",
      [
        "Vildan yasama meclislerinde çok taraflı çevre anlaşmalarına açıkça karşı çıktı.",
        "Dünya hükümetleri iklim zirvelerindeki ekoloji paktlarını sürekli ihmal etti.",
        "Vildan koruma anlaşmalarının gelişmekte olan ekonomilere engel olduğunu savundu.",
        "Vildan, biyoçeşitliliğin korunması yönündeki uluslararası antlaşmaları savundu.",
      ],
      3,
      {
        speakText:
          "Vildan defended international treaties regarding the preservation of biodiversity.",
        hint: "Vildan'ın biyoçeşitliliğin korunması yönündeki uluslararası antlaşmaları savunduğunu belirten cümle.",
      },
    ),
  ],
  C1: (mc) => [
    listenMc(mc, "lcw-c1-1", ["Uygulama", "Strateji", "Veri", "Kapsam"], 0, {
      speakText: "implementation",
      hint: "Tek kelime; 14 harfli.",
    }),
    listenMc(mc, "lcw-c1-2", ["Boyut", "Kapsam", "Sınır", "Alan"], 1, {
      speakText: "dimension",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-c1-3", ["Taslak", "Yapı", "Çerçeve", "Sistem"], 2, {
      speakText: "framework",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-c1-4", ["Düzenek", "Sistem", "Yöntem", "Mekanizma"], 3, {
      speakText: "mechanism",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-c1-5", ["Altyapı", "Temel", "Yapı", "Sistem"], 0, {
      speakText: "infrastructure",
      hint: "Tek kelime; 14 harfli.",
    }),
    listenMc(mc, "lcw-c1-6", ["Model", "Paradigma", "Örnek", "Sistem"], 1, {
      speakText: "paradigm",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c1-7",
      ["Yöntembilim", "Sistem", "Metodoloji", "Süreç"],
      2,
      { speakText: "methodology", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(mc, "lcw-c1-8", ["Sınırlama", "Engel", "Kural", "Kısıtlama"], 3, {
      speakText: "constraint",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(mc, "lcw-c1-9", ["Önyargı", "Taraf", "Eğilim", "Açı"], 0, {
      speakText: "bias",
      hint: "Tek kelime; 4 harfli.",
    }),
    listenMc(mc, "lcw-c1-10", ["İlişki", "Korelasyon", "Bağlantı", "Oran"], 1, {
      speakText: "correlation",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-c1-11", ["Sonuç", "Yorum", "Çıkarım", "Özet"], 2, {
      speakText: "inference",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-c1-12", ["Olası", "Gerekli", "Kesin", "Muhtemel"], 3, {
      speakText: "ambiguity",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c1-13",
      ["Karakteristik", "Özellik", "Nitelik", "Huy"],
      0,
      { speakText: "characteristic", hint: "Tek kelime; 14 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c1-14",
      ["Bağlılık", "Tutarlılık", "Sağlamlık", "Birlik"],
      1,
      { speakText: "consistency", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(mc, "lcw-c1-15", ["Büyüklük", "Anlam", "Önem", "Değer"], 2, {
      speakText: "significance",
      hint: "Tek kelime; 12 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c1-16",
      ["Kabiliyet", "Beceri", "Uzmanlık", "Yeterlilik"],
      3,
      { speakText: "competence", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(mc, "lcw-c1-17", ["Muafiyet", "İstisna", "Ayrıcalık", "Hak"], 0, {
      speakText: "exemption",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(mc, "lcw-c1-18", ["Uygulama", "Yürürlük", "İcra", "Yasa"], 1, {
      speakText: "enforcement",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(mc, "lcw-c1-19", ["Yasa", "Kural", "Mevzuat", "Düzenleme"], 2, {
      speakText: "legislation",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c1-20",
      ["Kırtasiye", "Yönetim", "Sistem", "Bürokrasi"],
      3,
      { speakText: "bureaucracy", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(mc, "lcw-c1-21", ["Yetersizlik", "Eksiklik", "Açık", "Hata"], 0, {
      speakText: "deficiency",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c1-22",
      ["Düğüm", "Karmaşıklık", "Zorluk", "Karışıklık"],
      1,
      { speakText: "complexity", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c1-23",
      ["Uyum", "Yumuşaklık", "Esneklik", "Kolaylık"],
      2,
      { speakText: "flexibility", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c1-24",
      ["Detay", "Bütünlük", "Genişlik", "Kapsamlılık"],
      3,
      { speakText: "comprehensiveness", hint: "Tek kelime; 17 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c1-25",
      ["Özerklik", "Bağımsızlık", "Özgürlük", "Yetki"],
      0,
      { speakText: "autonomy", hint: "Tek kelime; 8 harfli." },
    ),
    listenMc(
      mc,
      "lcs-c1-1",
      [
        "Öneri tamamen reddedildiği için üzerinde çalışmıyoruz.",
        "Öneriyi desteklerdim, ancak uygulama için daha fazla veriye ihtiyacımız var.",
        "Elimizdeki mevcut veriler sistemi kurmak için fazlasıyla yeterli.",
        "Yürütme komitesi taslağı hiçbir değişikliğe gitmeden onayladı.",
      ],
      1,
      {
        speakText:
          "I'd back the proposal, but we need more data before rolling it out.",
        hint: "Öneriyi destekleyebileceğini ancak uygulama öncesi daha fazla veriye ihtiyaç duyulduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-2",
      [
        "Yönetim ekibi uzun vadeli sağlık yerine kısa vadeli karlılığa odaklandı.",
        "Kuruluşun geleceği planlamak adına tutarlı bir yöntemi bulunmuyor.",
        "Kurumun benimsediği stratejik çerçeve, uzun vadeli sürdürülebilirliği garanti etmeyi amaçlıyor.",
        "Kurul toplantısında çevresel sürdürülebilirlik hedefleri tamamen iptal edildi.",
      ],
      2,
      {
        speakText:
          "The strategic framework adopted by the institution aims to guarantee long-term sustainability.",
        hint: "Kurumun benimsediği stratejik çerçevenin uzun vadeli sürdürülebilirliği garanti etmeyi amaçladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-3",
      [
        "Yenilikçi projeler bürokratik engellere takılmadan hızlıca onay alıyor.",
        "Tüm departmanlardaki kırtasiye işleri ve yasaklar tamamen ortadan kaldırıldı.",
        "Yönetim, teslim sürelerini kısaltmak için idari süreçleri sadeleştirdi.",
        "Mevcut bürokratik engeller, yenilikçi projelerin hayata geçirilmesini geciktiriyor.",
      ],
      3,
      {
        speakText:
          "Existing bureaucratic hurdles delay the implementation of innovative projects.",
        hint: "Mevcut bürokratik engellerin yenilikçi projelerin hayata geçirilmesini geciktirdiğini belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-4",
      [
        "Omer, veri setindeki tutarsızlıkları gidermek için kapsamlı bir metodoloji geliştirdi.",
        "Omer veritabanındaki bariz tutarsızlıklara karşı tamamen duyarsız kaldı.",
        "Tespit edilen istatistiksel sapmalar rastgele ölçüm hatalarına bağlandı.",
        "Omer veri temizleme görevini denetimsiz stajyerlere devretti.",
      ],
      0,
      {
        speakText:
          "Omer developed a comprehensive methodology to resolve inconsistencies in the dataset.",
        hint: "Ömer'in veri setindeki tutarsızlıkları gidermek için kapsamlı bir metodoloji geliştirdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-5",
      [
        "Nisa uluslararası ticaret ağlarındaki kritik sistemik açıkları göz ardı etti.",
        "Nisa, küresel tedarik zincirindeki kırılganlıkları derinlemesine analiz etti.",
        "Küresel tedarik ağları dışsal şoklara karşı tamamen kusursuz ve dirençlidir.",
        "Nisa'nın akademik araştırmaları yalnızca yerel pazarlarla sınırlı kaldı.",
      ],
      1,
      {
        speakText:
          "Nisa thoroughly analyzed the vulnerabilities within the global supply chain.",
        hint: "Nisa'nın küresel tedarik zincirindeki kırılganlıkları derinlemesine analiz ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-6",
      [
        "Sahin'in yaptığı deneysel yamalar sonrasında sistem performansı belirgin şekilde düştü.",
        "Optimizasyon sürecinde arka uç yazılım kodlarına hiç dokunulmadı.",
        "Sahin, karmaşık algoritmik modelleri optimize ederek sistem verimliliğini artırdı.",
        "Karmaşık hesaplama modelleri sürekli bellek sızıntılarına ve çökmelere yol açtı.",
      ],
      2,
      {
        speakText:
          "Sahin increased system efficiency by optimizing complex algorithmic models.",
        hint: "Şahin'in karmaşık algoritmik modelleri optimize ederek sistem verimliliğini artırdığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-7",
      [
        "Vildan geleneksel ve biçimsel sanat eleştirisi dogmalarını hiç sorgulamadı.",
        "Günümüz sanat kuramcıları Vildan'ın kuramsal yaklaşımına karşı çıktı.",
        "Vildan yayınlarında teorik soyutlamalardan kesinlikle kaçındı.",
        "Vildan, çağdaş sanat eleştirisinde hâkim olan indirgemeci paradigmaları sorguladı.",
      ],
      3,
      {
        speakText:
          "Vildan interrogated the reductionist paradigms dominating contemporary art criticism.",
        hint: "Vildan'ın çağdaş sanat eleştirisinde hâkim olan indirgemeci paradigmaları sorguladığını belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-8",
      [
        "Uluslararası hukukun bu alandaki yaptırım gücü ne yazık ki oldukça sınırlıdır.",
        "Uluslararası antlaşmalar ihlalde bulunan devletler üzerinde mutlak bir cezai yetkiye sahiptir.",
        "Hukuki çerçeveler olası sınır anlaşmazlıklarını tamamen ortadan kaldırır.",
        "Yaptırım protokolleri egemen devletler arasında kusursuz bir şekilde işler.",
      ],
      0,
      {
        speakText:
          "Unfortunately, the enforcement power of international law in this area is quite limited.",
        hint: "Uluslararası hukukun bu alandaki yaptırım gücünün ne yazık ki oldukça sınırlı olduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-9",
      [
        "Piyasadaki ufak döngüsel dalgalanmalara rağmen ekonomik göstergeler tamamen sabitti.",
        "Ekonomik göstergelerdeki bu ani sapma, yapısal bir dönüşümün habercisi olabilir.",
        "Makroekonomik eğilimler sadece geçici mevsimsel stok değişimlerine işaret ediyor.",
        "Finansal analistler bu istatistiksel sapmayı önemsiz bir piyasa gürültüsü saydı.",
      ],
      1,
      {
        speakText:
          "This sudden deviation in economic indicators may herald a structural transformation.",
        hint: "Ekonomik göstergelerdeki bu ani sapmanın yapısal bir dönüşümün habercisi olabileceğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-10",
      [
        "Araştırma bulgularının bilişsel önyargılardan tamamen arınmış olduğu kanıtlandı.",
        "Yürütülen ampirik çalışmadaki metodolojik kusurlar sistemli biçimde gizlendi.",
        "Araştırmacılar, elde ettikleri bulguların önyargılı olabileceğini açıkça belirttiler.",
        "Bağımsız hakemler test edilen tüm değişkenlerde mutlak bir nesnellik onayladı.",
      ],
      2,
      {
        speakText:
          "The researchers explicitly stated that their findings might be subject to bias.",
        hint: "Araştırmacıların elde ettikleri bulguların önyargılı olabileceğini açıkça belirttiklerini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-11",
      [
        "Kurumsal bağımsızlık yaratıcı düşünceyi ve standardizasyonu olumsuz etkiler.",
        "Bürokratik uyum uğruna kurumsal egemenlik bilinçli olarak feda edildi.",
        "Katı idari denetime rağmen departmanlarda yaratıcı çıktı artışı görüldü.",
        "Omer, kurumsal özerkliğin korunmasının yenilikçi fikirler için elzem olduğunu vurguladı.",
      ],
      3,
      {
        speakText:
          "Omer emphasized that preserving institutional autonomy is essential for innovative ideas.",
        hint: "Ömer'in kurumsal özerkliğin korunmasının yenilikçi fikirler için elzem olduğunu vurguladığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-12",
      [
        "Nisa, sosyolojik olguları incelerken metodolojik kısıtlamaları göz önünde bulundurdu.",
        "Nisa ampirik sosyolojik araştırmalarında yöntem sınırlamalarını tamamen göz ardı etti.",
        "Karmaşık sosyolojik olgular karıştırıcı etkenler hesaba katılmadan incelendi.",
        "Katı yöntemsel sınırlar Nisa'nın nitel saha gözlemlerini sekteye uğrattı.",
      ],
      0,
      {
        speakText:
          "Nisa took methodological constraints into account while examining sociological phenomena.",
        hint: "Nisa'nın sosyolojik olguları incelerken metodolojik kısıtlamaları göz önünde bulundurduğunu anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-13",
      [
        "Yazılım altyapısının üstel kullanıcı artışını hiçbir sorun yaşamadan kaldıracağı varsayıldı.",
        "Sahin, karmaşık yazılım altyapısının ölçeklenebilirliğini test etti.",
        "Üretim ortamına geçiş öncesinde ölçeklenebilirlik stres testleri yapılmadı.",
        "Simüle edilmiş en ufak trafik yükü altında temel mimari tamamen çöktü.",
      ],
      1,
      {
        speakText:
          "Sahin tested the scalability of the complex software infrastructure.",
        hint: "Şahin'in karmaşık yazılım altyapısının ölçeklenebilirliğini test ettiğini belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-14",
      [
        "Üniversite araştırmalarında katı akademik departman izolasyonu savunuldu.",
        "Disiplinler arası iş birliği anlamlı ve yayımlanabilir hiçbir içgörü üretemedi.",
        "Vildan, disiplinler arası çalışmanın akademik dünyadaki önemine dikkat çekti.",
        "Akademik kurumlar ortak çalışmaların pratik olmadığını savunarak reddetti.",
      ],
      2,
      {
        speakText:
          "Vildan drew attention to the importance of interdisciplinary work in the academic world.",
        hint: "Vildan'ın akademik dünyada disiplinler arası çalışmanın önemine dikkat çektiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-15",
      [
        "Mevcut yasal çerçeveler yeni kurulan girişimleri dev şirketlerden çok daha fazla korur.",
        "Yeni kurulan ticari işletmeler için regülasyon uyum maliyetleri yok denecek kadar azdır.",
        "Devletin anti-tröst politikaları start-up'ları her türlü sürtünmeden korur.",
        "Piyasadaki mevcut regülasyonlar, yeni kurulan şirketler için dezavantaj yaratabiliyor.",
      ],
      3,
      {
        speakText:
          "Current regulations in the market can create disadvantages for startups.",
        hint: "Piyasadaki mevcut regülasyonların yeni kurulan şirketler için dezavantaj yaratabileceğini belirten ifade.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-16",
      [
        "Omer, istatistiksel korelasyonların her zaman nedensellik anlamına gelmediğini hatırlattı.",
        "Gözlemlenen istatistiksel korelasyonlar her zaman doğrudan bir nedensellik kanıtıdır.",
        "Araştırmacılar tesadüfi istatistiksel uyumu kesin bir bilimsel kanıt olarak kabul etti.",
        "Finansal analistler öngörü modellemesinde korelasyon matrislerini dikkate almadı.",
      ],
      0,
      {
        speakText:
          "Omer reminded that statistical correlations do not always imply causality.",
        hint: "Ömer'in istatistiksel korelasyonların her zaman nedensellik anlamına gelmediğini hatırlattığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-17",
      [
        "Dilbilgisel yapıların işleyişi kültürel bağlamlardan tamamen bağımsızdır.",
        "Nisa, dilbilimsel yapılar ile kültürel kimlik arasındaki derin bağı gözler önüne serdi.",
        "Yerli dillerin yapısı ile kültür arasındaki ampirik bağ oldukça zayıftır.",
        "Kültürel kimlik, uzun vadeli dilsel evrim üzerinde hiçbir etki yaratmamıştır.",
      ],
      1,
      {
        speakText:
          "Nisa laid bare the deep connection between linguistic structures and cultural identity.",
        hint: "Nisa'nın dilbilimsel yapılar ile kültürel kimlik arasındaki derin bağı gözler önüne serdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-18",
      [
        "Sahin kurumsal güvenlik ihlalleri sonrasında sadece reaktif yama stratejilerine güvendi.",
        "Kurumsal sunucu ağında kritik siber güvenlik açıkları çözülmeden bırakıldı.",
        "Sahin, siber güvenlik açıklarını önlemek adına proaktif mekanizmalar geliştirdi.",
        "Simüle edilmiş sızma testlerinde proaktif savunma protokolleri başarısız oldu.",
      ],
      2,
      {
        speakText:
          "Sahin developed proactive mechanisms to prevent cybersecurity vulnerabilities.",
        hint: "Şahin'in siber güvenlik açıklarını önlemek adına proaktif mekanizmalar geliştirdiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-19",
      [
        "Vildan, sürükleyici etnografik saha çalışmalarını köhne bir araştırma yöntemi sayarak reddetti.",
        "Kültürel çalışmalar sırasında katılımcı gözlem yöntemi çok çelişkili veriler üretti.",
        "Araştırmacılar sahada yaşamak yerine nicel uzaktan anketleri tercih etti.",
        "Vildan, antropolojik saha araştırmalarında katılımcı gözlemin kritik rolünü savundu.",
      ],
      3,
      {
        speakText:
          "Vildan defended the critical role of participant observation in anthropological fieldwork.",
        hint: "Vildan'ın antropolojik saha araştırmalarında katılımcı gözlemin kritik rolünü savunduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-20",
      [
        "Küresel iklim krizinin finansal maliyetleri öngörülenin çok üzerinde olabilir.",
        "İklim değişikliğiyle mücadele harcamaları öngörülen bütçe sınırlarının altında kalacak.",
        "Finansal tahmin modelleri gelecekteki tüm çevresel sorumlulukları başarıyla hesapladı.",
        "Küresel ısınmanın ekonomik etkileri uzun vadede istatistiksel olarak önemsizdir.",
      ],
      0,
      {
        speakText:
          "The financial costs of the global climate crisis might far exceed projections.",
        hint: "Küresel iklim krizinin finansal maliyetlerinin öngörülenin çok üzerinde olabileceğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-21",
      [
        "Omer teknolojik determinizm akımını eleştirel bir süzgece sokmadan doğrudan onayladı.",
        "Omer, teknolojik determinizm eleştirilerini dikkate alarak yeni bir model önerdi.",
        "Omer'in sosyolojik modelinde teknolojik etkinin eleştirisine yer verilmedi.",
        "Önerilen çerçeve endüstriyel inovasyonun tarihsel arka planını tamamen görmezden geldi.",
      ],
      1,
      {
        speakText:
          "Omer proposed a new model taking criticisms of technological determinism into account.",
        hint: "Ömer'in teknolojik determinizm eleştirilerini dikkate alarak yeni bir model önerdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-22",
      [
        "Nisa bilimsel paradigma değişimlerini yalnızca doğrusal veri birikimine bağladı.",
        "Bilim felsefesinde tarihsel kırılmaların ve bağlamın önemsiz olduğu savunuldu.",
        "Nisa, sosyal epistemoloji bağlamında bilimsel bilgi üretim süreçlerini yeniden değerlendirdi.",
        "Bilimsel konsensüs süreçleri toplumsal dinamiklerden tamamen bağımsız kabul edildi.",
      ],
      2,
      {
        speakText:
          "Nisa re-evaluated the processes of scientific knowledge production in the context of social epistemology.",
        hint: "Nisa'nın sosyal epistemoloji bağlamında bilimsel bilgi üretim süreçlerini yeniden değerlendirdiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-23",
      [
        "Yoğun veri işleme görevleri sırasında küme güç tüketimi kontrolsüz şekilde fırladı.",
        "Sahin donanım tasarım şemalarında güç optimizasyonu parametrelerini dikkate almadı.",
        "Yüksek performanslı sistemler yeterli termal koruma olmaksızın çalıştırıldı.",
        "Sahin, yüksek performanslı bilgi işlem sistemlerinde enerji tasarrufu sağlayan mimariler tasarladı.",
      ],
      3,
      {
        speakText:
          "Sahin designed energy-saving architectures in high-performance computing systems.",
        hint: "Şahin'in yüksek performanslı bilgi işlem sistemlerinde enerji tasarrufu sağlayan mimariler tasarladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-24",
      [
        "Vildan, bellek politikaları ve kamusal anıtlar üzerine ufuk açıcı bir makale yayımladı.",
        "Vildan'ın yayımladığı monografi kamusal bellekteki politik boyutları tamamen göz ardı etti.",
        "Anıtlar ve toplumsal hafıza yüzeysel bir estetik bakış açısıyla incelendi.",
        "Kuramsal inceleme kamusal anma pratiklerine dair çok az fikir verdi.",
      ],
      0,
      {
        speakText:
          "Vildan published an eye-opening article on memory politics and public monuments.",
        hint: "Vildan'ın bellek politikaları ve kamusal anıtlar üzerine ufuk açıcı bir makale yayımladığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c1-25",
      [
        "Katı ve bürokratik yönetim kuralları kriz anlarında en yüksek istikrarı sağlar.",
        "Kurumsal yönetişim ilkelerindeki esneklik, kriz dönemlerinde adaptasyonu hızlandırabilir.",
        "Operasyonel esneklik kriz anlarında doğru karar almayı olumsuz etkiler.",
        "Piyasa şokları sırasında bürokratik atalet şirketler için faydalı oldu.",
      ],
      1,
      {
        speakText:
          "Flexibility in corporate governance principles can accelerate adaptation during times of crisis.",
        hint: "Kurumsal yönetişim ilkelerindeki esnekliğin kriz dönemlerinde adaptasyonu hızlandırabileceğini belirten ifade.",
      },
    ),
  ],
  C2: (mc) => [
    listenMc(mc, "lcw-c2-1", ["Mantık", "Güven", "İkna", "Etki"], 2, {
      speakText: "persuasion",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(mc, "lcw-c2-2", ["Seçim", "Onay", "Karar", "Oylama"], 3, {
      speakText: "consensus",
      hint: "Tek kelime; 9 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c2-3",
      ["Çelişki", "Zıtlık", "İhtilaf", "Uyuşmazlık"],
      0,
      { speakText: "contradiction", hint: "Tek kelime; 13 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-4",
      ["Belirsizlik", "Muğlaklık", "Çift anlama", "Karanlık"],
      1,
      { speakText: "equivocation", hint: "Tek kelime; 12 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-5",
      ["Temizlik", "Yok etme", "Tasfiye", "Ayıklama"],
      2,
      { speakText: "liquidation", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(mc, "lcw-c2-6", ["Genelleme", "Kavram", "Fikir", "Soyutlama"], 3, {
      speakText: "abstraction",
      hint: "Tek kelime; 11 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c2-7",
      ["Epistemoloji", "Bilgi kuramı", "Mantık", "Felsefe"],
      0,
      { speakText: "epistemology", hint: "Tek kelime; 12 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-8",
      ["Varlık bilimi", "Ontoloji", "Felsefe", "Metafizik"],
      1,
      { speakText: "ontology", hint: "Tek kelime; 8 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-9",
      ["Yorum bilimi", "Anlam", "Hermeneutik", "Çeviri"],
      2,
      { speakText: "hermeneutics", hint: "Tek kelime; 12 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-10",
      ["Olgubilim", "Gözlem", "Bilim", "Fenomenoloji"],
      3,
      { speakText: "phenomenology", hint: "Tek kelime; 13 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-11",
      ["Diyalektik", "Tartışma", "Zıtlık", "Mantık"],
      0,
      { speakText: "dialectics", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-12",
      ["Çelişki", "Paradoks", "Şaşırtmaca", "İmkansızlık"],
      1,
      { speakText: "paradox", hint: "Tek kelime; 7 harfli." },
    ),
    listenMc(mc, "lcw-c2-13", ["Özlü söz", "Atasözü", "Aforizma", "Deyim"], 2, {
      speakText: "aphorism",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(mc, "lcw-c2-14", ["Tartışma", "Münazara", "Kavga", "Polemik"], 3, {
      speakText: "polemic",
      hint: "Tek kelime; 7 harfli.",
    }),
    listenMc(mc, "lcw-c2-15", ["Hegemonya", "Üstünlük", "Liderlik", "Güç"], 0, {
      speakText: "hegemony",
      hint: "Tek kelime; 8 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c2-16",
      ["Yönetim", "Biyopolitika", "Politika", "Devlet"],
      1,
      { speakText: "biopolitics", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-17",
      ["Ölüm siyaseti", "Savaş", "Nekropolitik", "Şiddet"],
      2,
      { speakText: "necropolitics", hint: "Tek kelime; 14 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-18",
      ["Göstergebilim", "Dilbilim", "Anlam", "Semiyotik"],
      3,
      { speakText: "semiotics", hint: "Tek kelime; 9 harfli." },
    ),
    listenMc(mc, "lcw-c2-19", ["Simulakr", "Yansıma", "Kopya", "Görüntü"], 0, {
      speakText: "simulacrum",
      hint: "Tek kelime; 10 harfli.",
    }),
    listenMc(
      mc,
      "lcw-c2-20",
      ["Gerçeküstü", "Hipergerçeklik", "Hayal", "Düş"],
      1,
      { speakText: "hyperreality", hint: "Tek kelime; 12 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-21",
      ["Hayalet bilimi", "Geçmiş", "Hauntoloji", "Anı"],
      2,
      { speakText: "hauntology", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-22",
      ["Cehalet bilimi", "Bilgisizlik", "Unutuş", "Agnotoloji"],
      3,
      { speakText: "agnotology", hint: "Tek kelime; 10 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-23",
      ["Krononormativite", "Zaman normu", "Düzen", "Süreç"],
      0,
      { speakText: "chrononormativity", hint: "Tek kelime; 17 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-24",
      ["Yurt özlemi", "Solstalji", "Hüzün", "Hasret"],
      1,
      { speakText: "solastalgia", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(
      mc,
      "lcw-c2-25",
      ["Dev nesne", "Nesne", "Hipernesne", "Varlık"],
      2,
      { speakText: "hyperobject", hint: "Tek kelime; 11 harfli." },
    ),
    listenMc(
      mc,
      "lcs-c2-1",
      [
        "İddiayı kanıta ihtiyaç duymadan doğrudan onaylarız.",
        "Kanıtların akademik çalışmalarda hiçbir değeri yoktur.",
        "Konuşmacı savını somut verilerle desteklemiştir.",
        "Ne kadar ikna edici olursa olsun, kanıt yoksa iddiayı kabul etmeyiz.",
      ],
      3,
      {
        speakText:
          "However persuasive it sounds, we won't accept the claim without evidence.",
        hint: "Ne kadar ikna edici olursa olsun kanıt olmadan iddiayı kabul etmeyeceklerini belirten iddialı cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-2",
      [
        "Post-yapısalcı teoriler, mutlak hakikat anlatılarını kökten sarsmaktadır.",
        "Geleneksel metafizik yaklaşımlar mutlak hakikati savunmada başarılı olmuştur.",
        "Modern dil felsefecileri eleştirel teorileri tamamen dışlamıştır.",
        "Büyük tarihsel anlatılar günümüz düşünce dünyasında yeniden otorite kazandı.",
      ],
      0,
      {
        speakText:
          "Post-structuralist theories radically shake narratives of absolute truth.",
        hint: "Post-yapısalcı teorilerin mutlak hakikat anlatılarını kökten sarsıntılı hale getirdiğini savunan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-3",
      [
        "Ontolojik kabullerin epistemolojik araştırmanın kapsamı üzerinde hiçbir etkisi yoktur.",
        "Omer, ontolojik varsayımların epistemolojik çerçeveyi nasıl daralttığını ustalıkla örnekledi.",
        "Katı ontolojik dogmalara rağmen epistemolojik çerçeve sınırsızca genişledi.",
        "Omer ontolojik felsefeyi tamamen reddedip salt pragmatik ampirizme yöneldi.",
      ],
      1,
      {
        speakText:
          "Omer masterfully exemplified how ontological assumptions narrow the epistemological framework.",
        hint: "Ömer'in ontolojik varsayımların epistemolojik çerçeveyi nasıl daralttığını ustalıkla örneklediğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-4",
      [
        "Foucault'nun iktidar ve yönetimsellik üzerine kuramları Nisa'nın araştırmasına dahil edilmedi.",
        "Modern siyaset felsefesinde biropolitika kavramı statik ve işlevsiz kalmıştır.",
        "Nisa, biropolitika kavramını Foucault'nun perspektifinden çıkararak çağdaş formlarıyla ele aldı.",
        "Nisa egemen gücün biyolojik yönetimden tamamen bağımsız işlediğini iddia etti.",
      ],
      2,
      {
        speakText:
          "Nisa took the concept of biopolitics beyond Foucault's perspective and examined it in its contemporary forms.",
        hint: "Nisa'nın biropolitika kavramını Foucault'nun ötesine taşıyıp çağdaş formlarıyla incelediğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-5",
      [
        "Kuantum şifreleme algoritmaları çözülemez bilgi sızıntısı riskleri barındırmaktadır.",
        "Araştırmacılar kuantum entropi sınırlarına dair matematiksel kanıt elde edemedi.",
        "Sahin şifreleme sürecinde kesin kanıt yerine sezgisel yaklaşımlar tercih etti.",
        "Sahin, kuantum şifreleme algoritmalarındaki entropi sınırlarını matematiksel olarak kanıtladı.",
      ],
      3,
      {
        speakText:
          "Sahin mathematically proved the entropy limits in quantum encryption algorithms.",
        hint: "Şahin'in kuantum şifreleme algoritmalarındaki entropi sınırlarını matematiksel olarak kanıtladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-6",
      [
        "Vildan, estetik formalizm ile politik angaje sanat arasındaki diyalektik gerilimi dekonstrükte etti.",
        "Estetik formalizm ile politik aktivizm arasında tam bir felsefi uyum bulunmaktadır.",
        "Yürütülen dekonstrüktif analiz geleneksel biçimci akımları tamamen görmezden geldi.",
        "Sanatsal üretim süreci yalnızca tek tip ve katı bir ekonomik perspektifle değerlendirildi.",
      ],
      0,
      {
        speakText:
          "Vildan deconstructed the dialectical tension between aesthetic formalism and politically engaged art.",
        hint: "Vildan'ın estetik formalizm ile politik angaje sanat arasındaki diyalektik gerilimi dekonstrükte ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-7",
      [
        "Dil yalnızca önceden var olan sosyal yapıları pasif bir şekilde yansıtan aynadır.",
        "Dilin performatif gücü, toplumsal gerçekliği yansıtmakla kalmaz, onu aktif olarak üretir.",
        "Sosyal gerçeklik dilsel kategorizasyonlardan tamamen bağımsız bir biçimde işler.",
        "Söylemsel eylemlerin kurumsal kimlikler veya iktidar dinamikleri üzerinde etkisi yoktur.",
      ],
      1,
      {
        speakText:
          "The performative power of language doesn't just reflect social reality; it actively produces it.",
        hint: "Dilin performatif gücünün toplumsal gerçekliği yansıtmakla kalmayıp aktif olarak ürettiğini savunan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-8",
      [
        "Fiziksel mimari tarihi travmalar veya siyasetle ilgili hiçbir sembolik anlam taşımaz.",
        "Kolektif anma pratikleri kentsel coğrafyadan tamamen yalıtılmış bir boşlukta gerçekleşir.",
        "Kolektif belleğin mekânsal pratiklerle olan ilişkisi, iktidar ve hafıza dinamiklerini ele verir.",
        "Devlet gücü mekânsal denetim yoluyla değil, yalnızca askeri zor kullanarak icra edilir.",
      ],
      2,
      {
        speakText:
          "The relationship between collective memory and spatial practices reveals the dynamics of power and memory.",
        hint: "Kolektif belleğin mekânsal pratiklerle ilişkisinin iktidar ve hafıza dinamiklerini açığa çıkardığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-9",
      [
        "Geç kapitalizm dönemi özerk insan egosunu ve bireysel iradeyi daha da güçlendirmiştir.",
        "Omer simülasyon teorisini bilimkurgu klişesi olarak nitelendirip dikkate almadı.",
        "İnsan özne hipergerçek medya çevreleri üzerinde mutlak bir egemenlik kurmayı başardı.",
        "Omer, geç kapitalizmin yarattığı simülasyon evreninde öznenin çözülüşünü eleştirel bir gözle inceledi.",
      ],
      3,
      {
        speakText:
          "Omer critically examined the dissolution of the subject in the simulation universe created by late capitalism.",
        hint: "Ömer'in geç kapitalizmin yarattığı simülasyon evreninde öznenin çözülüşünü eleştirel gözle incelediğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-10",
      [
        "Nisa, epistemik adaletsizlik kavramını marjinalleştirilmiş grupların sesini duyurma aracı olarak formüle etti.",
        "Epistemolojik adaletsizlik olgusu basit bir dilsel yanlış anlaşılma olarak reddedildi.",
        "Marjinalleştirilmiş topluluklar kurumsal bilgi üretiminde eşit yetkiye sahipti.",
        "Epistemik adaletsizlik formülasyonu konuşmacıların güvenilirlik sorgulamalarını dışladı.",
      ],
      0,
      {
        speakText:
          "Nisa formulated the concept of epistemic injustice as a tool to make the voices of marginalized groups heard.",
        hint: "Nisa'nın epistemik adaletsizlik kavramını marjinalleştirilmiş grupların sesini duyurma aracı olarak formüle ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-11",
      [
        "Karmaşık sistemlerin dinamikleri başarılı bir şekilde doğrusal denklemlere indirgendi.",
        "Sahin, karmaşık sistem dinamiklerinde kaotik çekicilerin davranış biçimlerini modelleyerek simüle etti.",
        "Kaos teorisi ilkeleri tekrarlanabilir sayısal simülasyon modelleri sunamadı.",
        "Sahin doğrusal olmayan dinamikleri bırakıp temel istatistiksel ortalamalara yöneldi.",
      ],
      1,
      {
        speakText:
          "Sahin modeled and simulated the behavioral patterns of chaotic attractors in complex system dynamics.",
        hint: "Şahin'in karmaşık sistem dinamiklerinde kaotik çekicilerin davranış biçimlerini modelleyip simüle ettiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-12",
      [
        "Solastalji kavramı geçici ve insan psikolojisini etkilemeyen zararsız bir durumdur.",
        "Çevresel bozulmaların insan ruh sağlığı üzerinde ölçülebilir hiçbir etkisi yoktur.",
        "Vildan, ekolojik kriz çağında 'solastalgia' kavramının insan psikolojisi üzerindeki travmatik etkilerini vurguladı.",
        "Vildan çevresel krizleri incelerken psikolojik yaklaşımları tamamen reddetti.",
      ],
      2,
      {
        speakText:
          "Vildan emphasized the traumatic effects of the concept of 'solastalgia' on human psychology in the age of ecological crisis.",
        hint: "Vildan'ın ekolojik kriz çağında solastalgia kavramının insan psikolojisi üzerindeki travmatik etkilerini vurguladığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-13",
      [
        "Egemen güç uluslararası çatışmalarda insan hayatını korumak için şeffaf davranır.",
        "Vekâlet savaşları iş birliğine dayalı uluslararası yapılar tarafından tamamen bitirildi.",
        "Nekropolitik teori çağdaş jeopolitiği anlamak için hiçbir geçerlilik sunmaz.",
        "Egemenlik biçimlerinin nekropolitik vekâlet savaşlarıyla nasıl dönüştüğü, küresel siyasetin en karanlık yüzüdür.",
      ],
      3,
      {
        speakText:
          "How forms of sovereignty are transformed by necropolitical proxy wars is the darkest face of global politics.",
        hint: "Egemenlik biçimlerinin nekropolitik vekâlet savaşlarıyla nasıl dönüştüğünün küresel siyasetin en karanlık yüzü olduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-14",
      [
        "Hermeneutik döngü, metnin bütününden parçalarına ve parçalarından bütününe yapılan sürekli bir yorumculuk hareketidir.",
        "Metin analizi bağlamsal geri bildirimden yoksun, tek yönlü ve statik bir süreçtir.",
        "Metnin parçalarını incelemek onun genel anlamını kavramaya hiçbir katkı sağlamaz.",
        "Hermeneutik döngü akademik çevrelerce eskimiş bir edebi eleştiri yöntemi sayılmaktadır.",
      ],
      0,
      {
        speakText:
          "The hermeneutic circle is a continuous interpretive movement from the whole of the text to its parts and from its parts to the whole.",
        hint: "Hermeneutik döngünün metnin bütünüyle parçaları arasında kurulan sürekli bir yorumculuk hareketi olduğunu açıklayan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-15",
      [
        "Küresel finans piyasaları spekülatif şoklara karşı mutlak bir bağışıklığa sahiptir.",
        "Omer, spekülatif finansal enstrümanların küresel piyasalarda yarattığı sistemik kırılganlıkları ifşa etti.",
        "Türev ürünler dünya genelindeki ekonomik dalgalanmaları kalıcı olarak bitirmiştir.",
        "Omer spekülatif finansal mühendisliği piyasa istikrarının temel taşı olarak övdü.",
      ],
      1,
      {
        speakText:
          "Omer exposed the systemic vulnerabilities created by speculative financial instruments in global markets.",
        hint: "Ömer'in küresel piyasalarda spekülatif finansal enstrümanların yarattığı sistemik kırılganlıkları ifşa ettiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-16",
      [
        "Yerli bilgi sistemleri pozitivist Batılı paradigmaların altında tamamen ezilmiştir.",
        "Etnografik saha çalışmaları Batılı bilimsel modellerin evrensel üstünlüğünü kanıtlamıştır.",
        "Nisa, etnografik araştırmalarında yerli halkların kozmolojilerini Batılı bilimsel paradigmaya karşı savundu.",
        "Nisa saha incelemelerinde yerel dünya görüşlerine yer vermekten kaçınmıştır.",
      ],
      2,
      {
        speakText:
          "Nisa defended the cosmologies of indigenous peoples against the Western scientific paradigm in her ethnographic research.",
        hint: "Nisa'nın etnografik araştırmalarında yerli halkların kozmolojilerini Batılı bilimsel paradigmaya karşı savunduğunu belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-17",
      [
        "Yapay genel zekanın geliştirilmesi hiçbir etik ya da varoluşsal risk barındırmaz.",
        "Gelişmiş yapay zeka sistemleri için varoluşsal risk modellemesi abartılı bir kurgudur.",
        "Sahin makine zekasının insan etiğiyle doğal bir uyum içinde olacağını savundu.",
        "Sahin, yapay genel zeka (AGI) geliştirme sürecindeki etik ve varoluşsal riskleri öngören bir risk modeli önerdi.",
      ],
      3,
      {
        speakText:
          "Sahin proposed a risk model anticipating the ethical and existential risks in the process of developing Artificial General Intelligence (AGI).",
        hint: "Şahin'in AGI geliştirme sürecindeki etik ve varoluşsal riskleri öngören bir model önerdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-18",
      [
        "Vildan, avangard sinemada zaman algısının bükülmesi üzerine çığır açan bir monografi kaleme aldı.",
        "Avangard sinemacılar geleneksel doğrusal anlatı zaman yapılarına sıkı sıkıya bağlıdır.",
        "Yayımlanan monografi deneysel film kurgularını anlamsız bir teknik numara saydı.",
        "Sinemada zaman algısı tüm yapım türleri için her zaman tamamen aynıdır.",
      ],
      0,
      {
        speakText:
          "Vildan penned a groundbreaking monograph on the bending of time perception in avant-garde cinema.",
        hint: "Vildan'ın avangard sinemada zaman algısının bükülmesi üzerine çığır açan bir monografi kaleme aldığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-19",
      [
        "Tarihsel ilerleme maddi koşullardan ziyade tamamen tinsel fikirler tarafından yönlendirilir.",
        "Diyalektik materyalizm, toplumsal değişimi sınıf mücadelelerinin zorunlu bir sonucu olarak açıklar.",
        "Paylaşılan diğer seçenekler bilimsel gerçeklerle çelişmektedir.",
        "Diyalektik materyalizm insanlık tarihini değişmeyen ve statik bir olgu olarak ele alır.",
      ],
      1,
      {
        speakText:
          "Dialectical materialism explains social change as a necessary consequence of class struggles.",
        hint: "Diyalektik materyalizmin toplumsal değişimi sınıf mücadelelerinin zorunlu bir sonucu olarak açıkladığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-20",
      [
        "Sınır güvenliği protokolleri olağan anayasal hukukun dışına asla çıkmaz.",
        "İstisnai hal kavramı göç politikalarını açıklamak için hiçbir analitik güç sunmaz.",
        "Omer, ulus-devletlerin sınır güvenliği politikalarını istisnai hal kavramı üzerinden eleştirdi.",
        "Ulus-devletler kriz dönemlerinde sınırlarını sürtünmesiz ve tamamen açık tuttu.",
      ],
      2,
      {
        speakText:
          "Omer criticized the border security policies of nation-states through the concept of the state of exception.",
        hint: "Ömer'in ulus-devletlerin sınır güvenliği politikalarını istisnai hal kavramı üzerinden eleştirdiğini anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-21",
      [
        "İdeolojik söylemler günlük dildeki retorik kalıplardan tamamen arındırılmıştır.",
        "Eleştirel söylem analizi dilsel manipülasyonları açığa çıkarmada yetersiz kalmıştır.",
        "Medya metinlerindeki örtük iktidar ilişkileri okuyucu algısını hiçbir şekilde etkilemez.",
        "Nisa, ideolojik hegemonyanın dilsel inşasını eleştirel söylem analizi çerçevesinde deşifre etti.",
      ],
      3,
      {
        speakText:
          "Nisa deciphered the linguistic construction of ideological hegemony within the framework of critical discourse analysis.",
        hint: "Nisa'nın ideolojik hegemonyanın dilsel inşasını eleştirel söylem analizi çerçevesinde deşifre ettiğini belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-22",
      [
        "Sahin, büyük dil modellerinin (LLM) anlamsal kavrayış sınırlarını test eden bir deney tasarladı.",
        "Büyük dil modelleri insanla tamamen eşdeğer kusursuz bir anlamsal kavrayış sergilemiştir.",
        "Yapay zeka modellerinin anlamsal sınırlarına yönelik testler önceden bilindiği için iptal edildi.",
        "Dil modelleri gerçek bir niyetliliğe ve bilinçli kavramsal farkındalığa sahiptir.",
      ],
      0,
      {
        speakText:
          "Sahin designed an experiment testing the limits of semantic comprehension in large language models (LLMs).",
        hint: "Şahin'in büyük dil modellerinin anlamsal kavrayış sınırlarını test eden bir deney tasarladığını anlatan cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-23",
      [
        "Kamusal alanların özelleştirilmesi yerel toplumsal bağları ve güveni güçlendirir.",
        "Vildan, kamusal alanın metalaştırılmasının yurttaşlık bilincini nasıl erittiğini etkileyici bir dille anlattı.",
        "Keyfi uygulamalar kamusal alanları olumlu etkilemiştir.",
        "Kamusal alanların ticari mala dönüşmesi demokratik katılıma zarar vermez.",
      ],
      1,
      {
        speakText:
          "Vildan eloquently explained how the commodification of public space erodes civic consciousness.",
        hint: "Vildan'ın kamusal alanın metalaştırılmasının yurttaşlık bilincini nasıl erittiğini etkileyici bir dille anlattığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-24",
      [
        "İnsanlık tarihi özerk felsefi soyutlamalar ve düşünceler tarafından ilerletilir.",
        "Toplumların mal üretme biçimleri ile siyasi kurumları arasında hiçbir bağ yoktur.",
        "Tarihsel maddecilik, insanlık tarihini üretim biçimlerinin evrimiyle açıklamaya çalışır.",
        "Üretim biçimleri ve teknolojiler bin yıllar boyunca hiç değişmeden kalmıştır.",
      ],
      2,
      {
        speakText:
          "Historical materialism attempts to explain human history through the evolution of modes of production.",
        hint: "Tarihsel materyalizmin insanlık tarihini üretim biçimlerinin evrimiyle açıklamaya çalıştığını belirten cümle.",
      },
    ),
    listenMc(
      mc,
      "lcs-c2-25",
      [
        "Akademik kolektif herhangi bir teorik çıktı üretmeden tamamen dağılmıştır.",
        "Yayımlanan manifesto sistemsel sorunlar yerine basit bulmacaları ele almıştır.",
        "Araştırmacılar arasında disiplinler arası ortaklık kurma çabası sonuçsuz kalmıştır.",
        "Omer ve Sahin, Nisa ve Vildan ile birlikte ileri düzey karmaşık problemlere karşı entelektüel bir manifesto yayımladı.",
      ],
      3,
      {
        speakText:
          "Omer and Sahin, together with Nisa and Vildan, published an intellectual manifesto against advanced complex problems.",
        hint: "Ömer, Şahin, Nisa ve Vildan'ın birlikte ileri düzey karmaşık problemlere karşı entelektüel manifesto yayımladığını anlatan cümle.",
      },
    ),
  ],
});

export function listeningCatchMixedRoundsFor(
  level: CefrLevel,
): MultipleChoiceExercise[] {
  return listeningCatchByLevel[level] ?? [];
}
